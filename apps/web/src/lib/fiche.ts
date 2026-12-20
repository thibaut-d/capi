// Dérivations d'affichage de la fiche longue (docs/content/variety-data-design.md § 4, § 4.1, § 5 ;
// variety-card-structure.md § 1, § 3). Rien de ce qui est ici n'est saisi dans le contenu : accent,
// niveau, repère d'échelle, ordre des semenciers se calculent à l'affichage.
//
// Aucune chaîne visible : ces fonctions rendent des **clés d'i18n** (src/i18n/ui.ts), des noms de
// région produits par `Intl` ou des nombres ; la page traduit. Module de page, pas de `src/ui/**` :
// les composants restent sans contenu. Couvert par `fiche.test.ts`.
import type { Crop, LocalizedText, Supplier, Traits, Variety } from '@capi/content/schemas';
import type { UiKey } from '../i18n/ui';

// Les unions d'énumérations sont dérivées des types du schéma plutôt que redéclarées.
type ColorTag = NonNullable<NonNullable<Variety['fruit']>['color']>['tags'][number];
type AromaTag = NonNullable<NonNullable<Variety['taste']>['aromas']>['tags'][number];
type LevelTag = NonNullable<Traits['heatTolerance']>['level'];
type LightLevel = NonNullable<Traits['lightNeed']>['level'];
type FrostLevel = NonNullable<Traits['frostTolerance']>['level'];
type MaturationFrom = NonNullable<Traits['maturationDays']>['from'];
type Market = NonNullable<Variety['market']>;
type Stability = Market['stability'];
type MarketTier = Market['tier'];
type MarketSupplier = Market['suppliers'][number];
type SupplierRole = MarketSupplier['role'];
type UnavailableReason = NonNullable<Variety['unavailable']>['reason'];
type Chili = NonNullable<Variety['chili']>;
type BurnOnset = NonNullable<Chili['burn']>['onset'];
type BurnDuration = NonNullable<Chili['burn']>['duration'];
type ScovilleBasis = NonNullable<Chili['scovilleShu']>['basis'];
type ScaleReference = Crop['scaleReferences']['fruitSizeCm'][number];

/** Remplit les emplacements `{n}` d'un libellé traduit. */
export const fill = (template: string, vars: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ''));

/** Repère d'échelle (§ 9 du design) : le premier palier qui contient la valeur haute. */
export const scaleReference = (steps: readonly ScaleReference[], cm: number): LocalizedText | undefined =>
  steps.find((s) => cm <= s.maxCm)?.ref;

/**
 * Ornements que les scripts générateurs posent sur le libellé fermé d'un axe (§ 3.1) : « ~ » d'une
 * note dérivée de l'espèce, préfixe « Estimé — », suffixe « (annoncé) » d'un chiffre vendeur.
 * Ils sont écrits en français parce que les générateurs le sont (`scripts/build-*-scores.mjs`,
 * `docs/content/*-notes.md`) ; un ornement nouveau s'ajoute à cette table, jamais dans une regex
 * enfouie. `tilde` dit si l'écran doit préfixer la note d'un « ~ » (maquette : « ~3/5 »).
 */
const LABEL_ORNAMENTS: { pattern: RegExp; tilde: boolean }[] = [
  { pattern: /\s*~\s*$/, tilde: true },
  { pattern: /^\s*Estimé\s*—\s*/i, tilde: true },
  { pattern: /\s*\(annoncé\)\s*$/i, tilde: false },
];

/** Libellé nu d'une note + faut-il afficher le « ~ ». Un libellé sans ornement ressort intact. */
export const readLabel = (label: string, estimated = false): { text: string; tilde: boolean } => {
  let text = label;
  let tilde = estimated;
  for (const { pattern, tilde: marks } of LABEL_ORNAMENTS) {
    if (!pattern.test(text)) continue;
    text = text.replace(pattern, '');
    tilde = tilde || marks;
  }
  return { text: text.trim(), tilde };
};

/**
 * Les trois états d'une valeur à l'écran (décision du propriétaire, 2026-09-23).
 *
 * - **sourcée** : la valeur nue, avec sa note habituelle (repère d'échelle, base de mesure) ;
 * - **estimée** : « ~ valeur », et la **raison à côté, dans le flux** — jamais repliée derrière un
 *   « Détails ». La raison remplace la note habituelle : elle est plus importante ;
 * - **absente** : pas de ligne du tout, et c'est l'appelant qui ne l'ajoute pas.
 *
 * Ce qui est interdit : afficher une valeur estimée comme un fait. Le « ~ » tient en un caractère,
 * il passe partout — sur la carte comme sur la fiche longue.
 */
