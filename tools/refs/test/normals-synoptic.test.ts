import { describe, expect, it } from 'vitest';
import { DAYS, doy, type Day, type StationDays } from '../src/climate/normals';
import { FLOOR_DAYS, normalsFromSynoptic, synopticNote, synopticYears } from '../src/climate/normals-synoptic';

// Station synoptique synthétique : TAVG tous les jours (sinusoïde, min ≈ 2 °C mi-janvier, max ≈ 26 °C mi-juillet,
// l'année 2002 est 1 °C plus chaude), TMIN un jour sur deux (jours impairs), TMAX trois jours sur quatre (jour
// non multiple de 4) ; TN = TAVG − 5, TX = TAVG + 6 ; pluie 2 mm/j sauf 0,5 mm/j en juillet-août (deux mois
// < 30 mm). `phase` = 0.5 décale d'une demi-année (climat austral). `tm` (voie quotidienne) reste null quand
// TN ou TX manque, comme parseDaily() le produit.
const DIM = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const tavg = (j: number, phase: number, offset: number): number => 14 - 12 * Math.cos((2 * Math.PI * (j - 15)) / 365 + phase * 2 * Math.PI) + offset;
type Opt = { phase?: number; tnEvery?: number; txSkip?: number; rr?: boolean; tavg?: boolean; months?: number[] };
function year(y: number, offset: number, { phase = 0, tnEvery = 2, txSkip = 4, rr = true, tavg: withTavg = true, months }: Opt = {}): Day[] {
  const days: Day[] = [];
  for (let m = 1; m <= 12; m++) for (let dd = 1; dd <= DIM[m - 1]!; dd++) {
    const j = doy(y, m, dd), t = tavg(j, phase, offset);
    const tn = dd % tnEvery === 1 || tnEvery === 1 ? t - 5 : null;
    const tx = dd % txSkip !== 0 ? t + 6 : null;
    const d: Day = { y, m, dd, tn, tx, tm: tn != null && tx != null ? (tn + tx) / 2 : null, rr: rr ? (m === 7 || m === 8 ? 0.5 : 2) : null };
    if (withTavg && !(months && !months.includes(m))) d.tavg = t;
    days.push(d);
  }
  return days;
}
const station = (days: Day[]): StationDays => ({ id: 'SYN', name: 'Synoptique', lat: 35, lon: 139, alt: 25, days });
const r1 = (v: number) => Math.round(v * 10) / 10;
const mean = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length;
/** Vingt années 1991-2010 (offset 0), l'année 2002 à +1 °C. */
const twenty = (opt: Opt = {}): Day[] => Array.from({ length: 20 }, (_, i) => year(1991 + i, 1991 + i === 2002 ? 1 : 0, opt)).flat();

describe('synopticYears : plancher', () => {
  it('TAVG complet, TMIN un jour sur deux, TMAX trois jours sur quatre -> chaque année comptée ; jours moyens de TMIN/TMAX', () => {
    const s = synopticYears(twenty());
    expect(s.counted).toEqual(Array.from({ length: 20 }, (_, i) => 1991 + i));
    expect(s.tnDays).toBe(186);   // jours impairs : 7 × 16 + 4 × 15 + 14 (le générateur ignore les années bissextiles)
    expect(s.txDays).toBe(365 - 12 * 7);   // jours multiples de 4 absents : 7 par mois (4, 8… 28)
    expect(s.rrYears).toHaveLength(20);
  });
  it('un mois à moins de 10 jours de TMIN -> année exclue ; TMIN à ≥ 330 jours -> comptée sans regarder les mois', () => {
    const base = twenty();
    // 1995 : TMIN de février réduit à 8 jours (les jours 17-28 mis à null) ; 1998 : TMIN de mars vidé.
    const sparse = base.map((d) => (d.y === 1995 && d.m === 2 && d.dd > 16 ? { ...d, tn: null, tm: null } : d.y === 1998 && d.m === 3 ? { ...d, tn: null, tm: null } : d));
    const s = synopticYears(sparse);
    expect(s.counted).not.toContain(1995); expect(s.counted).not.toContain(1998); expect(s.counted).toHaveLength(18);
    expect(sparse.filter((d) => d.y === 1995 && d.m === 2 && d.tn != null)).toHaveLength(8);
    // TMIN quotidien complet (tnEvery 1) sauf février 2000 sans TMIN : 337 jours ≥ 330 -> comptée quand même.
    const full = twenty({ tnEvery: 1 }).map((d) => (d.y === 2000 && d.m === 2 ? { ...d, tn: null, tm: null } : d));
    expect(synopticYears(full).counted).toContain(2000);
    expect(FLOOR_DAYS).toBe(10);
  });
  it('TAVG absent ou incomplet -> année exclue ; PRCP absent -> rrYears vide', () => {
    const noTavg = twenty({ tavg: false });
    expect(synopticYears(noTavg).counted).toEqual([]);
    expect(synopticYears(twenty({ months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] })).counted).toHaveLength(20);   // TAVG sans décembre : 334 j ≥ 330
    expect(synopticYears(twenty({ months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] })).counted).toEqual([]);   // sans novembre ni décembre : 304 j
    expect(synopticYears(twenty({ rr: false })).rrYears).toEqual([]);
  });
});

