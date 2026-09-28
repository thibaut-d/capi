// Données partagées des tests du moteur : configuration de culture, villes, besoins types.
import type { ClimateCity } from '../src/recommend/climate';
import type { EngineConfig } from '../src/recommend/types';

const r = { reason: 'raison de test assez longue' };
export const cfg: EngineConfig = {
  season: { gddBaseC: 10, gddPerDay: 15, comfortMargin: 1.25, transplantAfterFrostDays: 14, nightMinC: 10, seedlingAgeDays: 56, ...r },
  frost: { tnThresholdC: 4, ...r },
  heat: { warnBelowC: 15, noBelowC: 10, ...r },
  earlyStart: { gddSaved: 150, extraSeedlingDays: 28, ...r },
  shelter: { extendDays: 21, tempGainC: 2, ...r },
  lateSeason: { gddBaseC: 7, ...r },
  overwinter: { needGdd: [700, 900], ...r },
  potFromSmallContainerScore: { byScore: { '5': 2, '4': 5, '3': 10, '2': 20, '1': 30 }, ...r },
  lightLevels: { byLedPpfd: [{ minPpfd: 0, level: 'low' }, { minPpfd: 250, level: 'medium' }, { minPpfd: 400, level: 'high' }, { minPpfd: 700, level: 'veryHigh' }], windowSouth: 'medium', windowOther: 'low', ...r },
  estimates: [
    { species: 'annuum', season: [65, 85], heat: 'medium', lateSeason: false, overwinter: false, heightCm: [40, 80], light: 'medium', reason: 'estimation annuum de test' },
    { species: 'pubescens', season: [120, 160], heat: 'low', lateSeason: true, overwinter: true, heightCm: [100, 200], light: 'medium', reason: 'estimation pubescens de test' },
  ],
};

export const city = (tm: number[], tn: number[], lastFrost: number | null, firstFrost: number | null, extra: Partial<ClimateCity> = {}): ClimateCity => ({
  name: 'X', country: 'FR', lat: 45, lon: 5, alt: 100, south: false, tn, tm, lastFrost, firstFrost,
  frostBasis: lastFrost === null ? 'none' : 'measured', ...extra,
});
// Lyon (normales 1991-2020, arrondies)
export const lyon = city([3.6, 4.8, 8.6, 11.8, 15.9, 19.8, 22.4, 22, 17.9, 13.6, 8, 4.4], [0.1, 0.6, 3.6, 6.3, 10.4, 14.1, 16.4, 16, 12.4, 9.3, 4.5, 1.2], 82, 321);
// Brest
export const brest = city([7.2, 7.3, 8.9, 10.3, 13.2, 15.8, 17.4, 17.5, 15.6, 12.9, 9.8, 7.8], [4.3, 4, 5.1, 6.1, 8.8, 11.3, 13.1, 13.2, 11.5, 9.6, 6.9, 4.9], 72, 335);
export const tropical = city(Array(12).fill(27), Array(12).fill(23), null, null);
export const standard = { season: { value: [70, 80] as [number, number], basis: 'sourced' as const, reason: 'needs.fromVariety' }, heat: { value: 'medium' as const, basis: 'sourced' as const, reason: 'x' } };
export const rocoto = { season: { value: [120, 160] as [number, number], basis: 'estimated' as const, reason: 'x' }, lateSeason: { value: true, basis: 'estimated' as const, reason: 'x' }, overwinter: { value: true, basis: 'estimated' as const, reason: 'x' }, heat: { value: 'low' as const, basis: 'estimated' as const, reason: 'x' } };
