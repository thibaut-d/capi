// Le calendrier (spec moteur § 7.3) : en quinzaines, dans le repère local de la ville.
import { dailySeries, fromNorthFrame, toNorthFrame, type ClimateCity } from './climate';
import { judgeOutdoor, seasonNeedGdd, seasonWindow } from './outdoor';
import type { EngineConfig, Mean, Means, Needs } from './types';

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
  const secondYear = means.overwinter && needs.overwinter?.value;
  const seedling = cfg.season.seedlingAgeDays + (means.earlyStart && !secondYear ? cfg.earlyStart.extraSeedlingDays : 0);
  const base = needs.lateSeason?.value ? cfg.lateSeason.gddBaseC : cfg.season.gddBaseC;
  const gain = means.shelter ? cfg.shelter.tempGainC : 0;
  const tm = dailySeries(c.tm);
  let sum = 0, fruit: number | null = null;
  for (let d = w.start; d <= w.end; d++) {
    sum += Math.max(0, tm[(d - 1) % 365]! + gain - base);
    if (sum >= need[0]) { fruit = d; break; }
  }
  const noFrost = w.basis === 'none';
  const basis = secondYear ? needs.overwinter?.basis : needs.season?.basis;
  const estimated = !!means.shelter || !!(means.earlyStart && !secondYear) || basis === 'estimated' || w.basis === 'estimated';
  return {
    sow: local(noFrost ? w.start : w.start - seedling),
    plantOut: noFrost ? null : local(w.start),
    firstFruit: fruit === null ? null : local(fruit),
    bringIn: means.overwinter && !noFrost && city.firstFrost !== null ? toFortnight(city.firstFrost - 14) : null,
    estimated,
  };
}

/** Mêmes moyens que la fiche. Conserver le rappel de protection des plants déjà présents. */
export function reminderCalendar(needs: Needs, city: ClimateCity, owned: Means, cfg: EngineConfig): Calendar | null {
  const judgement = judgeOutdoor(needs, city, owned, cfg);
  const calendar = calendarFor(needs, city, judgement.means, cfg);
  if (!calendar || !owned.overwinter || calendar.bringIn) return calendar;
  const winter = calendarFor(needs, city, [...judgement.means, 'overwinter'], cfg);
  return { ...calendar, bringIn: winter?.bringIn ?? null };
}
