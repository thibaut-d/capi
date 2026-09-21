import { describe, expect, it } from 'vitest';
import { DAYS, MON, doy, line, normals, type Day, type StationDays } from '../src/climate/normals';

// Climat synthétique : TM sinusoïdale (min ≈ −2 °C vers le 15 janvier, max ≈ 22 °C vers le 15 juillet),
// TN = TM − 3, TX = TM + 5 ; l'année 2002 est 1 °C plus chaude que 2001. Pluie 2 mm/j sauf 0,4 mm/j en
// juillet-août (deux mois < 30 mm). `phase` = 0.5 décale d'une demi-année (climat austral).
const DIM = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function tm(j: number, phase: number, offset: number): number { return 10 - 12 * Math.cos((2 * Math.PI * (j - 15)) / 365 + phase * 2 * Math.PI) + offset; }
function year(y: number, offset: number, phase = 0, maxDays = 365): Day[] {
  const days: Day[] = [];
  for (let m = 1; m <= 12; m++) for (let dd = 1; dd <= DIM[m - 1]!; dd++) {
    const j = doy(y, m, dd);
    if (j > maxDays) return days;
    const t = tm(j, phase, offset);
    days.push({ y, m, dd, tn: t - 3, tx: t + 5, tm: t, rr: m === 7 || m === 8 ? 0.4 : 2 });
  }
  return days;
}
const station = (days: Day[]): StationDays => ({ id: 'X1', name: 'Synthé', lat: 45, lon: 5, alt: 100, days });
const r1 = (v: number) => Math.round(v * 10) / 10;
const mean = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length;
const toDate = (j: number) => { const d = new Date(Date.UTC(2001, 0, Math.round(j))); return `${d.getUTCDate()} ${MON[d.getUTCMonth()]}`; };

// Valeurs attendues calculées directement sur les journées générées (moyennes explicites, sans passer par normals()).
function expected(days: Day[], south: boolean) {
  const years = [...new Set(days.map((d) => d.y))].filter((y) => days.filter((d) => d.y === y).length >= 330);
  const summer = south ? [10, 11, 12, 1, 2, 3, 4] : [4, 5, 6, 7, 8, 9, 10];
  const ofYear = (y: number) => days.filter((d) => d.y === y);
  const monthly = Array.from({ length: 12 }, (_, i) => {
    const m = days.filter((d) => d.m === i + 1);
    return { tn: mean(m.map((d) => d.tn!)), tx: mean(m.map((d) => d.tx!)), tm: mean(m.map((d) => d.tm!)), rr: mean(m.map((d) => d.rr!)) * DAYS[i]! };
  });
  const perYear = years.map((y) => {
    const ds = ofYear(y);
    const frost = ds.filter((d) => d.tn! <= 0);
    const spring = frost.filter((d) => (south ? d.m >= 7 : d.m <= 7)).map((d) => doy(d.y, d.m, d.dd));
    const autumn = frost.filter((d) => (south ? d.m < 7 : d.m > 7)).map((d) => doy(d.y, d.m, d.dd));
    return {
      gddSummer: ds.filter((d) => summer.includes(d.m)).reduce((s, d) => s + Math.max(0, d.tm! - 10), 0),
      gddYear: ds.reduce((s, d) => s + Math.max(0, d.tm! - 10), 0),
      frost: frost.length, lastSpring: Math.max(...spring), firstAutumn: Math.min(...autumn), rr: ds.reduce((s, d) => s + d.rr!, 0),
    };
  });
  const avg = (k: 'gddSummer' | 'gddYear' | 'frost' | 'rr' | 'lastSpring' | 'firstAutumn') => mean(perYear.map((p) => p[k]));
  const lastSpring = avg('lastSpring'), firstAutumn = avg('firstAutumn');
  return {
    years: years.length,
    monthly: monthly.map((m) => ({ tn: r1(m.tn), tx: r1(m.tx), tm: r1(m.tm), rr: r1(m.rr) })),
    gddSummerDaily: Math.round(avg('gddSummer')), gddYearDaily: Math.round(avg('gddYear')), frostDays: r1(avg('frost')),
    lastSpringFrost: toDate(lastSpring), firstAutumnFrost: toDate(firstAutumn),
    frostFreeDays: Math.round(south ? (firstAutumn + 365 - lastSpring) % 365 : firstAutumn - lastSpring),
    monthsTn12: monthly.filter((m) => m.tn >= 12).length, monthsTn18: monthly.filter((m) => m.tn >= 18).length,
    rrYear: Math.round(avg('rr')), dryMonths: monthly.filter((m) => m.rr < 30).length,
    rrWarmHalf: Math.round(summer.slice(0, 6).reduce((s, m) => s + monthly[m - 1]!.rr, 0)),
    gddSummerMonthly: Math.round(summer.reduce((s, m) => s + Math.max(0, monthly[m - 1]!.tm - 10) * DAYS[m - 1]!, 0)),
  };
}

