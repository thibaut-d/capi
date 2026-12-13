import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import type { Content, ImageEntry, Page, Variety } from '@capi/content';
import { pageSchema, varietySchema } from '@capi/content/schemas';
import { loadContent, loadRefs, type Refs } from '@capi/content/node';
import { baseLabel, computeTier, heatFromShu, validateContent } from '../src/validate';
import { webpSize } from '../src/webp-size';

const refs = loadRefs();
const ok = { imageExists: () => true, refs };
const warnings = (c: Content, o = ok) => validateContent(c, o).warnings.join('\n');
const fixture = (name: string): Variety =>
  varietySchema.parse(JSON.parse(readFileSync(new URL(`fixtures/${name}.json`, import.meta.url), 'utf8')));

/**
 * La définition de la culture : le **vocabulaire** contre lequel les règles sont écrites (axes,
 * liste fermée de chaque axe, heatScale, règle du niveau). On la lit dans `crops/chili.json` parce
 * que c'est elle que plusieurs tests vérifient — les neuf paliers de force, par exemple — mais on
 * n'en garde **qu'une** entrée : l'arrivée d'une seconde culture ne doit rien changer ici.
 */
const chili = () => loadContent().crops.find((x) => x.id === 'chili')!;
/** La fiche de référence : c'est elle que les tests de notes comparent aux fichiers de scores. */
const reaperCard = () => loadContent().varieties.find((v) => v.id === 'carolina-reaper')!;

/** Un manifeste qui couvre exactement les images déclarées par les fiches données, et rien d'autre. */
const manifestFor = (varieties: Variety[]): ImageEntry[] => {
  const paths = new Set<string>();
  for (const v of varieties) {
    for (const p of Object.values(v.images ?? {})) if (p) paths.add(p);
    for (const f of v.forms) if (f.image) paths.add(f.image);
  }
  // Une URL source distincte par chemin : sans cela, toutes les images passeraient pour la même photo.
  return [...paths].map((path) => ({
    path, alt: { fr: 'Photo d’essai' }, license: 'CC0' as const, author: 'Essai',
    sourceUrl: `https://exemple.org/${path}`, width: 100, height: 100,
  }));
};

/**
 * Un `Content` **auto-cohérent**, bâti des seules pièces qu'on lui donne : tout ce qu'on ne fournit
 * pas est vide, rien n'est emprunté au contenu réel. C'est la règle qui protège ces tests du
 * contenu : ajouter un fichier dans `packages/content/` ne doit **jamais** faire rougir `pnpm test`
 * alors que `pnpm validate:content` est vert (revue de M1). Le contenu réel n'est validé que là où
 * c'est le sujet du test, par un `loadContent()` explicite.
 */
const content = (parts: Partial<Content> = {}): Content => {
  const varieties = parts.varieties ?? [];
  return {
    crops: parts.crops ?? [chili()],
    varieties,
    pages: parts.pages ?? [],
    paths: parts.paths ?? [],
    glossary: parts.glossary ?? [],
    setups: parts.setups ?? [],
    things: parts.things ?? [],
    organisms: parts.organisms ?? [],
    doctor: parts.doctor ?? [],
    chapters: parts.chapters ?? [],
    images: parts.images ?? manifestFor(varieties),
  };
};
const withVarieties = (...varieties: Variety[]): Content => content({ varieties });
const withPages = (...pages: Page[]): Content => content({ pages });
/** Retire une clé d'un objet (les fiches de test sont des fiches valides amputées d'un champ). */
const without = <T extends object>(o: T, key: keyof T): T => { const copy = { ...o }; delete copy[key]; return copy; };
const errors = (c: Content, o = ok) => validateContent(c, o).errors.join('\n');

