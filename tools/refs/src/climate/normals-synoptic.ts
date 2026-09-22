// Normales 1991-2020 par la **voie synoptique** (filet GHCN-Daily, chantier 5 étape 6c) : stations SYNOP dont
// le TAVG quotidien (moyenne 24 h du message) est complet mais dont TMIN/TMAX ne sont présents qu'une partie
// des jours (13-25 jours par mois, parfois moins). Même sortie que normals() (normals.ts) avec :
// - `tm` quotidien = TAVG → gddSummerDaily, gddYearDaily valides ; gddSummerMonthly sur les moyennes mensuelles de TAVG ;
// - `tn`/`tx` mensuels = moyennes des jours observés, sous un **plancher** : une année n'est comptée que si TAVG
//   y a ≥ 330 jours et si TMIN comme TMAX y ont soit ≥ 330 jours, soit ≥ 10 jours observés chaque mois ; il faut
//   ≥ `minYears` (20) années comptées, sinon la station est refusée (erreur) ; les moyennes mensuelles ne prennent
//   que les jours des années comptées ;
// - gelées non mesurées (un TMIN un jour sur deux rate la moitié des gelées) : frostDays, dates, jours sans gel = null ;
// - pluie : PRCP complet (≥ 330 jours dans ≥ minYears années comptées) → rr mensuel, rrYear, rrWarmHalf, dryMonths
//   comme normals() ; sinon tout à null.
// `resolution: 'synoptic'`. Cœur pur, aucune E/S ; testé sur un jeu synthétique.
import { DAYS, MON, type Day, type NormalsBase, type StationDays } from './normals';

/** Normales synoptiques : GDD quotidiens présents (TAVG), gel null, pluie null si PRCP incomplet. */
export type NormalsSynoptic = NormalsBase & { resolution: 'synoptic'; gddSummerDaily: number; gddYearDaily: number; frostDays: null; lastSpringFrost: null; firstAutumnFrost: null; frostFreeDays: null; yearsWithoutSpringFrost: null; rrYear: number | null; rrWarmHalf: number | null; dryMonths: number | null };

/** Jours observés d'une année par élément, et respect du plancher mensuel pour TMIN et TMAX. */
type YearCount = { y: number; tavg: number; tn: number; tx: number; rr: number; tnFloor: boolean; txFloor: boolean };
/** Bilan de complétude synoptique : années comptées (triées), jours moyens de TMIN/TMAX par année comptée, années comptées à PRCP complet (≥ 330 jours). */
export type SynopticSampling = { counted: number[]; tnDays: number; txDays: number; rrYears: number[] };

export const FULL_DAYS = 330, FLOOR_DAYS = 10;

/** Jours observés par année et par mois, puis règle : TAVG ≥ 330 et (TMIN ≥ 330 ou ≥ 10 j chaque mois) et idem TMAX. */
export function synopticYears(days: Day[]): SynopticSampling {
  const years = new Map<number, YearCount & { tnM: number[]; txM: number[] }>();
  for (const d of days) {
    let Y = years.get(d.y);
    if (!Y) { Y = { y: d.y, tavg: 0, tn: 0, tx: 0, rr: 0, tnFloor: false, txFloor: false, tnM: Array(12).fill(0) as number[], txM: Array(12).fill(0) as number[] }; years.set(d.y, Y); }
    if (d.tavg != null) Y.tavg++;
    if (d.tn != null) { Y.tn++; Y.tnM[d.m - 1]!++; }
    if (d.tx != null) { Y.tx++; Y.txM[d.m - 1]!++; }
    if (d.rr != null) Y.rr++;
  }
  const counted: YearCount[] = [];
  for (const Y of years.values()) {
    Y.tnFloor = Y.tn >= FULL_DAYS || Y.tnM.every((n) => n >= FLOOR_DAYS);
    Y.txFloor = Y.tx >= FULL_DAYS || Y.txM.every((n) => n >= FLOOR_DAYS);
    if (Y.tavg >= FULL_DAYS && Y.tnFloor && Y.txFloor) counted.push(Y);
  }
  counted.sort((a, b) => a.y - b.y);
  const avg = (k: 'tn' | 'tx'): number => (counted.length ? Math.round(counted.reduce((s, Y) => s + Y[k], 0) / counted.length) : 0);
  return { counted: counted.map((Y) => Y.y), tnDays: avg('tn'), txDays: avg('tx'), rrYears: counted.filter((Y) => Y.rr >= FULL_DAYS).map((Y) => Y.y) };
}

const mean = (a: number[]): number | null => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
const r1 = (v: number): number => Math.round(v * 10) / 10;
const r1n = (v: number | null): number | null => (v == null ? null : r1(v));

/**
 * Normales synoptiques d'une station sur ses journées 1991-2020 (voir l'en-tête). `south` : hémisphère Sud —
 * été = octobre-avril. Lève une erreur si moins de `minYears` années satisfont le plancher (« TMIN/TMAX trop
 * clairsemés ») ou si un mois n'a aucune température : la station est alors inutilisable par cette voie.
 */
