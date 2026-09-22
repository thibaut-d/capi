// Filet mondial GHCN-Daily : normales 1991-2020 des villes du CSV sans source nationale, un pays à la
// fois (`pnpm --filter @capi/refs normals:ghcn -- --country US [--only Ville] [--list] [--out chemin]`).
// (1) villes du pays dans docs/content/climate-reference-cities.csv, (2) coordonnées GeoNames
// (cities15000 puis cities500, cache tmp/), (3) station GHCN choisie sur les données (candidats de
// pickCandidates() essayés dans l'ordre, ≥ 20 années complètes ; règle aéroport), (4) liste
// data/normals-cities-ghcn.json écrite ou complétée (fusion par pays + nom : une ville déjà listée garde
// sa station, sauf --only), (5) docs/content/climate-normals-ghcn.json (idem, fusion par pays + nom).
// Un pays couvert par une source nationale (fr, de, uk, ca) est refusé. Aucun effet de bord à l'import.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';
import { climateNormalsSchema, type ClimateNormals } from '@capi/content/schemas';
import { split } from './build';
import { km } from './geo';
import { line, normals, type Normals, type StationDays } from './normals';
import { write, type Options } from './normals-cli';
import { completeYears } from './sources/eccc';
import { cityAlt, fetchGeonames, matchCity, type GeoCity } from './sources/geonames';
import { fetchCatalogue, isAirport, loadStation, pickCandidates, type GhcnCity, type GhcnStation } from './sources/ghcn';

const ROOT = new URL('../../../../', import.meta.url);
const DATA = new URL('../../data/', import.meta.url);
const CSV = new URL('docs/content/climate-reference-cities.csv', ROOT);
export const LIST = new URL('normals-cities-ghcn.json', DATA);
export const OUT = new URL('docs/content/climate-normals-ghcn.json', ROOT);

/** Pays du CSV couverts par une source nationale : le filet ne les recouvre pas. */
export const NATIONAL: Record<string, string> = { FR: 'fr', DE: 'de', UK: 'uk', CA: 'ca' };
/** Code pays GeoNames quand il diffère de celui du CSV. */
const GEONAMES_COUNTRY: Record<string, string> = { UK: 'GB' };
/** Années complètes (≥ 330 jours de TN et de TM) exigées, vérifiées sur les données. */
export const GHCN_MIN_YEARS = 20;
/** Règle aéroport : station urbaine et aéroport à ≤ 15 km, tous deux complets, écart de GDD mensuels au-delà duquel l'aéroport est retenu. */
export const AIRPORT_KM = 15, AIRPORT_GDD = 100;

/** lat/lon/alt null seulement quand GeoNames ne connaît pas la ville (stationId null, reason). */
export const ghcnCitySchema = z.object({ name: z.string(), country: z.string(), lat: z.number().nullable(), lon: z.number().nullable(), alt: z.number().nullable(), geonameId: z.number().optional(), stationId: z.string().nullable(), reason: z.string().optional(), note: z.string().optional() });
export const ghcnCitiesSchema = z.object({ _about: z.string(), _note: z.string().optional(), cities: z.array(ghcnCitySchema) });
export type GhcnListCity = z.infer<typeof ghcnCitySchema>;
export type GhcnOptions = Options & { country: string; only?: string };
type City = ClimateNormals['cities'][number];

export const LIST_ABOUT = "Villes du filet mondial (docs/content/climate-normals-ghcn.json) : villes du CSV sans source nationale, par pays (`country` = code du CSV). `stationId` = station GHCN-Daily (NOAA NCEI, domaine public) la plus proche à 30 km au plus (distance orthodromique km() de src/climate/geo.ts, pénalité d'altitude 1 km par 10 m) comptant au moins 20 années complètes 1991-2020 (≥ 330 jours de TN et de TM) vérifiées sur les données téléchargées (candidats de pickCandidates() essayés dans l'ordre ; `note` quand une station plus proche a été écartée) ; `null` avec `reason` sinon — on ne force pas. Règle aéroport : quand une station urbaine et une station d'aéroport à ≤ 15 km ont toutes deux ≥ 20 années complètes et diffèrent de plus de 100 GDD mensuels, l'aéroport est retenu (valeur conservatrice hors du centre, cohérente avec les boîtes Wikipédia des autres villes) et la `note` donne les valeurs du centre. lat/lon/alt = la ville selon GeoNames (cities15000.txt puis cities500.txt, CC BY 4.0, https://download.geonames.org/export/dump/ ; alt = colonne dem), correspondance par nom (ou nom alternatif) et pays, latitude du CSV pour les homonymes, geonameId conservé. Écrite par normals-ghcn.ts ; une ville déjà listée garde sa station (rejouer avec --only).";

