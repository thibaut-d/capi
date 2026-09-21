// Source DWD : observations quotidiennes (opendata.dwd.de, climate/daily/kl/historical ;
// licence GeoNutzV / CC BY 4.0, mention « Deutscher Wetterdienst »). Trois fichiers :
// - KL_Tageswerte_Beschreibung_Stationen.txt (latin1, colonnes à largeur fixe, Land en avant-dernière colonne),
// - l'index HTML du dossier (nom exact des zips tageswerte_KL_<id>_<de>_<à>_hist.zip),
// - un zip par station contenant produkt_klima_tag_*.txt (latin1, ';', -999 = manquant).
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { km, type LatLon } from '../geo';
import type { Day, StationDays } from '../normals';

export const DWD_BASE = 'https://opendata.dwd.de/climate_environment/CDC/observations_germany/climate/daily/kl/historical/';

export type DwdStation = { id: string; from: number; to: number; alt: number; lat: number; lon: number; name: string; land: string };
export type DwdCity = LatLon & { name: string; alt: number; station?: string };

/** Description des stations (texte déjà décodé en latin1) : celles qui couvrent 1991-2020. */
export function parseStations(text: string): DwdStation[] {
  return text.split('\n').slice(2).map((l) => l.trim().split(/\s+/)).filter((f) => f.length >= 8)
    .map((f) => ({ id: f[0]!, from: +f[1]!, to: +f[2]!, alt: +f[3]!, lat: +f[4]!, lon: +f[5]!, name: f.slice(6, -2).join(' '), land: f[f.length - 2]! }))
    .filter((s) => s.from <= 19910101 && s.to >= 20201231);
}

/** Index HTML du dossier historical : id de station → nom du zip. */
export function parseIndex(html: string): Map<string, string> {
  const files = new Map<string, string>();
  for (const m of html.matchAll(/tageswerte_KL_(\d{5})_\d{8}_\d{8}_hist\.zip/g)) files.set(m[1]!, m[0]);
  return files;
}

/** produkt_klima_tag (latin1) → journées 1991-2020 ; -999 → null ; TMK absent → (TNK+TXK)/2. */
export function parseKlDaily(text: string): Day[] {
  const lines = text.split('\n');
  const head = (lines[0] ?? '').split(';').map((h) => h.trim());
  const col = (c: string): number => { const i = head.indexOf(c); if (i < 0) throw new Error(`colonne ${c} absente de produkt_klima_tag`); return i; };
  const iDate = col('MESS_DATUM'), iTn = col('TNK'), iTx = col('TXK'), iTm = col('TMK'), iRr = col('RSK');
  const v = (x: string | undefined): number | null => { const n = parseFloat(x ?? ''); return isNaN(n) || n <= -999 ? null : n; };
  const days: Day[] = [];
  for (let i = 1; i < lines.length; i++) {
    const f = lines[i]!.split(';');
    if (f.length < 15) continue;
    const d = (f[iDate] ?? '').trim();
    const y = +d.slice(0, 4);
    if (y < 1991 || y > 2020) continue;
    const tn = v(f[iTn]), tx = v(f[iTx]);
    let tm = v(f[iTm]);
    if (tm == null && tn != null && tx != null) tm = (tn + tx) / 2;
    days.push({ y, m: +d.slice(4, 6), dd: +d.slice(6, 8), tn, tx, tm, rr: v(f[iRr]) });
  }
  return days;
}

/**
 * Jusqu'à quatre stations candidates pour une ville, les meilleures d'abord : nom conforme à la regex
 * `station` si elle est donnée, sinon à ≤ 30 km ; classées par distance pénalisée de l'écart
 * d'altitude (1 km par 10 m). Seules les stations dont le zip existe comptent.
 */
export function pickCandidates(city: DwdCity, stations: DwdStation[], files: Map<string, string>): DwdStation[] {
  let cands = stations.filter((s) => files.has(s.id));
  if (city.station !== undefined) { const re = new RegExp(city.station, 'i'); cands = cands.filter((s) => re.test(s.name)); }
  else cands = cands.filter((s) => km(city, s) <= 30);
  const score = (s: DwdStation): number => km(city, s) + Math.abs(s.alt - city.alt) / 10;
  return cands.sort((a, b) => score(a) - score(b)).slice(0, 4);
}

/** Télécharge (curl) `url` vers `file` s'il n'existe pas déjà ; renvoie le chemin. */
export function fetchTo(url: string, file: string): string {
  if (!existsSync(file)) execFileSync('curl', ['-s', '--max-time', '300', url, '-o', file]);
  return file;
}

/** Description des stations et index du dossier, depuis le cache ou le réseau. */
export function fetchCatalogue(cacheDir: string): { stations: DwdStation[]; files: Map<string, string> } {
  mkdirSync(cacheDir, { recursive: true });
  const stText = new TextDecoder('latin1').decode(readFileSync(fetchTo(`${DWD_BASE}KL_Tageswerte_Beschreibung_Stationen.txt`, `${cacheDir}/stations.txt`)));
  const index = readFileSync(fetchTo(DWD_BASE, `${cacheDir}/index.html`), 'utf8');
  return { stations: parseStations(stText), files: parseIndex(index) };
}

/** Journées 1991-2020 d'une station : zip téléchargé dans `cacheDir` si besoin, lu avec `unzip -p`. */
export function fetchStation(st: DwdStation, files: Map<string, string>, cacheDir: string): StationDays {
  const zipName = files.get(st.id);
  if (zipName === undefined) throw new Error(`station ${st.id} sans zip dans l'index DWD`);
  const zip = fetchTo(DWD_BASE + zipName, `${cacheDir}/${st.id}.zip`);
  const txt = execFileSync('unzip', ['-p', zip, 'produkt_klima_tag_*'], { maxBuffer: 256 * 1024 * 1024 }).toString('latin1');
  return { id: st.id, name: st.name, lat: st.lat, lon: st.lon, alt: st.alt, days: parseKlDaily(txt) };
}