export function normalsFromSynoptic(s: StationDays, { south = false, minYears = 20 }: { south?: boolean; minYears?: number } = {}): NormalsSynoptic {
  const sampling = synopticYears(s.days);
  if (sampling.counted.length < minYears) throw new Error(`station ${s.name} ${s.id} : ${sampling.counted.length} année(s) synoptiquement complète(s) 1991-2020 (${minYears} exigées) — TAVG complet et TMIN/TMAX à ≥ ${FLOOR_DAYS} jours par mois`);
  const counted = new Set(sampling.counted);
  // Pluie : seulement si ≥ minYears années comptées ont PRCP complet ; moyennes sur ces seules années.
  const rrComplete = sampling.rrYears.length >= minYears;
  const rrYears = new Set(rrComplete ? sampling.rrYears : []);
  const by = Array.from({ length: 12 }, () => ({ tn: [] as number[], tx: [] as number[], tm: [] as number[], rr: [] as number[] }));
  const summerMonths = south ? [10, 11, 12, 1, 2, 3, 4] : [4, 5, 6, 7, 8, 9, 10];
  const perYear = new Map<number, { gddSummer: number; gddYear: number; rr: number }>();
  for (const d of s.days) {
    if (!counted.has(d.y)) continue;
    const b = by[d.m - 1];
    if (!b) throw new Error(`station ${s.name} ${s.id} : mois ${d.m} hors 1-12`);
    if (d.tn != null) b.tn.push(d.tn);
    if (d.tx != null) b.tx.push(d.tx);
    if (d.tavg != null) b.tm.push(d.tavg);
    let Y = perYear.get(d.y);
    if (!Y) { Y = { gddSummer: 0, gddYear: 0, rr: 0 }; perYear.set(d.y, Y); }
    if (d.tavg != null) { const g = Math.max(0, d.tavg - 10); Y.gddYear += g; if (summerMonths.includes(d.m)) Y.gddSummer += g; }
    if (d.rr != null && rrYears.has(d.y)) { b.rr.push(d.rr); Y.rr += d.rr; }
  }
  const monthlyRaw = by.map((b, i) => {
    const tn = mean(b.tn), tx = mean(b.tx), tm = mean(b.tm);
    if (tn == null || tx == null || tm == null) throw new Error(`station ${s.name} ${s.id} : aucune température en ${MON[i]}`);
    const rrMean = mean(b.rr);
    return { tn, tx, tm, rr: rrMean == null ? null : rrMean * DAYS[i]! };
  });
  const yrs = [...perYear.values()];
  const avg = (k: 'gddSummer' | 'gddYear'): number => yrs.reduce((acc, Y) => acc + Y[k], 0) / yrs.length;
  const rrFull = [...perYear.entries()].filter(([y]) => rrYears.has(y)).map(([, Y]) => Y);
  const tnW = Math.max(...monthlyRaw.map((m) => m.tn)); const iW = monthlyRaw.findIndex((m) => m.tn === tnW);
  const tnC = Math.min(...monthlyRaw.map((m) => m.tn)); const iC = monthlyRaw.findIndex((m) => m.tn === tnC);
  const sIdx = summerMonths.map((m) => m - 1);
  return {
    station: s.name, id: s.id, lat: s.lat, lon: s.lon, alt: s.alt, years: sampling.counted.length, resolution: 'synoptic',
    monthly: monthlyRaw.map((m) => ({ tn: r1(m.tn), tx: r1(m.tx), tm: r1(m.tm), rr: r1n(m.rr) })),
    tnWarm: r1(tnW), warmMonth: MON[iW]!, txWarm: r1(monthlyRaw[iW]!.tx), tnCold: r1(tnC), coldMonth: MON[iC]!,
    monthsTn12: monthlyRaw.filter((m) => m.tn >= 12).length, monthsTn18: monthlyRaw.filter((m) => m.tn >= 18).length,
    gddSummerDaily: Math.round(avg('gddSummer')), gddYearDaily: Math.round(avg('gddYear')),
    gddSummerMonthly: Math.round(sIdx.reduce((acc, i) => acc + Math.max(0, monthlyRaw[i]!.tm - 10) * DAYS[i]!, 0)),
    frostDays: null, lastSpringFrost: null, firstAutumnFrost: null, frostFreeDays: null, yearsWithoutSpringFrost: null,
    rrYear: rrComplete ? Math.round(rrFull.reduce((acc, Y) => acc + Y.rr, 0) / rrFull.length) : null,
    rrWarmHalf: rrComplete ? Math.round(sIdx.slice(0, 6).reduce((acc, i) => acc + (monthlyRaw[i]!.rr ?? 0), 0)) : null,
    dryMonths: rrComplete ? monthlyRaw.filter((m) => m.rr != null && m.rr < 30).length : null,
  };
}

/** Phrase de note : ce que la voie synoptique a réellement mesuré (jours de TMIN/TMAX par année comptée, pluie). */
export function synopticNote(sampling: SynopticSampling, minYears = 20): string {
  return `voie synoptique : TAVG quotidien complet sur ${sampling.counted.length} années, TMIN ${sampling.tnDays} j/an, TMAX ${sampling.txDays} j/an en moyenne (gelées non mesurées${sampling.rrYears.length >= minYears ? '' : ' ; PRCP incomplet, pluie non mesurée'})`;
}
