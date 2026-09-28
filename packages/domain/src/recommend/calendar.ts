// Le calendrier (spec moteur § 7.3) : en quinzaines, dans le repère local de la ville.
import { dailySeries, fromNorthFrame, toNorthFrame, type ClimateCity } from './climate';
import { seasonNeedGdd, seasonWindow } from './outdoor';
import type { EngineConfig, Mean, Needs } from './types';

export type Fortnight = { month: number; half: 1 | 2 };
export type Calendar = { sow: Fortnight; plantOut: Fortnight | null; firstFruit: Fortnight | null; bringIn: Fortnight | null; estimated: boolean };

const START = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
export function toFortnight(day: number): Fortnight {
  const d = ((day - 1 + 365) % 365) + 1;
  let m = 11;
  while (START[m]! >= d) m--;
  return { month: m + 1, half: d - START[m]! <= 15 ? 1 : 2 };
}

export function calendarFor(needs: Needs, city: ClimateCity, used: Mean[], cfg: EngineConfig): Calendar | null {
  const means = Object.fromEntries(used.map((m) => [m, true]));
  const need = seasonNeedGdd(needs, means, cfg);
  const w = seasonWindow(city, means, cfg);
  if (!need || !w) return null;
  const c = toNorthFrame(city);
  const local = (d: number) => toFortnight(fromNorthFrame(city, d));
  const seedling = cfg.season.seedlingAgeDays + (means.earlyStart ? cfg.earlyStart.extraSeedlingDays : 0);
  const base = needs.lateSeason?.value ? cfg.lateSeason.gddBaseC : cfg.season.gddBaseC;
  const gain = means.shelter ? cfg.shelter.tempGainC : 0;
  const tm = dailySeries(c.tm);
  let sum = 0, fruit: number | null = null;
  for (let d = w.start; d <= w.end; d++) {
    sum += Math.max(0, tm[(d - 1) % 365]! + gain - base);
    if (sum >= need[0]) { fruit = d; break; }
  }
  const noFrost = w.basis === 'none';
  const estimated = (needs.season?.basis ?? needs.overwinter?.basis) === 'estimated' || w.basis === 'estimated';
  return {
    sow: local(noFrost ? w.start : w.start - seedling),
    plantOut: noFrost ? null : local(w.start),
    firstFruit: fruit === null ? null : local(fruit),
    bringIn: means.overwinter && !noFrost ? local(w.end - 14) : null,
    estimated,
  };
}
