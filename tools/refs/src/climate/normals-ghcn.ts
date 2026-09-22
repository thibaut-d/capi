// Filet mondial GHCN-Daily : normales 1991-2020 des villes du CSV sans source nationale, un pays à la
// fois (`pnpm --filter @capi/refs normals:ghcn -- --country US [--only Ville] [--list] [--out chemin] [--synoptic=off]`).
// (1) villes du pays dans docs/content/climate-reference-cities.csv, (2) coordonnées GeoNames
// (cities15000 puis cities500, cache tmp/), (3) station GHCN choisie sur les données (candidats de
// pickCandidates() essayés dans l'ordre — aéroports à ≤ 15 km d'abord —, ≥ 20 années complètes ; à défaut,
// mêmes candidats en voie synoptique — normals-synoptic.ts, `resolution: 'synoptic'` —, sauf --synoptic=off),
// (4) liste data/normals-cities-ghcn.json écrite ou complétée (fusion par pays + nom : une ville déjà listée
// garde sa station, sauf --only), (5) docs/content/climate-normals-ghcn.json (idem, fusion par pays + nom).
// Un pays couvert par une source nationale (fr, de, uk, ca) est refusé. Aucun effet de bord à l'import.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';
import { climateNormalsSchema, type ClimateNormals } from '@capi/content/schemas';
import { split } from '../build-refs';
import { km } from './geo';
import { line, normals, type Normals, type StationDays } from './normals';
import { normalsFromSynoptic, synopticNote, synopticYears, type NormalsSynoptic } from './normals-synoptic';
import { write, type Options } from './normals-cli';
import { completeYears } from './sources/eccc';
import { cityAlt, fetchGeonames, matchCity, type GeoCity } from './sources/geonames';
import { airportTier, fetchCatalogue, isAirport, loadStation, pickCandidates, type GhcnCity, type GhcnStation } from './sources/ghcn';

const ROOT = new URL('../../../../', import.meta.url);
const DATA = new URL('../../data/', import.meta.url);
const CSV = new URL('docs/content/climate-reference-cities.csv', ROOT);
export const LIST = new URL('normals-cities-ghcn.json', DATA);
export const OUT = new URL('docs/content/climate-normals-ghcn.json', ROOT);

/** Pays du CSV couverts par une source nationale : le filet ne les recouvre pas. */
export const NATIONAL: Record<string, string> = { FR: 'fr', DE: 'de', UK: 'uk', CA: 'ca' };
/** Code pays GeoNames quand il diffère de celui du CSV (« US(AK) » = Alaska, code du CSV pour distinguer les deux villes du pilote US). */
const GEONAMES_COUNTRY: Record<string, string> = { UK: 'GB', 'US(AK)': 'US' };
/** Hémisphère Sud : été octobre-avril, gelées inversées (normals() avec `south`). */
export const isSouth = (lat: number): boolean => lat < 0;
/** Années complètes (≥ 330 jours de TN et de TM) exigées, vérifiées sur les données. */
export const GHCN_MIN_YEARS = 20;
/** Règle aéroport-d'abord : une station d'aéroport à ≤ 15 km avec ≥ 20 années complètes est la référence, quelle que soit la station la plus proche. */
export const AIRPORT_KM = 15;

/** `resolution` : absent = voie quotidienne (TMIN + TMAX complets) ; 'synoptic' = voie synoptique (TAVG complet, TMIN/TMAX partiels — normals-synoptic.ts). */
export const ghcnCitySchema = z.object({ name: z.string(), country: z.string(), lat: z.number().nullable(), lon: z.number().nullable(), alt: z.number().nullable(), geonameId: z.number().optional(), stationId: z.string().nullable(), resolution: z.literal('synoptic').optional(), reason: z.string().optional(), note: z.string().optional() });
export const ghcnCitiesSchema = z.object({ _about: z.string(), _note: z.string().optional(), cities: z.array(ghcnCitySchema) });
export type GhcnListCity = z.infer<typeof ghcnCitySchema>;
/** `synoptic: false` (`--synoptic=off`) : ancien comportement, voie quotidienne seule. */
export type GhcnOptions = Options & { country: string; only?: string; synoptic?: boolean };
type City = ClimateNormals['cities'][number];

