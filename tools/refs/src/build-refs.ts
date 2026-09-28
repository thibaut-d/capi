// Tous les référentiels de packages/content/refs : cities.json est construit depuis le CSV de
// référence, tout le reste est une copie à l'octet près d'un fichier de docs/content, validée par
// son schéma avant d'être écrite. `pnpm build:refs` (src/build.ts --check) échoue si une sortie
// diffère de sa source : les fichiers de refs/ ne s'éditent jamais à la main (AGENTS.md § 8).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { z } from 'zod';
import {
  breedersGeographySchema, climateNormalsSchema, referenceCitySchema, scoresFileSchema,
  suppliersFileSchema, varietySelectedAtFileSchema,
} from '@capi/content/schemas';
import { buildEngineCities } from './climate/engine-cities';

/**
 * Sources (docs/content) et sorties (packages/content/refs) du pipeline : cities.json est construit
 * depuis le CSV ; les `copies` sont recopiées à l'octet près après validation par leur schéma.
 */
export type RefsPaths = {
  cities: { src: URL; out: URL };
  copies: { label: string; src: URL; out: URL; schema: z.ZodType }[];
  /** Climat des villes pour le moteur, construit depuis les normales déjà copiées (spec moteur § 5.2). */
  engine?: { out: URL };
};
const DOCS = new URL('../../../docs/content/', import.meta.url);
const REFS = new URL('../../../packages/content/refs/', import.meta.url);
/** Les six axes notés (§ 3.1) : docs/content/<axe>-scores.json → refs/scores/<axe>.json. */
export const SCORE_AXES = ['taste', 'ease', 'productivity', 'small-container', 'pruning', 'earliness'] as const;
export const DEFAULT_PATHS: RefsPaths = {
  cities: { src: new URL('climate-reference-cities.csv', DOCS), out: new URL('climate/cities.json', REFS) },
  copies: [
    ...(['fr', 'de', 'uk', 'ca', 'ghcn'] as const).map((name) => ({ label: `climate/${name}.json`, src: new URL(`climate-normals-${name}.json`, DOCS), out: new URL(`climate/${name}.json`, REFS), schema: climateNormalsSchema })),
    { label: 'breeders-geography.json', src: new URL('breeders-geography.json', DOCS), out: new URL('breeders-geography.json', REFS), schema: breedersGeographySchema },
    { label: 'variety-selected-at.json', src: new URL('variety-selected-at.json', DOCS), out: new URL('variety-selected-at.json', REFS), schema: varietySelectedAtFileSchema },
    { label: 'suppliers.json', src: new URL('suppliers.json', DOCS), out: new URL('suppliers.json', REFS), schema: suppliersFileSchema },
    ...SCORE_AXES.map((axis) => ({ label: `scores/${axis}.json`, src: new URL(`${axis}-scores.json`, DOCS), out: new URL(`scores/${axis}.json`, REFS), schema: scoresFileSchema })),
  ],
  engine: { out: new URL('climate/engine.json', REFS) },
};

/** Découpe une ligne du CSV de référence (« ; », guillemets respectés). */
export function split(line: string): string[] {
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

/** Copie à l'octet près d'un JSON de docs/content, validé par son schéma avant d'être écrit. */
export function buildCopy(src: URL, schema: z.ZodType): string {
  const text = readFileSync(src, 'utf8');
  schema.parse(JSON.parse(text));
  return text;
}

function sync(label: string, out: URL, next: string, check: boolean): number {
  if (check) {
    let current = '';
    try { current = readFileSync(out, 'utf8'); } catch { /* absent : différent */ }
    if (current !== next) { console.error(`refs/${label} diffère de docs/content : lancer pnpm --filter @capi/refs run build`); return 1; }
    console.log(`${label} à jour`);
    return 0;
  }
  // Un axe nouveau crée son dossier (refs/scores/) : la copie ne doit pas échouer sur un ENOENT.
  mkdirSync(new URL('.', out), { recursive: true });
  writeFileSync(out, next);
  console.log(`${label} écrit`);
  return 0;
}

/** Régénère (ou, avec `check`, compare) tout refs/ : cities.json depuis le CSV, puis chaque copie validée. */
export function run(check: boolean, paths: RefsPaths = DEFAULT_PATHS): number {
  const results = [
    sync('climate/cities.json', paths.cities.out, buildCities(paths.cities.src), check),
    ...paths.copies.map((c) => sync(c.label, c.out, buildCopy(c.src, c.schema), check)),
    // Après les copies : engine.json se construit depuis refs/climate/*.json.
    ...(paths.engine ? [sync('climate/engine.json', paths.engine.out, buildEngineCities(), check)] : []),
  ];
  return results.some((r) => r !== 0) ? 1 : 0;
}
