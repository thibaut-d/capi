// Les besoins d'une variété (spec moteur § 3) : traits de la fiche d'abord, estimation par espèce à
// défaut, rien sinon. Appelée au build (index léger) : le résultat est le même partout.
import type { EngineConfig, Need, Needs } from './types';

type Estimable = { estimated?: boolean | undefined; why?: { fr: string } | undefined };
type Level = 'low' | 'medium' | 'high';

/** Ce que `deriveNeeds` lit d'une fiche — structurel, compatible avec le schéma v4. */
export type NeedsInput = {
  chili?: { species: string } | undefined;
  plant?: { heightCm?: ({ range: readonly [number, number] } & Estimable) | undefined } | undefined;
  scores?: { smallContainer?: { score: number } | undefined } | undefined;
  traits?: {
    maturationDays?: ({ range: readonly [number, number]; from: string } & Estimable) | undefined;
    coldTolerance?: ({ level: Level } & Estimable) | undefined;
    lateSeason?: ({ level: Level } & Estimable) | undefined;
    perennial?: ({ value: boolean } & Estimable) | undefined;
    pruningTolerance?: ({ level: Level } & Estimable) | undefined;
    potMinL?: ({ value: number } & Estimable) | undefined;
    potRecommendedL?: ({ range: readonly [number, number] } & Estimable) | undefined;
    lightNeed?: ({ level: 'low' | 'medium' | 'high' | 'veryHigh' } & Estimable) | undefined;
  } | undefined;
  evidence?: { windowProduction?: { events: readonly string[] } | undefined } | undefined;
};

const INVERT: Record<Level, Level> = { low: 'high', medium: 'medium', high: 'low' };

function fromTrait<T>(value: T, t: Estimable): Need<T> {
  return t.estimated ? { value, basis: 'estimated', reason: t.why?.fr ?? 'needs.estimatedInVariety' } : { value, basis: 'sourced', reason: 'needs.fromVariety' };
}

export function deriveNeeds(v: NeedsInput, cfg: EngineConfig): Needs {
  const t = v.traits ?? {};
  const est = cfg.estimates.find((e) => e.species === v.chili?.species);
  const fromEst = <T>(value: T | undefined): Need<T> | undefined =>
    value === undefined || !est ? undefined : { value, basis: 'estimated', reason: est.reason, ...(est.sources ? { sources: est.sources } : {}) };
  const out: Needs = {};

  if (t.maturationDays) {
    const shift = t.maturationDays.from === 'sowing' ? cfg.season.seedlingAgeDays : 0;
    const [a, b] = t.maturationDays.range;
    out.season = fromTrait([Math.max(1, a - shift), Math.max(1, b - shift)] as [number, number], t.maturationDays);
  } else {
    const s = fromEst(est?.season);
    if (s) out.season = s;
  }

  const heat = t.coldTolerance ? fromTrait(INVERT[t.coldTolerance.level], t.coldTolerance) : fromEst(est?.heat);
  if (heat) out.heat = heat;

  const late = t.lateSeason ? fromTrait(t.lateSeason.level === 'high', t.lateSeason) : fromEst(est?.lateSeason);
  if (late) out.lateSeason = late;

  const over = t.perennial ? fromTrait(t.perennial.value, t.perennial) : fromEst(est?.overwinter);
  if (over) out.overwinter = over;

  if (v.plant?.heightCm) {
    const cm = [...v.plant.heightCm.range] as [number, number];
    out.height = fromTrait({ cm, ...(t.pruningTolerance ? { pruning: t.pruningTolerance.level } : {}) }, v.plant.heightCm);
  } else if (est?.heightCm) {
    out.height = fromEst({ cm: est.heightCm })!;
  }

  if (t.potMinL) {
    out.pot = fromTrait({ minL: t.potMinL.value, ...(t.potRecommendedL ? { recommendedL: t.potRecommendedL.range[0] } : {}) }, t.potMinL);
  } else if (v.scores?.smallContainer) {
    const minL = cfg.potFromSmallContainerScore.byScore[String(Math.floor(v.scores.smallContainer.score))];
    if (minL !== undefined) out.pot = { value: { minL }, basis: 'estimated', reason: cfg.potFromSmallContainerScore.reason };
  }

  const light = t.lightNeed ? fromTrait(t.lightNeed.level, t.lightNeed) : fromEst(est?.light);
  if (light) out.light = light;

  if (v.evidence?.windowProduction?.events.includes('M')) out.windowTested = true;
  return out;
}