export const LIST_ABOUT = "Villes du filet mondial (docs/content/climate-normals-ghcn.json) : villes du CSV sans source nationale, par pays (`country` = code du CSV). `stationId` = station GHCN-Daily (NOAA NCEI, domaine public) la plus proche à 30 km au plus (distance orthodromique km() de src/climate/geo.ts, pénalité d'altitude 1 km par 10 m, écart d'altitude ≤ 300 m) comptant au moins 20 années complètes 1991-2020 (≥ 330 jours de TN et de TM) vérifiées sur les données téléchargées (candidats de pickCandidates() essayés dans l'ordre ; `note` quand une station plus proche a été écartée) ; `null` avec `reason` sinon — on ne force pas. Règle aéroport-d'abord (revue du 2026-09-22) : si une station d'aéroport à ≤ 15 km (nom, préfixe USW ou identifiant OMM — isAirport()) a ≥ 20 années complètes, elle est la référence quelle que soit la station la plus proche et quel que soit l'écart (cohérence avec les boîtes Wikipédia des autres villes, valeur conservatrice pour un jardin) ; sinon la station complète la plus proche (pénalité d'altitude inchangée, qui ne fait jamais passer une station coopérative devant un tel aéroport) ; la `note` nomme la station plus proche écartée. Voie synoptique (étape 6c, 2026-09-22) : quand aucune candidate n'est complète en TMIN + TMAX, les mêmes candidates sont reprises dans le même ordre avec normals-synoptic.ts (TAVG quotidien complet à ≥ 330 jours et TMIN/TMAX à ≥ 10 jours observés par mois, sur ≥ 20 années) ; `resolution: 'synoptic'` sur l'entrée, la `note` dit les jours de TMIN/TMAX par an ; gelées non mesurées. lat/lon/alt = la ville selon GeoNames (cities15000.txt puis cities500.txt, CC BY 4.0, https://download.geonames.org/export/dump/ ; alt = colonne dem), correspondance par nom (ou nom alternatif) et pays, latitude du CSV pour les homonymes, geonameId conservé. Écrite par normals-ghcn.ts ; une ville déjà listée garde sa station (rejouer avec --only).";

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
/** `years` : années complètes en quotidien (null = téléchargement échoué) ; `synopticYears` : années synoptiquement complètes (renseigné à la seconde passe). */
export type Tried = { station: GhcnStation; km: number; years: number | null; synopticYears?: number; gdd?: number };
export type Picked = { station: GhcnStation; days: StationDays; n: Normals | NormalsSynoptic };
export type Selection = { picked?: Picked; tried: Tried[]; note?: string; reason?: string };

/** normals() lève si un mois n'a aucune température : la station est alors inutilisable (null). */
const tryNormals = (days: StationDays, south: boolean): Normals | null => { try { return normals(days, { south }); } catch { return null; } };
/** normalsFromSynoptic() lève si le plancher n'est pas atteint ou si un mois n'a aucune température (null). */
const trySynoptic = (days: StationDays, south: boolean, minYears: number): NormalsSynoptic | null => { try { return normalsFromSynoptic(days, { south, minYears }); } catch { return null; } };

/**
 * Choisit la station d'une ville parmi ses candidates (aéroports à ≤ 15 km d'abord, puis les autres,
 * chaque groupe par distance pénalisée — voir pickCandidates) : la première dont les données comptent
 * ≥ 20 années complètes. Règle aéroport-d'abord : un aéroport complet à ≤ 15 km est la référence même
 * si une station coopérative est plus proche ; la note nomme alors la station plus proche non essayée
 * (ses valeurs ne sont pas calculées), dit si la référence est un aéroport nommé, une première classe USW
 * ou une station synoptique OMM (rang 2), et liste les candidates écartées comme incomplètes. `load` est injecté
 * (réseau et cache hors des tests). Les normales sont calculées avec `south` = latitude de la ville < 0.
 * **Voie synoptique** (`synoptic`, vrai par défaut) : si aucune candidate n'est complète en quotidien, les mêmes
 * candidates sont reprises dans le même ordre (aéroport d'abord, garde-fou d'altitude déjà appliqué par
 * pickCandidates) avec normalsFromSynoptic() — TAVG complet et TMIN/TMAX à ≥ 10 jours par mois sur ≥ 20 années ;
 * la note commence alors par ce que cette voie mesure (jours de TMIN/TMAX par an, pluie). La voie quotidienne
 * reste préférée : une station synoptiquement complète ne passe jamais devant une station complète en TMIN + TMAX.
 */