describe('validateContent', () => {
  it('accepte le contenu réel du dépôt, et les fixtures', () => {
    // La seule assertion de ce fichier qui porte sur `packages/content/` : c'est la porte
    // `pnpm validate:content` elle-même. Elle doit rester vraie quel que soit le volume.
    expect(validateContent(loadContent(), ok).errors).toEqual([]);
    expect(errors(withVarieties(fixture('variety-specialty'), fixture('variety-info-only')))).toBe('');
  });
  it('signale une page de parcours inexistante', () => {
    const c = content({ paths: [{ id: 'essai-parcours', title: { fr: 'Essai' }, intro: { fr: 'Essai.' }, group: 'start' as const, order: 0, image: 'guide/cover.webp', kind: 'curated', pages: ['page-qui-n-existe-pas'] }] });
    expect(errors(c)).toMatch(/essai-parcours.*page-qui-n-existe-pas/);
  });
  it('signale une image sans entrée de manifeste, sans fichier ou sans auteur', () => {
    const v = fixture('variety-specialty');
    const c = withVarieties(v);
    const first = c.images[0]!;
    expect(errors({ ...c, images: [] })).toMatch(new RegExp(`${first.path.replace('.', '\\.')}.*manifeste`));
    expect(errors(c, { ...ok, imageExists: () => false })).toMatch(/sans fichier/);
    expect(errors({ ...c, images: [{ ...first, author: '  ' }, ...c.images.slice(1)] })).toMatch(/sans auteur/);
  });
  it('signale deux entrées de manifeste pour le même chemin', () => {
    const c = withVarieties(fixture('variety-specialty'));
    expect(errors({ ...c, images: [...c.images, { ...c.images[0]! }] })).toMatch(new RegExp(`${c.images[0]!.path.replace('.', '\\.')}.*double`));
  });
  it('signale un selectedAt.breederId absent de refs/breeders-geography.json en avertissement', () => {
    const v = reaperCard();
    expect(v.identity.selectedAt?.breederId).toBeDefined();
    expect(warnings(withVarieties(v))).not.toMatch(/breederId/);   // puckerbutt existe au référentiel
    const broken = withVarieties({ ...v, identity: { ...v.identity, selectedAt: { ...v.identity.selectedAt!, breederId: 'obtenteur-inconnu' } } });
    const r = validateContent(broken, ok);
    expect(r.warnings.join('\n')).toMatch(new RegExp(`${v.id} : selectedAt.breederId obtenteur-inconnu`));
    expect(r.errors).toEqual([]);
  });
  it('signale un related vers une fiche absente en avertissement, pas en erreur', () => {
    const v = { ...fixture('variety-specialty'), related: ['fiche-sans-fiche', 'autre-sans-fiche'] };
    const r = validateContent(withVarieties(v), ok);
    expect(r.warnings.join('\n')).toMatch(/related fiche-sans-fiche sans fiche \(accepté tant que le catalogue est incomplet\)/);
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
      // Le message dit la bonne action : vérifier l'id de la fiche **avant** de retirer la note
      // (l'audit du 2026-09-22 avait vu l'ancien message conseiller l'inverse).
      expect(errors(withVarieties(broken))).toMatch(/aucune ligne « carolina-reaper » dans refs\/scores\/earliness.json — vérifie d'abord que l'id de la fiche/);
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
      const withTips = { ...v, tips: [1, 2, 3].map((n) => ({ icon: 'sun' as const, text: { fr: `Conseil ${n}` } })) };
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
    it('refuse 3 highlights, accepte 0, et refuse des sections hors de 3 à 5', () => {
      const h = { icon: 'sun' as const, text: { fr: 'Un point' } };
      expect(errors(withVarieties({ ...base, highlights: [h, h, h] }))).toMatch(/highlights = 0 à 2/);
      expect(errors(withVarieties({ ...base, highlights: [] }))).not.toMatch(/highlights/);
      expect(errors(withVarieties({ ...base, strengths: base.strengths.slice(0, 2) }))).toMatch(/strengths = 3 à 5/);
      expect(errors(withVarieties({ ...base, tips: [{ icon: 'sun', text: { fr: 'Un seul' } }] }))).toMatch(/tips = 3 à 5/);
    });
    it('refuse une clôture de plus de 12 mots et accepte une note sur les sources', () => {
      const long = { fr: 'Un deux trois quatre cinq six sept huit neuf dix onze douze treize' };
      expect(errors(withVarieties({ ...base, closing: long }))).toMatch(/closing.fr = 13 mots, 12 au plus/);
      expect(errors(withVarieties({ ...base, closing: { fr: 'Un piment de cuisine, parfumé, qui sèche bien.' }, sourcesNote: long }))).not.toMatch(/closing/);
    });
    it('refuse un détail de champ qui ne correspond à rien ou qui est en double', () => {
      const d = { field: 'highlights.0', text: { fr: 'Le texte complet' } };
      expect(errors(withVarieties({ ...base, fieldDetails: [{ field: 'highlights.9', text: { fr: 'x' } }] }))).toMatch(/fieldDetails « highlights.9 » ne correspond à aucun champ/);
      expect(errors(withVarieties({ ...base, fieldDetails: [d, d] }))).toMatch(/en double/);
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
    const crop = chili();
    expect(crop.rankings.some((r) => r.id === 'mostDecorative')).toBe(true);
    // La fiche ne porte pas plant.decorative (note jamais dérivée) : ni erreur ni avertissement.
    const v = fixture('variety-specialty');
    expect(v.plant?.decorative).toBeUndefined();
    const r = validateContent(withVarieties(v), ok);
    expect(r.errors).toEqual([]);
    expect(r.warnings.join('\n')).not.toMatch(/decorative|mostDecorative/);
  });
  it('refuse une culture dont les énumérations diffèrent du code', () => {
    const crop = chili();
    expect(errors(content({ crops: [{ ...crop, enums: { ...crop.enums!, shapeTag: ['round'] as never } }] }))).toMatch(/enums.shapeTag diffère/);
  });

  // — Décision du 2026-09-22 : la liste fermée de l'axe « force » **est** celle de heatScale —
  describe('les neuf paliers de force', () => {
    const crop = chili;
    const reaper = reaperCard;
    it('chacun des neuf paliers rend une fiche publiable', () => {
      const c = crop();
      expect(c.heatScale).toHaveLength(9);
      for (const step of c.heatScale) {
        const v = reaper();
        const fiche: Variety = {
          ...v,
          chili: { ...v.chili!, scovilleShu: { ...v.chili!.scovilleShu!, range: [step.minShu, step.minShu] } },
          scores: { ...v.scores, heat: { ...v.scores!.heat!, score: step.score, label: { fr: step.label.fr } } },
        };
        expect(`${step.score} ${step.label.fr} → ${errors(withVarieties(fiche))}`).toBe(`${step.score} ${step.label.fr} → `);
      }
    });
    it('refuse une liste fermée de l’axe heat qui s’écarte de heatScale', () => {
      const c = crop();
      const axes = c.axes.map((a) => (a.key === 'heat' ? { ...a, labels: a.labels.slice(0, 5) } : a));
      expect(errors(content({ crops: [{ ...c, axes }] }))).toMatch(/liste fermée de l'axe heat.*diffère des paliers de heatScale/);
    });
    it('refuse un grade meilleur que D sur un chiffre vendeur, et signale une force absente', () => {
      const v = reaper();
      const vendor = { ...v, chili: { ...v.chili!, scovilleShu: { ...v.chili!.scovilleShu!, basis: 'vendor' as const } } };
      expect(errors(withVarieties(vendor))).toMatch(/scores.heat grade A alors que chili.scovilleShu.basis vaut « vendor »/);
      const noHeat = { ...v, scores: without(v.scores!, 'heat') };
      expect(errors(withVarieties(noHeat))).toBe('');
      expect(warnings(withVarieties(noHeat))).toMatch(/scores.heat manque alors que 1400000 SHU donne « 5 Superhot »/);
    });
  });

  // — Décisions du 2026-09-22 : une fiche se publie sans ses cinq photos, et une photo peut servir
  //   deux fois — mais jamais en silence —
  describe('photos facultatives', () => {
    const reaper = reaperCard;
    it('accepte une fiche sans aucune photo, avec un avertissement par emplacement', () => {
      const bare: Variety = { ...without(reaper(), 'images'), annotations: [] };
      expect(errors(withVarieties(bare))).toBe('');
      const w = warnings(withVarieties(bare));
      for (const slot of ['hero', 'plant', 'fruit', 'fruitCut', 'flower']) {
        expect(w).toMatch(new RegExp(`pas de photo « ${slot} » — la fiche est publiable, mais pauvre`));
      }
    });
    it('signale deux emplacements qui pointent le même fichier source', () => {
      const v: Variety = { ...reaper(), images: { hero: 'essai/a.webp', fruit: 'essai/b.webp', flower: 'essai/c.webp' }, annotations: [] };
      // Deux chemins, un seul fichier d'origine : c'est le cas de la fiche de référence.
      const shared = (path: string, sourceUrl: string): ImageEntry => ({ path, alt: { fr: 'x' }, license: 'CC0', author: 'Essai', sourceUrl, width: 10, height: 10 });
      const images = [shared('essai/a.webp', 'https://exemple.org/un'), shared('essai/b.webp', 'https://exemple.org/un'), shared('essai/c.webp', 'https://exemple.org/deux')];
      const w = warnings(content({ varieties: [v], images }));
      expect(w).toMatch(/emplacements hero, fruit — même fichier source \(https:\/\/exemple.org\/un\) ; la fiche n'affichera l'image qu'une fois/);
      expect(w).not.toMatch(/emplacements .*flower.* même fichier/);
    });
    it('refuse toujours une image déclarée sans manifeste, sans fichier ou sans auteur', () => {
      const v = { ...reaper(), images: { hero: 'carolina-reaper/inexistant.webp' }, annotations: [] };
      expect(errors(content({ varieties: [v], images: [] }))).toMatch(/image hero carolina-reaper\/inexistant.webp sans entrée de manifeste/);
    });
    it('signale un manifeste dont les dimensions ne sont pas celles du fichier', () => {
      const c = withVarieties(reaper());
      const size = () => ({ width: 10, height: 10 });
      expect(validateContent(c, { ...ok, imageSize: size }).warnings.join('\n')).toMatch(/déclare 100 × 100 alors que le fichier fait 10 × 10/);
    });
  });

  // — Corps d'une page de guide : les six kind, et rien qui rende une carte vide —
  describe('pages de guide', () => {
    const page = (body: unknown[], status = 'published'): Page =>
      pageSchema.parse({ id: 'essai', domain: '00-essai', title: { fr: 'Essai' }, level: 1, status, summary: { fr: 'Essai.' }, body });
    it('accepte les six kind remplis', () => {
      const p = page([
        { kind: 'text', text: { fr: 'Un paragraphe.' } },
        { kind: 'callout', text: { fr: 'Un encadré.' } },
        { kind: 'keyPoints', items: [{ fr: 'Un point' }] },
        { kind: 'infoRow', items: [{ fr: 'Une ligne' }] },
        { kind: 'stepFlow', items: [{ fr: 'Une étape' }] },
        { kind: 'doDont', do: [{ fr: 'Ça' }], dont: [{ fr: 'Pas ça' }] },
      ]);
      expect(errors(withPages(p))).toBe('');
    });
    it('refuse une page publiée sans corps', () => {
      expect(errors(withPages(page([])))).toMatch(/publiée avec un corps vide/);
      expect(errors(withPages(page([], 'planned')))).toBe('');
    });
    it('refuse un related qui n’est ni page, ni fiche, ni terme', () => {
      const variety = fixture('variety-specialty');
      const term = { id: 'essai-terme', term: { fr: 'Terme' }, definition: { fr: 'Une définition.' }, related: [], sources: [] };
      const body = [{ kind: 'text', text: { fr: 'x' } }];
      const resolved = { ...page(body), related: [variety.id, term.id] };
      const parts = { varieties: [variety], glossary: [term], images: manifestFor([variety]) };
      expect(errors(content({ ...parts, pages: [resolved] }))).toBe('');
      expect(errors(content({ ...parts, pages: [{ ...resolved, related: [variety.id, 'fantome'] }] })))
        .toMatch(/related fantome introuvable — attendu l'id d'une page de guide, d'une fiche de variété, d'un terme de glossaire, d'une chose .*d'un organisme/);
    });
    // Revue de M1 : un simple fichier de contenu ne doit jamais rendre `pnpm test` rouge alors que
    // `pnpm validate:content` est vert. C'était le cas quand les helpers empruntaient les pages,
    // le glossaire ou les images réels : une page avec `related` cassait onze tests.
    it('une page avec related vers une fiche réelle ne casse ni la validation ni ces tests', () => {
      const real = loadContent();
      const target = real.varieties[0]!.id;
      const added = pageSchema.parse({
        id: 'zz-page-related', domain: '00-essai', title: { fr: 'Essai' }, level: 1, status: 'planned',
        summary: { fr: 'Essai.' }, related: [target],
      });
      expect(validateContent({ ...real, pages: [...real.pages, added] }, ok).errors).toEqual([]);
      // Et les helpers restent auto-cohérents : ils ne voient rien du contenu réel.
      expect(withVarieties(fixture('variety-specialty')).pages).toEqual([]);
      expect(withVarieties(fixture('variety-specialty')).glossary).toEqual([]);
      expect(withPages(page([{ kind: 'text', text: { fr: 'x' } }])).varieties).toEqual([]);
    });
  });

  // — Le gate rattrape le rédacteur : liens internes, mois, couverture anglaise —
  describe('textes', () => {
    const reaper = reaperCard;
    it('refuse un lien interne vers une page qui n’existe pas', () => {
      const v = { ...reaper(), closing: { fr: 'À lire : /fr/guide/page/page-fantome/' } };
      expect(errors(withVarieties(v))).toMatch(/lien interne cassé « \/fr\/guide\/page\/page-fantome » dans closing/);
      const good = { ...reaper(), closing: { fr: 'À lire : /fr/varietes/carolina-reaper/ et /fr/glossaire/' } };
      expect(errors(withVarieties(good))).toBe('');
    });
    it('signale un nom de mois, sauf dans une justification de note', () => {
      const v = { ...reaper(), closing: { fr: 'On sème en février dans le nord.' } };
      expect(warnings(withVarieties(v))).toMatch(/« février » dans closing — le contenu ne nomme jamais un mois/);
      expect(errors(withVarieties(v))).toBe('');
      // Les `why` sont produits par les scripts d'axes depuis les sources : ils peuvent dater.
      const cited = { ...reaper(), scores: { ...reaper().scores, taste: { ...reaper().scores!.taste!, why: { fr: 'Publié en mars 2013' } } } };
      expect(warnings(withVarieties(cited))).not.toMatch(/ne nomme jamais un mois/);
    });
    it('compte la couverture anglaise sans faire échouer le gate', () => {
      const withEnglish = { ...fixture('variety-specialty'), id: 'avec-anglais', name: { fr: 'Avec', en: 'With' } };
      const without = { ...fixture('variety-specialty'), id: 'sans-anglais', name: { fr: 'Sans' } };
      const r = validateContent(withVarieties(withEnglish, without), ok);
      expect(r.errors).toEqual([]);
      expect(r.coverage.texts).toBeGreaterThan(0);
      expect(r.coverage.withoutEnglish).toBeLessThanOrEqual(r.coverage.texts);
      expect(r.warnings.join('\n')).toMatch(/sans-anglais : name sans anglais — la page anglaise servira le français/);
      expect(r.warnings.join('\n')).not.toMatch(/avec-anglais : name sans anglais/);
    });
  });

  /**
   * Décision du propriétaire, 2026-09-23 : estimer est permis, cacher ne l'est pas. Toute valeur
   * est sourcée, estimée **et marquée** (« estimated », « basis », « why »), ou absente.
   */
  describe('les trois états d’une valeur', () => {
    const raw = (): Record<string, unknown> =>
      JSON.parse(readFileSync(new URL('fixtures/variety-specialty.json', import.meta.url), 'utf8')) as Record<string, unknown>;
    const issues = (v: unknown): string => {
      const r = varietySchema.safeParse(v);
      return r.success ? '' : r.error.issues.map((i) => `${i.path.join('.')} — ${i.message}`).join('\n');
    };

    it('refuse une valeur estimée qui ne dit ni sur quoi elle s’appuie, ni pourquoi', () => {
      const v = raw();
      (v['traits'] as Record<string, unknown>)['lightNeed'] = { level: 'high', estimated: true };
      const message = issues(v);
      expect(message).toMatch(/traits\.lightNeed\.basis — valeur estimée/);
      expect(message).toMatch(/traits\.lightNeed\.why — valeur estimée/);
      // Une estimation complète passe : c'est le marquage qui est exigé, pas l'abstention.
      (v['traits'] as Record<string, unknown>)['lightNeed'] = {
        level: 'high', estimated: true, basis: 'species', why: { fr: 'estimé d’après l’espèce' },
      };
      expect(issues(v)).toBe('');
    });

    it('refuse un SHU estimé qui ne dit pas d’où vient l’estimation', () => {
      const v = raw();
      (v['chili'] as Record<string, unknown>)['scovilleShu'] = { range: [1000, 5000], basis: 'estimated' };
      expect(issues(v)).toMatch(/why — scovilleShu estimé/);
    });

    it('avertit d’une valeur sans provenance, se tait quand une source la cite ou qu’elle est marquée', () => {
      const nu = fixture('variety-specialty');
      expect(warnings(withVarieties(nu))).toMatch(/traits\.lightNeed — valeur sans provenance/);

      const source = { ...nu, sources: [{ ...nu.sources[0]!, supports: ['identity', 'traits'] }] };
      expect(warnings(withVarieties(source))).not.toMatch(/traits\.lightNeed — valeur sans provenance/);

      const marque = {
        ...nu,
        traits: { ...nu.traits!, lightNeed: { level: 'high' as const, estimated: true, basis: 'species' as const, why: { fr: 'estimé d’après l’espèce' } } },
      };
      expect(warnings(withVarieties(marque))).not.toMatch(/traits\.lightNeed — valeur sans provenance/);
      // Une valeur absente ne se compte ni ne s'avertit : le troisième état est silencieux.
      const absente = { ...nu, traits: without(nu.traits!, 'lightNeed') };
      expect(warnings(withVarieties(absente))).not.toMatch(/traits\.lightNeed/);
    });

    it('compte les valeurs sourcées, estimées et sans provenance', () => {
      const nu = fixture('variety-specialty');
      const before = validateContent(withVarieties(nu), ok).provenance;
      const marque = {
        ...nu,
        traits: { ...nu.traits!, lightNeed: { level: 'high' as const, estimated: true, basis: 'species' as const, why: { fr: 'estimé d’après l’espèce' } } },
      };
      const after = validateContent(withVarieties(marque), ok).provenance;
      expect(after.estimated).toBe(before.estimated + 1);
      expect(after.unsourced).toBe(before.unsourced - 1);
      expect(after.sourced).toBe(before.sourced);
    });

    it('refuse une note d’axe estimée dont le « why » ne dit pas d’où vient l’estimation', () => {
      const v = reaperCard();
      const taste = v.scores!.taste!;
      const muette = { ...v, scores: { ...v.scores, taste: { ...taste, estimated: true, why: { fr: 'Un bon piment.' } } } };
      expect(errors(withVarieties(muette))).toMatch(/scores\.taste est estimée mais son « why » ne dit pas d'où vient l'estimation/);
      const parlante = { ...v, scores: { ...v.scores, taste: { ...taste, estimated: true, why: { fr: 'estimé d’après rocoto-canario' } } } };
      expect(errors(withVarieties(parlante))).not.toMatch(/ne dit pas d'où vient l'estimation/);
    });

    it('laisse passer une fourchette large, sans en faire une moyenne', () => {
      const v = raw();
      (v['traits'] as Record<string, unknown>)['maturationDays'] = {
        range: [80, 200], from: 'sowing', estimated: true, basis: 'species', why: { fr: 'estimé d’après l’espèce' },
      };
      expect(issues(v)).toBe('');
      const parsed = varietySchema.parse(v);
      expect(parsed.traits?.maturationDays?.range).toEqual([80, 200]);
    });

    it('accepte une fiche sans jours à maturité', () => {
      const v = raw();
      delete (v['traits'] as Record<string, unknown>)['maturationDays'];
      expect(issues(v)).toBe('');
      expect(errors(withVarieties(varietySchema.parse(v)))).toBe('');
    });
  });

  it('lit les dimensions réelles d’un WebP, et se tait sur un format inconnu', () => {
    // Comparé au manifeste plutôt qu'à des nombres écrits ici : le jour où une meilleure photo
    // remplace celle-ci, le test suit le contenu au lieu de le contredire.
    const entry = loadContent().images.find((i) => i.path.endsWith('hero.webp'))!;
    const file = readFileSync(new URL(`../../../apps/web/public/images/varieties/${entry.path}`, import.meta.url));
    expect(webpSize(file)).toEqual({ width: entry.width, height: entry.height });
    expect(webpSize(Buffer.from('pas une image du tout, mais assez longue'))).toBeUndefined();
  });

  describe('pages en écrans (spec guide en écrans, § 4)', () => {
    const screen = (i: number, over: Record<string, unknown> = {}) => ({
      id: `ecran-${i}`, title: { fr: 'Pose la graine' }, text: { fr: 'Une graine par godet, à plat sur le terreau.' }, ...over,
    });
    const page = (over: Record<string, unknown> = {}): Page => pageSchema.parse({
      id: 'essai', domain: 'essai', title: { fr: 'Essai' }, level: 1, status: 'published',
      summary: { fr: 'Tu sauras semer une graine.' }, screens: [screen(1), screen(2), screen(3)], ...over,
    });
    const inPath = (p: Page): Content => content({ pages: [p], images: [{ path: 'guide/cover.webp', alt: { fr: 'Photo' }, author: 'Essai', license: 'CC0', sourceUrl: 'https://exemple.org/cover', width: 100, height: 100 }], paths: [{ id: 'parcours', title: { fr: 'P' }, intro: { fr: 'P.' }, group: 'start' as const, order: 0, image: 'guide/cover.webp', kind: 'curated', pages: [p.id] }] });

    it('accepte une page de parcours en écrans bien formée, et une page sans écrans', () => {
      expect(errors(inPath(page()))).toBe('');
      expect(errors(withPages(page({ screens: [], body: [{ kind: 'text', text: { fr: 'Un paragraphe.' } }] })))).toBe('');
    });
    it('accepte les étapes communes et valide chaque sélection dans son ordre', () => {
      const c = inPath(page({ screens: Array.from({ length: 10 }, (_, n) => screen(n)) }));
      const path = c.paths[0]!;
      path.excerpts = { essai: ['ecran-0', 'ecran-3', 'ecran-9'] };
      c.paths.push({ ...path, id: 'autre' });
      expect(errors(c)).toBe('');
      expect(warnings(c)).not.toContain('appartient déjà');
      path.excerpts = { essai: ['ecran-3', 'ecran-0', 'ecran-9'] };
      expect(errors(c)).toContain('extrait invalide');
      path.pages.push('essai');
      expect(errors(c)).toContain('étape en double');
    });
    it('refuse un summary qui est une consigne de rédaction', () => {
      expect(errors(withPages(page({ summary: { fr: 'Explique comment semer. Forme attendue : étapes.' } })))).toMatch(/summary.*consigne.*brief/);
    });
    it('refuse un summary de plus d’une phrase ou de plus de 20 mots', () => {
      expect(errors(withPages(page({ summary: { fr: 'Tu sauras semer. Tu sauras arroser.' } })))).toMatch(/summary.*une phrase/);
      expect(errors(withPages(page({ summary: { fr: 'Tu sauras semer une graine de piment dans un petit godet de terreau fin posé au chaud près de la fenêtre de la cuisine.' } })))).toMatch(/summary.*20 mots/);
    });
    it('borne un écran : titre, texte, bloc', () => {
      expect(errors(withPages(page({ screens: [screen(1, { title: { fr: 'Un titre beaucoup trop long pour un écran' } }), screen(2), screen(3)] })))).toMatch(/ecran-1.*titre.*6 mots/);
      expect(errors(withPages(page({ screens: [screen(1, { text: { fr: 'Une. Deux. Trois.' } }), screen(2), screen(3)] })))).toMatch(/ecran-1.*2 phrases/);
      const six = Array.from({ length: 6 }, (_, i) => ({ fr: `Ligne ${i}` }));
      expect(errors(withPages(page({ screens: [screen(1, { block: { kind: 'stepFlow', items: six } }), screen(2), screen(3)] })))).toMatch(/ecran-1.*5 lignes/);
    });
    it('refuse une phrase de plus de 24 mots dans une page publiée, et accepte 24 mots', () => {
      const mots = (n: number) => Array.from({ length: n }, () => 'mot').join(' ') + '.';
      expect(errors(withPages(page({ screens: [screen(1, { text: { fr: mots(24) } }), screen(2), screen(3)] })))).toBe('');
      expect(errors(withPages(page({ screens: [screen(1, { text: { fr: mots(25) } }), screen(2), screen(3)] })))).toMatch(/essai.*ecran-1.*phrase de 25 mots, 24 mots au plus/);
      expect(errors(withPages(page({ status: 'planned', screens: [screen(1, { text: { fr: mots(25) } }), screen(2), screen(3)] })))).toBe('');
    });
    it('un titre cité entre guillemets français ne termine pas la phrase', () => {
      const text = (fr: string) => errors(withPages(page({ screens: [screen(1, { text: { fr } }), screen(2), screen(3)] })));
      // Une seule phrase : le « ? » du titre cité n'est pas une fin de phrase.
      expect(text('Lis la page « Vert ou mûr ? » avant de cueillir.')).toBe('');
      // Deux phrases dont une avec titre cité : 2 au plus, accepté ; une troisième est refusée.
      expect(text('Lis « Vert ou mûr ? » avant de cueillir. Puis note la couleur.')).toBe('');
      expect(text('Lis « Vert ou mûr ? » avant de cueillir. Puis note la couleur. Enfin cueille.')).toMatch(/ecran-1.*3 phrases/);
      // Deux vraies phrases comptent toujours pour deux, trois pour trois.
      expect(text('Une. Deux.')).toBe('');
      expect(text('Une. Deux. Trois.')).toMatch(/ecran-1.*3 phrases/);
      // Les mots d'une phrase avec titre cité restent comptés d'un seul tenant : 25 mots échouent toujours.
      const long = 'Lis « Vert ou mûr ? » ' + Array.from({ length: 18 }, () => 'mot').join(' ') + '.';
      expect(text(long)).toMatch(/phrase de 25 mots, 24 mots au plus/);
    });
    it('une page publiée d’un parcours a 3 à 8 écrans ; hors parcours, pas de minimum', () => {
      expect(errors(inPath(page({ screens: [screen(1), screen(2)] })))).toMatch(/3 à 8 écrans/);
      expect(errors(inPath(page({ screens: Array.from({ length: 9 }, (_, i) => screen(i)) })))).toMatch(/3 à 8 écrans/);
    });
    it('refuse deux écrans du même id et une image absente du manifeste', () => {
      expect(errors(withPages(page({ screens: [screen(1), screen(1), screen(3)] })))).toMatch(/ecran-1.*deux fois/);
      expect(errors(withPages(page({ screens: [screen(1, { image: 'guide/essai/absente.webp' }), screen(2), screen(3)] })))).toMatch(/ecran-1.*image.*manifeste/);
    });
    it('vérifie chaque photo du comparatif et refuse le cumul avec une image seule', () => {
      const comparison = [
        { image: 'guide/essai/premiere.webp', label: { fr: 'Tache au bout' } },
        { image: 'guide/essai/seconde.webp', label: { fr: 'Tache sur le côté' } },
      ];
      const p = page({ screens: [screen(1, { comparison }), screen(2), screen(3)] });
      expect(errors(withPages(p))).toContain('photo de comparaison guide/essai/premiere.webp absente du manifeste');
      expect(errors(withPages(p))).toContain('photo de comparaison guide/essai/seconde.webp absente du manifeste');
      expect(() => page({ screens: [screen(1, { comparison, image: comparison[0]!.image })] })).toThrow(/remplace l’image seule/);
    });
  });
});
