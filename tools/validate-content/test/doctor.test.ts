import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { Content } from '@capi/content';
import { doctorEntrySchema, pageSchema, pathSchema } from '@capi/content/schemas';
import { loadDir, loadImages, loadRefs } from '@capi/content/node';
import { doctorReferenceErrors } from '../src/doctor';
import { validateContent } from '../src/validate';

const ok = { imageExists: () => true, refs: loadRefs() };
const entry = (symptom: Record<string, unknown>, group: Record<string, unknown> = {}) => doctorEntrySchema.parse({
  id: 'entry', groups: [{ id: 'betes', title: { fr: 'Petites bêtes' }, symptoms: [{ id: 'mouches', label: { fr: 'Petites mouches' }, ...symptom }], ...group }],
});
const page = pageSchema.parse({ id: 'une-page', domain: '01', title: { fr: 'Une page' }, level: 1, summary: { fr: 'Résumé.' } });
const path = pathSchema.parse({ group: 'start' as const, order: 0, image: 'guide/cover.webp', id: 'un-parcours', title: { fr: 'Un parcours' }, intro: { fr: 'Intro.' }, pages: ['une-page'] });
const content = (doctor: Content['doctor']): Content => ({
  crops: [], varieties: [], pages: [page], paths: [path], glossary: [], setups: [], things: [], organisms: [], images: [{ path: 'guide/cover.webp', alt: { fr: 'Photo' }, author: 'Essai', license: 'CC0', sourceUrl: 'https://exemple.org/cover', width: 100, height: 100 }], doctor, chapters: [],
});
const errors = (c: Content) => validateContent(c, ok).errors.join('\n');

/** Les collections Astro lient par nom de fichier. La validation globale vérifie aussi l'id du JSON. */
const targetIds = (collection: 'pages' | 'paths'): Set<string> => new Set(
  readdirSync(new URL(`../../../packages/content/${collection}/`, import.meta.url), { withFileTypes: true })
    .filter((file) => file.isFile() && file.name.endsWith('.json'))
    .map((file) => file.name.slice(0, -'.json'.length)),
);

describe('Plant Doctor — références croisées', () => {
  it('accepte une cible qui est un parcours, une page, ou aucune cible', () => {
    expect(errors(content([entry({ target: 'un-parcours' })]))).toBe('');
    expect(errors(content([entry({ target: 'une-page' })]))).toBe('');
    expect(errors(content([entry({})]))).toBe('');
  });
  it('refuse une cible absente, en disant où la chercher', () => {
    expect(errors(content([entry({ target: 'fantome' })])))
      .toMatch(/doctor entry, symptôme mouches : target fantome introuvable — attendu le nom d'un fichier de packages\/content\/paths\/ ou de packages\/content\/pages\//);
  });
  it('refuse une image de groupe absente du manifeste', () => {
    expect(errors(content([entry({}, { image: 'guide/absente.webp' })]))).toMatch(/doctor entry, groupe betes : image guide\/absente\.webp absente du manifeste/);
  });
  it('refuse une vignette de symptôme absente du manifeste', () => {
    expect(errors(content([entry({ target: 'une-page', image: 'guide/absente.webp' })])))
      .toContain('doctor entry, symptôme mouches : image guide/absente.webp absente du manifeste');
  });
  it('les liens et images de Plant Doctor existent dans le contenu réel', () => {
    const doctor = loadDir('doctor', doctorEntrySchema);
    const images = loadImages();
    expect(doctor).not.toHaveLength(0);
    expect(doctorReferenceErrors(doctor, {
      pageIds: targetIds('pages'),
      pathIds: targetIds('paths'),
      images: new Map(images.map((i) => [i.path, i])),
    })).toEqual([]);
  });
});
