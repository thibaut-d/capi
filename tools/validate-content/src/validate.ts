// Les règles de docs/content/variety-card-structure.md § 4.1 que le schéma Zod ne peut pas porter :
// elles croisent une fiche avec les référentiels (semenciers, fichiers de scores, obtenteurs), le
// manifeste d'images et les autres fiches. Fonction pure : le CLI lui passe le contenu chargé.
import type { Content, Crop, Variety } from '@capi/content';
import { aromaTag, shapeTag, species } from '@capi/content/schemas';
import { SCORE_FILES, type Refs, type ScoredAxis } from '@capi/content/node';

export type ValidateOptions = { imageExists: (path: string) => boolean; refs: Pick<Refs, 'breeders' | 'suppliers' | 'scores'> };

/**
 * Le niveau de § 0.2, recalculé : on compte les fournisseurs dont le **type du référentiel** est
 * compté par la culture (jamais une place de marché), dédoublonnés par `groupId` (deux enseignes
 * d'un même groupe comptent une fois), `plantsOnly` compris — vendu en plants seulement reste
 * disponible. Un seul fournisseur au catalogue irrégulier donne « rare » ; **aucun fournisseur
 * comptable** (rien que des places de marché, qui ne sont jamais des fournisseurs) donne « rare »
 * aussi — la fiche n'a alors aucune source commerciale et le validateur le signale.
 */
/** Les fournisseurs d'une fiche qui comptent dans le niveau : type du référentiel retenu par la culture. */
export function countableSuppliers(v: Variety, crop: Crop, suppliers: Refs['suppliers']): NonNullable<Variety['market']>['suppliers'] {
  const byId = new Map(suppliers.map((s) => [s.id, s]));
  return (v.market?.suppliers ?? []).filter((s) => {
    const ref = byId.get(s.id);
    return ref !== undefined && (crop.tierRule.countTypes as readonly string[]).includes(ref.type);
  });
}

export function computeTier(v: Variety, crop: Crop, suppliers: Refs['suppliers']): 'common' | 'specialty' | 'rare' | undefined {
  if (!v.market) return undefined;
  const byId = new Map(suppliers.map((s) => [s.id, s]));
  const counted = countableSuppliers(v, crop, suppliers);
  // Un groupe = une enseigne, ou plusieurs enseignes qui partagent un `groupId` : on garde la liste
  // de ses membres, parce que la disponibilité se lit sur les enseignes, jamais sur la clé de groupe.
  const groups = new Map<string, Refs['suppliers']>();
  for (const s of counted) {
    const ref = byId.get(s.id);
    if (!ref) continue;
    const key = ref.groupId ?? ref.id;
    groups.set(key, [...(groups.get(key) ?? []), ref]);
  }
  const bestsellerProducers = counted.filter((s) => s.bestsellerRank !== undefined && byId.get(s.id)?.type === 'producer').length;
  // Rien de comptable : aucune source commerciale ouverte. On ne remonte jamais une fiche à
  // « spécialité » sur des places de marché, qui ne sont jamais des fournisseurs (§ 0.2).
  if (groups.size === 0) return 'rare';
  if (groups.size >= crop.tierRule.commonMinSuppliers || bestsellerProducers >= crop.tierRule.commonMinBestsellerProducers) return 'common';
  const only = [...groups.values()][0];
  // Un seul groupe dont aucune enseigne n'a de catalogue régulier : « rare » (§ 4.1).
  if (groups.size === 1 && only !== undefined && only.every((s) => s.availability === 'irregular')) return 'rare';
  return 'specialty';
}

/**
 * Le libellé nu d'une note : les scripts d'axes ornent le libellé fermé de l'axe d'un « ~ » (note
 * dérivée de l'espèce), d'un « (annoncé) » (chiffre vendeur seul) ou d'un « Estimé — » (note héritée
 * d'un parent). On retire ces ornements avant de comparer à la liste fermée de `crops/<crop>.json`.
 */
export function baseLabel(label: string): string {
  return label.replace(/^Estimé — /, '').replace(/ \(annoncé\)$/, '').replace(/ ~$/, '').trim();
}

/** La force est la tranche de `chili.scovilleShu` par `heatScale`, sur la **borne basse** (§ 4.1). */
export function heatFromShu(crop: Crop, minShu: number): { score: number; label: string } | undefined {
  const steps = [...crop.heatScale].sort((a, b) => a.minShu - b.minShu).filter((s) => minShu >= s.minShu);
  const step = steps[steps.length - 1];
  return step ? { score: step.score, label: step.label.fr } : undefined;
}

