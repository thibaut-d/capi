import { describe, expect, it } from 'vitest';
import type { Content, ImageEntry, Organism, Thing } from '@capi/content';
import { glossarySchema, organismSchema, pageSchema, thingSchema } from '@capi/content/schemas';
import { loadContent, loadRefs } from '@capi/content/node';
import { validateContent } from '../src/validate';

const ok = { imageExists: () => true, refs: loadRefs() };

const image = (path: string, over: Partial<ImageEntry> = {}): ImageEntry => ({
  path, alt: { fr: 'Photo d’essai' }, license: 'CC0', author: 'Essai', sourceUrl: `https://exemple.org/${path}`, width: 100, height: 100, ...over,
});
const thing = (over: Record<string, unknown> = {}): Thing => thingSchema.parse({
  id: 'perlite', title: { fr: 'Perlite' }, image: 'things/perlite.webp', lead: { fr: 'Aère le terreau.' },
  uses: ['aerate'], limit: { fr: 'Remonte à la surface.' }, sources: [{ label: 'Une page', url: 'https://exemple.org/p', grade: 'B' }], ...over,
});
const organism = (over: Record<string, unknown> = {}): Organism => organismSchema.parse({
  id: 'sciaride', title: { fr: 'Sciaride' }, latinName: 'Bradysia', image: 'organisms/sciaride.webp', sizeMm: [2, 4],
  roles: [{ verdict: 'watch', when: { fr: 'Larves sur les racines.' } }], recognize: [{ fr: 'Petite mouche noire' }],
  where: { fr: 'Sur le terreau humide' }, action: { fr: 'Laisse sécher le dessus.' }, sources: [{ label: 'Une page', grade: 'C' }], ...over,
});
/** Un contenu auto-cohérent : le manifeste couvre exactement les images des fiches données. */
const content = (parts: { things?: Thing[]; organisms?: Organism[]; images?: ImageEntry[] } & Partial<Content> = {}): Content => {
  const things = parts.things ?? []; const organisms = parts.organisms ?? [];
  return {
    crops: [], varieties: [], pages: [], paths: [], glossary: [], setups: [], doctor: [], chapters: [], ...parts, things, organisms,
    images: parts.images ?? [...things, ...organisms].map((x) => image(x.image)),
  };
};
const errors = (c: Content) => validateContent(c, ok).errors.join('\n');

