import type { Setup } from '../setup/schema';
import { UNBOUNDED_ENVIRONMENTS } from '../setup/schema';
import type { Check, Derived, VarietyHeightTraits } from './types';

// hauteur atteignable avec taille, part de la hauteur naturelle max — règle provisoire à sourcer, feature 6
const PRUNED_FRACTION = { high: 0.5, medium: 0.7, low: 0.9 } as const;
const MARGIN = 1.15; // 15 % d'air au-dessus du plant

export function usablePlantHeightCm(setup: Setup): Derived<number> {
  const env = setup.environment;
  if (!env) return { valueCm: Number.POSITIVE_INFINITY, confidence: 'unknown', missing: ['environment.kind'] };
  if ((UNBOUNDED_ENVIRONMENTS as readonly string[]).includes(env.kind)) {
    return { valueCm: Number.POSITIVE_INFINITY, confidence: 'computed', missing: [] };
  }
  if (env.usableHeightCm !== undefined) return { valueCm: env.usableHeightCm, confidence: 'measured', missing: [] };
  if (env.heightCm === undefined) {
    return { valueCm: Number.POSITIVE_INFINITY, confidence: 'unknown', missing: ['environment.heightCm'] };
  }
  const pot = setup.container?.heightCm ?? 0;
  const lamp = setup.light?.sources.reduce((m, s) => Math.max(m, (s.fixtureHeightCm ?? 0) + (s.distanceCm ?? 0)), 0) ?? 0;
  return { valueCm: Math.max(0, env.heightCm - pot - lamp), confidence: 'computed', missing: [] };
}

export function checkHeight(variety: VarietyHeightTraits, setup: Setup, pruning: boolean): Check {
  const usable = usablePlantHeightCm(setup);
  if (usable.confidence === 'unknown') {
    return { criterion: 'height', status: 'warn', reason: 'height.unknown', expert: { missing: usable.missing.join(',') } };
  }
  const [minH, maxH] = variety.heightCm;
  const expert = { usableCm: usable.valueCm, varietyMinCm: minH, varietyMaxCm: maxH };
  if (maxH * MARGIN <= usable.valueCm) {
    return { criterion: 'height', status: 'ok', reason: 'height.fitsWithMargin', expert };
  }
  if (maxH <= usable.valueCm) {
    return { criterion: 'height', status: 'ok', reason: 'height.fitsTight', expert };
  }
  const pruned = maxH * PRUNED_FRACTION[variety.pruningTolerance];
  if (pruning && variety.pruningTolerance !== 'low' && pruned <= usable.valueCm) {
    return { criterion: 'height', status: 'warn', reason: 'height.fitsIfPruned', expert: { ...expert, prunedCm: pruned } };
  }
  return { criterion: 'height', status: 'no', reason: 'height.tooTall', expert };
}
