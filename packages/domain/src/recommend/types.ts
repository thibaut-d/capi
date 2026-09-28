// Le contrat du moteur (spec moteur § 5.1, extension de la spec socle § 11).
export type CheckStatus = 'ok' | 'warn' | 'no' | 'unknown';
export type Criterion = 'season' | 'heat' | 'height' | 'rootVolume' | 'light';
export type Basis = 'sourced' | 'estimated';

/** Un critère jugé. `reason` est une clé i18n. `strong` : `ok` avec une marge confortable (§ 5.1). */
export type Check = {
  criterion: Criterion;
  status: CheckStatus;
  reason: string;
  basis?: Basis;
  strong?: boolean;
  expert?: Record<string, number | string>;
};

/** ✅✅ · ✅ · ⚠️ · ❌ · ❔ (tout inconnu). */
export type Verdict = 'great' | 'good' | 'limited' | 'no' | 'unknown';

/** Un besoin de variété : la valeur, sa base, sa raison (clé ou texte court), ses sources. */
export type Need<T> = { value: T; basis: Basis; reason: string; sources?: string[] };

export type Needs = {
  /** Jours du repiquage au premier fruit mûr. */
  season?: Need<[number, number]>;
  heat?: Need<'low' | 'medium' | 'high'>;
  lateSeason?: Need<boolean>;
  overwinter?: Need<boolean>;
  /** Hauteur naturelle et, si connue, tolérance à la taille. */
  height?: Need<{ cm: [number, number]; pruning?: 'low' | 'medium' | 'high' }>;
  /** Volume minimal pour produire, et conseillé si connu (L). */
  pot?: Need<{ minL: number; recommendedL?: number }>;
  light?: Need<'low' | 'medium' | 'high' | 'veryHigh'>;
  /** Fruits mûrs observés derrière une fenêtre sans LED (axe fenêtre, événement M). */
  windowTested?: boolean;
};

export const MEANS = ['earlyStart', 'shelter', 'overwinter'] as const;
export type Mean = (typeof MEANS)[number];
export type Means = Partial<Record<Mean, boolean | undefined>>;

type Reasoned<T> = T & { reason: string; sources?: string[] | undefined };

/** Le bloc `engine` de crops/<crop>.json, vu du domaine (structurel : le domaine n'importe pas le contenu). */
export type EngineConfig = {
  season: Reasoned<{
    gddBaseC: number;
    gddPerDay: number;
    comfortMargin: number;
    transplantAfterFrostDays: number;
    nightMinC: number;
    seedlingAgeDays: number;
  }>;
  frost: Reasoned<{ tnThresholdC: number }>;
  heat: Reasoned<{ warnBelowC: number; noBelowC: number }>;
  earlyStart: Reasoned<{ gddSaved: number; extraSeedlingDays: number }>;
  shelter: Reasoned<{ extendDays: number; tempGainC: number }>;
  lateSeason: Reasoned<{ gddBaseC: number }>;
  overwinter: Reasoned<{ needGdd: [number, number] }>;
  potFromSmallContainerScore: Reasoned<{ byScore: Record<string, number> }>;
  lightLevels: Reasoned<{ byLedPpfd: { minPpfd: number; level: 'low' | 'medium' | 'high' | 'veryHigh' }[]; windowSouth: 'low' | 'medium'; windowOther: 'low' }>;
  estimates: {
    species: string;
    season?: [number, number] | undefined;
    heat?: 'low' | 'medium' | 'high' | undefined;
    lateSeason?: boolean | undefined;
    overwinter?: boolean | undefined;
    heightCm?: [number, number] | undefined;
    light?: 'low' | 'medium' | 'high' | 'veryHigh' | undefined;
    reason: string;
    sources?: string[] | undefined;
  }[];
};

/** Hauteur utile dérivée d'un setup (inchangé). */
export type Derived<T> = { valueCm: T; confidence: 'measured' | 'computed' | 'unknown'; missing: string[] };
/** `pruningTolerance` est facultatif : un trait sans source ne s'écrit pas (décision du 2026-09-23). */
export type VarietyHeightTraits = { heightCm: [number, number]; pruningTolerance?: 'low' | 'medium' | 'high' | undefined };
