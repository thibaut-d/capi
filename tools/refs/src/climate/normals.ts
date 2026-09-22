// Normales 1991-2020 à partir des journées { y, m, dd, tn, tx, tm, rr } d'une station.
// Cœur pur, partagé par les sources Météo-France et DWD (sources/*.ts) ; aucune E/S.
import type { ClimateCityNormals } from '@capi/content/schemas';

export const DAYS = [31, 28.25, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const MON = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];

/**
 * Une journée d'observation : mois et jour 1-based, mesures absentes = null. `tm` = (TN + TX) / 2 pour la voie
 * quotidienne ; `tavg` (présent seulement quand la source l'a : GHCN TAVG, moyenne synoptique 24 h) sert à la
 * voie synoptique (normals-synoptic.ts) et n'est pas lu par normals().
 */
export type Day = { y: number; m: number; dd: number; tn: number | null; tx: number | null; tm: number | null; rr: number | null; tavg?: number };
export type StationDays = { id: string; name: string; lat: number; lon: number; alt: number; days: Day[] };
/** Grandeurs communes aux deux résolutions : la ville, le département, la distance et la source sont ajoutées par la CLI. */
export type NormalsBase = Omit<ClimateCityNormals, 'name' | 'dept' | 'distanceKm' | 'source' | 'resolution'>;
/** Ce que calcule normals() sur des journées : les grandeurs quotidiennes sont toujours présentes. */
export type Normals = NormalsBase & { gddSummerDaily: number; gddYearDaily: number; yearsWithoutSpringFrost: number };

/** Jour de l'année (1er janvier = 1), années bissextiles comprises. */
export function doy(y: number, m: number, dd: number): number {
  return Math.round((Date.UTC(y, m - 1, dd) - Date.UTC(y, 0, 1)) / 864e5) + 1;
}

type YearAcc = { gddSummer: number; gddYear: number; frost: number; lastSpring: number | null; firstAutumn: number | null; rr: number; nTm: number; nTn: number };
type MonthAcc = { tn: number[]; tx: number[]; tm: number[]; rr: number[] };

export const mean = (a: number[]): number | null => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
export const r1 = (v: number): number => Math.round(v * 10) / 10;
export const r1n = (v: number | null): number | null => (v == null ? null : r1(v));

/** Douze moyennes mensuelles non arrondies (rr = cumul mensuel en mm, null si non mesuré). */
export type MonthlyRaw = { tn: number; tx: number; tm: number; rr: number | null };
/** Mois d'été (1-12) : avril-octobre au Nord, octobre-avril au Sud. */
export const summerMonths = (south: boolean): number[] => (south ? [10, 11, 12, 1, 2, 3, 4] : [4, 5, 6, 7, 8, 9, 10]);
export type MonthlySummary = Pick<NormalsBase, 'monthly' | 'tnWarm' | 'warmMonth' | 'txWarm' | 'tnCold' | 'coldMonth' | 'monthsTn12' | 'monthsTn18' | 'gddSummerMonthly'> & { rrWarmHalf: number; dryMonths: number };

/**
 * Ce que les trois résolutions (quotidienne, mensuelle, synoptique) tirent des douze moyennes mensuelles :
 * `monthly` arrondi au dixième, mois chaud (Tn la plus haute) et froid (Tn la plus basse), mois à Tn ≥ 12 et
 * ≥ 18 °C, GDD10 d'été sur les moyennes mensuelles (méthode du CSV), pluie de la moitié chaude (six premiers mois
 * d'été, null compté 0) et mois secs (< 30 mm). `south` : hémisphère Sud.
 */
export function summarize(monthlyRaw: MonthlyRaw[], south: boolean): MonthlySummary {
  const tnW = Math.max(...monthlyRaw.map((m) => m.tn)); const iW = monthlyRaw.findIndex((m) => m.tn === tnW);
  const tnC = Math.min(...monthlyRaw.map((m) => m.tn)); const iC = monthlyRaw.findIndex((m) => m.tn === tnC);
  const sIdx = summerMonths(south).map((m) => m - 1);
  return {
    monthly: monthlyRaw.map((m) => ({ tn: r1(m.tn), tx: r1(m.tx), tm: r1(m.tm), rr: r1n(m.rr) })),
    tnWarm: r1(tnW), warmMonth: MON[iW]!, txWarm: r1(monthlyRaw[iW]!.tx), tnCold: r1(tnC), coldMonth: MON[iC]!,
    monthsTn12: monthlyRaw.filter((m) => m.tn >= 12).length, monthsTn18: monthlyRaw.filter((m) => m.tn >= 18).length,
    gddSummerMonthly: Math.round(sIdx.reduce((acc, i) => acc + Math.max(0, monthlyRaw[i]!.tm - 10) * DAYS[i]!, 0)),
    rrWarmHalf: Math.round(sIdx.slice(0, 6).reduce((acc, i) => acc + (monthlyRaw[i]!.rr ?? 0), 0)),
    dryMonths: monthlyRaw.filter((m) => m.rr != null && m.rr < 30).length,
  };
}