export type EstimateMark = { estimated?: boolean | undefined } | undefined;
export const shown = (
  value: string, mark: EstimateMark, why?: string | undefined, note?: string | undefined,
): { value: string; note: string | undefined } =>
  (mark?.estimated === true ? { value: `~ ${value}`, note: why ?? note } : { value, note });

/** Le sur-titre d'une fiche ou d'une carte : « Capsicum chinense », ou le mot d'une espèce non dite. */
export const speciesKicker = (species: string | undefined, otherLabel: string): string =>
  species === undefined || species === 'other' ? otherLabel : `Capsicum ${species}`;

/** Initiales de la pastille d'un semencier : les capitales du nom, sinon ses deux premières lettres. */
export const initials = (name: string): string => {
  const caps = name.replace(/[^A-ZÀ-ÖØ-Þ]/g, '');
  return caps.length >= 2 ? caps.slice(0, 2) : name.slice(0, 2).toUpperCase();
};

/** Nom d'affichage d'une fiche absente du catalogue : son identifiant, jamais un nom inventé. */
export const slugTitle = (varietyId: string): string =>
  varietyId.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

/** Étiquette courte d'une licence Creative Commons (« CC-BY-SA-3.0 » → « CC BY-SA »). */
export const ccLabel = (license: string): string =>
  license === 'CC0' ? 'CC0' : license.startsWith('CC-') ? license.replace(/^CC-/, 'CC ').replace(/-\d.*$/, '') : '';
export const LICENSE_KEY: Record<string, UiKey> = { 'public-domain': 'licensePublicDomain', generated: 'licenseGenerated' };
/**
 * La provenance d'une image, la même partout (charte § 2) : « CC BY », « Domaine public » ou « Générée ». Une photo
 * de tiers mène à la page de son fichier, et son nom accessible dit l'auteur et la licence.
 */
export const imageCreditOf = (
  entry: { license: string; author: string; sourceUrl?: string | undefined; indicative?: boolean | undefined },
  T: (key: UiKey) => string,
): { label: string; href?: string; title?: string } => {
  const key = entry.indicative ? 'imageIndicative' : LICENSE_KEY[entry.license];
  const label = ccLabel(entry.license) || (key ? T(key) : entry.license);
  return entry.sourceUrl ? { label, href: entry.sourceUrl, title: `${T('imageCredit')} : ${entry.author} · ${label}` } : { label };
};

