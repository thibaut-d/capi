// Les règles de docs/content/variety-card-structure.md § 4.1 que le schéma Zod ne peut pas porter :
// elles croisent une fiche avec les référentiels (semenciers, fichiers de scores, obtenteurs), le
// manifeste d'images et les autres fiches. Fonction pure : le CLI lui passe le contenu chargé.
//
// Règle de rédaction des messages : **ce qui est attendu, où, et un exemple**. Un message qui ne dit
// pas la valeur reçue et la valeur attendue bloque un agent de rédaction modeste (audit du
// 2026-09-22, § 2.6). Une erreur = la page ou la fiche est fausse à l'écran ; un avertissement = la
// fiche est publiable, mais plus pauvre qu'elle ne pourrait l'être.
import type { Content, Crop, LocalizedText, Page, Variety } from '@capi/content';
import { CHAPTER_ROUTE_KEYS, aromaTag, shapeTag, species } from '@capi/content/schemas';
import { withoutQuotes } from '@capi/domain';
import { SCORE_FILES, type Refs, type ScoredAxis } from '@capi/content/node';

export type ImageSize = { width: number; height: number };
export type ValidateOptions = {
  imageExists: (path: string) => boolean;
  /** Le fichier d'une chose ou d'un organisme, sous `packages/content/images/` : absent = pas de contrôle (tests). */
  guideImageExists?: (path: string) => boolean;
  /** Dimensions réelles du fichier, quand l'outil sait les lire : sert à rattraper un manifeste faux (CLS). */
  imageSize?: (path: string) => ImageSize | undefined;
  refs: Pick<Refs, 'breeders' | 'suppliers' | 'scores'>;
};

/** Couverture i18n du contenu (décision du 2026-09-22) : un compte, jamais une porte fermée. */
export type Coverage = { texts: number; withoutEnglish: number };
/**
 * L'état des valeurs des fiches (décision du propriétaire, 2026-09-23) : sourcée, estimée et
 * marquée, ou sans provenance. Un compte, pas une porte : il dit au rédacteur où en est le
 * catalogue.
 */
export type Provenance = { sourced: number; estimated: number; unsourced: number };
export type ValidateResult = { errors: string[]; warnings: string[]; coverage: Coverage; provenance: Provenance };

/**
 * Les valeurs d'une fiche dont on suit la provenance : celles qui s'affichent comme un chiffre ou
 * un niveau, et qu'un lecteur prendrait pour un fait. Le chemin est celui qu'on écrit dans
 * `sources[].supports`.
 */
const TRAIT_KEYS = [
  'lightNeed', 'coldTolerance', 'frostTolerance', 'heatTolerance', 'shortSeason', 'maturationDays',
  'flowerDays', 'rootVolume', 'potMinL', 'potRecommendedL', 'pruningTolerance', 'droughtTolerance',
  'waterloggingTolerance', 'lowFertilityTolerance', 'saltTolerance', 'lateSeason', 'diseaseResistance', 'perennial',
] as const;

/** Les valeurs présentes sur une fiche, avec leur chemin et leur marquage d'estimation. */
export function provenanceValues(v: Variety): { path: string; estimated: boolean }[] {
  const out: { path: string; estimated: boolean }[] = [];
  const add = (path: string, value: { estimated?: boolean | undefined } | undefined) => {
    if (value) out.push({ path, estimated: value.estimated === true });
  };
  add('plant.heightCm', v.plant?.heightCm);
  add('plant.widthCm', v.plant?.widthCm);
  add('fruit.sizeCm', v.fruit?.sizeCm);
  // `scovilleShu` porte sa provenance dans `basis` : « estimated » est une estimation marquée.
  if (v.chili?.scovilleShu) out.push({ path: 'chili.scovilleShu', estimated: v.chili.scovilleShu.basis === 'estimated' });
  const traits = v.traits as Record<string, { estimated?: boolean | undefined } | undefined> | undefined;
  for (const key of TRAIT_KEYS) add(`traits.${key}`, traits?.[key]);
  return out;
}

/** Une source soutient un chemin quand elle cite ce chemin, un de ses parents ou un de ses enfants. */
export const supportsPath = (supports: readonly string[], path: string): boolean =>
  supports.some((s) => s === path || path.startsWith(`${s}.`) || s.startsWith(`${path}.`));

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

// — Parcours des textes localisés : couverture i18n, liens internes, noms de mois —

const LANG_KEYS = new Set(['fr', 'en', 'de', 'es', 'it']);
/** Un `{ fr, en?… }` et rien d'autre : un enregistrement dont les clés sortent des langues n'en est pas un. */
export function isLocalized(v: unknown): v is LocalizedText {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
  const keys = Object.keys(v as object);
  return typeof (v as Record<string, unknown>)['fr'] === 'string' && keys.length > 0 && keys.every((k) => LANG_KEYS.has(k));
}

export type FoundText = { path: string; text: LocalizedText };
/** Tous les textes localisés d'une valeur, avec le chemin où les retrouver (« scores.taste.why »). */
export function localizedTexts(value: unknown, path = ''): FoundText[] {
  if (isLocalized(value)) return [{ path: path || '(racine)', text: value }];
  if (Array.isArray(value)) return value.flatMap((x, i) => localizedTexts(x, `${path}.${i}`));
  if (value && typeof value === 'object') {
    return Object.entries(value as Record<string, unknown>).flatMap(([k, x]) => localizedTexts(x, path ? `${path}.${k}` : k));
  }
  return [];
}

