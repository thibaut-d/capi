import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { Chapter, ImageEntry, Organism, Page, Path, Thing } from '@capi/content';
import { CHAPTER_IDS } from '@capi/domain';
import { ui } from '../i18n/ui';
import { chapterCard, chapterView, openChapterIds, type ChapterContent } from './chapters';
import { chapterTitleKey } from './guide-explore';

const T = (key: Parameters<typeof chapterCard>[3] extends (k: infer K) => string ? K : never): string => ui.fr[key];
const dir = resolve(__dirname, '../../../../packages/content/chapters');
const files = readdirSync(dir).filter((f) => f.endsWith('.json'));
const fromDisk = files.map((f) => JSON.parse(readFileSync(resolve(dir, f), 'utf8')) as Chapter);

// Le domaine ne connaît pas le contenu (AGENTS.md § 6) : c'est ici que les deux listes se rejoignent.
describe('chapitres du dépôt et domaine', () => {
  it('un fichier par chapitre du domaine, ni plus ni moins', () => {
    expect(files.map((f) => f.replace(/\.json$/, '')).sort()).toEqual([...CHAPTER_IDS].sort());
    expect(fromDisk.map((c) => c.id).sort()).toEqual([...CHAPTER_IDS].sort());
  });
  it('le titre du fichier est celui d’Explorer, en français et en anglais', () => {
    for (const c of fromDisk) {
      const key = chapterTitleKey[c.id as (typeof CHAPTER_IDS)[number]];
      expect(c.title.fr, c.id).toBe(ui.fr[key]);
      expect(c.title.en, c.id).toBe(ui.en[key]);
    }
  });
  it('chaque chapitre pose sa question d’entrée', () => {
    for (const c of fromDisk) expect(c.question.fr, c.id).toMatch(/\?$/);
  });
});

const page = (id: string, status: Page['status'] = 'published', image?: string): Page => ({
  id, domain: '01-bases', title: { fr: `Titre ${id}` }, level: 1, scope: 'universel', access: 'free', status,
  summary: { fr: `Tu sauras ${id}.` }, body: [], screens: image ? [{ id: 's', title: { fr: 's' }, text: { fr: 't' }, image }] : [], related: [], tags: [],
} as unknown as Page);
const image = (path: string, over: Partial<ImageEntry> = {}): ImageEntry => ({ path, alt: { fr: 'x' }, license: 'generated', width: 120, height: 90, ...over } as ImageEntry);
const thing = (id: string, status: 'draft' | 'published' = 'published'): Thing => ({ id, title: { fr: id }, status, image: `things/${id}.webp`, lead: { fr: `Lead ${id}` } } as unknown as Thing);
const organism = (id: string): Organism => ({ id, title: { fr: id }, status: 'published', image: `organisms/${id}.webp`, roles: [{ verdict: 'watch', when: { fr: 'Larves.' } }] } as unknown as Organism);
const path = (id: string, pages: string[]): Path => ({ id, title: { fr: `Parcours ${id}` }, intro: { fr: 'Intro.' }, group: 'start' as const, order: 0, image: 'guide/cover.webp', kind: 'curated', pages });
const content: ChapterContent = {
  pages: [page('a', 'published', 'guide/a/1.webp'), page('b'), page('c', 'draft'), page('p1', 'draft')],
  paths: [path('commencer', ['a', 'b']), path('vide', ['p1'])],
  things: [thing('perlite'), thing('brouillon', 'draft')],
  organisms: [organism('sciaride')],
  images: [image('guide/a/1.webp'), image('things/perlite.webp'), image('organisms/sciaride.webp')],
};
const chapter = (sections: [string, string[]][], id = 'semer'): Chapter => ({
  id, title: { fr: 'Semer' }, question: { fr: 'Comment réussir le départ ?' },
  sections: sections.map(([sid, items]) => ({ id: sid, title: { fr: sid }, items })),
});

describe('cartes de chapitre', () => {
  it('une page publiée : titre, résumé, première image, lien avec barre finale', () => {
    expect(chapterCard('a', content, 'fr', T)).toEqual({
      id: 'a', href: '/fr/guide/page/a/', title: 'Titre a', lead: 'Tu sauras a.', icon: 'book', image: { src: '/images/guide/a/1.webp', width: 120, height: 90 },
    });
    expect(chapterCard('b', content, 'en', T)?.image).toBeUndefined();
  });
  it('rien pour une page non publiée, une fiche en brouillon ou un id inconnu', () => {
    for (const id of ['c', 'brouillon', 'fantome']) expect(chapterCard(id, content, 'fr', T), id).toBeUndefined();
  });
  it('un image « retired » n’est pas affichée', () => {
    const retired = { ...content, images: [image('guide/a/1.webp', { retired: true })] };
    expect(chapterCard('a', retired, 'fr', T)?.image).toBeUndefined();
  });
  it('un parcours porte son mot « Parcours » et s’ouvre s’il a une page publiée', () => {
    const card = chapterCard('commencer', content, 'fr', T);
    expect(card).toMatchObject({ href: '/fr/guide/commencer/', title: 'Parcours commencer', tag: 'Parcours', lead: 'Intro.' });
    expect(chapterCard('vide', content, 'fr', T)).toBeUndefined();
  });
  it('une chose, un organisme et les catalogues pointent vers leur écran', () => {
    expect(chapterCard('perlite', content, 'fr', T)).toMatchObject({ href: '/fr/guide/pot-et-sol/perlite/', lead: 'Lead perlite' });
    expect(chapterCard('sciaride', content, 'fr', T)).toMatchObject({ href: '/fr/guide/betes/sciaride/', lead: 'Larves.' });
    expect(chapterCard('pot-et-sol', content, 'fr', T)).toMatchObject({ href: '/fr/guide/pot-et-sol/', title: ui.fr.thingsTitle });
    expect(chapterCard('betes', content, 'en', T)?.href).toBe('/en/guide/betes/');
    expect(chapterCard('plant-doctor', content, 'fr', T)?.href).toBe('/fr/guide/mon-plant-a-un-probleme/');
  });
});

describe('vue d’un chapitre', () => {
  it('garde l’ordre des sections et des cartes, retire le non publié et les sections vides', () => {
    const view = chapterView(chapter([['une', ['b', 'c', 'a']], ['vide', ['c', 'brouillon']], ['deux', ['perlite']]]), content, 'fr', T);
    expect(view.title).toBe('Semer');
    expect(view.question).toBe('Comment réussir le départ ?');
    expect(view.sections.map((s) => s.id)).toEqual(['une', 'deux']);
    expect(view.sections[0]?.cards.map((c) => c.id)).toEqual(['b', 'a']);
  });
  it('un chapitre est ouvert s’il a au moins un élément publié', () => {
    const chapters = [chapter([['s', ['a']]], 'semer'), chapter([['s', ['c']]], 'climat'), chapter([], 'graines'), chapter([['s', ['a']]], 'inconnu')];
    expect([...openChapterIds(chapters, content, 'fr', T)]).toEqual(['semer']);
  });
});
