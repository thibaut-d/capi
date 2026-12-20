// Dehors : saison et chaleur (spec moteur § 5.2). Repère nord pour tous les calculs.
import { dailySeries, firstDayAtLeast, gdd, toNorthFrame, type ClimateCity } from './climate';
import { MEANS, type Check, type EngineConfig, type Mean, type Means, type Needs, type Verdict } from './types';
import { VERDICT_RANK, verdictOf } from './verdict';

export type Window = { start: number; end: number; basis: 'measured' | 'estimated' | 'none' } | null;

export function seasonWindow(cityIn: ClimateCity, means: Means, cfg: EngineConfig): Window {
  const c = toNorthFrame(cityIn);
  const gain = means.shelter ? cfg.shelter.tempGainC : 0;
  const ext = means.shelter ? cfg.shelter.extendDays : 0;
  const tn = dailySeries(c.tn).map((x) => x + gain);
  const nights = firstDayAtLeast(tn, cfg.season.nightMinC);
  // Sans gel, la saison court toute l'année… à partir du jour où les nuits passent le seuil de
  // nouaison : Delhi (7 °C en janvier) ne se sème pas début janvier.
  if (c.frostBasis === 'none') return nights === null ? null : { start: nights, end: 365, basis: 'none' };
  if (nights === null || c.lastFrost === null || c.firstFrost === null) return null;
  const start = Math.max(c.lastFrost + cfg.season.transplantAfterFrostDays - ext, nights);
  // Première gelée après le 31 décembre (hiver doux) : l'année suivante, en jours au-delà de 365.
  // Une seule date (last === first) : seul le jour le plus froid gèle, la saison boucle aussi.
  const end = (c.firstFrost <= c.lastFrost ? c.firstFrost + 365 : c.firstFrost) + ext;
  return end > start ? { start, end, basis: c.frostBasis } : null;
}

export function shelterEffect(city: ClimateCity, cfg: EngineConfig) {
  const outdoors = seasonWindow(city, {}, cfg);
  const sheltered = seasonWindow(city, { shelter: true }, cfg);
  if (!outdoors || !sheltered) return null;
  return { earlier: outdoors.start - sheltered.start, later: sheltered.end - outdoors.end };
}

export function seasonNeedGdd(needs: Needs, means: Means, cfg: EngineConfig): [number, number] | null {
  if (means.overwinter && needs.overwinter?.value) return cfg.overwinter.needGdd;
  if (!needs.season) return null;
  const saved = means.earlyStart ? cfg.earlyStart.gddSaved : 0;
  const [a, b] = needs.season.value;
  return [Math.max(0, a * cfg.season.gddPerDay - saved), Math.max(0, b * cfg.season.gddPerDay - saved)];
}

export function checkSeason(needs: Needs, city: ClimateCity, means: Means, cfg: EngineConfig): Check {
  const need = seasonNeedGdd(needs, means, cfg);
  if (!need) return { criterion: 'season', status: 'unknown', reason: 'season.unknown' };
  const secondYear = !!(means.overwinter && needs.overwinter?.value);
  // Un plant hiverné utilise un besoin distinct, sans crédit de semis anticipé.
  const basis = means.shelter ? 'estimated' : secondYear ? needs.overwinter!.basis : needs.season!.basis;
  const w = seasonWindow(city, means, cfg);
  if (!w) return { criterion: 'season', status: 'no', reason: 'season.noWindow', basis: city.frostBasis === 'estimated' ? 'estimated' : basis };
  const c = toNorthFrame(city);
  const base = needs.lateSeason?.value ? cfg.lateSeason.gddBaseC : cfg.season.gddBaseC;
  const gain = means.shelter ? cfg.shelter.tempGainC : 0;
  // Comme dans le calendrier, juger sur le cumul réel avant de l’arrondir pour la lecture.
  const available = gdd(c.tm, w.start, w.end, base, gain);
  const earlyGain = !secondYear && means.earlyStart && cfg.earlyStart.gddSaved > 0;
  const estimated = earlyGain || basis === 'estimated' || w.basis === 'estimated' ? 'estimated' : 'sourced';
  const expert = { availableGdd: Math.round(available), needMinGdd: Math.round(need[0]), needMaxGdd: Math.round(need[1]), windowStart: w.start, windowEnd: w.end };
  const ok = secondYear ? 'season.secondYear' : 'season.ripens';
  if (available >= need[1] * cfg.season.comfortMargin) return { criterion: 'season', status: 'ok', reason: ok, basis: estimated, strong: true, expert };
  if (available >= need[1]) return { criterion: 'season', status: 'ok', reason: ok, basis: estimated, expert };
  if (available >= need[0]) return { criterion: 'season', status: 'warn', reason: secondYear ? 'season.secondYear' : 'season.short', basis: estimated, expert };
  return { criterion: 'season', status: 'no', reason: 'season.tooShort', basis: estimated, expert };
}

