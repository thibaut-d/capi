export type CheckStatus = 'ok' | 'warn' | 'no';
export type Check = { criterion: 'height'; status: CheckStatus; reason: string; expert?: Record<string, number | string> };
export type VarietyHeightTraits = { heightCm: [number, number]; pruningTolerance: 'low' | 'medium' | 'high' };
export type Derived<T> = { valueCm: T; confidence: 'measured' | 'computed' | 'unknown'; missing: string[] };
