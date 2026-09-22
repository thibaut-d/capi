// Source ECCC : données climatiques quotidiennes d'Environnement et Changement climatique Canada
// (climate.weather.gc.ca ; Licence du gouvernement ouvert – Canada, réutilisation commerciale permise,
// mention « Contains information licensed under the Open Government Licence – Canada »). Deux fichiers :
// - l'inventaire des stations (Station Inventory EN.csv : trois lignes de préambule puis un CSV à
//   virgules, colonnes Name, Province, Climate ID, Station ID, …, Elevation (m), DLY First Year,
//   DLY Last Year) ;
// - un CSV par (Station ID, année) : bulk_data_e.html?format=csv&stationID=…&Year=…&timeframe=2
//   (BOM UTF-8, colonnes Date/Time, Max Temp (°C), Min Temp (°C), Mean Temp (°C), Total Precip (mm) ;
//   vide = manquant, drapeau M = manquant, E = estimé, gardé).
// Une station physique change de Station ID quand son instrumentation change ; elle garde en général
// son Climate ID, mais les aéroports passés en AWOS vers 2011-2013 en ont reçu un nouveau au même
// endroit (Toronto Pearson : 6158733 / Station ID 5097 jusqu'en 2013, 6158731 / 51459 ensuite). On
// regroupe donc par Climate ID, puis on fusionne les Climate ID successeurs (≤ 1,5 km, périodes
// quotidiennes contiguës) et les journées de chaque Station ID.
import { existsSync, mkdirSync, readFileSync, unlinkSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { km, type LatLon } from '../geo';
import type { Day, StationDays } from '../normals';

export const ECCC_INVENTORY_URL = 'https://collaboration.cmc.ec.gc.ca/cmc/climate/Get_More_Data_Plus_de_donnees/Station%20Inventory%20EN.csv';
export const ECCC_DAILY_BASE = 'https://climate.weather.gc.ca/climate_data/bulk_data_e.html';
export const FIRST_YEAR = 1991, LAST_YEAR = 2020;

export type EcccStation = { name: string; province: string; climateId: string; stationId: string; lat: number; lon: number; alt: number; dlyFirst: number | null; dlyLast: number | null };
export type EcccCity = LatLon & { name: string; alt: number };
/**
 * Un site : un Climate ID (ou ses successeurs, `climateIds` du plus ancien au plus récent), ses Station ID,
 * nom et position du Station ID le plus récent, années 1991-2020 couvertes selon l'inventaire (DLY).
 */
export type ClimateGroup = { climateId: string; climateIds: string[]; name: string; lat: number; lon: number; alt: number; stations: EcccStation[]; dlyYears: number };
export type StationYear = { climateId: string; stationId: string; year: number };

/** Découpe une ligne CSV à virgules, guillemets respectés (`""` = guillemet littéral). */
export function splitCsv(line: string): string[] {
  const f: string[] = [];
  let cur = '';
  let q = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]!;
    if (ch === '"') {
      if (q && line[i + 1] === '"') { cur += '"'; i++; } else q = !q;
    } else if (ch === ',' && !q) { f.push(cur); cur = ''; } else cur += ch;
  }
  f.push(cur);
  return f;
}

const int = (x: string | undefined): number | null => { const n = parseInt(x ?? '', 10); return Number.isFinite(n) ? n : null; };
const num = (x: string | undefined): number | null => { if (x === undefined || x.trim() === '') return null; const n = Number(x); return Number.isFinite(n) ? n : null; };

