// Normales 1991-2020 à partir de séries **mensuelles** { y, m, tmax, tmin, af, rain } (Met Office).
// Même sortie que normals() (normals.ts, résumé mensuel partagé summarize()) mais sans ce que seul le quotidien
// permet : GDD quotidien, dates de gelées, jours sans gel → null, et `resolution: 'monthly'`. Cœur pur, aucune E/S.
import { MON, mean, r1, summarize, type MonthlyRaw, type NormalsBase } from './normals';
import type { StationMonthly } from './sources/metoffice';

/** Normales issues de séries mensuelles : les champs quotidiens sont null, `resolution` vaut 'monthly'. */
export type NormalsMonthly = NormalsBase & { resolution: 'monthly'; gddSummerDaily: null; gddYearDaily: null; lastSpringFrost: null; firstAutumnFrost: null; frostFreeDays: null; yearsWithoutSpringFrost: null };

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
  const monthlyRaw: MonthlyRaw[] = [];
  const af: (number | null)[] = [];
  by.forEach((b, i) => {
    const tn = mean(b.tn), tx = mean(b.tx);
    if (tn == null || tx == null) throw new Error(`station ${s.name} : aucune température en ${MON[i]}`);
    monthlyRaw.push({ tn, tx, tm: (tn + tx) / 2, rr: mean(b.rr) });
    af.push(mean(b.af));
  });
  const years = [...complete.values()].filter((n) => n >= 12).length;
  if (!years) throw new Error(`station ${s.name} : aucune année complète 1991-2020`);
  const sum = (a: (number | null)[]): number => a.reduce((acc: number, v) => acc + (v ?? 0), 0);
  return {
    station: s.name, id: s.name, lat: s.lat, lon: s.lon, alt: s.alt, years, resolution: 'monthly',
    ...summarize(monthlyRaw, south),
    gddSummerDaily: null, gddYearDaily: null,
    frostDays: r1(sum(af)), lastSpringFrost: null, firstAutumnFrost: null, frostFreeDays: null, yearsWithoutSpringFrost: null,
    rrYear: Math.round(sum(monthlyRaw.map((m) => m.rr))),
  };
}