export function validateContent(c: Content, opts: ValidateOptions): { errors: string[]; warnings: string[] } {
  const errors: string[] = []; const warnings: string[] = [];
  const pageIds = new Set(c.pages.map((p) => p.id)); const varietyIds = new Set(c.varieties.map((v) => v.id));
  const breederIds = new Set(opts.refs.breeders.map((b) => b.id));
  const supplierIds = new Set(opts.refs.suppliers.map((s) => s.id));
  const manifest = new Map(c.images.map((i) => [i.path, i]));
  // Deux entrées pour la même image : laquelle porte l'auteur et la licence ? On refuse.
  const seen = new Set<string>();
  for (const i of c.images) {
    if (seen.has(i.path)) errors.push(`images.json : chemin ${i.path} en double`);
    seen.add(i.path);
    // Le schéma exige les champs ; ici on refuse une attribution vide (§ 4.1, pastille CC à l'écran).
    if (!i.author.trim()) errors.push(`images.json : ${i.path} sans auteur`);
  }
  for (const p of c.paths) for (const id of p.pages) if (!pageIds.has(id)) errors.push(`parcours ${p.id} : page ${id} introuvable`);

  // Les énumérations redites dans la définition de la culture doivent être celles du code (§ 4.2).
  for (const crop of c.crops) {
    if (!crop.enums) continue;
    const declared: [string, string[], readonly string[]][] = [
      ['aromaTag', crop.enums.aromaTag, aromaTag.options], ['shapeTag', crop.enums.shapeTag, shapeTag.options], ['species', crop.enums.species, species.options],
    ];
    for (const [name, listed, known] of declared) {
      if (listed.join(',') !== known.join(',')) errors.push(`culture ${crop.id} : enums.${name} diffère de schemas/enums.ts`);
    }
  }

  const families = new Map<string, string[]>();
  for (const v of c.varieties) {
    const crop = c.crops.find((cr) => cr.id === v.crop);
    if (!crop) { errors.push(`variété ${v.id} : culture ${v.crop} inconnue`); continue; }
    for (const r of v.related) if (!varietyIds.has(r)) warnings.push(`variété ${v.id} : related ${r} sans fiche (accepté tant que le catalogue est incomplet)`);
    // Le lieu de sélection renvoie au référentiel refs/breeders-geography.json : un id inconnu n'est
    // qu'un avertissement, la fiche reste publiable avec « non documenté ».
    const breederId = v.identity.selectedAt?.breederId;
    if (breederId !== undefined && !breederIds.has(breederId)) warnings.push(`variété ${v.id} : selectedAt.breederId ${breederId} absent de refs/breeders-geography.json`);
    for (const [slot, path] of Object.entries(v.images ?? {})) {
      if (!path) continue;
      if (!manifest.has(path)) errors.push(`variété ${v.id} : image ${slot} ${path} sans entrée de manifeste`);
      else if (!opts.imageExists(path)) errors.push(`variété ${v.id} : image ${path} sans fichier`);
    }
    for (const f of v.forms) if (f.image && !manifest.has(f.image)) errors.push(`variété ${v.id} : vignette de forme ${f.image} sans entrée de manifeste`);
    // Les formes citent des semenciers du référentiel même quand la fiche n'a pas de bloc `market`.
    for (const f of v.forms) for (const s of f.suppliers) if (!supplierIds.has(s)) errors.push(`variété ${v.id} : forme « ${f.name} » — fournisseur ${s} absent de refs/suppliers.json`);

    // § 4.1 — bornes de lisibilité (la charte : 3 à 5 informations par section).
    if (v.highlights.length < 1 || v.highlights.length > 2) errors.push(`variété ${v.id} : highlights = 1 ou 2 (${v.highlights.length})`);
    for (const [k, list] of [['strengths', v.strengths], ['weaknesses', v.weaknesses], ['tips', v.tips ?? []]] as const) {
      if (list.length > 0 && (list.length < 3 || list.length > 5)) errors.push(`variété ${v.id} : ${k} = 3 à 5 quand la section existe (${list.length})`);
    }
    const dup = (xs: string[]) => xs.find((x, i) => xs.indexOf(x) !== i);
    const alias = dup(v.aliases.map((a) => a.toLowerCase()));
    if (alias) errors.push(`variété ${v.id} : alias ${alias} en double`);
    const form = dup(v.forms.map((f) => f.name.toLowerCase()));
    if (form) errors.push(`variété ${v.id} : forme ${form} en double`);

    // § 4.1 — une fiche « information seulement » ne dit que ce qu'on sait.
    if (v.kind === 'infoOnly') {
      if (!v.unavailable) errors.push(`variété ${v.id} : fiche infoOnly sans bloc unavailable`);
      if (v.scores) errors.push(`variété ${v.id} : fiche infoOnly avec des notes`);
      if (v.tips) errors.push(`variété ${v.id} : fiche infoOnly avec des conseils`);
      if (v.market?.suppliers.length) errors.push(`variété ${v.id} : fiche infoOnly avec des fournisseurs`);
    }

    // § 0.3 — exactement un `parent` par famille de lignée.
    if (v.lineage) {
      const list = families.get(v.lineage.family) ?? [];
      if (v.lineage.role === 'parent') list.push(v.id);
      families.set(v.lineage.family, list);
      if (v.lineage.role === 'variant' && !v.lineage.differs) errors.push(`variété ${v.id} : lignée variant sans « differs »`);
    }

    // § 4.6 — le marché : fournisseurs du référentiel, obtenteur nommé, niveau recalculé.
    if (v.market) {
      if (v.market.proprietary && !v.market.breeder) errors.push(`variété ${v.id} : market.proprietary sans market.breeder`);
      const breederSupplier = v.market.breeder?.supplierId;
      if (breederSupplier !== undefined && !supplierIds.has(breederSupplier)) errors.push(`variété ${v.id} : market.breeder.supplierId ${breederSupplier} absent de refs/suppliers.json`);
      for (const s of v.market.suppliers) if (!supplierIds.has(s.id)) errors.push(`variété ${v.id} : fournisseur ${s.id} absent de refs/suppliers.json`);
      const tier = computeTier(v, crop, opts.refs.suppliers);
      if (tier && tier !== v.market.tier) errors.push(`variété ${v.id} : market.tier « ${v.market.tier} » alors que les fournisseurs donnent « ${tier} »`);
      // Des places de marché ne sont jamais des fournisseurs (§ 0.2) : sans le moindre semencier
      // comptable, la fiche est « rare » et ne tient pas la promesse du § 4.6.
      if (v.kind === 'variety' && countableSuppliers(v, crop, opts.refs.suppliers).length === 0) {
        warnings.push(`variété ${v.id} : aucune source commerciale ouverte (aucun semencier comptable) — fiche à ne pas publier telle quelle`);
      }
    }

    // § 3.1 — les notes sont recopiées du fichier de scores de l'axe, jamais rédigées.
    for (const [axis, file] of Object.entries(SCORE_FILES) as [ScoredAxis, string][]) {
      const onCard = v.scores?.[axis];
      const row = opts.refs.scores[axis].scores.find((s) => s.cultivarId === v.id);
      const where = `variété ${v.id} : scores.${axis}`;
      if (!row || row.score === null || row.label === null) {
        if (onCard) errors.push(`${where} absent de refs/scores/${file}.json (« non noté » : la note sort de la fiche)`);
        continue;
      }
      if (!onCard) { warnings.push(`${where} manque alors que refs/scores/${file}.json le donne (${row.score})`); continue; }
      const diff: string[] = [];
      if (onCard.score !== row.score) diff.push(`score ${onCard.score} ≠ ${row.score}`);
      if (onCard.label.fr !== row.label) diff.push(`label « ${onCard.label.fr} » ≠ « ${row.label} »`);
      if ((onCard.why?.fr ?? null) !== row.why) diff.push('why');
      if ((onCard.grade ?? null) !== row.grade) diff.push(`grade ${onCard.grade ?? '—'} ≠ ${row.grade}`);
      if ((onCard.caveat?.fr ?? null) !== row.caveat) diff.push('caveat');
      if ((onCard.estimated ?? false) !== row.estimated) diff.push('estimated');
      if (diff.length) errors.push(`${where} diffère de refs/scores/${file}.json : ${diff.join(', ')}`);
    }
    // La force n'a pas de fichier de preuves : c'est la tranche de SHU par heatScale (§ 4.1).
    const shu = v.chili?.scovilleShu;
    const heat = v.scores?.heat;
    if (heat && shu) {
      const expected = heatFromShu(crop, shu.range[0]);
      if (expected && (heat.score !== expected.score || heat.label.fr !== expected.label)) {
        errors.push(`variété ${v.id} : scores.heat « ${heat.score} ${heat.label.fr} » alors que ${shu.range[0]} SHU donne « ${expected.score} ${expected.label} »`);
      }
    } else if (heat && !shu) errors.push(`variété ${v.id} : scores.heat sans chili.scovilleShu`);

    // § 3.1 — le libellé d'une note appartient à la liste fermée de son axe, aux ornements près.
    for (const [key, s] of Object.entries(v.scores ?? {})) {
      if (!s) continue;
      const axis = crop.axes.find((a) => a.key === key);
      if (!axis) { errors.push(`variété ${v.id} : scores.${key} — axe inconnu de la culture ${crop.id}`); continue; }
      const closed = axis.labels.map((l) => l.fr);
      if (!closed.includes(baseLabel(s.label.fr))) {
        errors.push(`variété ${v.id} : scores.${key} — libellé « ${s.label.fr} » hors de la liste fermée de l'axe (${closed.join(', ')})`);
      }
    }
  }
  for (const [family, parents] of families) {
    if (parents.length !== 1) errors.push(`lignée ${family} : ${parents.length} fiche(s) « parent » (il en faut exactement une)`);
  }
  for (const g of c.glossary) for (const r of g.related) if (!varietyIds.has(r) && !pageIds.has(r)) warnings.push(`glossaire ${g.id} : related ${r} inconnu`);
  return { errors, warnings };
}