describe('normalsFromSynoptic : vingt années, hémisphère Nord', () => {
  const days = twenty();
  const n = normalsFromSynoptic(station(days));
  it('résolution synoptique, années comptées, gel null, GDD quotidiens présents', () => {
    expect(n).toMatchObject({ station: 'Synoptique', id: 'SYN', lat: 35, lon: 139, alt: 25, years: 20, resolution: 'synoptic' });
    expect(n).toMatchObject({ frostDays: null, lastSpringFrost: null, firstAutumnFrost: null, frostFreeDays: null, yearsWithoutSpringFrost: null });
    expect(typeof n.gddSummerDaily).toBe('number'); expect(typeof n.gddYearDaily).toBe('number');
  });
  it('moyennes mensuelles : TM = TAVG de tous les jours, TN/TX sur les seuls jours observés', () => {
    const jul = days.filter((d) => d.m === 7);
    expect(n.monthly[6]!.tm).toBe(r1(mean(jul.map((d) => d.tavg!))));
    expect(n.monthly[6]!.tn).toBe(r1(mean(jul.filter((d) => d.tn != null).map((d) => d.tn!))));
    expect(n.monthly[6]!.tx).toBe(r1(mean(jul.filter((d) => d.tx != null).map((d) => d.tx!))));
    expect(n.monthly[6]!.tn).toBeCloseTo(n.monthly[6]!.tm! - 5, 0);   // l'échantillon un jour sur deux ne biaise pas une sinusoïde lente
    expect(n).toMatchObject({ warmMonth: 'juil.', coldMonth: 'janv.' });
    expect(n.tnWarm).toBe(n.monthly[6]!.tn); expect(n.txWarm).toBe(n.monthly[6]!.tx); expect(n.tnCold).toBe(n.monthly[0]!.tn);
  });
  it('GDD quotidien sur TAVG (avril-octobre, moyenne des années comptées) ; GDD mensuel sur les douze moyennes de TAVG', () => {
    const perYear = [...new Set(days.map((d) => d.y))].map((y) => days.filter((d) => d.y === y && d.m >= 4 && d.m <= 10).reduce((s, d) => s + Math.max(0, d.tavg! - 10), 0));
    expect(n.gddSummerDaily).toBe(Math.round(mean(perYear)));
    const perYearAll = [...new Set(days.map((d) => d.y))].map((y) => days.filter((d) => d.y === y).reduce((s, d) => s + Math.max(0, d.tavg! - 10), 0));
    expect(n.gddYearDaily).toBe(Math.round(mean(perYearAll)));
    const tmRaw = Array.from({ length: 12 }, (_, i) => mean(days.filter((d) => d.m === i + 1).map((d) => d.tavg!)));
    expect(n.gddSummerMonthly).toBe(Math.round([3, 4, 5, 6, 7, 8, 9].reduce((s, i) => s + Math.max(0, tmRaw[i]! - 10) * DAYS[i]!, 0)));
  });
  it('pluie complète : rr mensuel, année, moitié chaude, mois secs comme normals()', () => {
    expect(n.monthly[6]!.rr).toBe(r1(0.5 * 31)); expect(n.monthly[0]!.rr).toBe(62);
    expect(n.rrYear).toBe(365 * 2 - 62 * 1.5);   // 637 mm (365 jours par an dans le générateur)
    expect(n.dryMonths).toBe(2);
    expect(n.rrWarmHalf).toBe(Math.round(n.monthly.slice(3, 9).reduce((s, m) => s + m.rr!, 0)));
  });
  it('seuils 12 et 18 °C sur les TN mensuels', () => {
    expect(n.monthsTn12).toBe(n.monthly.filter((m) => m.tn! >= 12).length);
    expect(n.monthsTn18).toBe(n.monthly.filter((m) => m.tn! >= 18).length);
    expect(n.monthsTn12).toBeGreaterThan(0); expect(n.monthsTn18).toBeLessThan(12);
  });
});

