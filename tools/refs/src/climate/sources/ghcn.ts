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
import { synopticYears } from '../normals-synoptic';

export const GHCN_BASE = 'https://www.ncei.noaa.gov/pub/data/ghcn/daily/';
export const FIRST_YEAR = 1991, LAST_YEAR = 2020;
export const ELEMENTS = ['TMIN', 'TMAX', 'TAVG', 'PRCP'] as const;
export type Element = (typeof ELEMENTS)[number];

/** `wmo` : identifiant OMM (colonnes 81-85), vide pour la plupart des stations coopératives. */
export type GhcnStation = { id: string; lat: number; lon: number; alt: number | null; state: string; name: string; wmo: string };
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
    out.push({ id: l.slice(0, 11), lat, lon, alt: elev == null || elev <= -999 ? null : elev, state: l.slice(38, 40).trim(), name: l.slice(41, 71).trim(), wmo: l.slice(80, 85).trim() });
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
 * Station d'aéroport (ou de première classe, synoptique) : référence de la ville quand elle est à ≤ 15 km
 * — cohérence avec les boîtes Wikipédia des autres villes du CSV, valeur conservatrice hors du centre.
 * Reconnue (1) à son nom (AP, INTL — ou INT, nom tronqué à 30 caractères —, FLD, AIRFIELD, RGNL, MUNI,
 * AFB, NAS, AAF, MCAS, ASOS, AIR TERMINAL, JETPORT, et hors des États-Unis les formes rencontrées dans
 * le catalogue : AIRPORT, AIRSTRIP, AERO (Argentine), AERODROME / AERODROM / AERODROMO, AEROPUERTO,
 * AEROPORTO, AEROPORT, AEROPARQUE, FAP (aéroports péruviens « Capitán FAP … »), LENTOASEMA et
 * LENTOKENTTA (Finlande), LUFTHAVN (Norvège, Danemark), FLYGPLATS (Suède), FLUGPLATZ / FLUGHAFEN,
 * HAVALIMANI (Turquie), INT'L — ainsi qu'un de ces mots tronqué en fin de nom : « WOLLONGONG AIRPOR »,
 * « SAO PAULO (AEROPORT », « HELSINKI-VANTAAN LENTOA »), (2) au préfixe d'identifiant `USW` (stations de
 * première classe du réseau américain, presque toutes des aéroports ASOS : « BUFFALO », « DULUTH »,
 * « DENVER-STAPLETON »), (3) hors des États-Unis, à un identifiant OMM non vide (station synoptique,
 * le plus souvent l'aéroport). Un nom seul suffit (chaîne) pour les tests de nom. `airportTier` :
 * 1 = aéroport par le nom, 2 = première classe / OMM au nom nu (peut être un poste de centre-ville :
 * Central Park, Camp Mabry — d'où le rang 2, derrière un vrai aéroport), 0 = autre station.
 * Le suffixe « A » des stations canadiennes n'est pas retenu (le Canada a sa source nationale, et en
 * Suède « HOLMOGADD A » est une station automatique).
 */
/** Abréviations à l'américaine : entre espaces, tirets ou barres seulement — pas entre parenthèses (« BATA (RIO MUNI) », « SHANNON (SOUTHERN FIELD) » ne sont pas des aéroports). */
const AIRPORT_ABBREV = "AP|ARPT|AIRPT|AIRPARK|INTL?|INT'L|FLD|FIELD|RGNL|MUNI|AFB|NAS|AAF|MCAS|ASOS|AIR TERMINAL|JETPORT";
/** Mots entiers, toutes langues : délimiteurs élargis à « ( ) . , » (« HOLZDORF (FLUGPLATZ) », « AEROP.INTERNACIONAL »). */
const AIRPORT_WORDS = "AIRPORT|AIRSTRIP|AIRFIELD|AERO|AEROP|AERODROME|AERODROMO?|AEROPUERTO|AEROPORTO?|AEROPARQUE|FAP|LENTOASEMA|LENTOKENTTA|LUFTHAVN|FLYGPLATS|FLUGPLATZ|FLUGHAFEN|HAVALIMANI";
const AIRPORT_NAME = new RegExp(`(^|[\\s\\-/])(${AIRPORT_ABBREV})($|[\\s\\-/])|(^|[\\s\\-/(.,])(${AIRPORT_WORDS})($|[\\s\\-/).,])`);
/** Mot d'aéroport tronqué par la limite de 30 caractères du catalogue (au moins 4 lettres, en fin de nom). */
const AIRPORT_TRUNCATED = /(^|[\s\-/(.,])(AIRP[A-Z]*|AERO[A-Z]*|LENTO[A-Z]*|LUFTH[A-Z]*|FLYGP[A-Z]*|FLUGP[A-Z]*|FLUGH[A-Z]*|HAVAL[A-Z]*)$/;
export function airportTier(st: GhcnStation | string): 0 | 1 | 2 {
  const name = typeof st === 'string' ? st : st.name;
  if (AIRPORT_NAME.test(name) || AIRPORT_TRUNCATED.test(name)) return 1;
  if (typeof st === 'string') return 0;
  return st.id.startsWith('USW') || (!st.id.startsWith('US') && st.wmo !== '') ? 2 : 0;
}
export const isAirport = (st: GhcnStation | string): boolean => airportTier(st) > 0;

/**
 * Stations candidates pour une ville, les meilleures d'abord : à ≤ 30 km, altitude connue, TMIN et TMAX
 * couvrant ensemble ≥ 20 années de 1991-2020 selon l'inventaire, classées par distance pénalisée de
 * l'écart d'altitude (1 km par 10 m, comme le DWD et l'ECCC). **Aéroport d'abord** : les stations
 * d'aéroport à ≤ `airportKm` (15 km) viennent en tête — celles reconnues au nom avant celles reconnues
 * au seul préfixe USW / identifiant OMM, chaque rang dans son ordre de score —, puis les quatre
 * meilleures autres stations : la pénalité d'altitude ne fait jamais passer une station coopérative
 * devant un aéroport à ≤ 15 km. La complétude réelle se vérifie sur les données (années à ≥ 330 jours
 * de TN et de TM), pas sur l'inventaire. Une station à plus de `maxAltDiff` (300 m) au-dessus ou au-dessous
 * de la ville est exclue (lot 2 du filet : le col du Grand-Saint-Bernard, 2 472 m, était la seule candidate
 * d'Aoste à 585 m, le Säntis, 2 502 m, celle de Saint-Gall et de Vaduz — la pénalité seule ne suffit pas
 * quand il n'y a rien d'autre).
 */
export function pickCandidates(city: GhcnCity, stations: GhcnStation[], inventory: Inventory, { maxKm = 30, minYears = 20, airportKm = 15, maxAltDiff = 300 }: { maxKm?: number; minYears?: number; airportKm?: number; maxAltDiff?: number } = {}): GhcnStation[] {
  const score = (s: GhcnStation): number => km(city, s) + Math.abs((s.alt ?? city.alt) - city.alt) / 10;
  const near = stations.filter((s) => s.alt != null && Math.abs(s.alt - city.alt) <= maxAltDiff && inventoryYears(inventory.get(s.id)) >= minYears && km(city, s) <= maxKm).sort((a, b) => score(a) - score(b));
  const airports = near.filter((s) => isAirport(s) && km(city, s) <= airportKm).sort((a, b) => airportTier(a) - airportTier(b) || score(a) - score(b));
  return [...airports, ...near.filter((s) => !airports.includes(s)).slice(0, 4)];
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
 * TM = (TN + TX) / 2 toujours pour la voie quotidienne : TAVG n'y est pas utilisé (aux États-Unis il ne
 * couvre que quelques années par station, moyenne horaire à 2400 UTC — source « S » —, et les normales
 * NOAA comme le CSV définissent la moyenne par (TMAX + TMIN) / 2). TAVG est gardé à part (`tavg`, présent
 * seulement quand il est observé et non rejeté) pour la voie synoptique (normals-synoptic.ts : stations
 * SYNOP à TAVG complet mais TMIN/TMAX partiels). Un élément répété le même jour : la dernière ligne gagne.
 */
export function parseDaily(text: string): Day[] {
  const by = new Map<string, Day>();
  for (const raw of text.split('\n')) {
    const f = raw.replace(/\r$/, '').split(',');
    if (f.length < 6) continue;
    const el = f[2] as Element;
    if (!ELEMENTS.includes(el)) continue;
    const date = f[1]!;
    const y = +date.slice(0, 4);
    if (y < FIRST_YEAR || y > LAST_YEAR) continue;
    let d = by.get(date);
    if (!d) { d = { y, m: +date.slice(4, 6), dd: +date.slice(6, 8), tn: null, tx: null, tm: null, rr: null }; by.set(date, d); }
    const v = +f[3]!;
    const value = !Number.isFinite(v) || v === -9999 || (f[5] ?? '') !== '' ? null : v / 10;
    if (el === 'TMIN') d.tn = value;
    else if (el === 'TMAX') d.tx = value;
    else if (el === 'PRCP') d.rr = value;
    else if (value == null) delete d.tavg;
    else d.tavg = value;
  }
  const days = [...by.values()].sort((a, b) => a.y - b.y || a.m - b.m || a.dd - b.dd);
  for (const d of days) d.tm = d.tn != null && d.tx != null ? (d.tn + d.tx) / 2 : null;
  return days;
}

/**
 * Années 1991-2020 « synoptiquement complètes » d'une station : TAVG à ≥ 330 jours et, pour TMIN comme pour
 * TMAX, soit ≥ 330 jours dans l'année, soit ≥ 10 jours observés chaque mois (plancher de la voie synoptique,
 * normals-synoptic.ts::synopticYears). Sert à selectStation() quand aucune candidate n'est complète en
 * TMIN + TMAX.
 */
export const completeYearsSynoptic = (days: Day[]): number => synopticYears(days).counted.length;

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