/** Villes d'un pays dans le CSV de référence, avec latitude et altitude quand la ligne en a. */
export function csvCities(csvText: string, country: string): { name: string; lat: number | null; alt: number | null }[] {
  const lines = csvText.split('\n').map((l) => l.replace(/\r$/, '')).filter(Boolean);
  const head = split(lines[0]!);
  const ix = (k: string): number => { const i = head.indexOf(k); if (i < 0) throw new Error(`colonne ${k} absente du CSV`); return i; };
  const iName = ix('ville'), iCountry = ix('pays'), iLat = ix('latitude_N'), iAlt = ix('altitude_m');
  const n = (s: string | undefined): number | null => (s === undefined || s.trim() === '' || !Number.isFinite(Number(s)) ? null : Number(s));
  return lines.slice(1).map(split).filter((f) => f[iCountry] === country).map((f) => ({ name: f[iName]!, lat: n(f[iLat]), alt: n(f[iAlt]) }));
}

/** Fusion par pays : les entrées des autres pays sont gardées telles quelles (dans l'ordre), celles du pays remplacées par `next`. */
export function mergeByCountry<T extends { name: string }>(existing: T[], next: T[], country: string): T[] {
  const countryOf = (c: T): unknown => (c as { country?: unknown }).country;
  return [...existing.filter((c) => countryOf(c) !== country), ...next];
}

export type Loader = (st: GhcnStation) => StationDays | null;
export type Tried = { station: GhcnStation; km: number; years: number | null; gdd?: number };
export type Selection = { picked?: { station: GhcnStation; days: StationDays; n: Normals }; tried: Tried[]; note?: string; reason?: string };

const r1 = (v: number): string => v.toFixed(1);
/** normals() lève si un mois n'a aucune température : la station est alors inutilisable (null). */
const tryNormals = (days: StationDays): Normals | null => { try { return normals(days); } catch { return null; } };

/**
 * Choisit la station d'une ville parmi ses candidates (les meilleures d'abord) : la première dont les
 * données comptent ≥ 20 années complètes. Règle aéroport : si elle n'est pas un aéroport et qu'un
 * aéroport candidat à ≤ 15 km est lui aussi complet et s'en écarte de plus de 100 GDD mensuels,
 * l'aéroport est retenu et la note garde les valeurs de la station urbaine. `load` est injecté
 * (réseau et cache hors des tests).
 */