describe('normalsFromSynoptic : plancher, pluie incomplète, hémisphère Sud, erreurs', () => {
  it('les années exclues n’entrent ni dans years ni dans les moyennes', () => {
    const base = twenty();
    const hot = base.map((d) => (d.y === 2002 ? { ...d, tavg: d.tavg! + 20, tn: d.tn == null ? null : d.tn + 20, tx: d.tx == null ? null : d.tx + 20 } : d));
    const withHot = normalsFromSynoptic(station(hot));
    // Même série mais 2002 privée de TMIN en avril (3 jours seulement) : année exclue, l'année chaude ne pèse plus.
    const excluded = hot.map((d) => (d.y === 2002 && d.m === 4 && d.dd > 5 ? { ...d, tn: null, tm: null } : d));
    const n = normalsFromSynoptic(station(excluded), { minYears: 19 });
    expect(n.years).toBe(19);
    expect(withHot.years).toBe(20);
    expect(n.monthly[6]!.tm!).toBeLessThan(withHot.monthly[6]!.tm!);
    expect(n.gddSummerDaily).toBeLessThan(withHot.gddSummerDaily);
    expect(n.monthly[6]!.tm).toBe(normalsFromSynoptic(station(base.filter((d) => d.y !== 2002)), { minYears: 19 }).monthly[6]!.tm);
  });
  it('moins de minYears années comptées -> erreur « TMIN/TMAX trop clairsemés »', () => {
    const sparse = twenty().map((d) => (d.y >= 2009 && d.m === 6 && d.dd > 8 ? { ...d, tx: null, tm: null } : d));   // 2009, 2010 : juin à 6 jours de TMAX
    expect(synopticYears(sparse).counted).toHaveLength(18);
    expect(() => normalsFromSynoptic(station(sparse))).toThrow(/18 année\(s\) synoptiquement complète\(s\) 1991-2020 \(20 exigées\)/);
    expect(normalsFromSynoptic(station(sparse), { minYears: 18 }).years).toBe(18);
    expect(() => normalsFromSynoptic(station(twenty({ tavg: false })))).toThrow(/0 année/);
  });
  it('PRCP incomplet (moins de 20 années comptées à ≥ 330 jours) -> pluie null partout', () => {
    const rrShort = twenty().map((d) => (d.y <= 1992 ? { ...d, rr: null } : d));   // 18 années de PRCP seulement
    const n = normalsFromSynoptic(station(rrShort));
    expect(n.years).toBe(20);
    expect(n).toMatchObject({ rrYear: null, rrWarmHalf: null, dryMonths: null });
    expect(n.monthly.every((m) => m.rr === null)).toBe(true);
    // Vingt années de PRCP complet parmi 22 comptées : pluie calculée sur ces vingt-là seulement.
    const two = [...twenty(), ...year(2011, 0, { rr: false }), ...year(2012, 0, { rr: false })];
    const m = normalsFromSynoptic(station(two));
    expect(m.years).toBe(22);
    expect(m.rrYear).toBe(normalsFromSynoptic(station(twenty())).rrYear);
  });
  it('hémisphère Sud : mois chaud en janvier, GDD été octobre-avril, moitié chaude octobre-mars', () => {
    const days = twenty({ phase: 0.5 });
    const n = normalsFromSynoptic(station(days), { south: true });
    expect(n).toMatchObject({ warmMonth: 'janv.', coldMonth: 'juil.', years: 20 });
    const perYear = [...new Set(days.map((d) => d.y))].map((y) => days.filter((d) => d.y === y && (d.m >= 10 || d.m <= 4)).reduce((s, d) => s + Math.max(0, d.tavg! - 10), 0));
    expect(n.gddSummerDaily).toBe(Math.round(mean(perYear)));
    const tmRaw = Array.from({ length: 12 }, (_, i) => mean(days.filter((d) => d.m === i + 1).map((d) => d.tavg!)));
    expect(n.gddSummerMonthly).toBe(Math.round([9, 10, 11, 0, 1, 2, 3].reduce((s, i) => s + Math.max(0, tmRaw[i]! - 10) * DAYS[i]!, 0)));
    expect(n.rrWarmHalf).toBe(Math.round([9, 10, 11, 0, 1, 2].reduce((s, i) => s + n.monthly[i]!.rr!, 0)));
    const north = normalsFromSynoptic(station(days));
    expect(north.gddSummerMonthly).not.toBe(n.gddSummerMonthly);
  });
  it('synopticNote : jours de TMIN/TMAX par an, pluie non mesurée si PRCP incomplet', () => {
    expect(synopticNote(synopticYears(twenty()))).toBe('voie synoptique : TAVG quotidien complet sur 20 années, TMIN 186 j/an, TMAX 281 j/an en moyenne (gelées non mesurées)');
    expect(synopticNote(synopticYears(twenty({ rr: false })))).toMatch(/PRCP incomplet, pluie non mesurée\)$/);
  });
});
