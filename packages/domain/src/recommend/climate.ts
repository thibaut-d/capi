// Climat d'une ville pour le moteur (spec moteur § 5.2). Jours de l'année 1-365 sans bissextile.
// Tout calcul se fait dans le repère nord : une ville du sud est décalée de six mois (182 jours).
export type ClimateCity = {
  name: string; country: string; lat: number; lon: number; alt: number; south: boolean;
  /** Moyennes mensuelles des minimales et des moyennes, janvier d'abord (repère local). */
  tn: number[]; tm: number[];
  lastFrost: number | null; firstFrost: number | null;
  /** `measured` : normales quotidiennes ; `estimated` : depuis les Tn mensuelles ; `none` : pas de gel. */
  frostBasis: 'measured' | 'estimated' | 'none';
};

const MONTH_START = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
const MID = MONTH_START.map((d) => d + 15); // jour (0-based) du milieu de chaque mois

export function dailySeries(monthly: number[]): number[] {
  const out: number[] = [];
  for (let d = 0; d < 365; d++) {
    // i : index du milieu de mois précédent ; -1 avant le 15 janvier, -2 après le 15 décembre.
    const i = MID.findIndex((m) => m > d) - 1;
    let a: number, b: number, ta: number, tb: number;
    if (i === -2) { a = 11; b = 0; ta = MID[11]!; tb = MID[0]! + 365; }
    else if (i === -1) { a = 11; b = 0; ta = MID[11]! - 365; tb = MID[0]!; }
    else { a = i; b = i + 1; ta = MID[i]!; tb = MID[i + 1]!; }
    out.push(monthly[a]! + (monthly[b]! - monthly[a]!) * ((d - ta) / (tb - ta)));
  }
  return out;
}

/** Degrés-jours de `from` à `to` inclus (jours 1-365, `to` peut dépasser 365 : on reboucle). */
export function gdd(tm: number[], from: number, to: number, baseC: number, gainC = 0): number {
  const s = dailySeries(tm);
  let sum = 0;
  for (let d = from; d <= to; d++) sum += Math.max(0, s[(d - 1) % 365]! + gainC - baseC);
  return sum;
}

export function firstDayAtLeast(series: number[], threshold: number, from = 1): number | null {
  for (let d = from; d <= 365; d++) if (series[d - 1]! >= threshold) return d;
  return null;
}

export function estimateFrost(tn: number[], thresholdC: number): { last: number | null; first: number | null } {
  const s = dailySeries(tn);
  if (Math.min(...s) > thresholdC) return { last: null, first: null };
  const peak = s.indexOf(Math.max(...s)) + 1;
  let last: number | null = null;
  for (let d = peak; d >= 1; d--) if (s[d - 1]! <= thresholdC) { last = d; break; }
  let first: number | null = null;
  for (let d = peak; d <= 365; d++) if (s[d - 1]! <= thresholdC) { first = d; break; }
  return { last, first };
}

const shift = (d: number | null) => (d === null ? null : ((d - 1 + 182) % 365) + 1);
const rot = (a: number[]) => [...a.slice(6), ...a.slice(0, 6)];

export function toNorthFrame(c: ClimateCity): ClimateCity {
  return c.south ? { ...c, tn: rot(c.tn), tm: rot(c.tm), lastFrost: shift(c.lastFrost), firstFrost: shift(c.firstFrost) } : c;
}
/** Ramène un jour du repère nord au repère local de la ville. */
export const fromNorthFrame = (c: ClimateCity, d: number) => (c.south ? shift(d)! : d);

export function nearestCity(cities: ClimateCity[], lat: number, lon: number): ClimateCity {
  const rad = Math.PI / 180;
  const dist = (c: ClimateCity) => {
    const x = (c.lon - lon) * rad * Math.cos(((c.lat + lat) / 2) * rad);
    const y = (c.lat - lat) * rad;
    return x * x + y * y;
  };
  return cities.reduce((best, c) => (dist(c) < dist(best) ? c : best));
}
