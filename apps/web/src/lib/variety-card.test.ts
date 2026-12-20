import { describe, expect, it } from 'vitest';
import type { Crop, ImageEntry, Variety } from '@capi/content';
import { t } from '../i18n/ui';
import { varietyCardCompactProps, varietyCardProps, varietySummaryProps, type CardContext } from './variety-card';

// Ce module habille la projection du domaine (`toVarietyCard`, testée là-bas) : ici on vérifie ce
// que **l'écran** reçoit — et surtout ce que chaque densité montre, ou pas (design § 3).
const crop = {
  id: 'chili',
  name: { fr: 'Piment', en: 'Chili' },
  icon: 'pepper',
  axes: [
    { key: 'taste', label: { fr: 'Goût', en: 'Taste' }, icon: 'taste', screen: 'pepper', labels: [{ fr: '1' }, { fr: '2' }, { fr: '3' }, { fr: '4' }, { fr: '5' }] },
    { key: 'heat', label: { fr: 'Force', en: 'Heat' }, icon: 'flame', screen: 'pepper', labels: [{ fr: '1' }, { fr: '2' }, { fr: '3' }, { fr: '4' }, { fr: '5' }] },
  ],
  heatScale: [{ minShu: 0, score: 1, label: { fr: 'Doux' } }],
  heatAnchors: { '5': '50 × un jalapeño' },
  scaleReferences: { fruitSizeCm: [], plantHeightCm: [] },
  tierRule: { commonMinSuppliers: 3, commonMinBestsellerProducers: 2, countTypes: ['producer', 'reseller'] },
  filters: [],
  rankings: [],
} satisfies Crop;

const images: ImageEntry[] = [{
  path: 'carolina-reaper/hero.webp', alt: { fr: 'Des Carolina Reaper mûrs' },
  license: 'CC-BY-SA-3.0', author: 'Magnolia677', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Reaper.jpg',
  width: 1200, height: 900,
}];

const reaper = {
  id: 'carolina-reaper', crop: 'chili', kind: 'variety', access: 'free',
  name: { fr: 'Carolina Reaper' },
  images: {
    hero: 'carolina-reaper/hero.webp', plant: 'carolina-reaper/plant.webp', fruit: 'carolina-reaper/fruit.webp',
    fruitCut: 'carolina-reaper/fruit-cut.webp', flower: 'carolina-reaper/flower.webp',
  },
  annotations: [],
  highlights: [{ icon: 'trophy', text: { fr: 'Ancien record du monde' }, value: '1,6 M SHU' }],
  aliases: [], related: [], strengths: [], weaknesses: [], forms: [], fieldDetails: [],
  scores: {
    taste: { score: 3, label: { fr: 'Bon' } },
    heat: { score: 5, label: { fr: 'Superhot' } },
  },
  plant: { heightCm: { range: [60, 100] }, habit: { text: { fr: 'Buisson étalé' }, tag: 'bushy' } },
  taste: {
    aromas: { text: { fr: 'Fruité • sucré' }, tags: ['fruity', 'sweet'] },
    sensation: { text: { fr: 'Extrême' } },
    uses: { text: { fr: 'Sauces' }, tags: ['sauce'] },
  },
  traits: {
    lightNeed: { level: 'high' }, coldTolerance: { level: 'low' }, heatTolerance: { level: 'high' },
    shortSeason: { level: 'low' }, maturationDays: { range: [100, 120], from: 'transplant' },
    pruningTolerance: { level: 'medium' }, perennial: { value: true },
  },
  market: {
    stability: 'unknown', proprietary: false, tier: 'common',
    suppliers: [{ id: 'fatalii', role: 'producer', url: 'https://fataliiseeds.net/x', seen: '2026-09-20' }],
  },
  chili: { species: 'chinense', bellPepper: false },
  identity: { origin: { fr: 'Caroline du Sud' } },
  sources: [{ title: 'Wikipédia', url: 'https://fr.wikipedia.org/wiki/Carolina_Reaper', supports: ['identity'] }],
} satisfies Variety;

const pepperX = {
  id: 'pepper-x', crop: 'chili', kind: 'infoOnly', access: 'free',
  name: { fr: 'Pepper X' },
  unavailable: { reason: 'noVendor', text: { fr: 'L’obtenteur garde ses graines.' } },
  annotations: [],
  highlights: [{ icon: 'trophy', text: { fr: 'Record du monde depuis 2023' }, value: '2,69 M SHU' }],
  aliases: [], related: [], strengths: [], weaknesses: [], forms: [], fieldDetails: [],
  chili: { species: 'chinense', bellPepper: false },
  identity: { origin: { fr: 'Caroline du Sud' } },
  sources: [{ title: 'Wikipédia', url: 'https://en.wikipedia.org/wiki/Pepper_X', supports: ['identity'] }],
} satisfies Variety;

const ctx: CardContext = { lang: 'fr', T: t('fr'), crop, images };
const texts = (facts: { text: string }[]) => facts.map((f) => f.text);