export function selectStation(city: GhcnCity, cands: GhcnStation[], load: Loader, { minYears = GHCN_MIN_YEARS, synoptic = true }: { minYears?: number; synoptic?: boolean } = {}): Selection {
  const tried: Tried[] = [];
  const loaded = new Map<string, StationDays | null>();
  const south = isSouth(city.lat);
  const dist = (st: GhcnStation): number => +km(city, st).toFixed(1);
  const label = (st: GhcnStation): string => `${st.name} (${st.id}, ${dist(st)} km)`;
  const why = (t: Tried): string => (t.years == null ? `${label(t.station)} : téléchargement échoué` : `${label(t.station)} n'a que ${t.years} années complètes 1991-2020${t.synopticYears !== undefined ? ` (${t.synopticYears} en synoptique)` : ''}`);
  const airportNote = (st: GhcnStation, years: number, synopticYearsLabel = false): string | undefined => {
    if (!isAirport(st) || km(city, st) > AIRPORT_KM) return undefined;
    const closer = cands.filter((s) => !isAirport(s) && km(city, s) < km(city, st)).map(label);
    const kind = airportTier(st) === 1 ? 'aéroport' : st.id.startsWith('USW') ? 'première classe USW' : 'station synoptique OMM';
    return closer.length ? `règle aéroport-d'abord : ${st.name} (${kind}, ${dist(st)} km, ${years} années ${synopticYearsLabel ? 'comptées' : 'complètes'}) est la référence devant ${closer.join(', ')}, plus proche${closer.length > 1 ? 's' : ''} mais non essayée${closer.length > 1 ? 's' : ''}` : undefined;
  };
  for (const st of cands) {
    const days = load(st);
    loaded.set(st.id, days);
    const t: Tried = { station: st, km: dist(st), years: days ? completeYears(days.days) : null };
    tried.push(t);
    if (!days || t.years! < minYears) continue;
    const n = tryNormals(days, south);
    if (!n) { t.years = 0; continue; }
    t.gdd = n.gddSummerMonthly;
    const notes = tried.slice(0, -1).map(why);
    const ap = airportNote(st, n.years);
    if (ap !== undefined) notes.unshift(ap);
    return { picked: { station: st, days, n }, tried, ...(notes.length ? { note: notes.join(' ; ') } : {}) };
  }
  if (synoptic) {
    // Seconde passe : mêmes candidates (toutes déjà chargées), même ordre, voie synoptique.
    for (const t of tried) {
      const days = loaded.get(t.station.id);
      if (!days) continue;
      const sampling = synopticYears(days.days);
      t.synopticYears = sampling.counted.length;
      if (t.synopticYears < minYears) continue;
      const n = trySynoptic(days, south, minYears);
      if (!n) { t.synopticYears = 0; continue; }
      t.gdd = n.gddSummerMonthly;
      const st = t.station;
      const notes = [synopticNote(sampling, minYears), ...tried.slice(0, tried.indexOf(t)).map(why)];
      const ap = airportNote(st, n.years, true);
      if (ap !== undefined) notes.splice(1, 0, ap);
      return { picked: { station: st, days, n }, tried, note: notes.join(' ; ') };
    }
  }
  const detail = (t: Tried): string => (t.years == null ? `${label(t.station)} : échec` : `${label(t.station)} : ${t.years} a${t.synopticYears !== undefined ? ` / synoptique ${t.synopticYears} a` : ''}`);
  const reason = !tried.length ? `aucune station GHCN à moins de 30 km (et à ± 300 m d'altitude) couvrant ${minYears} années 1991-2020 selon l'inventaire`
    : synoptic ? `aucune station GHCN à moins de 30 km complète 1991-2020, ni en quotidien (${minYears} années à ≥ 330 jours de TMIN et TMAX) ni en synoptique (${minYears} années à TAVG complet et TMIN/TMAX à ≥ 10 jours par mois — TMIN/TMAX trop clairsemés) (${tried.map(detail).join(' ; ')})`
    : `aucune station GHCN à moins de 30 km avec ${minYears} années complètes 1991-2020 (${tried.map(detail).join(' ; ')})`;
  return { tried, reason };
}