describe('doy', () => {
  it('compte du 1er janvier, années bissextiles comprises', () => {
    expect(doy(2001, 1, 1)).toBe(1); expect(doy(2001, 12, 31)).toBe(365); expect(doy(2000, 12, 31)).toBe(366); expect(doy(2001, 3, 1)).toBe(60);
  });
});

describe('normals : deux années complètes, hémisphère Nord', () => {
  const days = [...year(2001, 0), ...year(2002, 1)];
  const n = normals(station(days));
  const e = expected(days, false);
  it('reprend la station et compte deux années complètes', () => {
    expect(n).toMatchObject({ station: 'Synthé', id: 'X1', lat: 45, lon: 5, alt: 100, years: 2 });
  });
  it('moyennes mensuelles TN/TX/TM et pluie mensuelle (moyenne quotidienne × jours du mois)', () => {
    expect(n.monthly).toEqual(e.monthly);
    expect(n.monthly[0]!.rr).toBe(62);            // 2 mm × 31 j
    expect(n.monthly[6]!.rr).toBe(r1(0.4 * 31));  // 12.4 mm
  });
  it('mois chaud et froid, seuils 12 et 18 °C', () => {
    expect(n.warmMonth).toBe('juil.'); expect(n.coldMonth).toBe('janv.');
    expect(n.tnWarm).toBe(e.monthly[6]!.tn); expect(n.txWarm).toBe(e.monthly[6]!.tx); expect(n.tnCold).toBe(e.monthly[0]!.tn);
    expect(n.monthsTn12).toBe(e.monthsTn12); expect(n.monthsTn18).toBe(e.monthsTn18);
    expect(n.monthsTn12).toBeGreaterThan(n.monthsTn18);
  });
  it('GDD10 : somme quotidienne avril-octobre et annuelle, moyenne par an ; somme mensuelle', () => {
    expect(n.gddSummerDaily).toBe(e.gddSummerDaily);
    expect(n.gddYearDaily).toBe(e.gddYearDaily);
    expect(n.gddSummerMonthly).toBe(e.gddSummerMonthly);
    expect(n.gddYearDaily).toBeGreaterThanOrEqual(n.gddSummerDaily);
  });
  it('gel : jours par an, dernière gelée de printemps, première d’automne, jours sans gel', () => {
    expect(n.frostDays).toBe(e.frostDays);
    expect(n.lastSpringFrost).toBe(e.lastSpringFrost);
    expect(n.firstAutumnFrost).toBe(e.firstAutumnFrost);
    expect(n.frostFreeDays).toBe(e.frostFreeDays);
    expect(n.yearsWithoutSpringFrost).toBe(0);
    expect(n.lastSpringFrost).toMatch(/^\d+ (févr\.|mars)$/);
    expect(n.firstAutumnFrost).toMatch(/^\d+ (nov\.|déc\.)$/);
  });
  it('pluie : annuelle, moitié chaude (avril-septembre), mois secs', () => {
    expect(n.rrYear).toBe(e.rrYear);
    expect(n.rrWarmHalf).toBe(e.rrWarmHalf);
    expect(n.dryMonths).toBe(2);
    expect(n).not.toHaveProperty('rrAprSep');
  });
});