export function selectStation(city: GhcnCity, cands: GhcnStation[], load: Loader, { minYears = GHCN_MIN_YEARS }: { minYears?: number } = {}): Selection {
  const tried: Tried[] = [];
  const attempt = (st: GhcnStation): { days: StationDays; n: Normals } | null => {
    const days = load(st);
    const t: Tried = { station: st, km: +km(city, st).toFixed(1), years: days ? completeYears(days.days) : null };
    tried.push(t);
    if (!days || t.years! < minYears) return null;
    const n = tryNormals(days);
    if (!n) { t.years = 0; return null; }
    t.gdd = n.gddSummerMonthly;
    return { days, n };
  };
  const label = (t: Tried): string => `${t.station.name} (${t.station.id}, ${t.km} km)`;
  const why = (t: Tried): string => (t.years == null ? `${label(t)} : téléchargement échoué` : `${label(t)} n'a que ${t.years} années complètes 1991-2020`);
  let picked: Selection['picked'];
  for (const st of cands) {
    const r = attempt(st);
    if (r) { picked = { station: st, ...r }; break; }
  }
  if (!picked) {
    const reason = tried.length ? `aucune station GHCN à moins de 30 km avec ${minYears} années complètes 1991-2020 (${tried.map((t) => (t.years == null ? `${label(t)} : échec` : `${label(t)} : ${t.years} a`)).join(' ; ')})` : `aucune station GHCN à moins de 30 km couvrant ${minYears} années 1991-2020 selon l'inventaire`;
    return { tried, reason };
  }
  const notes = tried.slice(0, -1).map(why);
  if (!isAirport(picked.station.name) && km(city, picked.station) <= AIRPORT_KM) {
    const urban = picked;
    // Les aéroports candidats à ≤ 15 km, dans l'ordre, jusqu'au premier complet.
    for (const ap of cands.filter((s) => s !== urban.station && isAirport(s.name) && km(city, s) <= AIRPORT_KM && !tried.some((t) => t.station === s))) {
      const r = attempt(ap);
      const apT = tried[tried.length - 1]!;
      if (!r) { notes.push(why(apT)); continue; }
      const diff = urban.n.gddSummerMonthly - r.n.gddSummerMonthly;
      const urbanKm = km(city, urban.station).toFixed(1);
      if (Math.abs(diff) > AIRPORT_GDD) {
        picked = { station: ap, ...r };
        notes.push(`règle aéroport : ${urban.station.name} (${urban.station.id}, ${urbanKm} km, ${urban.n.years} années complètes) mesure ${urban.n.gddSummerMonthly} GDD mensuels contre ${r.n.gddSummerMonthly} à l'aéroport ${ap.name} (${ap.id}, ${apT.km} km, ${r.n.years} années complètes) — ${diff > 0 ? 'îlot de chaleur urbain' : 'station urbaine plus fraîche'}, l'aéroport est retenu (écart > ${AIRPORT_GDD} GDD) ; centre : Tn mois chaud ${r1(urban.n.tnWarm)} °C, Tn mois froid ${r1(urban.n.tnCold)} °C`);
      } else notes.push(`règle aéroport non appliquée : ${ap.name} (${ap.id}, ${apT.km} km, ${r.n.years} années complètes) mesure ${r.n.gddSummerMonthly} GDD mensuels contre ${urban.n.gddSummerMonthly} (écart ${Math.abs(diff)} ≤ ${AIRPORT_GDD})`);
      break;
    }
  }
  return { picked, tried, ...(notes.length ? { note: notes.join(' ; ') } : {}) };
}

const readList = (): z.infer<typeof ghcnCitiesSchema> => (existsSync(LIST) ? ghcnCitiesSchema.parse(JSON.parse(readFileSync(LIST, 'utf8'))) : { _about: LIST_ABOUT, cities: [] });
const readOut = (): ClimateNormals | null => (existsSync(OUT) ? climateNormalsSchema.parse(JSON.parse(readFileSync(OUT, 'utf8'))) : null);
const source = (n: Normals, dist: number): string => `NOAA NCEI GHCN-Daily (domaine public), station ${n.id} ${n.station} à ${dist} km, ${n.years} années complètes 1991-2020`;

