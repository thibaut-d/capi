// Source GHCN-Daily : Global Historical Climatology Network – Daily de la NOAA (NCEI,
// www.ncei.noaa.gov/pub/data/ghcn/daily/ ; données distribuées sans restriction d'usage, œuvre du
// gouvernement des États-Unis ; mention « NOAA NCEI, GHCN-Daily », citation Menne et al. 2012,
// doi:10.7289/V5D21VHZ). Trois fichiers (readme.txt § IV, VII et readme-by_station.txt) :
// - ghcnd-stations.txt : largeur fixe (ID 1-11, LAT 13-20, LON 22-30, ELEV 32-37, STATE 39-40,
//   NAME 42-71, GSN 73-75, HCN/CRN 77-79, WMO 81-85 ; ELEV -999.9 = inconnue) ;
// - ghcnd-inventory.txt : ID, LAT, LON, ELEMENT, FIRSTYEAR, LASTYEAR (première et dernière année
//   de données non rejetées par élément) — présélection des stations couvrant 1991-2020 ;
// - by_station/<ID>.csv.gz : une ligne par élément et par jour, sans en-tête : ID, DATE yyyymmdd,
//   ELEMENT, DATA_VALUE (dixièmes : °C ×10, mm ×10), M_FLAG, Q_FLAG, S_FLAG, OBS_TIME ; -9999 =
//   manquant ; Q_FLAG non vide = valeur rejetée par un contrôle qualité (readme § III).
// Filet mondial : sert aux villes sans source nationale (fr/de/uk/ca), un pays à la fois.
import { existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { gunzipSync } from 'node:zlib';
import { km, type LatLon } from '../geo';
import type { Day, StationDays } from '../normals';

export const GHCN_BASE = 'https://www.ncei.noaa.gov/pub/data/ghcn/daily/';
export const FIRST_YEAR = 1991, LAST_YEAR = 2020;
export const ELEMENTS = ['TMIN', 'TMAX', 'TAVG', 'PRCP'] as const;
export type Element = (typeof ELEMENTS)[number];

export type GhcnStation = { id: string; lat: number; lon: number; alt: number | null; state: string; name: string };
export type Span = { first: number; last: number };
/** Périodes d'inventaire d'une station, par élément retenu (TMIN, TMAX, TAVG, PRCP). */
export type Inventory = Map<string, Partial<Record<Element, Span>>>;
export type GhcnCity = LatLon & { name: string; alt: number };

const num = (s: string): number | null => { const n = Number(s.trim()); return s.trim() === '' || !Number.isFinite(n) ? null : n; };

/** ghcnd-stations.txt (largeur fixe) → stations ; altitude -999.9 → null. Lignes trop courtes ignorées. */
export function parseStations(text: string): GhcnStation[] {
  const out: GhcnStation[] = [];
  for (const raw of text.split('\n')) {
    const l = raw.replace(/\r$/, '');
    if (l.length < 41) continue;
    const lat = num(l.slice(12, 20)), lon = num(l.slice(21, 30));
    if (lat == null || lon == null) continue;
    const elev = num(l.slice(31, 37));
    out.push({ id: l.slice(0, 11), lat, lon, alt: elev == null || elev <= -999 ? null : elev, state: l.slice(38, 40).trim(), name: l.slice(41, 71).trim() });
  }
  return out;
}

/** ghcnd-inventory.txt → périodes par station, éléments TMIN/TMAX/TAVG/PRCP seulement. */
export function parseInventory(text: string): Inventory {
  const inv: Inventory = new Map();
  for (const raw of text.split('\n')) {
    const f = raw.trim().split(/\s+/);
    if (f.length < 6) continue;
    const el = f[3] as Element;
    if (!ELEMENTS.includes(el)) continue;
    const first = +f[4]!, last = +f[5]!;
    if (!Number.isFinite(first) || !Number.isFinite(last)) continue;
    let e = inv.get(f[0]!);
    if (!e) { e = {}; inv.set(f[0]!, e); }
    e[el] = { first, last };
  }
  return inv;
}

/** Années de 1991-2020 couvertes à la fois par TMIN et TMAX selon l'inventaire (0 si l'un manque). */
export function inventoryYears(e: Partial<Record<Element, Span>> | undefined): number {
  if (!e?.TMIN || !e.TMAX) return 0;
  const first = Math.max(FIRST_YEAR, e.TMIN.first, e.TMAX.first), last = Math.min(LAST_YEAR, e.TMIN.last, e.TMAX.last);
  return Math.max(0, last - first + 1);
}

/**
 * Une station d'aéroport ou de base aérienne, d'après son nom GHCN (AP, INTL — ou INT, nom tronqué à
 * 30 caractères —, FLD, AIRFIELD, AFB, NAS, AAF, MCAS, ASOS, AIR TERMINAL, JETPORT). Les stations de
 * première classe au nom nu (« BUFFALO », « DULUTH » : l'aéroport) ne sont pas reconnues : la règle
 * aéroport se vérifie alors à la main (stationId de la liste, note).
 */
export const isAirport = (name: string): boolean => /(^|[\s\-/])(AP|ARPT|AIRPORT|AIRPT|AIRFIELD|AIRPARK|INTL?|FLD|FIELD|AFB|NAS|AAF|MCAS|ASOS|AIR TERMINAL|JETPORT)($|[\s\-/])/.test(name);

/**
 * Stations candidates pour une ville, les meilleures d'abord : à ≤ 30 km, altitude connue, TMIN et TMAX
 * couvrant ensemble ≥ 20 années de 1991-2020 selon l'inventaire ; classées par distance pénalisée de
 * l'écart d'altitude (1 km par 10 m, comme le DWD et l'ECCC) ; quatre au plus, plus la meilleure
 * station d'aéroport à ≤ 15 km si aucune n'y figure (règle aéroport). La complétude réelle se vérifie
 * sur les données (années à ≥ 330 jours de TN et de TM), pas sur l'inventaire.
 */
export function pickCandidates(city: GhcnCity, stations: GhcnStation[], inventory: Inventory, { maxKm = 30, minYears = 20, airportKm = 15 }: { maxKm?: number; minYears?: number; airportKm?: number } = {}): GhcnStation[] {
  const score = (s: GhcnStation): number => km(city, s) + Math.abs((s.alt ?? city.alt) - city.alt) / 10;
  const near = stations.filter((s) => s.alt != null && inventoryYears(inventory.get(s.id)) >= minYears && km(city, s) <= maxKm).sort((a, b) => score(a) - score(b));
  const top = near.slice(0, 4);
  if (!top.some((s) => isAirport(s.name) && km(city, s) <= airportKm)) {
    const ap = near.find((s) => isAirport(s.name) && km(city, s) <= airportKm);
    if (ap && !top.includes(ap)) top.push(ap);
  }
  return top;
}

/** URL du CSV compressé « period of record » d'une station. */
export const dataUrl = (id: string): string => `${GHCN_BASE}by_station/${id}.csv.gz`;

/** Un fichier téléchargé est valide s'il se décompresse et commence par l'ID de la station (pas une page HTML). */
export function readGz(file: string, id: string): string | null {
  try {
    const text = gunzipSync(readFileSync(file)).toString('utf8');
    return text.startsWith(`${id},`) ? text : null;
  } catch { return null; }
}

/**
 * CSV compressé d'une station : lu dans `cacheDir/<ID>.csv.gz`, sinon téléchargé (curl, 120 s),
 * une nouvelle tentative en cas d'échec ; `null` si le fichier n'est toujours pas un gzip valide
 * commençant par l'ID (le cache fautif est effacé, rien n'est inventé).
 */
export function fetchStation(id: string, cacheDir: string): string | null {
  mkdirSync(cacheDir, { recursive: true });
  const file = `${cacheDir}/${id}.csv.gz`;
  for (let attempt = 0; attempt < 2; attempt++) {
    if (!existsSync(file)) {
      try { execFileSync('curl', ['-sS', '--max-time', '120', '-f', dataUrl(id), '-o', file]); } catch { /* réessai ci-dessous */ }
    }
    if (existsSync(file)) {
      const text = readGz(file, id);
      if (text != null) return text;
      unlinkSync(file);
    }
  }
  return null;
}

/**
 * CSV by_station décompressé → journées 1991-2020. Dixièmes → unités ; -9999 ou Q_FLAG non vide → null ;
 * TM = (TN + TX) / 2 toujours : TAVG n'est pas utilisé (aux États-Unis il ne couvre que quelques
 * années par station, moyenne horaire à 2400 UTC — source « S » —, et les normales NOAA comme le CSV
 * définissent la moyenne par (TMAX + TMIN) / 2). Un élément répété le même jour : la dernière ligne gagne.
 */
export function parseDaily(text: string): Day[] {
  const by = new Map<string, Day>();
  for (const raw of text.split('\n')) {
    const f = raw.replace(/\r$/, '').split(',');
    if (f.length < 6) continue;
    const el = f[2] as Element;
    if (el !== 'TMIN' && el !== 'TMAX' && el !== 'PRCP') continue;
    const date = f[1]!;
    const y = +date.slice(0, 4);
    if (y < FIRST_YEAR || y > LAST_YEAR) continue;
    let d = by.get(date);
    if (!d) { d = { y, m: +date.slice(4, 6), dd: +date.slice(6, 8), tn: null, tx: null, tm: null, rr: null }; by.set(date, d); }
    const v = +f[3]!;
    const value = !Number.isFinite(v) || v === -9999 || (f[5] ?? '') !== '' ? null : v / 10;
    if (el === 'TMIN') d.tn = value; else if (el === 'TMAX') d.tx = value; else d.rr = value;
  }
  const days = [...by.values()].sort((a, b) => a.y - b.y || a.m - b.m || a.dd - b.dd);
  for (const d of days) d.tm = d.tn != null && d.tx != null ? (d.tn + d.tx) / 2 : null;
  return days;
}

/** Journées 1991-2020 d'une station (cache ou réseau) ; `null` si le fichier reste introuvable. */
export function loadStation(st: GhcnStation, cacheDir: string): StationDays | null {
  const text = fetchStation(st.id, cacheDir);
  if (text == null) return null;
  return { id: st.id, name: st.name, lat: st.lat, lon: st.lon, alt: st.alt ?? 0, days: parseDaily(text) };
}

/** Télécharge (curl, 300 s) `url` vers `file` s'il n'existe pas déjà ; renvoie le texte. */
function fetchText(url: string, file: string): string {
  if (!existsSync(file)) {
    const tmp = `${file}.part`;
    execFileSync('curl', ['-sS', '--max-time', '300', '-f', url, '-o', tmp]);
    writeFileSync(file, readFileSync(tmp)); unlinkSync(tmp);
  }
  return readFileSync(file, 'utf8');
}

/** Stations et inventaire, depuis le cache `cacheDir/ghcnd-{stations,inventory}.txt` ou le réseau. */
export function fetchCatalogue(cacheDir: string): { stations: GhcnStation[]; inventory: Inventory } {
  mkdirSync(cacheDir, { recursive: true });
  return {
    stations: parseStations(fetchText(`${GHCN_BASE}ghcnd-stations.txt`, `${cacheDir}/ghcnd-stations.txt`)),
    inventory: parseInventory(fetchText(`${GHCN_BASE}ghcnd-inventory.txt`, `${cacheDir}/ghcnd-inventory.txt`)),
  };
}