/**
 * Les mois nommés (AGENTS.md § 4 : le contenu ne nomme jamais un mois — une date de semis n'a pas
 * le même sens à Lille et à Séville). En français la casse est libre ; en anglais on n'accepte que
 * la majuscule, sinon « may » (le modal) et « march » (marcher) déclencheraient à chaque phrase.
 */
const MONTHS_FR = /\b(janvier|février|fevrier|mars|avril|mai|juin|juillet|août|aout|septembre|octobre|novembre|décembre|decembre)\b/i;
const MONTHS_EN = /\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/;
/** Seulement `fr` et `en`, les deux langues du site : « mai » est un mot courant dans d'autres langues. */
export function monthIn(text: LocalizedText): string | undefined {
  return MONTHS_FR.exec(text.fr)?.[0] ?? (text.en === undefined ? undefined : MONTHS_EN.exec(text.en)?.[0]);
}

/**
 * Les chemins internes cités dans un texte : `/fr/…`, `/en/…`, barre finale retirée. Le regard
 * arrière écarte les URL externes (`https://exemple.org/fr/article`), qui ne nous regardent pas.
 */
const LINK = /(?<![\w.:-])\/(?:fr|en)\/[A-Za-z0-9\-_/]*/g;
export function internalLinks(text: LocalizedText): string[] {
  const found = new Set<string>();
  for (const value of Object.values(text)) {
    if (typeof value !== 'string') continue;
    for (const m of value.matchAll(LINK)) found.add(m[0].replace(/\/+$/, ''));
  }
  return [...found];
}

/** Toutes les routes que le site construit vraiment : c'est la cible d'un lien interne. */
export function knownRoutes(c: Content): Set<string> {
  const routes = new Set<string>();
  for (const lang of ['fr', 'en']) {
    for (const r of ['', '/varietes', '/recherche', '/glossaire', '/guide', '/guide/mon-plant-a-un-probleme']) routes.add(`/${lang}${r}`);
    for (const v of c.varieties) routes.add(`/${lang}/varietes/${v.id}`);
    for (const p of c.paths) routes.add(`/${lang}/guide/${p.id}`);
    for (const p of c.pages) routes.add(`/${lang}/guide/page/${p.id}`);
    for (const ch of c.chapters) if (ch.sections.length > 0) routes.add(`/${lang}/guide/chapitre/${ch.id}`);
  }
  return routes;
}

const wordCount = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const QUOTE_MASK: Record<string, string> = { '.': '', '!': '', '?': '', '…': '' };
const QUOTE_UNMASK = Object.fromEntries(Object.entries(QUOTE_MASK).map(([k, v]) => [v, k]));
/** Rend muette la ponctuation finale à l'intérieur de « … » : un titre cité (« Vert ou mûr ? ») ne termine pas la phrase. */
const maskQuoted = (s: string) => s.replace(/«[^»]*»/g, (q) => q.replace(/[.!?…]/g, (c) => QUOTE_MASK[c]!));
const unmaskQuoted = (s: string) => s.replace(/[-]/g, (c) => QUOTE_UNMASK[c]!);
/** Les phrases d'un texte : coupe après . ! ? suivis d'une espace, sauf dans des guillemets français. */
export const splitSentences = (s: string): string[] => maskQuoted(s).split(/(?<=[.!?])\s+/).map(unmaskQuoted);
/** Fins de phrase : . ! ? … suivis d'une espace ou de la fin (« 0,5 cm » et « 25 °C » n'en sont pas), hors guillemets français. */
const sentenceCount = (s: string) => Math.max(1, (maskQuoted(s.trim()).match(/[.!?…](?=\s|$)/g) ?? []).length);
export { sentenceCount };
/** Une phrase d'écran publiée reste lisible par un lecteur dyslexique : 24 mots au plus. */
const MAX_SENTENCE_WORDS = 24;
/** Mots d'une consigne de rédaction : ils n'ont rien à faire dans un texte public. */
const BRIEF_MARKERS = /forme attendue|message principal|^explique\b|^recommande\b|^indique\b|^liste ce/i;

/**
 * Les pages en écrans (spec « guide en écrans », § 3-4) : une consigne interne ne s'affiche jamais,
 * `summary` tient en une phrase, chaque écran reste lisible par un lecteur dyslexique. Les messages
 * disent quoi raccourcir.
 */
