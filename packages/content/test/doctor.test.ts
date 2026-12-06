import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { doctorEntrySchema, doctorGroupSchema, doctorSymptomSchema } from '../schemas';
import { loadContent } from '../src/node';

const template = (): Record<string, unknown> =>
  JSON.parse(readFileSync(new URL('../__templates__/doctor.json', import.meta.url), 'utf8')) as Record<string, unknown>;

const entry = (): Record<string, unknown> => ({
  id: 'entry',
  groups: [
    { id: 'feuilles', title: { fr: 'Feuilles' }, symptoms: [{ id: 'feuilles-jaunes', label: { fr: 'Feuilles jaunes' } }, { id: 'mouches', label: { fr: 'Mouches' }, target: 'un-parcours' }] },
    { id: 'tiges', title: { fr: 'Tiges' }, image: 'guide/x.webp', symptoms: [{ id: 'tige-noire', label: { fr: 'Tige noire' } }] },
  ],
});

describe('doctorEntrySchema', () => {
  it('accepte un écran avec et sans cible, avec et sans image', () => {
    expect(doctorEntrySchema.safeParse(entry()).success).toBe(true);
  });
  it('refuse un groupe sans symptôme et un écran sans groupe', () => {
    const e = entry();
    expect(doctorEntrySchema.safeParse({ ...e, groups: [] }).success).toBe(false);
    expect(doctorEntrySchema.safeParse({ ...e, groups: [{ id: 'feuilles', title: { fr: 'Feuilles' }, symptoms: [] }] }).success).toBe(false);
  });
  it('refuse deux symptômes de même id, même dans deux groupes', () => {
    const e = entry() as { groups: { symptoms: { id: string; label: { fr: string } }[] }[] };
    e.groups[1]?.symptoms.push({ id: 'feuilles-jaunes', label: { fr: 'Encore' } });
    const r = doctorEntrySchema.safeParse(e);
    expect(r.success).toBe(false);
    expect(JSON.stringify(r.error?.issues)).toContain('même id');
  });
  it('refuse un libellé vide, un id hors kebab-case et une clé inconnue', () => {
    const bad = (symptom: unknown) => doctorEntrySchema.safeParse({ id: 'entry', groups: [{ id: 'g', title: { fr: 'G' }, symptoms: [symptom] }] }).success;
    expect(bad({ id: 's', label: { fr: '  ' } })).toBe(false);
    expect(bad({ id: 'Feuilles Jaunes', label: { fr: 'x' } })).toBe(false);
    expect(bad({ id: 's', label: { fr: 'x' }, _a_relire: 1 })).toBe(false);
  });
  it('le gabarit ne porte que des clés du schéma', () => {
    const t = template() as { groups: Record<string, unknown>[] };
    for (const k of Object.keys(t)) expect(['id', 'groups'], k).toContain(k);
    for (const g of t.groups) for (const k of Object.keys(g)) expect(Object.keys(doctorGroupSchema.shape), k).toContain(k);
    for (const s of t.groups.flatMap((g) => g.symptoms as Record<string, unknown>[])) for (const k of Object.keys(s)) expect(Object.keys(doctorSymptomSchema.shape), k).toContain(k);
  });
});

describe('contenu réel de Plant Doctor', () => {
  const { doctor } = loadContent();
  it('un seul fichier, cinq groupes dans l’ordre voulu', () => {
    expect(doctor.map((d) => d.id)).toEqual(['entry']);
    expect(doctor[0]?.groups.map((g) => g.title.fr)).toEqual(['Feuilles', 'Tiges', 'Fleurs et fruits', 'Racines et terreau', 'Petites bêtes']);
  });
  it('vingt-sept symptômes ont une cible : vingt-six pages de Plant Doctor et les moucherons', () => {
    const withTarget = (doctor[0]?.groups ?? []).flatMap((g) => g.symptoms).filter((s) => s.target);
    expect(withTarget.map((s) => [s.label.fr, s.target])).toEqual([
      ['Feuilles jaunes', 'feuilles-jaunes'],
      ['Taches sur les feuilles', 'taches-sur-les-feuilles'],
      ['Feuilles tordues', 'feuilles-tordues'],
      ['Cloques sous les feuilles', 'cloques-sous-les-feuilles'],
      ['Feuilles molles qui tombent', 'feuilles-molles-qui-tombent'],
      ['Trous dans les feuilles', 'trous-dans-les-feuilles'],
      ['Bords des feuilles bruns', 'bords-des-feuilles-bruns'],
      ['Tige noire ou molle', 'tige-noire-ou-molle'],
      ['Plant qui ne grandit plus', 'plant-qui-ne-grandit-plus'],
      ['Choc après un rempotage', 'choc-apres-rempotage'],
      ['Tige violette', 'tige-violette'],
      ['Fleurs qui tombent', 'fleurs-qui-tombent'],
      ['Des fleurs, mais pas de fruits', 'des-fleurs-mais-pas-de-fruits'],
      ['Fruit noir au bout', 'fruit-noir-au-bout'],
      ['Coup de soleil sur les fruits', 'coup-de-soleil-sur-les-fruits'],
      ['Fruits fendus', 'fruits-fendus'],
      ['Fruits déformés', 'fruits-deformes'],
      ['Fruits qui ne mûrissent pas', 'fruits-qui-ne-murissent-pas'],
      ['Terreau qui reste mouillé', 'terreau-qui-reste-mouille'],
      ['Croûte dure ou blanche sur le terreau', 'croute-dure-ou-blanche-sur-le-terreau'],
      ['Du vert sur le terreau', 'du-vert-sur-le-terreau'],
      ['Petits champignons dans le terreau', 'petits-champignons-dans-le-terreau'],
      ['Racines brunes', 'racines-brunes'],
      ['Petites mouches au-dessus du terreau', 'des-moucherons-au-dessus-du-terreau'],
      ['Petites bêtes sous les feuilles', 'petites-betes-sous-les-feuilles'],
      ['Feuilles collantes', 'feuilles-collantes'],
      ['Fruit percé ou piqué', 'fruit-perce-ou-pique'],
    ]);
  });
});
