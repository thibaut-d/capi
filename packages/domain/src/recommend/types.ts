export type CheckStatus = 'ok' | 'warn' | 'no';
export type Check = { criterion: 'height'; status: CheckStatus; reason: string; expert?: Record<string, number | string> };
/** `pruningTolerance` est facultatif : un trait sans source ne s'écrit pas (décision du 2026-09-23). */
export type VarietyHeightTraits = { heightCm: [number, number]; pruningTolerance?: 'low' | 'medium' | 'high' | undefined };
export type Derived<T> = { valueCm: T; confidence: 'measured' | 'computed' | 'unknown'; missing: string[] };
