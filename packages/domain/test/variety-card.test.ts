import { describe, expect, it } from 'vitest';
import { toVarietyCard, type VarietyCardInput } from '../src/card/variety-card';

// Les fiches de `packages/content` en réduction : seuls les champs que la carte lit (§ 3).
const reaper = {
  id: 'carolina-reaper',
  kind: 'variety',
  name: { fr: 'Carolina Reaper' },
  images: { hero: 'carolina-reaper/hero.webp' },
  highlights: [{ icon: 'trophy', text: { fr: 'Ancien record du monde' }, value: '1,6 M SHU' }],
  scores: {
    taste: { score: 3, label: { fr: 'Bon', en: 'Good' } },
    heat: { score: 5, label: { fr: 'Superhot' } },
  },
  taste: { aromas: { tags: ['fruity', 'sweet'] } },
  plant: { heightCm: { range: [60, 100] }, habit: { text: { fr: 'Buisson étalé', en: 'Spreading bush' } } },
  traits: { maturationDays: { range: [100, 120], from: 'transplant' } },
  market: { tier: 'common', stability: 'unknown', breeder: { name: 'PuckerButt Pepper Company' } },
  chili: { species: 'chinense' },
} as const satisfies VarietyCardInput;

const pepperX = {
  id: 'pepper-x',
  kind: 'infoOnly',
  name: { fr: 'Pepper X' },
  highlights: [{ icon: 'trophy', text: { fr: 'Record du monde depuis 2023' }, value: '2,69 M SHU' }],
  unavailable: { reason: 'noVendor' },
  chili: { species: 'chinense' },
} as const satisfies VarietyCardInput;

const anchors = { '4': 'habanero', '5': '50 × un jalapeño' };

/** Une fiche dont la hauteur et les jours sont **estimés**, et une dont les jours sont absents. */
const estime = {
  ...reaper,
  plant: { heightCm: { range: [60, 100], estimated: true }, habit: { text: { fr: 'Buisson étalé' } } },
  traits: { maturationDays: { range: [100, 120], from: 'transplant', estimated: true } },
} as const satisfies VarietyCardInput;
const sansJours = { ...reaper, traits: {} } as const satisfies VarietyCardInput;

describe('toVarietyCard', () => {
  it('porte le marquage d’estimation jusqu’à la carte (2026-09-23)', () => {
    // La carte n’a pas la place de dire la raison — la fiche longue, si — mais elle ne montre
    // jamais un raisonnement comme une mesure : le « ~ » tient en un caractère.
    const card = toVarietyCard(estime);
    expect(card.heightEstimated).toBe(true);
    expect(card.maturationDays).toEqual({ range: [100, 120], from: 'transplant', estimated: true });
    // Une valeur sourcée ne porte aucun marqueur : la clé est absente, pas à `false`.
    const nu = toVarietyCard(reaper);
    expect(nu.heightEstimated).toBeUndefined();
    expect(nu.maturationDays).toEqual({ range: [100, 120], from: 'transplant' });
  });
  it('une fiche sans points forts (absents ou vides) porte une liste vide (2026-11-22)', () => {
    expect(toVarietyCard({ ...reaper, highlights: undefined } as VarietyCardInput).highlights).toEqual([]);
    expect(toVarietyCard({ ...reaper, highlights: [] } as VarietyCardInput).highlights).toEqual([]);
  });
  it('n’invente pas de jours à maturité quand la fiche n’en a pas', () => {
    expect(toVarietyCard(sansJours).maturationDays).toBeUndefined();
  });
  it('projette une fiche complète, et rien de plus (§ 3)', () => {
    expect(toVarietyCard(reaper, { heatAnchors: anchors })).toEqual({
      id: 'carolina-reaper',
      kind: 'variety',
      name: 'Carolina Reaper',
      species: 'chinense',
      heroImage: 'carolina-reaper/hero.webp',
      taste: { score: 3, label: 'Bon' },
      heat: { score: 5, label: 'Superhot', anchor: '50 × un jalapeño' },
      aromaTags: ['fruity', 'sweet'],
      heightCm: [60, 100],
      habit: 'Buisson étalé',
      maturationDays: { range: [100, 120], from: 'transplant' },
      highlights: [{ icon: 'trophy', text: 'Ancien record du monde', value: '1,6 M SHU' }],
      tier: 'common',
      breederName: 'PuckerButt Pepper Company',
      f1: false,
    });
  });

  it('suit la langue demandée, et retombe sur le français', () => {
    const en = toVarietyCard(reaper, { lang: 'en' });
    expect(en.taste?.label).toBe('Good');
    expect(en.habit).toBe('Spreading bush');
    // Le nom n'existe qu'en français sur la fiche : pas de trou, pas d'invention.
    expect(en.name).toBe('Carolina Reaper');
  });

  it('sans ancres de la culture, la force n’en porte aucune', () => {
    expect(toVarietyCard(reaper).heat).toEqual({ score: 5, label: 'Superhot' });
  });

  it('une fiche « information seulement » n’a ni notes, ni hauteur, ni jours — mais sa raison', () => {
    expect(toVarietyCard(pepperX, { heatAnchors: anchors })).toEqual({
      id: 'pepper-x',
      kind: 'infoOnly',
      name: 'Pepper X',
      species: 'chinense',
      aromaTags: [],
      highlights: [{ icon: 'trophy', text: 'Record du monde depuis 2023', value: '2,69 M SHU' }],
      f1: false,
      unavailableReason: 'noVendor',
    });
  });

  it('une variété sans note de goût garde sa force, sans note inventée', () => {
    const card = toVarietyCard({ ...reaper, scores: { heat: reaper.scores.heat } });
    expect(card.taste).toBeUndefined();
    expect(card.heat?.score).toBe(5);
  });

  it('coupe les arômes à trois (§ 3)', () => {
    const card = toVarietyCard({
      ...reaper,
      taste: { aromas: { tags: ['fruity', 'sweet', 'smoky', 'citrus', 'floral'] } },
    });
    expect(card.aromaTags).toEqual(['fruity', 'sweet', 'smoky']);
  });

  it('marque un hybride F1', () => {
    expect(toVarietyCard(reaper).f1).toBe(false);
    expect(toVarietyCard({ ...reaper, market: { ...reaper.market, stability: 'f1' } }).f1).toBe(true);
  });
});
