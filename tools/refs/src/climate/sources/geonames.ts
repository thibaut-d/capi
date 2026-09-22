// GeoNames (download.geonames.org/export/dump/, CC BY 4.0) : coordonnées et altitude des villes du
// CSV pour choisir une station. Fichiers cities15000.txt (villes ≥ 15 000 habitants) puis
// cities500.txt (≥ 500), tabulés : geonameid, name, asciiname, alternatenames (virgules), latitude,
// longitude, feature class, feature code, country code, cc2, admin1, admin2, admin3, admin4,
// population, elevation, dem, timezone, modification date. Distribués en zip : téléchargés avec curl
// et extraits avec unzip dans `cacheDir` (tmp/ par défaut, où les listes DE/UK/CA ont déjà été géolocalisées).
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

export const GEONAMES_BASE = 'https://download.geonames.org/export/dump/';

export type GeoCity = { id: number; name: string; ascii: string; alternates: string[]; lat: number; lon: number; country: string; admin1: string; population: number; dem: number };
/** Indice tiré du CSV : la latitude (± 0,5°) ; le code d'État à deux lettres vient des parenthèses du nom. */
export type Hints = { lat?: number | null };

/** Dump GeoNames → villes d'un pays (code ISO à deux lettres, celui de GeoNames : GB, pas UK). */
export function parseGeonames(text: string, country: string): GeoCity[] {
  const out: GeoCity[] = [];
  for (const l of text.split('\n')) {
    const f = l.split('\t');
    if (f.length < 17 || f[8] !== country) continue;
    out.push({ id: +f[0]!, name: f[1]!, ascii: f[2]!, alternates: f[3] ? f[3].split(',') : [], lat: +f[4]!, lon: +f[5]!, country: f[8]!, admin1: f[10]!, population: +f[14]! || 0, dem: +f[16]! });
  }
  return out;
}

/**
 * La ville GeoNames d'un nom du CSV : le nom entre parenthèses (« Portland (OR) ») est un indice
 * d'admin1 s'il a deux lettres majuscules — sauf s'il est le code du pays des lignes (« Queenstown (NZ) »,
 * « Mérida (MX) » : simple désambiguïsation entre pays, ignorée) —, sinon un autre nom de la ville
 * essayé si le premier ne donne rien (« Gqeberha (Port Elizabeth) ») ; correspondance sur name, asciiname
 * ou un nom alternatif (les noms français du CSV, « Philadelphie », y sont), exacte puis sans accents ni
 * casse, tirets et espaces confondus ; la latitude du CSV, si elle existe, écarte les homonymes à plus de
 * 0,5° ; à égalité, la plus peuplée. `undefined` si rien.
 */
export function matchCity(csvName: string, rows: GeoCity[], hints: Hints = {}): GeoCity | undefined {
  const m = /^(.*?)\s*\(([^)]+)\)$/.exec(csvName);
  const base = m ? m[1]! : csvName, paren = m ? m[2]! : null;
  const exact = (n: string): GeoCity[] => rows.filter((r) => r.name === n || r.ascii === n || r.alternates.includes(n));
  // Repli : comparaison sans accents, sans casse, tirets = espaces (« Saint-Domingue » / « Saint Domingue »).
  const norm = (s: string): string => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[-’']/g, ' ').replace(/\s+/g, ' ').trim();
  const loose = (n: string): GeoCity[] => { const k = norm(n); return rows.filter((r) => norm(r.name) === k || norm(r.ascii) === k || r.alternates.some((a) => norm(a) === k)); };
  const byName = (n: string): GeoCity[] => { const h = exact(n); return h.length ? h : loose(n); };
  const isAdmin = paren !== null && /^[A-Z]{2}$/.test(paren) && paren !== rows[0]?.country;
  let hits = byName(base);
  if (isAdmin) hits = hits.filter((r) => r.admin1 === paren);
  else if (paren && !hits.length) hits = byName(paren);
  if (hints.lat != null) { const lat = hints.lat; hits = hits.filter((r) => Math.abs(r.lat - lat) <= 0.5); }
  return [...hits].sort((a, b) => b.population - a.population)[0];
}

/** Altitude à retenir pour une ville : `dem` GeoNames, sauf -9999 (inconnu) → altitude du CSV, sinon 0. */
export const cityAlt = (g: GeoCity, csvAlt: number | null | undefined): number => (g.dem > -9999 ? g.dem : (csvAlt ?? 0));

/** `cities15000.txt` ou `cities500.txt` d'un pays, depuis `cacheDir` ou le réseau (zip extrait avec unzip). */
export function fetchGeonames(file: 'cities15000' | 'cities500', country: string, cacheDir: string): GeoCity[] {
  mkdirSync(cacheDir, { recursive: true });
  const txt = `${cacheDir}/${file}.txt`;
  if (!existsSync(txt)) {
    const zip = `${cacheDir}/${file}.zip`;
    execFileSync('curl', ['-sS', '--max-time', '300', '-f', `${GEONAMES_BASE}${file}.zip`, '-o', zip]);
    execFileSync('unzip', ['-o', '-q', zip, `${file}.txt`, '-d', cacheDir]);
  }
  return parseGeonames(readFileSync(txt, 'utf8'), country);
}
