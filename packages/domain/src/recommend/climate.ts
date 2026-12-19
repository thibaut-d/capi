// Climat d'une ville pour le moteur (spec moteur § 5.2). Jours de l'année 1-365 sans bissextile.
// Tout calcul se fait dans le repère nord : une ville du sud est décalée de six mois (182 jours).
export type ClimateCity = {
  name: string; country: string; lat: number; lon: number; alt: number; south: boolean;
  /** Moyennes mensuelles des minimales et des moyennes, janvier d'abord (repère local). */
  tn: number[]; tm: number[];
  lastFrost: number | null; firstFrost: number | null;
  /**
   * `measured` : normales quotidiennes ; `estimated` : depuis les Tn mensuelles (dates nulles : gel
   * toute l'année) ; `none` : pas de gel.
   */
  frostBasis: 'measured' | 'estimated' | 'none';
};

const MONTH_START = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
const MID = MONTH_START.map((d) => d + 15); // jour (0-based) du milieu de chaque mois

// Le classement alterne les minimales et les moyennes d'une même ville pour chaque
// variété. Deux séries suffisent, y compris quand le repère sud recrée les tableaux.
const recentSeries: { months: number[]; days: number[] }[] = [];

export function dailySeries(monthly: number[]): number[] {
  const cached = recentSeries.find(({ months }) =>
    months.length === monthly.length && months.every((v, i) => Object.is(v, monthly[i])));
  if (cached) return cached.days.slice();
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
  recentSeries.unshift({ months: monthly.slice(), days: out.slice() });
  if (recentSeries.length > 2) recentSeries.pop();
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

/**
 * Dates de gel estimées depuis les Tn mensuelles. `{ null, null }` : pas de gel ; `allYear` : gel
 * même au cœur de l'été (La Paz, 4 000 m) — aucune saison dehors. Une seule date (`last === first`) :
 * seul le jour le plus froid touche le seuil — la saison fait presque toute l'année.
 */
export function estimateFrost(tn: number[], thresholdC: number): { last: number | null; first: number | null; allYear?: true } {
  const s = dailySeries(tn);
  if (Math.min(...s) > thresholdC) return { last: null, first: null };
  if (Math.max(...s) <= thresholdC) return { last: null, first: null, allYear: true };
  const peak = s.indexOf(Math.max(...s)) + 1;
  // Recherche circulaire de part et d'autre du pic de l'été : sous un hiver doux, la première gelée
  // peut tomber après le 31 décembre et la dernière avant le 1er janvier (Pretoria, Alger, Penzance).
  const day = (d: number) => ((d - 1 + 365 * 2) % 365) + 1;
  let last: number | null = null;
  for (let k = 0; k < 365; k++) if (s[day(peak - k) - 1]! <= thresholdC) { last = day(peak - k); break; }
  let first: number | null = null;
  for (let k = 0; k < 365; k++) if (s[day(peak + k) - 1]! <= thresholdC) { first = day(peak + k); break; }
  return { last, first };
}

// 182 + 182 ne couvre que 364 jours. Inverser le décalage, même avant le 1er janvier.
const northOffset = 182;
const wrapDay = (d: number) => ((d - 1) % 365 + 365) % 365 + 1;
const shift = (d: number | null) => (d === null ? null : wrapDay(d + northOffset));
const rot = (a: number[]) => [...a.slice(6), ...a.slice(0, 6)];

export function toNorthFrame(c: ClimateCity): ClimateCity {
  return c.south ? { ...c, tn: rot(c.tn), tm: rot(c.tm), lastFrost: shift(c.lastFrost), firstFrost: shift(c.firstFrost) } : c;
}
/** Ramène un jour du repère nord au repère local de la ville. */
export const fromNorthFrame = (c: ClimateCity, d: number) => (c.south ? wrapDay(d - northOffset) : d);

type Coordinates = Pick<ClimateCity, 'lat' | 'lon'>;
const rad = Math.PI / 180;
const haversine = (c: Coordinates, lat: number, lon: number) => Math.sin((c.lat - lat) * rad / 2) ** 2
  + Math.cos(lat * rad) * Math.cos(c.lat * rad) * Math.sin((c.lon - lon) * rad / 2) ** 2;

export function geographicDistanceKm(c: Coordinates, lat: number, lon: number): number {
  const earthRadiusKm = 6_371;
  return 2 * earthRadiusKm * Math.asin(Math.sqrt(Math.min(1, haversine(c, lat, lon))));
}

export function nearestCity<T extends Coordinates>(cities: readonly T[], lat: number, lon: number): T {
  const dist = (c: T) => haversine(c, lat, lon);
  return cities.reduce((best, c) => (dist(c) < dist(best) ? c : best));
}