/** Inventaire des stations : préambule sauté (la ligne d'en-tête commence par "Name"), stations avec position ; DLY absent → null. */
export function parseInventory(text: string): EcccStation[] {
  const lines = text.replace(/^﻿/, '').split('\n').map((l) => l.replace(/\r$/, ''));
  const iHead = lines.findIndex((l) => l.startsWith('"Name"'));
  if (iHead < 0) throw new Error("inventaire ECCC : ligne d'en-tête \"Name\",\"Province\",… introuvable");
  const head = splitCsv(lines[iHead]!);
  const col = (c: string): number => { const i = head.indexOf(c); if (i < 0) throw new Error(`colonne ${c} absente de l'inventaire ECCC`); return i; };
  const iName = col('Name'), iProv = col('Province'), iClim = col('Climate ID'), iSt = col('Station ID');
  const iLat = col('Latitude (Decimal Degrees)'), iLon = col('Longitude (Decimal Degrees)'), iAlt = col('Elevation (m)');
  const iFirst = col('DLY First Year'), iLast = col('DLY Last Year');
  const out: EcccStation[] = [];
  for (const l of lines.slice(iHead + 1)) {
    if (!l.trim()) continue;
    const f = splitCsv(l);
    const lat = num(f[iLat]), lon = num(f[iLon]);
    if (lat == null || lon == null) continue;
    out.push({ name: f[iName] ?? '', province: f[iProv] ?? '', climateId: f[iClim] ?? '', stationId: f[iSt] ?? '', lat, lon, alt: num(f[iAlt]) ?? 0, dlyFirst: int(f[iFirst]), dlyLast: int(f[iLast]) });
  }
  return out;
}

/** Années 1991-2020 qu'une station couvre selon l'inventaire (DLY First/Last Year) — vide sans données quotidiennes. */
export function dlyYears(s: EcccStation): number[] {
  if (s.dlyFirst == null || s.dlyLast == null) return [];
  const years: number[] = [];
  for (let y = Math.max(FIRST_YEAR, s.dlyFirst); y <= Math.min(LAST_YEAR, s.dlyLast); y++) years.push(y);
  return years;
}

const first = (sts: EcccStation[]): number => Math.min(...sts.map((s) => s.dlyFirst ?? Infinity));
const last = (sts: EcccStation[]): number => Math.max(...sts.map((s) => s.dlyLast ?? -Infinity));

/** Construit un site à partir de ses stations : nom et position de la station qui couvre le plus d'années 1991-2020 (la plus récente à égalité). */
function toGroup(climateIds: string[], sts: EcccStation[]): ClimateGroup {
  const sorted = [...sts].sort((a, b) => dlyYears(b).length - dlyYears(a).length || (b.dlyLast ?? -1) - (a.dlyLast ?? -1));
  const main = sorted[0]!;
  return { climateId: main.climateId, climateIds, name: main.name, lat: main.lat, lon: main.lon, alt: main.alt, stations: sorted, dlyYears: new Set(sts.flatMap(dlyYears)).size };
}

/** Regroupe des stations par Climate ID (ordre d'apparition). */
export function groupByClimateId(stations: EcccStation[]): ClimateGroup[] {
  const by = new Map<string, EcccStation[]>();
  for (const s of stations) { const g = by.get(s.climateId); if (g) g.push(s); else by.set(s.climateId, [s]); }
  return [...by.entries()].map(([climateId, sts]) => toGroup([climateId], sts));
}

/**
 * Fusionne les Climate ID successeurs d'un même site : un groupe dont la période quotidienne commence
 * l'année où (± 1 an) un autre finit, à ≤ `maxKm` (1,5 km) de lui — le cas des aéroports passés en
 * AWOS vers 2011-2013. Deux stations qui se chevauchent dans le temps restent distinctes.
 */
export function mergeSuccessors(groups: ClimateGroup[], maxKm = 1.5): ClimateGroup[] {
  const sorted = [...groups].sort((a, b) => first(a.stations) - first(b.stations));
  const merged: { climateIds: string[]; stations: EcccStation[] }[] = [];
  for (const g of sorted) {
    const start = first(g.stations);
    const earliest = g.stations.find((s) => s.dlyFirst === start) ?? g.stations[0]!;
    const prev = merged.find((m) => { const end = last(m.stations); const tail = m.stations.find((s) => s.dlyLast === end)!; return Math.abs(end - start) <= 1 && km(tail, earliest) <= maxKm; });
    if (prev) { prev.climateIds.push(...g.climateIds); prev.stations.push(...g.stations); } else merged.push({ climateIds: [...g.climateIds], stations: [...g.stations] });
  }
  return merged.map((m) => toGroup(m.climateIds, m.stations));
}