export function checkHeat(needs: Needs, city: ClimateCity, means: Means, cfg: EngineConfig): Check {
  if (!needs.heat) return { criterion: 'heat', status: 'unknown', reason: 'heat.unknown' };
  const gain = means.shelter ? cfg.shelter.tempGainC : 0;
  const warmNights = Math.max(...city.tn) + gain;
  const expert = { warmNightsC: Math.round(warmNights * 10) / 10 };
  const basis = means.shelter ? 'estimated' : needs.heat.basis;
  if (needs.heat.value === 'low') return { criterion: 'heat', status: 'ok', reason: 'heat.ok', basis, strong: true, expert };
  if (warmNights < cfg.heat.noBelowC) return { criterion: 'heat', status: needs.heat.value === 'high' ? 'no' : 'warn', reason: 'heat.coldNights', basis, expert };
  if (warmNights < cfg.heat.warnBelowC && needs.heat.value === 'high') return { criterion: 'heat', status: 'warn', reason: 'heat.coolNights', basis, expert };
  return { criterion: 'heat', status: 'ok', reason: 'heat.ok', basis, strong: warmNights >= cfg.heat.warnBelowC + 3, expert };
}

export type OutdoorJudgement = { verdict: Verdict; estimated: boolean; means: Mean[]; checks: Check[]; unlocks: { mean: Mean; verdict: Verdict }[] };

/** Toutes les combinaisons d'une liste de moyens, de la plus simple à la plus chargée. */
function combos(list: Mean[]): Mean[][] {
  const out: Mean[][] = [[]];
  for (const m of list) for (const c of [...out]) out.push([...c, m]);
  return out.sort((a, b) => a.length - b.length);
}

function judgeWith(needs: Needs, city: ClimateCity, used: Mean[], cfg: EngineConfig) {
  const means: Means = Object.fromEntries(used.map((m) => [m, true]));
  const checks = [checkSeason(needs, city, means, cfg), checkHeat(needs, city, means, cfg)];
  return { ...verdictOf(checks), checks, means: used };
}

/** La combinaison la plus simple de moyens possédés qui donne le meilleur verdict ; ce qu'un moyen non possédé ouvrirait. */
export function judgeOutdoor(needs: Needs, city: ClimateCity, owned: Means, cfg: EngineConfig): OutdoorJudgement {
  const have = MEANS.filter((m) => owned[m]);
  // Le moins d'effort qui suffit : la première combinaison (de la plus simple à la plus chargée) qui
  // rend la variété adaptée (✅ ou mieux) ; aucun moyen n'est ajouté pour passer de ✅ à ✅✅. Sinon,
  // la plus simple au meilleur verdict.
  let best = judgeWith(needs, city, [], cfg);
  for (const c of combos(have)) {
    const j = judgeWith(needs, city, c, cfg);
    if (VERDICT_RANK[j.verdict] > VERDICT_RANK[best.verdict]) best = j;
    if (VERDICT_RANK[best.verdict] >= VERDICT_RANK.good) break;
  }
  const unlocks = MEANS.filter((m) => !owned[m])
    .map((m) => ({ mean: m, verdict: judgeWith(needs, city, [...have, m], cfg).verdict }))
    .filter((u) => VERDICT_RANK[u.verdict] > VERDICT_RANK[best.verdict] && u.verdict !== 'unknown');
  return { ...best, unlocks };
}
