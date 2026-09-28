import type { Check, Verdict } from './types';

/** Spec moteur § 5.1 : le pire statut connu plafonne ; `unknown` ne plafonne pas ; tout inconnu = « on ne sait pas ». */
export function verdictOf(checks: Check[]): { verdict: Verdict; estimated: boolean } {
  const known = checks.filter((c) => c.status !== 'unknown');
  const estimated = known.some((c) => c.basis === 'estimated');
  if (known.length === 0) return { verdict: 'unknown', estimated: false };
  if (known.some((c) => c.status === 'no')) return { verdict: 'no', estimated };
  if (known.some((c) => c.status === 'warn')) return { verdict: 'limited', estimated };
  // ✅✅ demande une marge confortable sur **tous** les critères : un inconnu ne plafonne pas à ⚠️,
  // mais il empêche d'affirmer la marge.
  return { verdict: checks.every((c) => c.strong) ? 'great' : 'good', estimated };
}

export const VERDICT_RANK: Record<Verdict, number> = { great: 4, good: 3, limited: 2, no: 1, unknown: 0 };
