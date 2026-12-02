// Les cinq familles de « Explorer » et leurs seize chapitres (docs/content/guide-plan.md § 1 bis,
// « Liste des chapitres »). Les ids sont figés ; les titres vivent dans `apps/web/src/i18n/ui.ts`.

export const CHAPTER_IDS = [
  'demarrer', 'semer', 'installer',
  'climat', 'arroser', 'nourrir', 'terreau-coco', 'sol-vivant-pleine-terre', 'hydro-aquaponie', 'conduire',
  'probleme', 'betes',
  'recolter-cuisiner',
  'comprendre-piment', 'vie-invisible', 'graines',
] as const;
export type ChapterId = (typeof CHAPTER_IDS)[number];

export const FAMILY_IDS = ['start', 'grow', 'care', 'harvest', 'understand'] as const;
export type FamilyId = (typeof FAMILY_IDS)[number];

export type GuideFamily = { id: FamilyId; chapters: ChapterId[] };

/** Répartition proposée par l'agent, à confirmer à l'usage (guide-plan.md § 1 bis). */
export const GUIDE_FAMILIES: GuideFamily[] = [
  { id: 'start', chapters: ['demarrer', 'semer', 'installer'] },
  { id: 'grow', chapters: ['climat', 'arroser', 'nourrir', 'terreau-coco', 'sol-vivant-pleine-terre', 'hydro-aquaponie', 'conduire'] },
  { id: 'care', chapters: ['probleme', 'betes'] },
  { id: 'harvest', chapters: ['recolter-cuisiner'] },
  { id: 'understand', chapters: ['comprendre-piment', 'vie-invisible', 'graines'] },
];