describe('choses et organismes — références croisées', () => {
  it('accepte des fiches cohérentes et le contenu réel', () => {
    const c = content({ things: [thing({ organisms: ['sciaride'] })], organisms: [organism({ products: ['perlite'] })] });
    expect(errors(c)).toBe('');
    expect(validateContent(loadContent(), ok).errors).toEqual([]);
  });
  it.each([
    ['compareWith', 'thing', { compareWith: ['vermiculite'] }, /chose perlite : compareWith vermiculite introuvable — attendu le nom d'un fichier de packages\/content\/things\//],
    ['organisms', 'thing', { organisms: ['thrips'] }, /chose perlite : organisms thrips introuvable — attendu le nom d'un fichier de packages\/content\/organisms\//],
    ['lookalikes', 'organism', { lookalikes: ['drosophile'] }, /organisme sciaride : lookalikes drosophile introuvable — attendu le nom d'un fichier de packages\/content\/organisms\//],
    ['related', 'organism', { related: ['thrips'] }, /organisme sciaride : related thrips introuvable — attendu le nom d'un fichier de packages\/content\/organisms\//],
    ['products', 'organism', { products: ['bti'] }, /organisme sciaride : products bti introuvable — attendu le nom d'un fichier de packages\/content\/things\//],
  ] as const)('refuse %s vers un id absent', (_field, kind, over, message) => {
    const c = kind === 'thing' ? content({ things: [thing(over)] }) : content({ organisms: [organism(over)] });
    expect(errors(c)).toMatch(message);
  });
  it('un organisme vise une chose par products, une chose un organisme par organisms', () => {
    const c = content({ things: [thing({ id: 'bti', image: 'things/bti.webp', organisms: ['sciaride'] })], organisms: [organism({ products: ['bti'] })] });
    expect(errors(c)).toBe('');
  });
  it('compareWith ne vise pas un organisme, products ne vise pas un organisme', () => {
    const c = content({ things: [thing({ compareWith: ['sciaride'] })], organisms: [organism({ products: ['sciaride'] })] });
    expect(errors(c)).toMatch(/compareWith sciaride introuvable/);
    expect(errors(c)).toMatch(/products sciaride introuvable/);
  });
});

describe('choses et organismes — publication et images', () => {
  it('refuse une image de chose ou d’organisme sans fichier sous packages/content/images/', () => {
    const c = content({ things: [thing()], organisms: [organism()] });
    const missing = validateContent(c, { ...ok, guideImageExists: () => false }).errors.join('\n');
    expect(missing).toMatch(/chose perlite : image things\/perlite\.webp sans fichier — attendu packages\/content\/images\/things\/perlite\.webp/);
    expect(missing).toMatch(/organisme sciaride : image organisms\/sciaride\.webp sans fichier/);
    expect(validateContent(c, { ...ok, guideImageExists: () => true }).errors).toEqual([]);
  });
  it('refuse une fiche publiée sans source, accepte un brouillon sans source', () => {
    expect(errors(content({ things: [thing({ status: 'published', sources: [] })] }))).toMatch(/chose perlite : publiée sans source/);
    expect(errors(content({ organisms: [organism({ status: 'published', sources: [] })] }))).toMatch(/organisme sciaride : publiée sans source/);
    expect(errors(content({ things: [thing({ status: 'draft', sources: [] })] }))).toBe('');
  });
  it("refuse une image absente du manifeste, ou sans licence", () => {
    expect(errors(content({ things: [thing()], images: [] }))).toMatch(/chose perlite : image things\/perlite\.webp absente du manifeste/);
    expect(errors(content({ organisms: [organism()], images: [] }))).toMatch(/organisme sciaride : image organisms\/sciaride\.webp absente du manifeste/);
    const noLicense = { ...image('things/perlite.webp'), license: undefined } as unknown as ImageEntry;
    expect(errors(content({ things: [thing()], images: [noLicense] }))).toMatch(/chose perlite : image things\/perlite\.webp sans licence/);
  });
});

describe('related de page et de glossaire vers une chose ou un organisme', () => {
  const page = (related: string[]) => pageSchema.parse({ id: 'une-page', domain: '01', title: { fr: 'Une page' }, level: 1, summary: { fr: 'Résumé.' }, related });
  const term = (related: string[]) => glossarySchema.parse({ id: 'un-terme', term: { fr: 'Terme' }, definition: { fr: 'Définition.' }, related });
  const base = { things: [thing()], organisms: [organism()] };
  it('accepte une chose et un organisme', () => {
    expect(errors(content({ ...base, pages: [page(['perlite', 'sciaride'])], glossary: [term(['perlite', 'sciaride'])] }))).toBe('');
  });
  it('refuse un id inconnu, en nommant les deux nouveaux types', () => {
    expect(errors(content({ ...base, pages: [page(['inconnu'])] }))).toMatch(/page une-page : related inconnu introuvable.*d'une chose.*d'un organisme/);
    expect(errors(content({ ...base, glossary: [term(['inconnu'])] }))).toMatch(/glossaire un-terme : related inconnu introuvable.*d'une chose.*d'un organisme/);
  });
});

describe('choses et organismes — textes', () => {
  it('nomme un mois en avertissement et compte la couverture anglaise', () => {
    const c = content({ things: [thing({ lead: { fr: 'À mélanger en mars.' } })] });
    const r = validateContent(c, ok);
    expect(r.warnings.join('\n')).toMatch(/chose perlite : « mars » dans lead/);
    expect(r.coverage.texts).toBeGreaterThan(0);
  });
});

describe('bloc lookalikes — organismes cités', () => {
  const lookalikes = (...ids: string[]) => ({ kind: 'lookalikes', items: ids.map((o) => ({ organism: o, verdict: 'watch', sign: { fr: 'Un repère' } })) });
  const page = (block: unknown, where: 'body' | 'screen' = 'body') => pageSchema.parse({
    id: 'une-page', domain: '01', title: { fr: 'Une page' }, level: 1, summary: { fr: 'Résumé.' },
    ...(where === 'body' ? { body: [block] } : { screens: [{ id: 'e1', title: { fr: 'Titre' }, text: { fr: 'Texte.' }, block }] }),
  });
  const two = { organisms: [organism(), organism({ id: 'drosophile', title: { fr: 'Drosophile' }, image: 'organisms/drosophile.webp' })] };
  it('accepte des organismes existants, dans le corps comme dans un écran, à six items', () => {
    expect(errors(content({ ...two, pages: [page(lookalikes('sciaride', 'drosophile'))] }))).toBe('');
    expect(errors(content({ ...two, pages: [page(lookalikes('sciaride', 'drosophile'), 'screen')] }))).toBe('');
    expect(errors(content({ ...two, pages: [page(lookalikes('sciaride', 'drosophile', 'sciaride', 'drosophile', 'sciaride', 'drosophile'), 'screen')] }))).toBe('');
  });
  it('refuse un organisme absent, en nommant la page, le bloc et l’id', () => {
    expect(errors(content({ ...two, pages: [page(lookalikes('sciaride', 'fantome'))] })))
      .toMatch(/page une-page : body\.0 lookalikes\.1 : organism fantome introuvable — attendu le nom d'un fichier de packages\/content\/organisms\//);
    expect(errors(content({ ...two, pages: [page(lookalikes('fantome', 'sciaride'), 'screen')] })))
      .toMatch(/page une-page, écran e1 : lookalikes\.0 : organism fantome introuvable/);
  });
});