// — Tables de clés i18n par énumération —
export const COLOR_KEY: Record<ColorTag, UiKey> = {
  red: 'colorRed', orange: 'colorOrange', yellow: 'colorYellow', green: 'colorGreen', purple: 'colorPurple',
  chocolate: 'colorChocolate', white: 'colorWhite', peach: 'colorPeach', black: 'colorBlack',
};
/** Les arômes de la carte (§ 3) : un mot et un picto par étiquette, jamais l'étiquette brute. */
export const AROMA_KEY: Record<AromaTag, UiKey> = {
  fruity: 'aromaFruity', floral: 'aromaFloral', sweet: 'aromaSweet', citrus: 'aromaCitrus',
  tropical: 'aromaTropical', smoky: 'aromaSmoky', vegetal: 'aromaVegetal', earthy: 'aromaEarthy',
  herbal: 'aromaHerbal', chocolate: 'aromaChocolate', cinnamon: 'aromaCinnamon', nutty: 'aromaNutty',
  berry: 'aromaBerry', apple: 'aromaApple', melon: 'aromaMelon', cucumber: 'aromaCucumber',
  raisin: 'aromaRaisin', tomato: 'aromaTomato', cumin: 'aromaCumin', hay: 'aromaHay',
};
export const LIGHT_KEY: Record<LightLevel, UiKey> = { low: 'lightLow', medium: 'lightMedium', high: 'lightHigh', veryHigh: 'lightVeryHigh' };
export const HEAT_KEY: Record<LevelTag, UiKey> = { low: 'heatLow', medium: 'heatMedium', high: 'heatHigh' };
export const COLD_KEY: Record<LevelTag, UiKey> = { low: 'coolNightsLow', medium: 'coolNightsMedium', high: 'coolNightsHigh' };
export const SHORT_SEASON_KEY: Record<LevelTag, UiKey> = { low: 'shortSummerLow', medium: 'shortSummerMedium', high: 'shortSummerHigh' };
export const DROUGHT_KEY: Record<LevelTag, UiKey> = { low: 'droughtLow', medium: 'droughtMedium', high: 'droughtHigh' };
export const PRUNING_KEY: Record<LevelTag, UiKey> = { low: 'pruningLow', medium: 'pruningMedium', high: 'pruningHigh' };
export const RESIST_KEY: Record<LevelTag, UiKey> = { low: 'resistLow', medium: 'resistMedium', high: 'resistHigh' };
export const FROST_KEY: Record<FrostLevel, UiKey> = { none: 'frostNone', light: 'frostLight', moderate: 'frostModerate', hardy: 'frostHardy' };
export const SEEDS_KEY: Record<Stability, UiKey> = {
  stable: 'seedsStable', f1: 'seedsF1', selection: 'seedsSelection',
  unstable: 'seedsUnstable', landrace: 'seedsLandrace', unknown: 'seedsUnknown',
};
export const STABILITY_KEY: Record<Stability, UiKey> = {
  stable: 'stabilityStable', f1: 'stabilityF1', selection: 'stabilitySelection',
  unstable: 'stabilityUnstable', landrace: 'stabilityLandrace', unknown: 'stabilityUnknown',
};
export const TIER_KEY: Record<MarketTier, UiKey> = { common: 'tierCommon', specialty: 'tierSpecialty', rare: 'tierRare' };
export const ROLE_KEY: Record<SupplierRole, UiKey> = { breeder: 'roleBreeder', producer: 'roleProducer', reseller: 'roleReseller' };
export const REASON_KEY: Record<UnavailableReason, UiKey> = {
  patented: 'reasonPatented', noVendor: 'reasonNoVendor', privateLine: 'reasonPrivateLine', duplicate: 'reasonDuplicate',
};
export const BURN_ONSET_KEY: Record<BurnOnset, UiKey> = { fast: 'burnFast', slow: 'burnSlow' };
export const BURN_DURATION_KEY: Record<BurnDuration, UiKey> = { short: 'burnShort', long: 'burnLong' };
export const BASIS_KEY: Record<ScovilleBasis, UiKey> = { measured: 'basisMeasured', vendor: 'basisVendor', estimated: 'basisEstimated' };
export const FROM_KEY: Record<MaturationFrom, UiKey> = { sowing: 'afterSowing', transplant: 'afterTransplant' };

/** Un verdict binaire de la maquette : ✅ / ⚠️ / ❌, toujours doublé d'un mot (jamais le picto seul). */
export type Verdict = 'yes' | 'warn' | 'no';
export const VERDICT_BY_LEVEL: Record<LevelTag, Verdict> = { high: 'yes', medium: 'warn', low: 'no' };
/** La chaleur : `medium` suffit à un piment qui aime le chaud (§ 6.1 : « chaleur ✓ » sur la Reaper). */
export const VERDICT_BY_HEAT: Record<LevelTag, Verdict> = { high: 'yes', medium: 'yes', low: 'no' };
export const VERDICT_BY_SEEDS: Record<Stability, Verdict> = {
  stable: 'yes', f1: 'no', selection: 'warn', unstable: 'warn', landrace: 'warn', unknown: 'warn',
};

// — Pays et zones d'expédition en prose —
const REGION_NAMES = new Map<string, Intl.DisplayNames>();
/**
 * Nom lisible d'un code ISO de pays (« FI » → « Finlande » / "Finland"). Les zones du référentiel
 * qui ne sont pas un code ISO à deux lettres (« FR-DOM », « UK-NI ») ressortent telles quelles :
 * `Intl.DisplayNames` les refuse, et on ne devine pas leur nom.
 */
export const regionName = (code: string, lang: string): string => {
  if (!/^[A-Za-z]{2}$/.test(code)) return code;
  let names = REGION_NAMES.get(lang);
  if (!names) { names = new Intl.DisplayNames([lang], { type: 'region' }); REGION_NAMES.set(lang, names); }
  try { return names.of(code.toUpperCase()) ?? code; } catch { return code; }
};

