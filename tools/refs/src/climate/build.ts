import { readFileSync, writeFileSync } from 'node:fs';
import { z } from 'zod';
import { referenceCitySchema } from '@capi/content/schemas';

const CSV = new URL('../../../../docs/content/climate-reference-cities.csv', import.meta.url);
const OUT = new URL('../../../../packages/content/refs/climate/cities.json', import.meta.url);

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

export function buildCities(): string {
  const lines = readFileSync(CSV, 'utf8').split('\n').map((l) => l.replace(/\r$/, '')).filter(Boolean);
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

export function run(check: boolean): number {
  const next = buildCities();
  if (check) {
    const current = readFileSync(OUT, 'utf8');
    if (current !== next) { console.error('refs/climate/cities.json diffère du CSV : lancer pnpm build:refs'); return 1; }
    console.log('cities.json à jour');
    return 0;
  }
  writeFileSync(OUT, next);
  console.log('cities.json écrit');
  return 0;
}