export function screenPageErrors(p: Page, inPath: boolean, manifest: Map<string, unknown>): string[] {
  const out: string[] = [];
  const where = `page ${p.id}`;
  const summary = p.summary.fr;
  if (BRIEF_MARKERS.test(summary)) {
    out.push(`${where} : summary est une consigne de rédaction — déplace-la dans « brief » (jamais affiché) et écris une phrase publique « Tu sauras… »`);
  } else {
    if (sentenceCount(summary) > 1) out.push(`${where} : summary tient en une phrase (il en a ${sentenceCount(summary)}) — c'est la ligne « tu sauras… » sous le titre`);
    if (wordCount(summary) > 20) out.push(`${where} : summary fait ${wordCount(summary)} mots, 20 mots au plus — garde ce que le lecteur saura faire`);
  }
  const seen = new Set<string>();
  for (const s of p.screens) {
    const at = `${where}, écran ${s.id}`;
    if (seen.has(s.id)) out.push(`${at} : id utilisé deux fois — chaque écran a son id`);
    seen.add(s.id);
    if (wordCount(s.title.fr) > 6) out.push(`${at} : titre de ${wordCount(s.title.fr)} mots, 6 mots au plus — « Pose la graine à plat »`);
    if (sentenceCount(s.text.fr) > 2) out.push(`${at} : texte de ${sentenceCount(s.text.fr)} phrases, 2 phrases au plus — le détail va dans « details »`);
    if (wordCount(s.text.fr) > 45) out.push(`${at} : texte de ${wordCount(s.text.fr)} mots, 45 mots au plus — le détail va dans « details »`);
    if (p.status === 'published') {
      for (const sentence of splitSentences(s.text.fr)) {
        if (wordCount(sentence) > MAX_SENTENCE_WORDS) {
          out.push(`${at} : phrase de ${wordCount(sentence)} mots, ${MAX_SENTENCE_WORDS} mots au plus — coupe-la ou déplace le détail dans « details » : « ${sentence.slice(0, 50)}… »`);
        }
      }
    }
    if (s.block) {
      const lines = blockTexts(s.block).length;
      if (lines === 0) out.push(`${at} : bloc « ${s.block.kind} » vide — retire-le ou remplis-le`);
      if (lines > 5 && s.block.kind !== 'lookalikes') out.push(`${at} : bloc de ${lines} lignes, 5 lignes au plus — coupe l'écran en deux`);
    }
    if (s.image && !manifest.has(s.image)) out.push(`${at} : image ${s.image} absente du manifeste — ajoute son entrée à packages/content/images.json, ou retire « image » (l'écran montre alors le picto et le chiffre)`);
    for (const item of s.comparison ?? []) {
      if (!manifest.has(item.image)) out.push(`${at} : photo de comparaison ${item.image} absente du manifeste — ajoute son entrée à packages/content/images.json`);
    }
  }
  if (inPath && p.status === 'published' && p.screens.length > 0 && (p.screens.length < 3 || p.screens.length > 8)) {
    out.push(`${where} : ${p.screens.length} écrans — une page de parcours a 3 à 8 écrans (une idée par écran)`);
  }
  return out;
}

/** Ce qu'un bloc de corps de page rend vraiment à l'écran : vide = carte vide en production. */
export function blockTexts(block: Page['body'][number]): LocalizedText[] {
  switch (block.kind) {
    case 'keyPoints':
    case 'infoRow':
    case 'stepFlow':
      return block.items;
    case 'doDont':
      return [...block.do, ...block.dont];
    case 'callout':
    case 'text':
      return [block.text];
    case 'lookalikes':
      return block.items.map((item) => item.sign);
  }
}

/** Les organismes qu'un bloc `lookalikes` cite et qui n'existent pas : « lookalikes.1 : organism x introuvable… ». */
function lookalikeErrors(block: Page['body'][number], organismIds: Set<string>): string[] {
  if (block.kind !== 'lookalikes') return [];
  return block.items.flatMap((item, i) => organismIds.has(item.organism) ? [] : [
    `lookalikes.${i} : organism ${item.organism} introuvable — attendu le nom d'un fichier de packages/content/organisms/ (sans .json)`,
  ]);
}

