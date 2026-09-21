// Source Météo-France : « Données climatologiques de base - quotidiennes » (data.gouv.fr, Licence
// Ouverte 2.0 — réutilisation commerciale permise). Un CSV par département (10-250 Mo décompressés,
// Corse = 20), colonnes NUM_POSTE;NOM_USUEL;LAT;LON;ALTI;AAAAMMJJ;RR;…;TN;…;TX;…;TM;…;TNTXM;…
// Le fichier est parcouru département par département ; seules les journées des stations retenues
// (`keep`) sont gardées en mémoire, les autres stations ne comptent que leurs années de TN.
import { existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { gunzipSync } from 'node:zlib';
import type { Day, StationDays } from '../normals';

export const MF_BASE = 'https://meteofrance.s3.sbg.io.cloud.ovh.net/data/synchro_ftp/BASE/QUOT/';
export const deptUrl = (dept: string): string => `${MF_BASE}Q_${dept}_previous-1950-2024_RR-T-Vent.csv.gz`;

export type MfStation = StationDays & { tnYears: Set<number>; kept: boolean };
export type MfCity = { name: string; dept: string; station: string };

const COLS = ['NUM_POSTE', 'NOM_USUEL', 'LAT', 'LON', 'ALTI', 'AAAAMMJJ', 'RR', 'TN', 'TX', 'TM', 'TNTXM'] as const;
type Col = (typeof COLS)[number];

const num = (x: string | undefined): number | null => (x === undefined || x === '' ? null : Number(x));

/**
 * Lit un fichier départemental : une entrée par station (NUM_POSTE) avec ses années de TN sur
 * 1991-2020 et, si `keep(NOM_USUEL)` est vrai, ses journées. TM absent → TNTXM, sinon (TN+TX)/2.
 */
export function parseDept(text: string, keep: (name: string) => boolean): MfStation[] {
  const lines = text.split('\n');
  const head = (lines[0] ?? '').replace(/\r$/, '').split(';');
  const ix = {} as Record<Col, number>;
  for (const c of COLS) { const i = head.indexOf(c); if (i < 0) throw new Error(`colonne ${c} absente de l'en-tête Météo-France`); ix[c] = i; }
  const stations = new Map<string, MfStation>();
  for (let i = 1; i < lines.length; i++) {
    const f = lines[i]!.split(';');
    if (f.length < 20) continue;
    const d = f[ix.AAAAMMJJ] ?? '';
    const y = +d.slice(0, 4);
    if (y < 1991 || y > 2020) continue;
    const tn = num(f[ix.TN]), tx = num(f[ix.TX]);
    let tm = num(f[ix.TM]);
    if (tm == null) tm = num(f[ix.TNTXM]);
    if (tm == null && tn != null && tx != null) tm = (tn + tx) / 2;
    const rr = num(f[ix.RR]);
    const key = f[ix.NUM_POSTE] ?? '';
    let s = stations.get(key);
    if (!s) {
      const name = f[ix.NOM_USUEL] ?? '';
      s = { id: key, name, lat: Number(f[ix.LAT]), lon: Number(f[ix.LON]), alt: Number(f[ix.ALTI]), days: [], tnYears: new Set(), kept: keep(name) };
      stations.set(key, s);
    }
    if (tn != null) s.tnYears.add(y);
    if (s.kept) s.days.push({ y, m: +d.slice(4, 6), dd: +d.slice(6, 8), tn, tx, tm, rr } satisfies Day);
  }
  return [...stations.values()];
}

/** Le `keep` d'un département : les stations dont le nom répond à l'une des villes demandées. */
export const keepFor = (cities: MfCity[]) => (name: string): boolean => cities.some((c) => new RegExp(c.station, 'i').test(name));

/** Station retenue pour une ville : nom conforme à la regex, ≥ 20 années avec TN, la plus longue série. */
export function pickStation(parsed: MfStation[], city: MfCity): MfStation | undefined {
  const re = new RegExp(city.station, 'i');
  return parsed.filter((s) => s.kept && re.test(s.name) && s.tnYears.size >= 20).sort((a, b) => b.tnYears.size - a.tnYears.size)[0];
}

/** Pour `--list` : les stations d'un département avec au moins `minYears` années de TN, les plus longues d'abord. */
export function listStations(parsed: MfStation[], minYears = 25): MfStation[] {
  return parsed.filter((s) => s.tnYears.size >= minYears).sort((a, b) => b.tnYears.size - a.tnYears.size);
}

/** Texte du CSV départemental, téléchargé (curl) et décompressé dans `cacheDir` s'il n'y est pas déjà. */
export function fetchDept(dept: string, cacheDir: string): string {
  mkdirSync(cacheDir, { recursive: true });
  const f = `${cacheDir}/Q_${dept}.csv`;
  if (!existsSync(f)) {
    const gz = `${f}.gz`;
    execFileSync('curl', ['-sL', '--max-time', '300', deptUrl(dept), '-o', gz]);
    writeFileSync(f, gunzipSync(readFileSync(gz)));
    unlinkSync(gz);
  }
  return readFileSync(f, 'utf8');
}