/** « Royaume-Uni et Irlande » : la langue de la page décide de la conjonction. */
export const joinNames = (items: readonly string[], lang: string): string =>
  new Intl.ListFormat(lang, { style: 'long', type: 'conjunction' }).format([...items]);

/**
 * Ce qu'on dit de l'expédition d'un semencier (design § 4.1). `WORLD` et `EU` sont des sentinelles
 * du référentiel, pas des pays : elles ont leur propre phrase. Quand le pays du lecteur est connu
 * et couvert, la phrase devient « expédie chez toi » — il n'y a pas encore de pays de lecteur
 * (pas de profil en v1), la branche est écrite pour le jour où il existera. `home` est le pays du
 * semencier : « expédie dans son pays » plutôt que « expédie vers Suisse » juste après « Suisse ».
 */
export const shipping = (
  zones: readonly string[] | null, readerCountry?: string | undefined, home?: string | null,
): { key: UiKey; zones: string[] } => {
  if (!zones || zones.length === 0) return { key: 'shipsUnknown', zones: [] };
  if (readerCountry && zones.includes(readerCountry)) return { key: 'shipsToYou', zones: [] };
  if (zones.includes('WORLD')) return { key: 'shipsWorldwide', zones: [] };
  if (zones.includes('EU')) return { key: 'shipsEurope', zones: [] };
  if (home && zones.length === 1 && zones[0] === home) return { key: 'shipsDomestic', zones: [] };
  return { key: 'shipsTo', zones: [...zones] };
};

/** Une ligne de semencier prête à afficher : la fiche ne porte que l'identifiant et l'URL. */
export type SupplierView = {
  id: string; name: string; role: SupplierRole; url: string; seen: string;
  country: string | null; shipsTo: string[] | null; bestsellerRank?: number; plantsOnly?: boolean;
};

const ROLE_ORDER: Record<SupplierRole, number> = { breeder: 0, producer: 1, reseller: 2 };
/** Sans pays de lecteur (pas de profil en v1), « expédie chez toi » se lit « expédie dans l'UE ». */
const shipsWide = (zones: string[] | null): number => (zones?.some((z) => z === 'EU' || z === 'WORLD') ? 0 : 1);

/**
 * Classement de « Où trouver des graines » (design § 4.1) : expédie chez le lecteur, puis rôle
 * (obtenteur, producteur, revendeur), puis rang de meilleures ventes, puis alphabétique. Jamais
 * écrit dans la fiche. Un identifiant absent du référentiel est écarté plutôt que deviné.
 */
export const orderSuppliers = (entries: readonly MarketSupplier[], refs: ReadonlyMap<string, Supplier>): SupplierView[] =>
  entries
    .flatMap((e) => {
      const ref = refs.get(e.id);
      if (!ref) return [];
      return [{
        id: e.id, name: ref.name, role: e.role, url: e.url, seen: e.seen,
        country: ref.country, shipsTo: ref.shipsTo,
        ...(e.bestsellerRank === undefined ? {} : { bestsellerRank: e.bestsellerRank }),
        ...(e.plantsOnly === undefined ? {} : { plantsOnly: e.plantsOnly }),
      } satisfies SupplierView];
    })
    .sort((a, b) =>
      shipsWide(a.shipsTo) - shipsWide(b.shipsTo)
      || ROLE_ORDER[a.role] - ROLE_ORDER[b.role]
      || (a.bestsellerRank ?? Number.MAX_SAFE_INTEGER) - (b.bestsellerRank ?? Number.MAX_SAFE_INTEGER)
      || a.name.localeCompare(b.name));

/**
 * Le nombre affiché à côté du niveau : les semenciers **comptés** par la règle de la culture
 * (§ 0.2, `tierRule.countTypes`) — jamais les places de marché ni les associations —, dédoublonnés
 * par groupe. C'est le même comptage que la phrase de la règle affichée dans les détails.
 */
export const countedSuppliers = (
  entries: readonly MarketSupplier[], refs: ReadonlyMap<string, Supplier>, countTypes: readonly string[],
): number => {
  const groups = new Set<string>();
  for (const e of entries) {
    const ref = refs.get(e.id);
    if (!ref || !countTypes.includes(ref.type)) continue;
    groups.add(ref.groupId ?? ref.id);
  }
  return groups.size;
};
