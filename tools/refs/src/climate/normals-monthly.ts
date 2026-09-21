// Normales 1991-2020 à partir de séries **mensuelles** { y, m, tmax, tmin, af, rain } (Met Office).
// Même sortie que normals() (normals.ts) mais sans ce que seul le quotidien permet : GDD quotidien,
// dates de gelées, jours sans gel → null, et `resolution: 'monthly'`. Cœur pur, aucune E/S.
import { DAYS, MON, type NormalsBase } from './normals';
import type { StationMonthly } from './sources/metoffice';

/** Normales issues de séries mensuelles : les champs quotidiens sont null, `resolution` vaut 'monthly'. */
export type NormalsMonthly = NormalsBase & { resolution: 'monthly'; gddSummerDaily: null; gddYearDaily: null; lastSpringFrost: null; firstAutumnFrost: null; frostFreeDays: null; yearsWithoutSpringFrost: null };

const mean = (a: number[]): number | null => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
const r1 = (v: number): number => Math.round(v * 10) / 10;
const r1n = (v: number | null): number | null => (v == null ? null : r1(v));

/**
 * Normales d'une station sur ses mois 1991-2020. Moyennes mensuelles de tmax (TX), tmin (TN),
 * TM = (TN + TX) / 2, pluie et jours de gel sur tous les mois disponibles ; `rrYear` et `frostDays`
 * = somme des douze moyennes mensuelles ; `years` = années complètes (12 mois avec tmax et tmin).
 * `south` : hémisphère Sud (été octobre-avril). Erreur si un mois n'a aucune température ou si aucune
 * année n'est complète.
 */
export function normalsFromMonthly(s: StationMonthly, { south = false }: { south?: boolean } = {}): NormalsMonthly {
  const by = Array.from({ length: 12 }, () => ({ tn: [] as number[], tx: [] as number[], af: [] as number[], rr: [] as number[] }));
  const complete = new Map<number, number>();
  for (const x of s.months) {
    if (x.y < 1991 || x.y > 2020) continue;
    const b = by[x.m - 1];
    if (!b) throw new Error(`station ${s.name} : mois ${x.m} hors 1-12`);
    if (x.tmin != null) b.tn.push(x.tmin);
    if (x.tmax != null) b.tx.push(x.tmax);
    if (x.af != null) b.af.push(x.af);
    if (x.rain != null) b.rr.push(x.rain);
    if (x.tmin != null && x.tmax != null) complete.set(x.y, (complete.get(x.y) ?? 0) + 1);
  }
  const monthlyRaw = by.map((b, i) => {
    const tn = mean(b.tn), tx = mean(b.tx);
    if (tn == null || tx == null) throw new Error(`station ${s.name} : aucune température en ${MON[i]}`);
    return { tn, tx, tm: (tn + tx) / 2, rr: mean(b.rr), af: mean(b.af) };
  });
  const years = [...complete.values()].filter((n) => n >= 12).length;
  if (!years) throw new Error(`station ${s.name} : aucune année complète 1991-2020`);
  const summerMonths = south ? [10, 11, 12, 1, 2, 3, 4] : [4, 5, 6, 7, 8, 9, 10];
  const sIdx = summerMonths.map((m) => m - 1);
  const tnW = Math.max(...monthlyRaw.map((m) => m.tn)); const iW = monthlyRaw.findIndex((m) => m.tn === tnW);
  const tnC = Math.min(...monthlyRaw.map((m) => m.tn)); const iC = monthlyRaw.findIndex((m) => m.tn === tnC);
  const sum = (a: (number | null)[]): number => a.reduce((acc: number, v) => acc + (v ?? 0), 0);
  return {
    station: s.name, id: s.name, lat: s.lat, lon: s.lon, alt: s.alt, years, resolution: 'monthly',
    monthly: monthlyRaw.map((m) => ({ tn: r1(m.tn), tx: r1(m.tx), tm: r1(m.tm), rr: r1n(m.rr) })),
    tnWarm: r1(tnW), warmMonth: MON[iW]!, txWarm: r1(monthlyRaw[iW]!.tx), tnCold: r1(tnC), coldMonth: MON[iC]!,
    monthsTn12: monthlyRaw.filter((m) => m.tn >= 12).length, monthsTn18: monthlyRaw.filter((m) => m.tn >= 18).length,
    gddSummerDaily: null, gddYearDaily: null,
    gddSummerMonthly: Math.round(sIdx.reduce((acc, i) => acc + Math.max(0, monthlyRaw[i]!.tm - 10) * DAYS[i]!, 0)),
    frostDays: r1(sum(monthlyRaw.map((m) => m.af))), lastSpringFrost: null, firstAutumnFrost: null, frostFreeDays: null, yearsWithoutSpringFrost: null,
    rrYear: Math.round(sum(monthlyRaw.map((m) => m.rr))),
    rrWarmHalf: Math.round(sum(sIdx.slice(0, 6).map((i) => monthlyRaw[i]!.rr))),
    dryMonths: monthlyRaw.filter((m) => m.rr != null && m.rr < 30).length,
  };
}
