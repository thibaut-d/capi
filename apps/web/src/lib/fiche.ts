// Dérivations d'affichage de la fiche longue (docs/content/variety-data-design.md § 4, § 4.1, § 5 ;
// variety-card-structure.md § 1, § 3). Rien de ce qui est ici n'est saisi dans le contenu : accent,
// niveau, repère d'échelle, ordre des semenciers se calculent à l'affichage.
//
// Aucune chaîne visible : ces fonctions rendent des **clés d'i18n** (src/i18n/ui.ts) ou des nombres ;
// la page traduit. Module de page, pas de `src/ui/**` : les composants restent sans contenu.
import type { Crop, LocalizedText, Supplier, Traits, Variety } from '@capi/content/schemas';
import type { UiKey } from '../i18n/ui';

// Les unions d'énumérations sont dérivées des types du schéma plutôt que redéclarées.
type ColorTag = NonNullable<Variety['fruit']>['color']['tags'][number];
type AccentTag = 'red' | 'orange' | 'yellow' | 'green' | 'purple' | 'brown' | 'white';
type LevelTag = Traits['heatTolerance']['level'];
type LightLevel = Traits['lightNeed']['level'];
type FrostLevel = NonNullable<Traits['frostTolerance']>['level'];
type MaturationFrom = Traits['maturationDays']['from'];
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

/** `accent` n'est plus saisi (§ 4.1) : il se dérive de `fruit.color.tags[0]`. */
const ACCENT_BY_COLOR: Record<ColorTag, AccentTag> = {
  red: 'red', orange: 'orange', yellow: 'yellow', green: 'green', purple: 'purple',
  chocolate: 'brown', white: 'white', peach: 'orange', black: 'purple',
};
export const accentOf = (tags: readonly ColorTag[]): AccentTag => ACCENT_BY_COLOR[tags[0] ?? 'red'];

/** Repère d'échelle (§ 9 du design) : le premier palier qui contient la valeur haute. */
export const scaleRef = (steps: readonly ScaleReference[], cm: number): LocalizedText | undefined =>
  steps.find((s) => cm <= s.maxCm)?.ref;

/**
 * Les fichiers de scores ornent le libellé fermé d'un axe : « ~ » quand la note vient de l'espèce,
 * « (annoncé) » quand elle vient d'un chiffre vendeur, « Estimé — » en préfixe. L'écran affiche le
 * libellé nu et déplace le « ~ » devant la note (« ~3/5 », maquette).
 */
export const readLabel = (label: string, estimated = false): { text: string; tilde: boolean } => {
  const tilde = estimated || /~\s*$/.test(label) || /^Estim/i.test(label);
  const text = label.replace(/~\s*$/, '').replace(/^Estimé\s*—\s*/i, '').trim();
  return { text, tilde };
};

/** Initiales de la pastille d'un semencier : les capitales du nom, sinon ses deux premières lettres. */
export const initials = (name: string): string => {
  const caps = name.replace(/[^A-ZÀ-Þ]/g, '');
  return (caps.length >= 2 ? caps.slice(0, 2) : name.slice(0, 2).toUpperCase());
};

/** Nom d'affichage d'une fiche absente du catalogue : son identifiant, jamais un nom inventé. */
export const slugTitle = (varietyId: string): string =>
  varietyId.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

/** Étiquette courte d'une licence Creative Commons (« CC-BY-SA-3.0 » → « CC BY-SA »). */
export const ccLabel = (license: string): string =>
  license === 'CC0' ? 'CC0' : license.startsWith('CC-') ? license.replace(/^CC-/, 'CC ').replace(/-\d.*$/, '') : '';
export const LICENSE_KEY: Record<string, UiKey> = { 'public-domain': 'licensePublicDomain', generated: 'licenseGenerated' };

// — Tables de clés i18n par énumération —
export const COLOR_KEY: Record<ColorTag, UiKey> = {
  red: 'colorRed', orange: 'colorOrange', yellow: 'colorYellow', green: 'colorGreen', purple: 'colorPurple',
  chocolate: 'colorChocolate', white: 'colorWhite', peach: 'colorPeach', black: 'colorBlack',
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
 * écrit dans la fiche.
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