/**
 * Normales d'une station sur ses journées 1991-2020. `south` : hémisphère Sud — été = octobre-avril,
 * gelées « de printemps » = juillet-décembre, « d'automne » = janvier-juin.
 * Moyennes annuelles (GDD, gel, pluie) sur les seules années complètes (≥ 330 jours de TM et de TN) ;
 * moyennes mensuelles sur toutes les journées disponibles. Lève une erreur si aucune année n'est
 * complète ou si un mois n'a aucune température : la station est alors inutilisable.
 */
export function normals(s: StationDays, { south = false }: { south?: boolean } = {}): Normals {
  const by: MonthAcc[] = Array.from({ length: 12 }, () => ({ tn: [], tx: [], tm: [], rr: [] }));
  const years = new Map<number, YearAcc>();
  const summer = summerMonths(south);
  for (const d of s.days) {
    const b = by[d.m - 1];
    if (!b) throw new Error(`station ${s.name} ${s.id} : mois ${d.m} hors 1-12`);
    if (d.tn != null) b.tn.push(d.tn);
    if (d.tx != null) b.tx.push(d.tx);
    if (d.tm != null) b.tm.push(d.tm);
    if (d.rr != null) b.rr.push(d.rr);
    let Y = years.get(d.y);
    if (!Y) { Y = { gddSummer: 0, gddYear: 0, frost: 0, lastSpring: null, firstAutumn: null, rr: 0, nTm: 0, nTn: 0 }; years.set(d.y, Y); }
    if (d.tm != null) { Y.nTm++; const g = Math.max(0, d.tm - 10); Y.gddYear += g; if (summer.includes(d.m)) Y.gddSummer += g; }
    if (d.tn != null) {
      Y.nTn++;
      if (d.tn <= 0) {
        Y.frost++;
        const j = doy(d.y, d.m, d.dd);
        const spring = south ? d.m >= 7 : d.m <= 7;
        if (spring) Y.lastSpring = j; else if (Y.firstAutumn == null) Y.firstAutumn = j;
      }
    }
    if (d.rr != null) Y.rr += d.rr;
  }
  const monthlyRaw: MonthlyRaw[] = by.map((b, i) => {
    const tn = mean(b.tn), tx = mean(b.tx), tm = mean(b.tm);
    if (tn == null || tx == null || tm == null) throw new Error(`station ${s.name} ${s.id} : aucune température en ${MON[i]}`);
    const rrMean = mean(b.rr);
    return { tn, tx, tm, rr: rrMean == null ? null : rrMean * DAYS[i]! };
  });
  const full = [...years.values()].filter((Y) => Y.nTm >= 330 && Y.nTn >= 330);
  if (!full.length) throw new Error(`station ${s.name} ${s.id} : aucune année complète 1991-2020`);
  const avg = (k: 'gddSummer' | 'gddYear' | 'frost' | 'rr'): number => full.reduce((acc, Y) => acc + Y[k], 0) / full.length;
  const ls = full.flatMap((Y) => (Y.lastSpring == null ? [] : [Y.lastSpring]));
  const fa = full.flatMap((Y) => (Y.firstAutumn == null ? [] : [Y.firstAutumn]));
  const toDate = (j: number | null): string | null => {
    if (j == null) return null;
    const d = new Date(Date.UTC(2001, 0, Math.round(j)));
    return `${d.getUTCDate()} ${MON[d.getUTCMonth()]}`;
  };
  const lastSpring = mean(ls), firstAutumn = mean(fa);
  const frostFree = lastSpring != null && firstAutumn != null ? Math.round(south ? (firstAutumn + 365 - lastSpring) % 365 : firstAutumn - lastSpring) : null;
  return {
    station: s.name, id: s.id, lat: s.lat, lon: s.lon, alt: s.alt, years: full.length,
    ...summarize(monthlyRaw, south),
    gddSummerDaily: Math.round(avg('gddSummer')), gddYearDaily: Math.round(avg('gddYear')),
    frostDays: r1(avg('frost')), lastSpringFrost: toDate(lastSpring), firstAutumnFrost: toDate(firstAutumn),
    frostFreeDays: frostFree, yearsWithoutSpringFrost: full.length - ls.length,
    rrYear: Math.round(avg('rr')),
  };
}

/** Une ligne de journal par ville, pour lire le résultat d'un coup d'œil pendant la génération. */
export function line(name: string, n: NormalsBase): string {
  return `${name.padEnd(20)} ${String(n.station).slice(0, 24).padEnd(24)} alt ${String(n.alt).padStart(4)} | tnW ${n.tnWarm} (${n.warmMonth}) txW ${n.txWarm} tnC ${n.tnCold} | GDD été quotidien ${n.gddSummerDaily} (mensuel ${n.gddSummerMonthly}) an ${n.gddYearDaily} | gel ${n.frostDays} j, dernière ${n.lastSpringFrost}, première ${n.firstAutumnFrost}, sans gel ${n.frostFreeDays} j | P ${n.rrYear} mm`;
}
