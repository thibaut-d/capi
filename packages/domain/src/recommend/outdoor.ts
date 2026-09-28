// Dehors : saison et chaleur (spec moteur § 5.2). Repère nord pour tous les calculs.
import { dailySeries, firstDayAtLeast, gdd, toNorthFrame, type ClimateCity } from './climate';
import type { Check, EngineConfig, Means, Needs } from './types';

export type Window = { start: number; end: number; basis: 'measured' | 'estimated' | 'none' } | null;

export function seasonWindow(cityIn: ClimateCity, means: Means, cfg: EngineConfig): Window {
  const c = toNorthFrame(cityIn);
  if (c.frostBasis === 'none') return { start: 1, end: 365, basis: 'none' };
  const gain = means.shelter ? cfg.shelter.tempGainC : 0;
  const ext = means.shelter ? cfg.shelter.extendDays : 0;
  const tn = dailySeries(c.tn).map((x) => x + gain);
  const nights = firstDayAtLeast(tn, cfg.season.nightMinC);
  if (nights === null || c.lastFrost === null || c.firstFrost === null) return null;
  const start = Math.max(c.lastFrost + cfg.season.transplantAfterFrostDays - ext, nights);
  const end = c.firstFrost + ext;
  return end > start ? { start, end, basis: c.frostBasis } : null;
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
  const basis = secondYear ? needs.overwinter!.basis : needs.season!.basis;
  const w = seasonWindow(city, means, cfg);
  if (!w) return { criterion: 'season', status: 'no', reason: 'season.noWindow', basis };
  const c = toNorthFrame(city);
  const base = needs.lateSeason?.value ? cfg.lateSeason.gddBaseC : cfg.season.gddBaseC;
  const gain = means.shelter ? cfg.shelter.tempGainC : 0;
  const available = Math.round(gdd(c.tm, w.start, w.end, base, gain));
  const estimated = basis === 'estimated' || w.basis === 'estimated' ? 'estimated' : 'sourced';
  const expert = { availableGdd: available, needMinGdd: Math.round(need[0]), needMaxGdd: Math.round(need[1]), windowStart: w.start, windowEnd: w.end };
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
  const basis = needs.heat.basis;
  if (needs.heat.value === 'low') return { criterion: 'heat', status: 'ok', reason: 'heat.ok', basis, strong: true, expert };
  if (warmNights < cfg.heat.noBelowC) return { criterion: 'heat', status: needs.heat.value === 'high' ? 'no' : 'warn', reason: 'heat.coldNights', basis, expert };
  if (warmNights < cfg.heat.warnBelowC && needs.heat.value === 'high') return { criterion: 'heat', status: 'warn', reason: 'heat.coolNights', basis, expert };
  return { criterion: 'heat', status: 'ok', reason: 'heat.ok', basis, strong: warmNights >= cfg.heat.warnBelowC + 3, expert };
}