const readList = (): z.infer<typeof ghcnCitiesSchema> => (existsSync(LIST) ? ghcnCitiesSchema.parse(JSON.parse(readFileSync(LIST, 'utf8'))) : { _about: LIST_ABOUT, cities: [] });
const readOut = (): ClimateNormals | null => (existsSync(OUT) ? climateNormalsSchema.parse(JSON.parse(readFileSync(OUT, 'utf8'))) : null);
const source = (n: Normals | NormalsSynoptic, dist: number): string => `NOAA NCEI GHCN-Daily (domaine public), station ${n.id} ${n.station} à ${dist} km, ${n.years} années ${'resolution' in n ? 'comptées' : 'complètes'} 1991-2020${'resolution' in n ? ' (voie synoptique : TAVG quotidien, TMIN/TMAX sur les jours observés, gelées non mesurées)' : ''}`;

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
          for (const s of cands) console.log(`  ${s.id} ${s.name.padEnd(30)} alt ${String(s.alt).padStart(6)} — ${km(city, s).toFixed(1)} km${isAirport(s) ? ' — aéroport' : ''}`);
          continue;
        }
        process.stderr.write(`${c.name} : ${cands.length} candidate(s)… `);
        const sel = selectStation(city, cands, load, { synoptic: o.synoptic ?? true });
        const synoptic = sel.picked !== undefined && 'resolution' in sel.picked.n;
        process.stderr.write(`${sel.picked ? `${sel.picked.station.id} ${sel.picked.station.name}${synoptic ? ' (synoptique)' : ''}` : 'AUCUNE'} (${sel.tried.map((t) => `${t.station.id} ${t.years ?? 'échec'}${t.synopticYears !== undefined ? `/${t.synopticYears}s` : ''}`).join(', ')})\n`);
        entry = { name: c.name, country, lat: g.lat, lon: g.lon, alt: city.alt, geonameId: g.id, stationId: sel.picked?.station.id ?? null, ...(synoptic ? { resolution: 'synoptic' as const } : {}), ...(sel.reason !== undefined ? { reason: sel.reason } : {}), ...(sel.note !== undefined ? { note: sel.note } : {}) };
      }
    } else if (o.list) { console.log(`== ${c.name} : liste → ${entry.stationId ?? `aucune (${entry.reason})`}${entry.resolution === 'synoptic' ? ' (synoptique)' : ''}`); continue; }
    nextList.push(entry);
    if (entry.stationId === null || entry.lat == null || entry.lon == null) { console.log('STATION?', c.name, '—', entry.reason); out.push({ name: c.name, country, missing: true, reason: entry.reason ?? 'aucune station' }); continue; }
    const st = byId.get(entry.stationId);
    if (!st) throw new Error(`${c.name} : station ${entry.stationId} absente de ghcnd-stations.txt`);
    const days = load(st);
    if (!days) { const reason = `station ${st.id} ${st.name} : téléchargement échoué`; console.log('STATION?', c.name, '—', reason); out.push({ name: c.name, country, missing: true, reason }); continue; }
    const south = isSouth(entry.lat);
    const n = entry.resolution === 'synoptic' ? normalsFromSynoptic(days, { south, minYears: GHCN_MIN_YEARS }) : normals(days, { south });
    const dist = Math.round(km({ lat: entry.lat, lon: entry.lon }, st));
    if (n.years < GHCN_MIN_YEARS) {
      const reason = `station ${st.id} ${st.name} à ${dist} km : ${n.years} années complètes 1991-2020 seulement (${GHCN_MIN_YEARS} exigées)`;
      console.log('STATION?', c.name, '—', reason); out.push({ name: c.name, country, missing: true, reason }); continue;
    }
    out.push({ name: c.name, country, ...n, resolution: entry.resolution ?? 'daily', distanceKm: dist, source: source(n, dist), ...(entry.note !== undefined ? { note: entry.note } : {}) });
    console.log(line(c.name, n) + ` | ${dist} km${entry.resolution === 'synoptic' ? ' | synoptique' : ''}`);
  }
  if (o.list) return;
  writeFileSync(LIST, JSON.stringify({ _about: LIST_ABOUT, ...(list._note !== undefined ? { _note: list._note } : {}), cities: mergeByCountry(list.cities, nextList, country) }, null, 1) + '\n');
  const previous = readOut();
  write('ghcn', mergeByCountry(previous?.cities ?? [], out, country), list._note, o.out);
}