/**
 * Jusqu'à quatre sites candidats pour une ville, les meilleurs d'abord : stations à ≤ 30 km,
 * regroupées par Climate ID (successeurs fusionnés), couverture DLY cumulée d'au moins 20 années
 * dans 1991-2020 selon l'inventaire ; classés par distance pénalisée de l'écart d'altitude (1 km
 * par 10 m, comme le DWD). La complétude réelle se vérifie sur les données (années à ≥ 330 jours de
 * TN et de TM), pas sur l'inventaire.
 */
export function pickClimateIds(city: EcccCity, stations: EcccStation[], { maxKm = 30, minYears = 20 }: { maxKm?: number; minYears?: number } = {}): ClimateGroup[] {
  const near = stations.filter((s) => dlyYears(s).length > 0 && km(city, s) <= maxKm);
  const score = (g: ClimateGroup): number => km(city, g) + Math.abs(g.alt - city.alt) / 10;
  return mergeSuccessors(groupByClimateId(near)).filter((g) => g.dlyYears >= minYears).sort((a, b) => score(a) - score(b)).slice(0, 4);
}

/** Le site formé par des Climate ID donnés (liste de villes) : toutes leurs stations de l'inventaire. Erreur si un Climate ID est inconnu. */
export function groupFor(climateIds: string[], stations: EcccStation[]): ClimateGroup {
  const sts = stations.filter((s) => climateIds.includes(s.climateId));
  for (const id of climateIds) if (!sts.some((s) => s.climateId === id)) throw new Error(`Climate ID ${id} absent de l'inventaire ECCC`);
  return toGroup(climateIds, sts);
}

/** URL du CSV quotidien d'une station pour une année (timeframe=2 = quotidien). */
export const dailyUrl = (stationId: string, year: number): string => `${ECCC_DAILY_BASE}?format=csv&stationID=${stationId}&Year=${year}&Month=1&Day=1&timeframe=2&submit=Download+Data`;

/** CSV quotidien → journées 1991-2020 ; vide → null ; Mean Temp absente → (Min + Max)/2. Colonnes lues par leur nom. */
export function parseDaily(text: string): Day[] {
  const lines = text.replace(/^﻿/, '').split('\n').map((l) => l.replace(/\r$/, ''));
  const head = splitCsv(lines[0] ?? '');
  const col = (c: string): number => { const i = head.indexOf(c); if (i < 0) throw new Error(`colonne ${c} absente du CSV quotidien ECCC`); return i; };
  const iDate = col('Date/Time'), iTx = col('Max Temp (°C)'), iTn = col('Min Temp (°C)'), iTm = col('Mean Temp (°C)'), iRr = col('Total Precip (mm)');
  const days: Day[] = [];
  for (const l of lines.slice(1)) {
    if (!l.trim()) continue;
    const f = splitCsv(l);
    const d = /^(\d{4})-(\d{2})-(\d{2})/.exec(f[iDate] ?? '');
    if (!d) continue;
    const y = +d[1]!;
    if (y < FIRST_YEAR || y > LAST_YEAR) continue;
    const tn = num(f[iTn]), tx = num(f[iTx]);
    let tm = num(f[iTm]);
    if (tm == null && tn != null && tx != null) tm = (tn + tx) / 2;
    days.push({ y, m: +d[2]!, dd: +d[3]!, tn, tx, tm, rr: num(f[iRr]) });
  }
  return days;
}

/** Un fichier téléchargé est valide s'il commence par l'en-tête CSV attendu (une page HTML d'erreur ne l'est pas). */
export const isDailyCsv = (text: string): boolean => /^﻿?"Longitude \(x\)","Latitude \(y\)"/.test(text);

/**
 * CSV quotidien d'une station pour une année : lu dans `cacheDir/<stationId>-<yyyy>.csv`, sinon
 * téléchargé (curl, 60 s), une nouvelle tentative en cas d'échec ; `null` si le fichier n'est
 * toujours pas un CSV valide (le cache fautif est effacé, rien n'est inventé).
 */
