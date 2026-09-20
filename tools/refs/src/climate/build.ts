import { readFileSync, writeFileSync } from 'node:fs';
import { z } from 'zod';
import { climateNormalsSchema, referenceCitySchema } from '@capi/content/schemas';

/** Sources (docs/content) et sorties (packages/content/refs/climate) du pipeline climat. */
export type ClimatePaths = {
  cities: { src: URL; out: URL };
  normals: { name: 'fr' | 'de'; src: URL; out: URL }[];
};
const DOCS = new URL('../../../../docs/content/', import.meta.url);
const REFS = new URL('../../../../packages/content/refs/climate/', import.meta.url);
export const DEFAULT_PATHS: ClimatePaths = {
  cities: { src: new URL('climate-reference-cities.csv', DOCS), out: new URL('cities.json', REFS) },
  normals: (['fr', 'de'] as const).map((name) => ({ name, src: new URL(`climate-normals-${name}.json`, DOCS), out: new URL(`${name}.json`, REFS) })),
};

function split(line: string): string[] {
  const f: string[] = [];
  let cur = '';
  let q = false;
  for (const ch of line) {
    if (ch === '"') q = !q;
    else if (ch === ';' && !q) { f.push(cur); cur = ''; }
    else cur += ch;
  }
  f.push(cur);
  return f;
}

// Number(x) || null collapse un 0 réel (altitude, tn froid, GDD…) en null : 0 est falsy en JS.
// On distingue explicitement « case vide » de « zéro mesuré ».
export function num(x: string | undefined): number | null {
  if (x === undefined || x.trim() === '') return null;
  const n = Number(x);
  return Number.isFinite(n) ? n : null;
}

export function buildCities(csv: URL = DEFAULT_PATHS.cities.src): string {
  const lines = readFileSync(csv, 'utf8').split('\n').map((l) => l.replace(/\r$/, '')).filter(Boolean);
  const head = split(lines[0]!);
  const ix = (k: string) => head.indexOf(k);
  const rows = lines.slice(1).map(split).map((f) => ({
    name: f[ix('ville')], country: f[ix('pays')], zone: f[ix('zone_capi_groupe_initial')],
    lat: num(f[ix('latitude_N')]), alt: num(f[ix('altitude_m')]),
    tnWarm: num(f[ix('tn_mois_chaud_C')]), tnCold: num(f[ix('tmin_moyen_mois_froid_C')]),
    gdd: num(f[ix('gdd_base10_ete_12moyennes')]), gddDaily: num(f[ix('gdd_base10_ete_quotidien')]),
    frostFreeDays: num(f[ix('jours_sans_gel_mesures')]), cases: f[ix('cases')], modifiers: f[ix('modificateurs')]?.split(', ').filter(Boolean) ?? [],
    hemisphere: f[ix('hemisphere')],
  }));
  const validated = z.array(referenceCitySchema).parse(rows);
  return JSON.stringify(validated, null, 1) + '\n';
}

/** Normales {fr,de} : copie à l'octet près de docs/content, validée avant d'être écrite. */
export function buildNormals(src: URL): string {
  const text = readFileSync(src, 'utf8');
  climateNormalsSchema.parse(JSON.parse(text));
  return text;
}

function sync(label: string, out: URL, next: string, check: boolean): number {
  if (check) {
    let current = '';
    try { current = readFileSync(out, 'utf8'); } catch { /* absent : différent */ }
    if (current !== next) { console.error(`refs/climate/${label} diffère de docs/content : lancer pnpm --filter @capi/refs run build`); return 1; }
    console.log(`${label} à jour`);
    return 0;
  }
  writeFileSync(out, next);
  console.log(`${label} écrit`);
  return 0;
}

/** Régénère (ou, avec `check`, compare) tout refs/climate : cities.json depuis le CSV, fr.json et de.json depuis les normales. */
export function run(check: boolean, paths: ClimatePaths = DEFAULT_PATHS): number {
  const results = [
    sync('cities.json', paths.cities.out, buildCities(paths.cities.src), check),
    ...paths.normals.map((n) => sync(`${n.name}.json`, n.out, buildNormals(n.src), check)),
  ];
  return results.some((r) => r !== 0) ? 1 : 0;
}
