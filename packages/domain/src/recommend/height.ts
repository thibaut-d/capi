import type { Setup } from '../setup/schema';
import { isLamp, UNBOUNDED_ENVIRONMENTS } from '../setup/schema';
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
  const missing: string[] = [];
  const pot = setup.container?.kind === 'ground' ? 0 : setup.container?.heightCm;
  if (pot === undefined) missing.push('container.heightCm');
  let lamp = 0;
  if (!setup.light?.sources.length) missing.push('light.sources');
  setup.light?.sources.forEach((source, i) => {
    if (!isLamp(source.kind)) return;
    const { fixtureHeightCm, distanceCm } = source;
    if (fixtureHeightCm === undefined) missing.push(`light.sources.${i}.fixtureHeightCm`);
    if (distanceCm === undefined) missing.push(`light.sources.${i}.distanceCm`);
    if (fixtureHeightCm !== undefined && distanceCm !== undefined) lamp = Math.max(lamp, fixtureHeightCm + distanceCm);
  });
  if (pot === undefined || missing.length) return { valueCm: Number.POSITIVE_INFINITY, confidence: 'unknown', missing };
  return { valueCm: Math.max(0, env.heightCm - pot - lamp), confidence: 'computed', missing: [] };
}

export function checkHeight(variety: VarietyHeightTraits, setup: Setup, pruning: boolean): Check {
  const usable = usablePlantHeightCm(setup);
  if (usable.confidence === 'unknown') {
    return { criterion: 'height', status: 'unknown', reason: 'height.unknown', expert: { missing: usable.missing.join(',') } };
  }
  const [minH, maxH] = variety.heightCm;
  const expert = { usableCm: usable.valueCm, varietyMinCm: minH, varietyMaxCm: maxH };
  if (maxH * MARGIN <= usable.valueCm) {
    return { criterion: 'height', status: 'ok', reason: 'height.fitsWithMargin', strong: true, expert };
  }
  if (maxH <= usable.valueCm) {
    return { criterion: 'height', status: 'ok', reason: 'height.fitsTight', expert };
  }
  // Le plant dépasse à sa hauteur naturelle. La taille ne peut le rattraper que si la fiche dit ce
  // qu'elle supporte — et ce trait est facultatif depuis le 2026-09-23 (un trait sans source ne
  // s'écrit pas). Sans lui, on ne tranche pas : on dit la donnée qui manque, on n'invente pas un
  // verdict « trop haut » que la taille démentirait peut-être.
  if (pruning) {
    if (variety.pruningTolerance === undefined) {
      return { criterion: 'height', status: 'unknown', reason: 'height.unknown', expert: { ...expert, missing: 'pruningTolerance' } };
    }
    const pruned = maxH * PRUNED_FRACTION[variety.pruningTolerance];
    if (variety.pruningTolerance !== 'low' && pruned <= usable.valueCm) {
      return { criterion: 'height', status: 'warn', reason: 'height.fitsIfPruned', expert: { ...expert, prunedCm: pruned } };
    }
  }
  return { criterion: 'height', status: 'no', reason: 'height.tooTall', expert };
}