export function validateContent(c: Content, opts: ValidateOptions): ValidateResult {
  const errors: string[] = []; const warnings: string[] = [];
  const provenance: Provenance = { sourced: 0, estimated: 0, unsourced: 0 };
  const pageIds = new Set(c.pages.map((p) => p.id)); const varietyIds = new Set(c.varieties.map((v) => v.id));
  const familyIds = new Set<string>();
  for (const f of c.families ?? []) {
    if (familyIds.has(f.id) || varietyIds.has(f.id)) errors.push(`famille ${f.id} : identifiant en double`);
    familyIds.add(f.id);
    for (const member of [...f.members, f.distinction.variety, ...(f.nearby ?? [])]) {
      if (!c.varieties.some(v => v.id === member && v.kind === 'variety')) errors.push(`famille ${f.id} : variété absente ${member}`);
    }
  }
  const glossaryIds = new Set(c.glossary.map((g) => g.id));
  const thingIds = new Set(c.things.map((t) => t.id)); const organismIds = new Set(c.organisms.map((o) => o.id));
  const breederIds = new Set(opts.refs.breeders.map((b) => b.id));
  const supplierIds = new Set(opts.refs.suppliers.map((s) => s.id));
  const manifest = new Map(c.images.map((i) => [i.path, i]));
  const routes = knownRoutes(c);
  // Deux entrées pour la même image : laquelle porte l'auteur et la licence ? On refuse.
  const seen = new Set<string>();
  for (const i of c.images) {
    if (seen.has(i.path)) errors.push(`images.json : chemin ${i.path} en double — une image, une entrée (auteur et licence uniques)`);
    seen.add(i.path);
    // Le schéma exige les champs ; ici on refuse une attribution vide (§ 4.1, pastille CC à l'écran).
    if (!i.author.trim()) errors.push(`images.json : ${i.path} sans auteur — la pastille CC affiche l'auteur, elle ne peut pas être vide`);
    // Les dimensions alimentent width/height des <img> : fausses, elles font sauter la page au chargement.
    const size = opts.imageSize?.(i.path);
    if (size && (size.width !== i.width || size.height !== i.height)) {
      warnings.push(`images.json : ${i.path} déclare ${i.width} × ${i.height} alors que le fichier fait ${size.width} × ${size.height} — écris les dimensions réelles`);
    }
  }
  for (const p of c.paths) {
    const cover = manifest.get(p.image);
    if (!cover || cover.retired) errors.push(`parcours ${p.id} : image ${p.image} absente ou retirée`);
    if (new Set(p.pages).size !== p.pages.length) errors.push(`parcours ${p.id} : étape en double`);
    for (const [pageId, ids] of Object.entries(p.excerpts ?? {})) {
      const page = c.pages.find((x) => x.id === pageId);
      const selected = page?.screens.filter((screen) => ids.includes(screen.id)).map((screen) => screen.id);
      if (!p.pages.includes(pageId) || selected?.join('/') !== ids.join('/') || ids.length < 3 || ids.length > 8) {
        errors.push(`parcours ${p.id} : extrait invalide pour ${pageId} — choisir 3 à 8 écrans existants dans leur ordre de lecture`);
      }
    }
    for (const id of p.pages) {
      if (!pageIds.has(id)) errors.push(`parcours ${p.id} : page ${id} introuvable — attendu le nom d'un fichier de packages/content/pages/ (sans .json)`);
    }
  }

  // Plant Doctor, écran d'entrée : une cible est un parcours ou une page qui existent, une image est au manifeste.
  const pathIds = new Set(c.paths.map((p) => p.id));
  for (const entry of c.doctor) {
    for (const group of entry.groups) {
      if (group.image !== undefined && !manifest.has(group.image)) {
        errors.push(`doctor ${entry.id}, groupe ${group.id} : image ${group.image} absente du manifeste — ajoute son entrée à packages/content/images.json, ou retire « image »`);
      }
      for (const s of group.symptoms) {
        if (s.image !== undefined && !manifest.has(s.image)) {
          errors.push(`doctor ${entry.id}, symptôme ${s.id} : image ${s.image} absente du manifeste — ajoute son entrée à packages/content/images.json, ou retire « image »`);
        }
        if (s.target !== undefined && !pathIds.has(s.target) && !pageIds.has(s.target)) {
          errors.push(`doctor ${entry.id}, symptôme ${s.id} : target ${s.target} introuvable — attendu le nom d'un fichier de packages/content/paths/ ou de packages/content/pages/ (sans .json), ou retire « target » (l'écran dit « En préparation »)`);
        }
      }
    }
  }

  // Chapitres : chaque entrée est une page, un parcours, une chose, un organisme ou une clé de catalogue,
  // et une seule de ces cinq (sinon le site ne saurait pas laquelle ouvrir).
  const routeKeys = new Set<string>(CHAPTER_ROUTE_KEYS);
  const chapterPlaced = new Set<string>();
  for (const chapter of c.chapters) {
    if (chapter.image !== undefined && !manifest.has(chapter.image)) {
      errors.push(`chapitre ${chapter.id} : image ${chapter.image} absente du manifeste — ajoute son entrée à packages/content/images.json, ou retire « image »`);
    }
    const sectionIds = new Set<string>();
    for (const section of chapter.sections) {
      if (sectionIds.has(section.id)) errors.push(`chapitre ${chapter.id} : section ${section.id} en double — un identifiant par section`);
      sectionIds.add(section.id);
      const inSection = new Set<string>();
      for (const item of section.items) {
        const kinds = [
          pageIds.has(item) && 'page', pathIds.has(item) && 'parcours', thingIds.has(item) && 'chose',
          organismIds.has(item) && 'organisme', routeKeys.has(item) && 'catalogue',
        ].filter(Boolean);
        if (kinds.length === 0) {
          errors.push(`chapitre ${chapter.id}, section ${section.id} : « ${item} » introuvable — attendu l'id d'une page (pages/), d'un parcours (paths/), d'une chose (things/), d'un organisme (organisms/) ou une clé de catalogue (${CHAPTER_ROUTE_KEYS.join(', ')})`);
        } else if (kinds.length > 1) {
          errors.push(`chapitre ${chapter.id}, section ${section.id} : « ${item} » est à la fois ${kinds.join(' et ')} — renomme l'une des deux fiches, le chapitre ne saurait pas laquelle ouvrir`);
        }
        if (inSection.has(item)) errors.push(`chapitre ${chapter.id}, section ${section.id} : « ${item} » cité deux fois dans la même section`);
        inSection.add(item);
        chapterPlaced.add(item);
        // Un parcours cité place toutes ses pages : on y entre par lui.
        for (const p of c.paths) if (p.id === item) for (const pageId of p.pages) chapterPlaced.add(pageId);
      }
    }
  }
  for (const p of c.pages) {
    if (p.status === 'published' && !chapterPlaced.has(p.id)) {
      warnings.push(`page ${p.id} : publiée mais dans aucun chapitre — ajoute son id à une section de packages/content/chapters/<chapitre>.json (le lecteur la cherche par chapitre dans Explorer)`);
    }
  }

  // Les énumérations redites dans la définition de la culture doivent être celles du code (§ 4.2).
  for (const crop of c.crops) {
    // La force se lit deux fois : la tranche de SHU (`heatScale`) et la liste fermée de l'axe. Les
    // deux doivent dire la même chose, sinon des tranches entières de SHU deviennent impubliables.
    const heat = crop.axes.find((a) => a.key === 'heat');
    if (heat) {
      const scale = [...crop.heatScale].sort((a, b) => a.minShu - b.minShu).map((s) => s.label.fr);
      const closed = heat.labels.map((l) => l.fr);
      if (closed.join(' | ') !== scale.join(' | ')) {
        errors.push(`culture ${crop.id} : la liste fermée de l'axe heat (${closed.join(', ')}) diffère des paliers de heatScale (${scale.join(', ')}) — les deux doivent être identiques, dans l'ordre`);
      }
    }
    if (!crop.enums) continue;
    const declared: [string, string[], readonly string[]][] = [
      ['aromaTag', crop.enums.aromaTag, aromaTag.options], ['shapeTag', crop.enums.shapeTag, shapeTag.options], ['species', crop.enums.species, species.options],
    ];
    for (const [name, listed, known] of declared) {
      if (listed.join(',') !== known.join(',')) errors.push(`culture ${crop.id} : enums.${name} diffère de schemas/enums.ts (attendu : ${known.join(', ')})`);
    }
  }

  const families = new Map<string, string[]>();
  for (const v of c.varieties) {
    const crop = c.crops.find((cr) => cr.id === v.crop);
    if (!crop) { errors.push(`variété ${v.id} : culture ${v.crop} inconnue (attendu l'id d'un fichier de packages/content/crops/)`); continue; }
    for (const r of v.related) if (!varietyIds.has(r)) warnings.push(`variété ${v.id} : related ${r} sans fiche (accepté tant que le catalogue est incomplet)`);
    // Le lieu de sélection renvoie au référentiel refs/breeders-geography.json : un id inconnu n'est
    // qu'un avertissement, la fiche reste publiable avec « non documenté ».
    const breederId = v.identity.selectedAt?.breederId;
    if (breederId !== undefined && !breederIds.has(breederId)) warnings.push(`variété ${v.id} : selectedAt.breederId ${breederId} absent de refs/breeders-geography.json`);

    // — Photos (décisions du 2026-09-22) : facultatives, mais jamais silencieusement absentes ni
    //   silencieusement répétées. Une image déclarée, elle, doit exister et être attribuée.
    const slots = (v.images ?? {}) as Record<string, string | null | undefined>;
    for (const [slot, path] of Object.entries(slots)) {
      if (!path) continue;
      if (!manifest.has(path)) errors.push(`variété ${v.id} : image ${slot} ${path} sans entrée de manifeste — ajoute { "path": "${path}", "alt": …, "license": …, "author": …, "sourceUrl": …, "width": …, "height": … } à packages/content/images.json`);
      else if (!opts.imageExists(path)) errors.push(`variété ${v.id} : image ${path} sans fichier — lance « pnpm --filter web images » pour la télécharger dans apps/web/public/images/varieties/`);
    }
    if (v.kind === 'variety') {
      for (const slot of ['hero', 'plant', 'fruit', 'fruitCut', 'flower'] as const) {
        if (!slots[slot]) warnings.push(`variété ${v.id} : pas de photo « ${slot} » — la fiche est publiable, mais pauvre`);
      }
      // Deux emplacements qui citent la même photo : autorisé (presque aucune variété n'a cinq
      // photos libres), mais la fiche n'en montrera qu'une — autant le savoir en l'écrivant.
      const bySource = new Map<string, string[]>();
      for (const [slot, path] of Object.entries(slots)) {
        if (!path) continue;
        const key = manifest.get(path)?.sourceUrl ?? path;
        bySource.set(key, [...(bySource.get(key) ?? []), slot]);
      }
      for (const [source, used] of bySource) {
        if (used.length > 1) warnings.push(`variété ${v.id} : emplacements ${used.join(', ')} — même fichier source (${source}) ; la fiche n'affichera l'image qu'une fois`);
      }
    }
    for (const f of v.forms) if (f.image && !manifest.has(f.image)) errors.push(`variété ${v.id} : vignette de forme ${f.image} sans entrée de manifeste (packages/content/images.json)`);
    // Les formes citent des semenciers du référentiel même quand la fiche n'a pas de bloc `market`.
    for (const f of v.forms) for (const s of f.suppliers) if (!supplierIds.has(s)) errors.push(`variété ${v.id} : forme « ${f.name} » — fournisseur ${s} absent de refs/suppliers.json`);

    // § 4.1 — bornes de lisibilité (la charte : 3 à 5 informations par section).
    if (v.highlights.length > 2) errors.push(`variété ${v.id} : highlights = 0 à 2 (${v.highlights.length})`);
    for (const [k, list] of [['strengths', v.strengths], ['weaknesses', v.weaknesses], ['tips', v.tips ?? []]] as const) {
      if (list.length > 0 && (list.length < 3 || list.length > 5)) errors.push(`variété ${v.id} : ${k} = 3 à 5 quand la section existe (${list.length})`);
    }
    // Décision du 2026-11-29 : la clôture est une phrase à la main, 12 mots au plus ; ce qui parle
    // des sources va dans `sourcesNote` (REDACTION.md § 7.10).
    if (v.closing) for (const [lang, text] of Object.entries(v.closing)) {
      // Un mot porte une lettre ou un chiffre : « ; » ou « — » isolés ne comptent pas.
      // Seuls les mots affichés comptent : la parenthèse de citation finale part dans « Sources ».
      const words = withoutQuotes(text ?? '').trim().split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
      if (words > 12) errors.push(`variété ${v.id} : closing.${lang} = ${words} mots, 12 au plus — une idée sur le piment à la main ; ce qui parle des sources va dans sourcesNote (REDACTION.md § 7.10)`);
    }
    // fieldDetails (2026-11-29) : chaque détail complète un champ visible qui existe, une seule fois.
    const seenDetails = new Set<string>();
    for (const d of v.fieldDetails ?? []) {
      const target = d.field.split('.').reduce<unknown>((o, k) => (o && typeof o === 'object' ? (o as Record<string, unknown>)[k] : undefined), v);
      if (target === undefined) errors.push(`variété ${v.id} : fieldDetails « ${d.field} » ne correspond à aucun champ de la fiche — le détail complète un texte visible existant`);
      if (seenDetails.has(d.field)) errors.push(`variété ${v.id} : fieldDetails « ${d.field} » en double — un seul détail par champ`);
      seenDetails.add(d.field);
    }
    const dup = (xs: string[]) => xs.find((x, i) => xs.indexOf(x) !== i);
    const alias = dup(v.aliases.map((a) => a.toLowerCase()));
    if (alias) errors.push(`variété ${v.id} : alias ${alias} en double`);
    const form = dup(v.forms.map((f) => f.name.toLowerCase()));
    if (form) errors.push(`variété ${v.id} : forme ${form} en double`);

    // § 4.1 — une fiche « information seulement » ne dit que ce qu'on sait.
    if (v.kind === 'infoOnly') {
      if (!v.unavailable) errors.push(`variété ${v.id} : fiche infoOnly sans bloc unavailable (raison + texte)`);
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
      for (const s of v.market.suppliers) if (!supplierIds.has(s.id)) errors.push(`variété ${v.id} : fournisseur ${s.id} absent de refs/suppliers.json (la clé vient de docs/content/seed-catalogues-lineages.json)`);
      const tier = computeTier(v, crop, opts.refs.suppliers);
      if (tier && tier !== v.market.tier) errors.push(`variété ${v.id} : market.tier « ${v.market.tier} » alors que les fournisseurs donnent « ${tier} » — le niveau se calcule, ne l'écris pas au jugé`);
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
        if (onCard) {
          errors.push(row
            ? `${where} : refs/scores/${file}.json ne note pas ${v.id} (« non noté ») — retire le bloc scores.${axis} de la fiche`
            : `${where} : aucune ligne « ${v.id} » dans refs/scores/${file}.json — vérifie d'abord que l'id de la fiche est bien le cultivarId des fichiers de scores ; s'il l'est, l'axe ne note pas cette variété et le bloc sort de la fiche`);
        }
        continue;
      }
      if (!onCard) { warnings.push(`${where} manque alors que refs/scores/${file}.json le donne (${row.score} « ${row.label} »)`); continue; }
      const diff: string[] = [];
      const text = (x: string | null | undefined) => (x === null || x === undefined ? '—' : `« ${x} »`);
      if (onCard.score !== row.score) diff.push(`score ${onCard.score} ≠ ${row.score}`);
      if (onCard.label.fr !== row.label) diff.push(`label ${text(onCard.label.fr)} ≠ ${text(row.label)}`);
      if ((onCard.why?.fr ?? null) !== row.why) diff.push(`why ${text(onCard.why?.fr)} ≠ ${text(row.why)}`);
      if ((onCard.grade ?? null) !== row.grade) diff.push(`grade ${onCard.grade ?? '—'} ≠ ${row.grade}`);
      if ((onCard.caveat?.fr ?? null) !== row.caveat) diff.push(`caveat ${text(onCard.caveat?.fr)} ≠ ${text(row.caveat)}`);
      if ((onCard.estimated ?? false) !== row.estimated) diff.push(`estimated ${onCard.estimated ?? false} ≠ ${row.estimated}`);
      if (diff.length) errors.push(`${where} diffère de refs/scores/${file}.json : ${diff.join(', ')} — recopie la ligne au caractère près (guillemets français, ≈, −, ~ compris)`);
    }
    // La force n'a pas de fichier de preuves : c'est la tranche de SHU par heatScale (§ 4.1).
    const shu = v.chili?.scovilleShu;
    const heat = v.scores?.heat;
    if (heat && shu) {
      const expected = heatFromShu(crop, shu.range[0]);
      if (expected && (heat.score !== expected.score || heat.label.fr !== expected.label)) {
        errors.push(`variété ${v.id} : scores.heat « ${heat.score} ${heat.label.fr} » alors que ${shu.range[0]} SHU donne « ${expected.score} ${expected.label} » (borne basse de chili.scovilleShu, table heatScale de crops/${crop.id}.json)`);
      }
      // Un chiffre vendeur n'est pas une mesure : la note de force ne peut pas s'en réclamer (§ 3.1).
      if (shu.basis === 'vendor' && heat.grade !== undefined && heat.grade !== 'D') {
        errors.push(`variété ${v.id} : scores.heat grade ${heat.grade} alors que chili.scovilleShu.basis vaut « vendor » — un chiffre vendeur vaut le grade D`);
      }
    } else if (heat && !shu) {
      errors.push(`variété ${v.id} : scores.heat sans chili.scovilleShu — la force est la tranche de SHU, elle ne se rédige pas`);
    } else if (!heat && shu && v.kind === 'variety') {
      const expected = heatFromShu(crop, shu.range[0]);
      if (expected) warnings.push(`variété ${v.id} : scores.heat manque alors que ${shu.range[0]} SHU donne « ${expected.score} ${expected.label} » (la fiche reste publiable sans note de force)`);
    }

    // — Les trois états d'une valeur (décision du propriétaire, 2026-09-23) : sourcée, estimée et
    //   marquée, ou absente. Ce qui est interdit, c'est une valeur qui se présente comme un fait.
    for (const { path, estimated } of provenanceValues(v)) {
      if (estimated) { provenance.estimated += 1; continue; }
      if (v.sources.some((s) => supportsPath(s.supports, path))) { provenance.sourced += 1; continue; }
      provenance.unsourced += 1;
      warnings.push(`variété ${v.id} : ${path} — valeur sans provenance : source-la (ajoute « ${path} » aux « supports » d'une source) ou marque-la estimée (« estimated »: true, « basis », « why »)`);
    }
    // Une note d'axe estimée dit d'où vient l'estimation : les scripts d'axes écrivent
    // « estimé d'après … » dans le `why`. Une note estimée muette présenterait un report comme une
    // mesure. (La note elle-même est recopiée : c'est le fichier de scores qu'il faudrait corriger.)
    for (const [key, s] of Object.entries(v.scores ?? {})) {
      if (!s || s.estimated !== true) continue;
      if (!/estim/i.test(s.why?.fr ?? '')) {
        errors.push(`variété ${v.id} : scores.${key} est estimée mais son « why » ne dit pas d'où vient l'estimation (attendu « estimé d'après … ») — recopie la ligne de refs/scores, elle le dit`);
      }
    }

    // § 3.1 — le libellé d'une note appartient à la liste fermée de son axe, aux ornements près.
    for (const [key, s] of Object.entries(v.scores ?? {})) {
      if (!s) continue;
      const axis = crop.axes.find((a) => a.key === key);
      if (!axis) { errors.push(`variété ${v.id} : scores.${key} — axe inconnu de la culture ${crop.id} (axes : ${crop.axes.map((a) => a.key).join(', ')})`); continue; }
      const closed = axis.labels.map((l) => l.fr);
      if (!closed.includes(baseLabel(s.label.fr))) {
        errors.push(`variété ${v.id} : scores.${key} — libellé « ${s.label.fr} » hors de la liste fermée de l'axe (${closed.join(', ')})`);
      }
    }
  }
  for (const [family, parents] of families) {
    if (parents.length !== 1) errors.push(`lignée ${family} : ${parents.length} fiche(s) « parent » (il en faut exactement une)`);
  }

  // — Pages de guide : un bloc rend quelque chose, une page publiée a un corps, `related` existe —
  const pagesInPaths = new Set(c.paths.flatMap((x) => x.pages.filter((id) => !x.excerpts?.[id])));
  for (const p of c.pages) {
    const where = `page ${p.id}`;
    p.body.forEach((block, i) => {
      if (blockTexts(block).length === 0) errors.push(`${where} : body.${i} de type « ${block.kind} » ne rend rien — un bloc sans texte affiche une carte vide en production`);
    });
    p.body.forEach((block, i) => {
      for (const e of lookalikeErrors(block, organismIds)) errors.push(`${where} : body.${i} ${e}`);
    });
    for (const s of p.screens) {
      if (s.block) for (const e of lookalikeErrors(s.block, organismIds)) errors.push(`${where}, écran ${s.id} : ${e}`);
    }
    if (p.status === 'published' && p.body.length === 0 && p.screens.length === 0) {
      errors.push(`${where} : publiée avec un corps vide — écris au moins un bloc (kind : keyPoints, infoRow, stepFlow, doDont, callout, text ou lookalikes) ou des écrans (screens), ou repasse status à « planned »`);
    }
    for (const r of p.related) {
      if (!pageIds.has(r) && !varietyIds.has(r) && !glossaryIds.has(r) && !thingIds.has(r) && !organismIds.has(r)) {
        errors.push(`${where} : related ${r} introuvable — attendu l'id d'une page de guide, d'une fiche de variété, d'un terme de glossaire, d'une chose (packages/content/things/) ou d'un organisme (packages/content/organisms/)`);
      }
    }
    errors.push(...screenPageErrors(p, pagesInPaths.has(p.id), manifest));
  }
  // Un terme de glossaire renvoie à une page, une fiche ou un autre terme : la page le rend en lien.
  for (const g of c.glossary) {
    for (const r of g.related) {
      if (!varietyIds.has(r) && !pageIds.has(r) && !glossaryIds.has(r) && !thingIds.has(r) && !organismIds.has(r)) {
        errors.push(`glossaire ${g.id} : related ${r} introuvable — attendu l'id d'une fiche de variété, d'une page de guide, d'un autre terme, d'une chose (packages/content/things/) ou d'un organisme (packages/content/organisms/)`);
      }
    }
  }

  // — Choses et organismes du Guide visuel : références croisées, image au manifeste, sources —
  const guideCard = (kind: 'chose' | 'organisme', card: { id: string; status: string; image: string; sources: unknown[] }): void => {
    const where = `${kind} ${card.id}`;
    const entry = manifest.get(card.image);
    if (!entry) errors.push(`${where} : image ${card.image} absente du manifeste — ajoute son entrée (licence, auteur, URL ou prompt) à packages/content/images.json`);
    else if (!entry.license) errors.push(`${where} : image ${card.image} sans licence au manifeste — renseigne « license » dans packages/content/images.json`);
    if (opts.guideImageExists && !opts.guideImageExists(card.image)) errors.push(`${where} : image ${card.image} sans fichier — attendu packages/content/images/${card.image} (dépose le .webp à cet endroit, ou corrige le chemin de « image »)`);
    if (card.status === 'published' && card.sources.length === 0) errors.push(`${where} : publiée sans source — ajoute au moins une source lue (label, url, grade A à E) à « sources », ou repasse status à « draft »`);
  };
  const crossRefs = (where: string, field: string, ids: string[], known: Set<string>, dir: string): void => {
    for (const r of ids) if (!known.has(r)) errors.push(`${where} : ${field} ${r} introuvable — attendu le nom d'un fichier de packages/content/${dir}/ (sans .json)`);
  };
  for (const t of c.things) {
    guideCard('chose', t);
    crossRefs(`chose ${t.id}`, 'compareWith', t.compareWith, thingIds, 'things');
    crossRefs(`chose ${t.id}`, 'organisms', t.organisms, organismIds, 'organisms');
  }
  for (const o of c.organisms) {
    guideCard('organisme', o);
    crossRefs(`organisme ${o.id}`, 'lookalikes', o.lookalikes, organismIds, 'organisms');
    crossRefs(`organisme ${o.id}`, 'related', o.related, organismIds, 'organisms');
    crossRefs(`organisme ${o.id}`, 'products', o.products, thingIds, 'things');
  }

  // — Textes : liens internes, mois nommés, couverture anglaise —
  const coverage: Coverage = { texts: 0, withoutEnglish: 0 };
  const documents: { where: string; value: unknown; title: LocalizedText; titlePath: string }[] = [
    ...c.varieties.map((v) => ({ where: `variété ${v.id}`, value: v as unknown, title: v.name, titlePath: 'name' })),
    ...c.pages.map((p) => ({ where: `page ${p.id}`, value: p as unknown, title: p.title, titlePath: 'title' })),
    ...c.paths.map((p) => ({ where: `parcours ${p.id}`, value: p as unknown, title: p.title, titlePath: 'title' })),
    ...c.glossary.map((g) => ({ where: `glossaire ${g.id}`, value: g as unknown, title: g.term, titlePath: 'term' })),
    ...c.things.map((t) => ({ where: `chose ${t.id}`, value: t as unknown, title: t.title, titlePath: 'title' })),
    ...c.organisms.map((o) => ({ where: `organisme ${o.id}`, value: o as unknown, title: o.title, titlePath: 'title' })),
    ...c.chapters.map((x) => ({ where: `chapitre ${x.id}`, value: x as unknown, title: x.title, titlePath: 'title' })),
    ...c.crops.map((x) => ({ where: `culture ${x.id}`, value: x as unknown, title: x.name, titlePath: 'name' })),
    ...c.doctor.flatMap((e) => e.groups.map((g) => ({ where: `doctor ${e.id}, groupe ${g.id}`, value: g as unknown, title: g.title, titlePath: 'title' }))),
  ];
  for (const doc of documents) {
    for (const { path, text } of localizedTexts(doc.value)) {
      coverage.texts += 1;
      if (text.en === undefined) coverage.withoutEnglish += 1;
      for (const link of internalLinks(text)) {
        if (!routes.has(link)) {
          errors.push(`${doc.where} : lien interne cassé « ${link} » dans ${path} — aucune page à ce chemin (attendu /fr/varietes/<id de fiche>, /fr/guide/page/<id de page>, /fr/guide/<id de parcours>, /fr/glossaire ou /fr/recherche)`);
        }
      }
      // Les justifications de notes (`why`, `caveat`) sont produites par les scripts d'axes à partir
      // des sources : elles citent parfois une date de publication. Elles ne sont pas rédigées ici.
      const fromSource = /^scores\./.test(path) || /\.(why|caveat)$/.test(path) || /^evidence\./.test(path);
      const month = fromSource ? undefined : monthIn(text);
      if (month) warnings.push(`${doc.where} : « ${month} » dans ${path} — le contenu ne nomme jamais un mois (une date n'a pas le même sens à Lille et à Séville) ; dis l'étape ou la température`);
    }
    if (doc.title.en === undefined) warnings.push(`${doc.where} : ${doc.titlePath} sans anglais — la page anglaise servira le français`);
  }
  for (const i of c.images) {
    coverage.texts += 1;
    if (i.alt.en === undefined) coverage.withoutEnglish += 1;
  }
  return { errors, warnings, coverage, provenance };
}
