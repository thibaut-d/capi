// Source Met Office : « historic station data » (www.metoffice.gov.uk/research/climate/maps-and-data/
// historic-station-data ; Open Government Licence v3.0, réutilisation commerciale permise, mention
// « Contains public sector information licensed under the Open Government Licence v3.0 »). Un fichier
// texte par station (≈ 37), données **mensuelles** : en-tête libre (nom, « Location: … Lat 51.761
// Lon -1.262, 63 metres amsl », parfois deux sites successifs) puis lignes `yyyy mm tmax tmin af rain sun`.
// `*` = valeur estimée (gardée), `---` = manquant, `#`/`$` sur sun (ignoré), « Provisional » ou
// « Site closed » en queue.
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

export const METOFFICE_BASE = 'https://www.metoffice.gov.uk/pub/data/weather/uk/climate/stationdata/';

/** Un mois d'observation : moyennes des maxima et minima, jours de gel sous abri, pluie ; absent = null. */
export type StationMonth = { y: number; m: number; tmax: number | null; tmin: number | null; af: number | null; rain: number | null };
export type StationMonthly = { name: string; lat: number; lon: number; alt: number; months: StationMonth[] };

/** URL du fichier d'une station à partir de son slug (`oxford` → …/oxforddata.txt). */
export const stationUrl = (slug: string): string => `${METOFFICE_BASE}${slug}data.txt`;

const value = (x: string | undefined): number | null => {
  if (x === undefined || x === '---') return null;
  const n = Number(x.replace(/\*$/, ''));
  return Number.isFinite(n) ? n : null;
};

/**
 * Lit un fichier de station : nom (première ligne, avant « / » ou un double espace), position du
 * **dernier** site cité dans l'en-tête (« Lat … Lon …, N m(etres) amsl » ; les fichiers à changement
 * de site ne donnent lat/lon que pour le site actuel), puis chaque ligne `yyyy mm …`. Erreur si
 * l'en-tête n'a pas de position.
 */
export function parseStationFile(text: string): StationMonthly {
  const lines = text.split('\n').map((l) => l.replace(/\r$/, ''));
  const name = (lines[0] ?? '').split(' / ')[0]!.split(/\s{2,}/)[0]!.trim();
  const months: StationMonth[] = [];
  let pos: { lat: number; lon: number; alt: number } | undefined;
  for (const l of lines) {
    const row = /^\s*(\d{4})\s+(\d{1,2})\s+(\S+)\s+(\S+)\s+(\S+)\s+(\S+)/.exec(l);
    if (row) {
      months.push({ y: +row[1]!, m: +row[2]!, tmax: value(row[3]), tmin: value(row[4]), af: value(row[5]), rain: value(row[6]) });
      continue;
    }
    if (months.length) continue;
    const loc = /Lat\s+(-?\d+(?:\.\d+)?)\s+Lon\s+(-?\d+(?:\.\d+)?),?\s+(\d+)\s*(?:m|metres)\s+amsl/.exec(l);
    if (loc) pos = { lat: +loc[1]!, lon: +loc[2]!, alt: +loc[3]! };
  }
  if (!pos) throw new Error(`station ${name || '?'} : aucune position « Lat … Lon … amsl » dans l'en-tête`);
  return { name, ...pos, months };
}

/** Fichier de la station, téléchargé (curl) dans `cacheDir` s'il n'y est pas déjà, puis lu. Erreur si le fichier est vide ou HTML (404 Met Office). */
export function fetchStation(slug: string, cacheDir: string): StationMonthly {
  mkdirSync(cacheDir, { recursive: true });
  const f = `${cacheDir}/${slug}data.txt`;
  if (!existsSync(f)) execFileSync('curl', ['-sL', '--max-time', '120', '-A', 'Mozilla/5.0', stationUrl(slug), '-o', f]);
  const text = readFileSync(f, 'utf8');
  if (!text.trim() || /^\s*<!DOCTYPE|^\s*<html/i.test(text)) throw new Error(`station ${slug} : fichier vide ou page HTML (${stationUrl(slug)})`);
  return parseStationFile(text);
}
