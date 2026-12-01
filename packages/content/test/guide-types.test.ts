import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { growingMedium, organismSchema, organismVerdict, thingSchema, thingUse } from '../schemas';
import { loadContent } from '../src/node';

const template = (name: string): Record<string, unknown> =>
  JSON.parse(readFileSync(new URL(`../__templates__/${name}.json`, import.meta.url), 'utf8')) as Record<string, unknown>;

// Le gabarit rempli : les chevrons remplacés par de vraies valeurs.
const thing = (): Record<string, unknown> => ({
  id: 'perlite', title: { fr: 'Perlite' }, synonyms: ['perlite expansée'], status: 'draft', image: 'things/perlite/hero.webp',
  lead: { fr: 'Aère le terreau.' }, uses: ['aerate'], media: ['pottingMix', 'coco'], limit: { fr: 'Remonte à la surface.' },
  measures: [{ label: { fr: 'Porosité' }, value: '10', unit: '%', conditions: { fr: 'En mélange' }, source: { label: 'Une page', url: 'https://exemple.org/p', grade: 'B' } }],
  compareWith: [], organisms: [], sources: [{ label: 'Une page', url: 'https://exemple.org/p', grade: 'B' }],
});
const organism = (): Record<string, unknown> => ({
  id: 'sciaride', title: { fr: 'Sciaride' }, latinName: 'Bradysia', synonyms: [], status: 'draft', image: 'organisms/sciaride/hero.webp',
  sizeMm: [2, 4], roles: [{ verdict: 'watch', when: { fr: 'Larves sur les racines.' } }], recognize: [{ fr: 'Petite mouche noire' }],
  where: { fr: 'Sur le terreau humide' }, action: { fr: 'Laisse sécher le dessus.' }, lookalikes: [], related: [], products: [],
  sources: [{ label: 'Une page', grade: 'C' }],
});

describe('énumérations du Guide visuel', () => {
  it('les ids sont figés', () => {
    expect(thingUse.options).toEqual(['aerate', 'retain', 'feed', 'topdress', 'correctPh', 'protect']);
    expect(growingMedium.options).toEqual(['pottingMix', 'coco', 'livingSoil', 'hydro', 'ground']);
    expect(organismVerdict.options).toEqual(['watch', 'harmless', 'useful']);
  });
});

describe('thingSchema', () => {
  it('accepte la chose du gabarit rempli', () => {
    expect(thingSchema.safeParse(thing()).success).toBe(true);
  });
  it('donne ses défauts : brouillon, tous milieux, rien à comparer', () => {
    const bare = thing();
    for (const k of ['status', 'media', 'synonyms']) delete bare[k];
    const r = thingSchema.parse(bare);
    expect(r.status).toBe('draft');
    expect(r.media).toEqual([]);
    expect(r.synonyms).toEqual([]);
  });
  it('refuse uses: []', () => {
    const r = thingSchema.safeParse({ ...thing(), uses: [] });
    expect(r.success).toBe(false);
    expect(JSON.stringify(r.error?.issues)).toContain('uses');
  });
  it('refuse un usage, un milieu ou un statut hors énumération, et une clé inconnue', () => {
    expect(thingSchema.safeParse({ ...thing(), uses: ['drain'] }).success).toBe(false);
    expect(thingSchema.safeParse({ ...thing(), media: ['sable'] }).success).toBe(false);
    expect(thingSchema.safeParse({ ...thing(), status: 'planned' }).success).toBe(false);
    expect(thingSchema.safeParse({ ...thing(), _a_relire: 1 }).success).toBe(false);
  });
  it('le gabarit ne porte que des clés du schéma', () => {
    for (const k of Object.keys(template('thing'))) expect(Object.keys(thingSchema.shape), k).toContain(k);
  });
});

describe('organismSchema', () => {
  it("accepte l'organisme du gabarit rempli", () => {
    expect(organismSchema.safeParse(organism()).success).toBe(true);
  });
  it('refuse roles: []', () => {
    expect(organismSchema.safeParse({ ...organism(), roles: [] }).success).toBe(false);
  });
  it('refuse un verdict hors des trois ids', () => {
    const r = organismSchema.safeParse({ ...organism(), roles: [{ verdict: 'dangerous', when: { fr: 'x' } }] });
    expect(r.success).toBe(false);
    expect(JSON.stringify(r.error?.issues)).toContain('verdict');
  });
  it('refuse recognize à 4 entrées et à 0', () => {
    const four = [{ fr: 'a' }, { fr: 'b' }, { fr: 'c' }, { fr: 'd' }];
    expect(organismSchema.safeParse({ ...organism(), recognize: four }).success).toBe(false);
    expect(organismSchema.safeParse({ ...organism(), recognize: four.slice(0, 3) }).success).toBe(true);
    expect(organismSchema.safeParse({ ...organism(), recognize: [] }).success).toBe(false);
  });
  it('refuse une taille min > max', () => {
    expect(organismSchema.safeParse({ ...organism(), sizeMm: [5, 2] }).success).toBe(false);
  });
  it('le gabarit ne porte que des clés du schéma', () => {
    for (const k of Object.keys(template('organism'))) expect(Object.keys(organismSchema.shape), k).toContain(k);
  });
});

describe('loadContent', () => {
  it('charge les deux collections (vides tant que rien n’est écrit)', () => {
    const c = loadContent();
    expect(Array.isArray(c.things)).toBe(true);
    expect(Array.isArray(c.organisms)).toBe(true);
  });
});
