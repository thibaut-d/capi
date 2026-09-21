import { describe, expect, it } from 'vitest';
import { DAYS } from '../src/climate/normals';
import { normalsFromMonthly } from '../src/climate/normals-monthly';
import type { StationMonth, StationMonthly } from '../src/climate/sources/metoffice';

// Climat synthétique mensuel : TX = 12 − 9 cos(2π (m − 1) / 12) + offset (min 3 en janvier, max 21 en
// juillet), TN = TX − 7 ; gel = 12 jours en janvier, 6 en février et décembre ; pluie 60 mm sauf
// 20 mm en juillet-août. `phase` = 6 décale d'une demi-année (climat austral).
const tx = (m: number, phase: number, offset: number): number => 12 - 9 * Math.cos((2 * Math.PI * (m - 1 + phase)) / 12) + offset;
const af = (m: number, phase: number): number => { const k = ((m - 1 + phase) % 12) + 1; return k === 1 ? 12 : k === 2 || k === 12 ? 6 : 0; };
const rain = (m: number, phase: number): number => { const k = ((m - 1 + phase) % 12) + 1; return k === 7 || k === 8 ? 20 : 60; };
function year(y: number, offset: number, phase = 0, upTo = 12): StationMonth[] {
  return Array.from({ length: upTo }, (_, i) => ({ y, m: i + 1, tmax: tx(i + 1, phase, offset), tmin: tx(i + 1, phase, offset) - 7, af: af(i + 1, phase), rain: rain(i + 1, phase) }));
}
const station = (months: StationMonth[]): StationMonthly => ({ name: 'Synthé', lat: 52, lon: -1, alt: 60, months });
const r1 = (v: number) => Math.round(v * 10) / 10;

describe('normalsFromMonthly : deux années complètes, hémisphère Nord', () => {
  const n = normalsFromMonthly(station([...year(2001, 0), ...year(2002, 1)]));
  it('station, années complètes, résolution mensuelle, champs quotidiens à null', () => {
    expect(n).toMatchObject({ station: 'Synthé', id: 'Synthé', lat: 52, lon: -1, alt: 60, years: 2, resolution: 'monthly' });
    expect(n).toMatchObject({ gddSummerDaily: null, gddYearDaily: null, lastSpringFrost: null, firstAutumnFrost: null, frostFreeDays: null, yearsWithoutSpringFrost: null });
  });
  it('moyennes mensuelles : TX, TN, TM = (TN + TX) / 2, pluie', () => {
    const txJul = (tx(7, 0, 0) + tx(7, 0, 1)) / 2;   // 21.5
    expect(n.monthly[6]).toEqual({ tx: r1(txJul), tn: r1(txJul - 7), tm: r1(txJul - 3.5), rr: 20 });
    expect(n.monthly[0]).toEqual({ tx: 3.5, tn: -3.5, tm: 0, rr: 60 });
  });
  it('mois chaud et froid, seuils 12 et 18 °C', () => {
    expect(n).toMatchObject({ warmMonth: 'juil.', coldMonth: 'janv.', tnWarm: 14.5, txWarm: 21.5, tnCold: -3.5 });
    expect(n.monthsTn12).toBe(3);   // juin 12.5, juillet 14.5, août 12.5 (TN = 12 − 9 cos + 0.5 − 7 ≥ 12)
    expect(n.monthsTn18).toBe(0);
  });
  it('GDD10 avril-octobre sur les moyennes mensuelles (méthode du CSV)', () => {
    const tm = (m: number) => (tx(m, 0, 0) + tx(m, 0, 1)) / 2 - 3.5;
    const expected = Math.round([4, 5, 6, 7, 8, 9, 10].reduce((s, m) => s + Math.max(0, tm(m) - 10) * DAYS[m - 1]!, 0));
    expect(n.gddSummerMonthly).toBe(expected);
  });
  it('gel : somme des jours de gel mensuels moyens ; pluie annuelle, moitié chaude, mois secs', () => {
    expect(n.frostDays).toBe(24);
    expect(n.rrYear).toBe(10 * 60 + 2 * 20);
    expect(n.rrWarmHalf).toBe(4 * 60 + 2 * 20);   // avril-septembre
    expect(n.dryMonths).toBe(2);
  });
});

describe('normalsFromMonthly : hémisphère Sud (south: true)', () => {
  const n = normalsFromMonthly(station([...year(2001, 0, 6), ...year(2002, 1, 6)]), { south: true });
  it('mois chaud en janvier, été octobre-avril, moitié chaude octobre-mars', () => {
    expect(n).toMatchObject({ warmMonth: 'janv.', coldMonth: 'juil.', tnWarm: 14.5 });
    const tm = (m: number) => (tx(m, 6, 0) + tx(m, 6, 1)) / 2 - 3.5;
    expect(n.gddSummerMonthly).toBe(Math.round([10, 11, 12, 1, 2, 3, 4].reduce((s, m) => s + Math.max(0, tm(m) - 10) * DAYS[m - 1]!, 0)));
    expect(n.rrWarmHalf).toBe(4 * 60 + 2 * 20);
    expect(n.frostDays).toBe(24);
  });
});

describe('normalsFromMonthly : années incomplètes, hors période, cas limites', () => {
  it('une année sans ses 12 mois de TN/TX n’est pas complète mais entre dans les moyennes ; hors 1991-2020 ignoré', () => {
    const base = [...year(2001, 0), ...year(2002, 1)];
    const n = normalsFromMonthly(station([...base, ...year(2003, 5, 0, 6), ...year(1990, 20), ...year(2021, 20)]));
    expect(n.years).toBe(2);
    expect(n.monthly[0]!.tm).not.toBe(normalsFromMonthly(station(base)).monthly[0]!.tm);
    expect(n.monthly[11]!.tm).toBe(normalsFromMonthly(station(base)).monthly[11]!.tm);
  });
  it('mois avec tmin manquant : l’année n’est pas complète ; mesure absente ignorée dans la moyenne', () => {
    const months = [...year(2001, 0), ...year(2002, 1)].map((x) => (x.y === 2002 && x.m === 3 ? { ...x, tmin: null, rain: null } : x));
    const n = normalsFromMonthly(station(months));
    expect(n.years).toBe(1);
    expect(n.monthly[2]!.tn).toBe(r1(tx(3, 0, 0) - 7));
    expect(n.monthly[2]!.rr).toBe(60);
  });
  it('un mois sans aucune température -> erreur ; aucune année complète -> erreur', () => {
    expect(() => normalsFromMonthly(station(year(2001, 0).map((x) => (x.m === 6 ? { ...x, tmax: null, tmin: null } : x))))).toThrow(/juin/);
    const holes = [...year(2001, 0), ...year(2002, 1)].map((x) => ((x.y === 2001 && x.m === 3) || (x.y === 2002 && x.m === 5) ? { ...x, tmin: null } : x));
    expect(() => normalsFromMonthly(station(holes))).toThrow(/aucune année complète/);
  });
});
