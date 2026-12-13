import { describe, expect, it } from 'vitest';
import type { Chapter, Content, Page } from '@capi/content';
import { chapterSchema, pageSchema, thingSchema } from '@capi/content/schemas';
import { loadRefs } from '@capi/content/node';
import { validateContent } from '../src/validate';

const ok = { imageExists: () => true, refs: loadRefs() };
const page = (id: string, status = 'published'): Page => pageSchema.parse({
  id, domain: '01-bases', level: 1, title: { fr: 'Une page' }, summary: { fr: 'Tu sauras semer.' }, status,
  body: [{ kind: 'text', text: { fr: 'Un texte.' } }],
});
const chapter = (items: string[], over: Record<string, unknown> = {}): Chapter => chapterSchema.parse({
  id: 'semer', title: { fr: 'Semer' }, question: { fr: 'Comment réussir le départ ?' },
  sections: [{ id: 'semer', title: { fr: 'Semer' }, items }], ...over,
});
const content = (parts: Partial<Content>): Content => ({
  crops: [], varieties: [], pages: [], paths: [], glossary: [], setups: [], things: [], organisms: [], doctor: [], chapters: [], images: [], ...parts,
});
const report = (c: Content) => validateContent(c, ok);

describe('chapitres', () => {
  it('accepte un chapitre dont toutes les entrées existent', () => {
    const r = report(content({ pages: [page('a')], chapters: [chapter(['a', 'betes'])] }));
    expect(r.errors).toEqual([]);
    expect(r.warnings.join('\n')).not.toMatch(/dans aucun chapitre/);
  });

  it('refuse une entrée introuvable, en disant ce qui est attendu', () => {
    const r = report(content({ pages: [page('a')], chapters: [chapter(['fantome'])] }));
    expect(r.errors.join('\n')).toMatch(/chapitre semer, section semer : « fantome » introuvable — attendu l'id d'une page/);
  });

  it('refuse un id qui désigne deux fiches', () => {
    const thing = thingSchema.parse({
      id: 'a', title: { fr: 'A' }, image: 'things/a.webp', lead: { fr: 'x.' }, uses: ['aerate'], limit: { fr: 'y.' },
      sources: [{ label: 'Une page', grade: 'B' }],
    });
    const r = report(content({ pages: [page('a')], things: [thing], chapters: [chapter(['a'])], images: [{ path: 'things/a.webp', alt: { fr: 'a' }, license: 'generated', author: 'Essai', width: 10, height: 10 }] }));
    expect(r.errors.join('\n')).toMatch(/« a » est à la fois page et chose/);
  });

  it('refuse une entrée citée deux fois dans la même section', () => {
    const r = report(content({ pages: [page('a')], chapters: [chapter(['a', 'a'])] }));
    expect(r.errors.join('\n')).toMatch(/« a » cité deux fois/);
  });

  it('avertit d’une page publiée qui ne figure dans aucun chapitre, pas d’un brouillon', () => {
    const r = report(content({ pages: [page('a'), page('b', 'draft')], chapters: [] }));
    expect(r.warnings.join('\n')).toMatch(/page a : publiée mais dans aucun chapitre/);
    expect(r.warnings.join('\n')).not.toMatch(/page b : publiée/);
  });

  it('un parcours cité place ses pages', () => {
    const path = { id: 'p', title: { fr: 'P' }, intro: { fr: 'Intro.' }, group: 'start' as const, order: 0, image: 'guide/cover.webp', kind: 'curated' as const, pages: ['a'] };
    const r = report(content({ pages: [page('a')], images: [{ path: 'guide/cover.webp', alt: { fr: 'Photo' }, author: 'Essai', license: 'CC0', sourceUrl: 'https://exemple.org/cover', width: 100, height: 100 }], paths: [path], chapters: [chapter(['p'])] }));
    expect(r.warnings.join('\n')).not.toMatch(/dans aucun chapitre/);
  });

  it('refuse une image absente du manifeste', () => {
    const r = report(content({ pages: [page('a')], chapters: [chapter(['a'], { image: 'guide/x.webp' })] }));
    expect(r.errors.join('\n')).toMatch(/chapitre semer : image guide\/x\.webp absente du manifeste/);
  });

  it('un lien interne vers un chapitre est connu', () => {
    const p = pageSchema.parse({
      id: 'a', domain: '01-bases', level: 1, title: { fr: 'A' }, summary: { fr: 'Tu sauras.' }, status: 'published',
      body: [{ kind: 'text', text: { fr: 'Voir /fr/guide/chapitre/semer pour la suite.' } }],
    });
    expect(report(content({ pages: [p], chapters: [chapter(['a'])] })).errors).toEqual([]);
  });
});