export function fetchYear(stationId: string, year: number, cacheDir: string): string | null {
  mkdirSync(cacheDir, { recursive: true });
  const file = `${cacheDir}/${stationId}-${year}.csv`;
  for (let attempt = 0; attempt < 2; attempt++) {
    if (!existsSync(file)) {
      try { execFileSync('curl', ['-sS', '--max-time', '60', dailyUrl(stationId, year), '-o', file]); } catch { /* réessai ci-dessous */ }
    }
    if (existsSync(file)) {
      const text = readFileSync(file, 'utf8');
      if (isDailyCsv(text)) return text;
      unlinkSync(file);
    }
  }
  return null;
}

/** Nombre de mesures d'une journée (pour choisir la ligne la plus complète en cas de doublon de date). */
const filled = (d: Day): number => [d.tn, d.tx, d.tm, d.rr].filter((v) => v != null).length;

/** Fusionne les journées de plusieurs fichiers : tri par date, doublon de date → la ligne la plus complète (la première à égalité). */
export function mergeDays(parts: Day[][]): Day[] {
  const by = new Map<string, Day>();
  for (const part of parts) for (const d of part) {
    const k = `${d.y}-${d.m}-${d.dd}`;
    const cur = by.get(k);
    if (!cur || filled(d) > filled(cur)) by.set(k, d);
  }
  return [...by.values()].sort((a, b) => a.y - b.y || a.m - b.m || a.dd - b.dd);
}

/** Les (Station ID, année) à télécharger pour un site : chaque station sur ses années DLY dans 1991-2020. */
export const stationYears = (group: ClimateGroup): StationYear[] => group.stations.flatMap((s) => dlyYears(s).map((year) => ({ climateId: s.climateId, stationId: s.stationId, year })));

/**
 * Journées 1991-2020 d'un site : chaque (Station ID, année) selon `stationYears`, téléchargé ou lu dans
 * `cacheDir/<climateId>/<stationId>-<yyyy>.csv`, fusionné par date. `id` = les Climate ID joints par
 * « + ». `failed` liste les fichiers restés introuvables après une nouvelle tentative — ces années
 * manquent simplement (incomplètes), rien n'est inventé.
 */
export function loadClimateId(group: ClimateGroup, cacheDir: string, log?: (msg: string) => void): { station: StationDays; failed: StationYear[] } {
  const parts: Day[][] = [];
  const failed: StationYear[] = [];
  for (const sy of stationYears(group)) {
    const text = fetchYear(sy.stationId, sy.year, `${cacheDir}/${sy.climateId}`);
    if (text == null) { failed.push(sy); log?.(`ÉCHEC Climate ID ${sy.climateId}, station ${sy.stationId}, ${sy.year}`); continue; }
    parts.push(parseDaily(text));
  }
  return { station: { id: group.climateIds.join('+'), name: group.name, lat: group.lat, lon: group.lon, alt: group.alt, days: mergeDays(parts) }, failed };
}

/** Années complètes au sens de normals() : au moins 330 jours de TN et de TM. */
export function completeYears(days: Day[]): number {
  const n = new Map<number, { tn: number; tm: number }>();
  for (const d of days) {
    let c = n.get(d.y);
    if (!c) { c = { tn: 0, tm: 0 }; n.set(d.y, c); }
    if (d.tn != null) c.tn++;
    if (d.tm != null) c.tm++;
  }
  return [...n.values()].filter((c) => c.tn >= 330 && c.tm >= 330).length;
}

/** Inventaire des stations, depuis le cache ou le réseau. */
export function fetchInventory(cacheDir: string): EcccStation[] {
  mkdirSync(cacheDir, { recursive: true });
  const file = `${cacheDir}/stations.csv`;
  if (!existsSync(file)) execFileSync('curl', ['-sS', '--max-time', '120', ECCC_INVENTORY_URL, '-o', file]);
  return parseInventory(readFileSync(file, 'utf8'));
}
