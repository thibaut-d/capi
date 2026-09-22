import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import type { Content, Variety } from '@capi/content';
import { varietySchema } from '@capi/content/schemas';
import { loadContent, loadRefs, type Refs } from '@capi/content/node';
import { baseLabel, computeTier, heatFromShu, validateContent } from '../src/validate';

const refs = loadRefs();
const ok = { imageExists: () => true, refs };
const fixture = (name: string): Variety =>
  varietySchema.parse(JSON.parse(readFileSync(new URL(`fixtures/${name}.json`, import.meta.url), 'utf8')));
/** Le contenu de la tranche, dont on remplace les fiches par celles qu'une règle doit refuser. */
const withVarieties = (...varieties: Variety[]): Content => ({ ...loadContent(), varieties });
/** Retire une clé d'un objet (les fiches de test sont des fiches valides amputées d'un champ). */
const without = <T extends object>(o: T, key: keyof T): T => { const copy = { ...o }; delete copy[key]; return copy; };
const errors = (c: Content, o = ok) => validateContent(c, o).errors.join('\n');

describe('validateContent', () => {
  it('accepte le contenu de la tranche et les fixtures', () => {
    expect(validateContent(loadContent(), ok).errors).toEqual([]);
    expect(errors(withVarieties(fixture('variety-specialty'), fixture('variety-info-only')))).toBe('');
  });
  it('signale une page de parcours inexistante', () => {
    const c = loadContent();
    const broken = { ...c, paths: [{ ...c.paths[0]!, pages: ['page-qui-n-existe-pas'] }] };
    expect(errors(broken)).toMatch(/commencer.*page-qui-n-existe-pas/);
  });
  it('signale une image sans entrée de manifeste, sans fichier ou sans auteur', () => {
    const c = loadContent();
    expect(errors({ ...c, images: [] })).toMatch(/carolina-reaper\/hero\.webp.*manifeste/);
    expect(errors(c, { ...ok, imageExists: () => false })).toMatch(/fichier/);
    expect(errors({ ...c, images: [{ ...c.images[0]!, author: '  ' }, ...c.images.slice(1)] })).toMatch(/sans auteur/);
  });
  it('signale deux entrées de manifeste pour le même chemin', () => {
    const c = loadContent();
    expect(errors({ ...c, images: [...c.images, { ...c.images[0]! }] })).toMatch(new RegExp(`${c.images[0]!.path}.*double`));
  });
  it('signale un selectedAt.breederId absent de refs/breeders-geography.json en avertissement', () => {
    const c = loadContent();
    const v = c.varieties.find((x) => x.identity.selectedAt?.breederId !== undefined)!;
    expect(validateContent(c, ok).warnings.some((w) => w.includes('breederId'))).toBe(false);   // puckerbutt existe
    const broken = withVarieties({ ...v, identity: { ...v.identity, selectedAt: { ...v.identity.selectedAt!, breederId: 'obtenteur-inconnu' } } });
    const r = validateContent(broken, ok);
    expect(r.warnings.join('\n')).toMatch(new RegExp(`${v.id} : selectedAt.breederId obtenteur-inconnu`));
    expect(r.errors).toEqual([]);
  });
  it('signale un related vers une fiche absente en avertissement, pas en erreur', () => {
    const r = validateContent(loadContent(), ok);
    expect(r.warnings.some((w) => w.includes('related'))).toBe(true);   // 7-pot-primo n'a pas de fiche dans la tranche
    expect(r.errors).toEqual([]);
  });

  // — § 0.2 et § 4.6 : le niveau est calculé, jamais écrit à la main —
  describe('market.tier recalculé', () => {
    const crop = loadContent().crops.find((c) => c.id === 'chili')!;
    const base = fixture('variety-specialty');
    const market = (...suppliers: { id: string; role: 'breeder' | 'producer' | 'reseller'; plantsOnly?: boolean }[]): Variety =>
      ({ ...base, market: { ...base.market!, suppliers: suppliers.map((s) => ({ ...s, url: 'https://example.org/x', seen: '2026-09-20' })) } });
    const supplier = (id: string, type: 'producer' | 'reseller' | 'marketplace', extra: Record<string, unknown> = {}) =>
      ({ id, name: id, country: 'FR', type, shipsTo: null, catalogUrl: null, seen: '2026-09-20', ...extra }) as Refs['suppliers'][number];

    it('refuse un tier écrit à la main qui ne correspond pas', () => {
      const v = { ...base, market: { ...base.market!, tier: 'common' as const } };
      expect(errors(withVarieties(v))).toMatch(/market.tier « common ».*« specialty »/);
    });
    it('trois producteurs → common ; deux → specialty', () => {
      expect(computeTier(market({ id: 'fatalii', role: 'producer' }, { id: 'tummelsta', role: 'producer' }), crop, refs.suppliers)).toBe('specialty');
      expect(computeTier(market({ id: 'fatalii', role: 'producer' }, { id: 'tummelsta', role: 'producer' }, { id: 'coqhot', role: 'producer' }), crop, refs.suppliers)).toBe('common');
    });
    it('les places de marché ne comptent jamais', () => {
      const v = market({ id: 'fatalii', role: 'producer' }, { id: 'tummelsta', role: 'producer' }, { id: 'ebay', role: 'reseller' }, { id: 'etsy', role: 'reseller' });
      expect(computeTier(v, crop, refs.suppliers)).toBe('specialty');
    });
    it('un même groupe sous deux enseignes compte une fois', () => {
      const group = [supplier('a', 'producer', { groupId: 'g' }), supplier('b', 'producer', { groupId: 'g' }), supplier('c', 'producer')];
      const v = market({ id: 'a', role: 'producer' }, { id: 'b', role: 'producer' }, { id: 'c', role: 'producer' });
      expect(computeTier(v, crop, group)).toBe('specialty');
    });
    it('la disponibilité se lit sur les enseignes du groupe, pas sur la clé de groupe', () => {
      const v = market({ id: 'a', role: 'producer' }, { id: 'b', role: 'producer' });
      // Un seul groupe, ses deux enseignes irrégulières : rien de fiable → rare.
      const allIrregular = [supplier('a', 'producer', { groupId: 'g', availability: 'irregular' }), supplier('b', 'producer', { groupId: 'g', availability: 'irregular' })];
      expect(computeTier(v, crop, allIrregular)).toBe('rare');
      // Une enseigne du groupe reste régulière : la graine se trouve → spécialité.
      const oneRegular = [supplier('a', 'producer', { groupId: 'g', availability: 'irregular' }), supplier('b', 'producer', { groupId: 'g' })];
      expect(computeTier(v, crop, oneRegular)).toBe('specialty');
    });
    it('« vendu en plants seulement » compte comme disponible', () => {
      const v = market({ id: 'fatalii', role: 'producer' }, { id: 'tummelsta', role: 'producer' }, { id: 'coqhot', role: 'producer', plantsOnly: true });
      expect(computeTier(v, crop, refs.suppliers)).toBe('common');
    });
    it('un seul semencier à disponibilité irrégulière → rare', () => {
      const v = market({ id: 'a', role: 'producer' });
      expect(computeTier(v, crop, [supplier('a', 'producer', { availability: 'irregular' })])).toBe('rare');
      expect(computeTier(v, crop, [supplier('a', 'producer')])).toBe('specialty');
    });
    it('aucun semencier comptable → rare, et le validateur dit de ne pas publier', () => {
      const v = { ...market({ id: 'ebay', role: 'reseller' }, { id: 'etsy', role: 'reseller' }), market: { ...base.market!, tier: 'rare' as const, suppliers: [{ id: 'ebay', role: 'reseller' as const, url: 'https://example.org/x', seen: '2026-09-20' }] } };
      expect(computeTier(v, crop, refs.suppliers)).toBe('rare');
      const r = validateContent(withVarieties(v), ok);
      expect(r.errors).toEqual([]);   // le niveau « rare » est cohérent : c'est un avertissement, pas une erreur
      expect(r.warnings.join('\n')).toMatch(/aucune source commerciale ouverte.*ne pas publier/);
      // Une fiche avec un semencier comptable ne déclenche pas l'avertissement.
      expect(validateContent(withVarieties(base), ok).warnings.join('\n')).not.toMatch(/aucune source commerciale/);
    });
    it('refuse un fournisseur absent du référentiel, sur la fiche comme sur une forme', () => {
      const v = market({ id: 'semencier-fantome', role: 'producer' });
      expect(errors(withVarieties(v))).toMatch(/fournisseur semencier-fantome absent/);
      const w = { ...base, forms: [{ name: 'Jaune', suppliers: ['semencier-fantome'] }] };
      expect(errors(withVarieties(w))).toMatch(/forme « Jaune ».*semencier-fantome absent/);
    });
    it('refuse proprietary sans obtenteur nommé', () => {
      const v = { ...base, market: { ...base.market!, proprietary: true } };
      expect(errors(withVarieties(v))).toMatch(/proprietary sans market.breeder/);
    });
  });

  // — § 3.1 : une note est recopiée du fichier de scores de son axe —
  describe('notes et fichiers de scores', () => {
    const reaper = () => loadContent().varieties.find((v) => v.id === 'carolina-reaper')!;
    it('refuse une note qui diffère du fichier de scores', () => {
      const v = reaper();
      const broken = { ...v, scores: { ...v.scores, taste: { ...v.scores!.taste!, score: 5 } } };
      expect(errors(withVarieties(broken))).toMatch(/scores.taste diffère.*score 5 ≠ 3/);
    });
    it('refuse un libellé rédigé à la main', () => {
      const v = reaper();
      const broken = { ...v, scores: { ...v.scores, ease: { ...v.scores!.ease!, label: { fr: 'Plutôt facile' } } } };
      expect(errors(withVarieties(broken))).toMatch(/scores.ease diffère.*label/);
    });
    it('refuse une note que le fichier de scores ne donne pas (« non noté »)', () => {
      const v = reaper();
      const broken = { ...v, scores: { ...v.scores, earliness: { score: 2, label: { fr: 'Tardif' } } } };
      expect(errors(withVarieties(broken))).toMatch(/scores.earliness absent de refs\/scores\/earliness.json/);
    });
    it('signale en avertissement une note du fichier absente de la fiche', () => {
      const v = reaper();
      const r = validateContent(withVarieties({ ...v, scores: without(v.scores!, 'taste') }), ok);
      expect(r.warnings.join('\n')).toMatch(/scores.taste manque alors que refs\/scores\/taste.json le donne/);
      expect(r.errors).toEqual([]);
    });
    it('le libellé d’une note appartient à la liste fermée de son axe, ornements retirés', () => {
      expect(baseLabel('Pot moyen ~')).toBe('Pot moyen');
      expect(baseLabel('Précoce (annoncé)')).toBe('Précoce');
      expect(baseLabel('Estimé — Très tardif')).toBe('Très tardif');
      const v = reaper();
      // Un libellé orné reste accepté ; un libellé inventé ne l'est pas.
      const invented = { ...v, scores: { ...v.scores, smallContainer: { ...v.scores!.smallContainer!, label: { fr: 'Pot minuscule ~' } } } };
      expect(errors(withVarieties(invented))).toMatch(/scores.smallContainer — libellé « Pot minuscule ~ » hors de la liste fermée/);
      expect(errors(withVarieties(v))).toBe('');
    });
    it('la force est la tranche de SHU par heatScale, sur la borne basse', () => {
      const crop = loadContent().crops.find((c) => c.id === 'chili')!;
      expect(heatFromShu(crop, 1400000)).toEqual({ score: 5, label: 'Superhot' });
      expect(heatFromShu(crop, 30000)).toEqual({ score: 3, label: 'Fort' });
      const v = reaper();
      const broken = { ...v, chili: { ...v.chili!, scovilleShu: { ...v.chili!.scovilleShu!, range: [30000, 60000] as [number, number] } } };
      expect(errors(withVarieties(broken))).toMatch(/scores.heat « 5 Superhot ».*« 3 Fort »/);
    });
  });

  // — § 4.1 : la fiche « information seulement » —
  describe('fiche infoOnly', () => {
    const info = () => fixture('variety-info-only');
    it('refuse des notes, des conseils ou des fournisseurs', () => {
      const v = info();
      const withScores = { ...v, scores: { taste: { score: 3, label: { fr: 'Bon' } } } };
      expect(errors(withVarieties(withScores))).toMatch(/infoOnly avec des notes/);
      const withTips = { ...v, tips: [1, 2, 3].map((n) => ({ icon: 'sun', text: { fr: `Conseil ${n}` } })) };
      expect(errors(withVarieties(withTips))).toMatch(/infoOnly avec des conseils/);
      const withSuppliers = { ...v, market: { stability: 'unknown' as const, proprietary: false, tier: 'rare' as const, suppliers: [{ id: 'fatalii', role: 'producer' as const, url: 'https://example.org/x', seen: '2026-09-20' }] } };
      expect(errors(withVarieties(withSuppliers))).toMatch(/infoOnly avec des fournisseurs/);
    });
    it('refuse une fiche infoOnly sans bloc unavailable', () => {
      expect(errors(withVarieties(without(info(), 'unavailable')))).toMatch(/infoOnly sans bloc unavailable/);
    });
    it('le schéma refuse déjà ces fiches', () => {
      const raw = JSON.parse(readFileSync(new URL('fixtures/variety-info-only.json', import.meta.url), 'utf8')) as Record<string, unknown>;
      expect(varietySchema.safeParse({ ...raw, tips: [] }).success).toBe(false);
      expect(varietySchema.safeParse({ ...raw, unavailable: undefined }).success).toBe(false);
    });
  });

  // — § 0.3 et § 4.1 : lignée, bornes de lisibilité, doublons —
  describe('lignée, bornes et doublons', () => {
    const base = fixture('variety-specialty');
    const lineage = (role: 'parent' | 'variant', id: string): Variety =>
      ({ ...base, id, lineage: { family: 'essai', role, ...(role === 'variant' ? { differs: { fr: 'Jaune' } } : {}) } });
    it('exige exactement une fiche « parent » par famille', () => {
      expect(errors(withVarieties(lineage('parent', 'a'), lineage('variant', 'b')))).toBe('');
      expect(errors(withVarieties(lineage('variant', 'a'), lineage('variant', 'b')))).toMatch(/lignée essai : 0 fiche/);
      expect(errors(withVarieties(lineage('parent', 'a'), lineage('parent', 'b')))).toMatch(/lignée essai : 2 fiche/);
    });
    it('refuse une fiche variant sans « differs »', () => {
      const v = { ...base, lineage: { family: 'essai', role: 'variant' as const } };
      expect(errors(withVarieties(v, lineage('parent', 'p')))).toMatch(/variant sans « differs »/);
    });
    it('refuse 0 ou 3 highlights, et des sections hors de 3 à 5', () => {
      expect(errors(withVarieties({ ...base, highlights: [] }))).toMatch(/highlights = 1 ou 2/);
      expect(errors(withVarieties({ ...base, strengths: base.strengths.slice(0, 2) }))).toMatch(/strengths = 3 à 5/);
      expect(errors(withVarieties({ ...base, tips: [{ icon: 'sun', text: { fr: 'Un seul' } }] }))).toMatch(/tips = 3 à 5/);
    });
    it('refuse un alias ou une forme en double', () => {
      expect(errors(withVarieties({ ...base, aliases: ['Essai', 'essai'] }))).toMatch(/alias essai en double/);
      expect(errors(withVarieties({ ...base, forms: [{ name: 'Jaune', suppliers: [] }, { name: 'jaune', suppliers: [] }] }))).toMatch(/forme jaune en double/);
    });
  });

  it('vérifie les semenciers d’une forme même sans bloc market', () => {
    const info = fixture('variety-info-only');
    const v = { ...info, forms: [{ name: 'Jaune', suppliers: ['semencier-fantome'] }] };
    expect(errors(withVarieties(v))).toMatch(/forme « Jaune ».*semencier-fantome absent/);
  });
  it('un classement sur un trait que personne ne porte ne fait pas échouer la validation', () => {
    const c = loadContent();
    const crop = c.crops.find((x) => x.id === 'chili')!;
    expect(crop.rankings.some((r) => r.id === 'mostDecorative')).toBe(true);
    // Aucune fiche du catalogue ne porte plant.decorative (note jamais dérivée) : ni erreur ni avertissement.
    expect(c.varieties.every((v) => v.plant?.decorative === undefined)).toBe(true);
    const r = validateContent(c, ok);
    expect(r.errors).toEqual([]);
    expect(r.warnings.join('\n')).not.toMatch(/decorative|mostDecorative/);
  });
  it('refuse une culture dont les énumérations diffèrent du code', () => {
    const c = loadContent();
    const crop = c.crops[0]!;
    const broken = { ...c, crops: [{ ...crop, enums: { ...crop.enums!, shapeTag: ['round'] as never } }] };
    expect(errors(broken)).toMatch(/enums.shapeTag diffère/);
  });
});