export function runGhcn(o: GhcnOptions): void {
  const country = o.country.toUpperCase();
  if (NATIONAL[country]) throw new Error(`${country} a une source nationale (pnpm --filter @capi/refs normals:${NATIONAL[country]}) : le filet GHCN-Daily ne la recouvre pas`);
  const cacheDir = o.cacheDir ?? fileURLToPath(new URL('tmp-ghcn/', ROOT));
  const geoDir = fileURLToPath(new URL('tmp/', ROOT));
  const cities = csvCities(readFileSync(CSV, 'utf8'), country);
  if (!cities.length) throw new Error(`aucune ville « ${country} » dans le CSV`);
  if (o.only !== undefined && !cities.some((c) => c.name === o.only)) throw new Error(`--only ${o.only} : ville absente des villes ${country} du CSV`);
  const list = readList();
  const known = new Map(list.cities.filter((c) => c.country === country).map((c) => [c.name, c]));
  const geoCountry = GEONAMES_COUNTRY[country] ?? country;
  let g15: GeoCity[] | undefined, g500: GeoCity[] | undefined;
  const geo = (name: string, lat: number | null): GeoCity | undefined => {
    g15 ??= fetchGeonames('cities15000', geoCountry, geoDir);
    return matchCity(name, g15, { lat }) ?? matchCity(name, (g500 ??= fetchGeonames('cities500', geoCountry, geoDir)), { lat });
  };
  const { stations, inventory } = fetchCatalogue(cacheDir);
  const byId = new Map(stations.map((s) => [s.id, s]));
  const load: Loader = (st) => loadStation(st, cacheDir);
  const nextList: GhcnListCity[] = [];
  const out: City[] = [];
  for (const c of cities) {
    let entry = known.get(c.name);
    if (!entry || o.only === c.name) {
      const g = geo(c.name, c.lat);
      if (!g) { entry = { name: c.name, country, lat: c.lat, lon: null, alt: c.alt, stationId: null, reason: `ville introuvable dans GeoNames cities15000/cities500 (pays ${geoCountry})` }; }
      else {
        const city: GhcnCity = { name: c.name, lat: g.lat, lon: g.lon, alt: cityAlt(g, c.alt) };
        const cands = pickCandidates(city, stations, inventory);
        if (o.list) {
          console.log(`== ${c.name} (${g.name}, GeoNames ${g.id}, ${g.lat} / ${g.lon}, ${city.alt} m)`);
          for (const s of cands) console.log(`  ${s.id} ${s.name.padEnd(30)} alt ${String(s.alt).padStart(6)} — ${km(city, s).toFixed(1)} km${isAirport(s.name) ? ' — aéroport' : ''}`);
          continue;
        }
        process.stderr.write(`${c.name} : ${cands.length} candidate(s)… `);
        const sel = selectStation(city, cands, load);
        process.stderr.write(`${sel.picked ? `${sel.picked.station.id} ${sel.picked.station.name}` : 'AUCUNE'} (${sel.tried.map((t) => `${t.station.id} ${t.years ?? 'échec'}`).join(', ')})\n`);
        entry = { name: c.name, country, lat: g.lat, lon: g.lon, alt: city.alt, geonameId: g.id, stationId: sel.picked?.station.id ?? null, ...(sel.reason !== undefined ? { reason: sel.reason } : {}), ...(sel.note !== undefined ? { note: sel.note } : {}) };
      }
    } else if (o.list) { console.log(`== ${c.name} : liste → ${entry.stationId ?? `aucune (${entry.reason})`}`); continue; }
    nextList.push(entry);
    if (entry.stationId === null || entry.lat == null || entry.lon == null) { console.log('STATION?', c.name, '—', entry.reason); out.push({ name: c.name, country, missing: true, reason: entry.reason ?? 'aucune station' }); continue; }
    const st = byId.get(entry.stationId);
    if (!st) throw new Error(`${c.name} : station ${entry.stationId} absente de ghcnd-stations.txt`);
    const days = load(st);
    if (!days) { const reason = `station ${st.id} ${st.name} : téléchargement échoué`; console.log('STATION?', c.name, '—', reason); out.push({ name: c.name, country, missing: true, reason }); continue; }
    const n = normals(days);
    const dist = Math.round(km({ lat: entry.lat, lon: entry.lon }, st));
    if (n.years < GHCN_MIN_YEARS) {
      const reason = `station ${st.id} ${st.name} à ${dist} km : ${n.years} années complètes 1991-2020 seulement (${GHCN_MIN_YEARS} exigées)`;
      console.log('STATION?', c.name, '—', reason); out.push({ name: c.name, country, missing: true, reason }); continue;
    }
    out.push({ name: c.name, country, ...n, resolution: 'daily', distanceKm: dist, source: source(n, dist), ...(entry.note !== undefined ? { note: entry.note } : {}) });
    console.log(line(c.name, n) + ` | ${dist} km`);
  }
  if (o.list) return;
  writeFileSync(LIST, JSON.stringify({ _about: LIST_ABOUT, ...(list._note !== undefined ? { _note: list._note } : {}), cities: mergeByCountry(list.cities, nextList, country) }, null, 1) + '\n');
  const previous = readOut();
  write('ghcn', mergeByCountry(previous?.cities ?? [], out, country), list._note, o.out);
}