describe('normals : hémisphère Sud (south: true)', () => {
  const days = [...year(2001, 0, 0.5), ...year(2002, 1, 0.5)];
  const n = normals(station(days), { south: true });
  const e = expected(days, true);
  it('été octobre-avril, mois chaud en janvier', () => {
    expect(n.warmMonth).toBe('janv.'); expect(n.coldMonth).toBe('juil.');
    expect(n.gddSummerDaily).toBe(e.gddSummerDaily);
    expect(n.gddSummerMonthly).toBe(e.gddSummerMonthly);
    expect(n.rrWarmHalf).toBe(e.rrWarmHalf);
  });
  it('gelées inversées : dernière « de printemps » en juillet-décembre, première « d’automne » en janvier-juin', () => {
    expect(n.lastSpringFrost).toBe(e.lastSpringFrost);
    expect(n.firstAutumnFrost).toBe(e.firstAutumnFrost);
    expect(n.lastSpringFrost).toMatch(/^\d+ (août|sept\.)$/);
    expect(n.firstAutumnFrost).toMatch(/^\d+ (mai|juin)$/);
    expect(n.frostFreeDays).toBe(e.frostFreeDays);
    expect(n.frostFreeDays).toBeGreaterThan(200);
  });
});

describe('normals : années incomplètes et cas limites', () => {
  it('une année de moins de 330 jours est exclue des moyennes annuelles', () => {
    const full = [...year(2001, 0), ...year(2002, 1)];
    const n = normals(station([...full, ...year(2003, 5, 0, 100)]));
    const ref = normals(station(full));
    expect(n.years).toBe(2);
    expect(n.gddSummerDaily).toBe(ref.gddSummerDaily);
    expect(n.frostDays).toBe(ref.frostDays);
    expect(n.rrYear).toBe(ref.rrYear);
    expect(n.monthly[0]!.tm).not.toBe(ref.monthly[0]!.tm);   // les journées entrent quand même dans les moyennes mensuelles
  });
  it('sans gelée une année : yearsWithoutSpringFrost la compte, la date reste celle des autres', () => {
    const n = normals(station([...year(2001, 0), ...year(2002, 10)]));
    expect(n.yearsWithoutSpringFrost).toBe(1);
    expect(n.lastSpringFrost).not.toBeNull();
  });
  it('jamais de gel : dates et jours sans gel à null', () => {
    const n = normals(station([...year(2001, 10), ...year(2002, 10)]));
    expect(n.frostDays).toBe(0);
    expect(n).toMatchObject({ lastSpringFrost: null, firstAutumnFrost: null, frostFreeDays: null, yearsWithoutSpringFrost: 2 });
  });
  it('mesures absentes (null) ignorées ; TM manquant sur tout un mois -> erreur', () => {
    const days = year(2001, 0).map((d) => (d.m === 1 ? { ...d, rr: null } : d));
    expect(normals(station(days)).monthly[0]!.rr).toBeNull();
    expect(() => normals(station(year(2001, 0).map((d) => (d.m === 6 ? { ...d, tm: null } : d))))).toThrow(/juin/);
  });
  it('aucune année complète -> erreur', () => {
    const sparse = year(2001, 0).filter((_, i) => i % 5 !== 0);   // 292 jours, tous les mois présents
    expect(() => normals(station(sparse))).toThrow(/aucune année complète/);
  });
  it('line() résume la station sur une ligne', () => {
    const n = normals(station(year(2001, 0)));
    expect(line('Ville', n)).toContain('Synthé');
    expect(line('Ville', n)).toContain(`tnW ${n.tnWarm} (juil.)`);
  });
});