it('donne la provenance des images au même endroit dans les deux densités : « Générée » sans lien, sinon la licence et son lien', () => {
  const generated: ImageEntry = { path: images[0]!.path, alt: { fr: 'Portrait photoréaliste' },
    license: 'generated', author: 'Brindilo', prompt: 'Portrait du fruit', width: 960, height: 1200 };
  for (const project of [varietyCardProps, varietyCardCompactProps]) {
    const props = project(reaper, { ...ctx, images: [generated] });
    expect(props).toMatchObject({ creditLabel: 'Générée' });
    expect('creditHref' in props).toBe(false);
    expect(project(reaper, { ...ctx, lang: 'en', T: t('en'), images: [generated] })).toMatchObject({ creditLabel: 'Generated' });
    const indicative = { ...generated, indicative: true };
    expect(project(reaper, { ...ctx, images: [indicative] })).toMatchObject({ creditLabel: 'Dessin indicatif · généré' });
    expect(project(reaper, { ...ctx, lang: 'en', T: t('en'), images: [indicative] })).toMatchObject({ creditLabel: 'Illustrative sketch · generated' });
    expect(project(reaper, ctx)).toMatchObject({ creditLabel: 'CC BY-SA', creditHref: 'https://commons.wikimedia.org/wiki/File:Reaper.jpg' });
  }
});

describe('varietyCardProps (carte pleine)', () => {
  const props = varietyCardProps(reaper, ctx);

  it('montre l’espèce, le niveau, les deux notes et leurs microphrases', () => {
    expect(props.kicker).toBe('Capsicum chinense');
    expect(props.tier).toBe('Courante');
    expect(props.tierTag).toBe('common');
    expect(props.scores.map((s) => `${s.label} ${s.value}${s.outOf}`)).toEqual(['Goût 3/5', 'Force 5/5']);
    // L'ancre de comparaison vient de la culture, jamais de la fiche.
    expect(props.scores[1]?.note).toBe('Superhot — 50 × un jalapeño');
  });

  it('montre le port et le point de départ des jours, les arômes et la particularité', () => {
    expect(texts(props.facts)).toEqual(['60 – 100 cm', 'Buisson étalé', '100 – 120 j après repiquage']);
    expect(props.aromas).toEqual([
      { icon: 'aroma-fruity', text: 'fruité' },
      { icon: 'aroma-sweet', text: 'sucré' },
    ]);
    expect(texts(props.highlights)).toEqual(['Ancien record du monde — 1,6 M SHU']);
  });

  it('porte la photo héros et sa pastille d’attribution', () => {
    expect(props.image).toBe('/images/varieties/carolina-reaper/hero-640.webp');
    expect(props.imageSrcset).toMatch(/hero-640\.webp 640w, \/images\/varieties\/carolina-reaper\/hero\.webp \d+w$/);
    expect(props.imageAlt).toBe('Des Carolina Reaper mûrs');
    expect(props.creditLabel).toBe('CC BY-SA');
    expect(props.creditHref).toBe('https://commons.wikimedia.org/wiki/File:Reaper.jpg');
  });
});

describe('varietyCardCompactProps (carte compacte)', () => {
  it('se tient à la hauteur, aux jours et au niveau : le port reste à la carte pleine (§ 3)', () => {
    const props = varietyCardCompactProps(reaper, ctx);
    expect(texts(props.facts ?? [])).toEqual(['60 – 100 cm', '100 – 120 j']);
    expect(texts(props.facts ?? [])).not.toContain('Buisson étalé');
    expect(props.scores).toHaveLength(2);
    expect(props.tier).toBe('Courante');
    expect(props.href).toBe('/fr/varietes/carolina-reaper/');
  });

  it('une fiche « information seulement » dit son absence, sans notes ni chiffres', () => {
    const props = varietyCardCompactProps(pepperX, ctx);
    expect(props.unavailable).toBe('Connue, introuvable dans le commerce');
    expect(props.unavailableNote).toBe('graines non diffusées');
    expect(props.scores).toBeUndefined();
    expect(props.facts).toBeUndefined();
    expect(props.tier).toBeUndefined();
    // Pepper X n'a pas d'images : aucune photo inventée.
    expect(props.image).toBeUndefined();
  });
});

describe('varietySummaryProps (rail de la fiche longue)', () => {
  it('reprend la projection de la carte, sans lien ni port', () => {
    const props = varietySummaryProps(reaper, ctx);
    expect(props.name).toBe('Carolina Reaper');
    expect(props.kicker).toBe('Capsicum chinense');
    expect(props.tier).toBe('Courante');
    expect(texts(props.facts)).toEqual(['60 – 100 cm', '100 – 120 j']);
    expect(props.scores.map((s) => s.label)).toEqual(['Goût', 'Force']);
    expect(props.image).toBe('/images/varieties/carolina-reaper/hero.webp');
    expect('href' in props).toBe(false);
  });

  it('suit la langue de la page', () => {
    const props = varietySummaryProps(reaper, { ...ctx, lang: 'en', T: t('en') });
    expect(props.scores.map((s) => s.label)).toEqual(['Taste', 'Heat']);
    expect(props.tier).toBe('Common');
  });
});
