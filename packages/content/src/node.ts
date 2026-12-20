// Entrée Node de @capi/content (`@capi/content/node`) : lit packages/content par le système de
// fichiers et valide tout avec les schémas Zod. Réservée aux outils (validate-content, refs) et aux
// tests ; jamais importée par apps/web — les pages Astro lisent les collections, l'app lit
// l'entrée navigateur `@capi/content` (pick, LANGS, types, index léger).
import { readdirSync, readFileSync } from 'node:fs';
import { z } from 'zod';
import { familySchema } from '../schemas/family';
import { cropSchema } from '../schemas/crop';
import { varietySchema, type Variety } from '../schemas/variety';
import { pageSchema } from '../schemas/page';
import { pathSchema } from '../schemas/path';
import { chapterSchema } from '../schemas/chapter';
import { glossarySchema } from '../schemas/glossary';
import { thingSchema } from '../schemas/thing';
import { organismSchema } from '../schemas/organism';
import { doctorEntrySchema } from '../schemas/doctor';
import { imagesManifestSchema } from '../schemas/images';
import { setupModelSchema } from '../schemas/setup-model';
import { breedersGeographySchema, referenceCitySchema, scoresFileSchema, varietySelectedAtFileSchema, type Breeder, type ReferenceCity, type ScoresFile, type VarietySelectedAt } from '../schemas/refs';
import { suppliersFileSchema, type Supplier } from '../schemas/supplier';
import type { Content } from './index';

const root = new URL('../', import.meta.url);

/** `JSON.parse` qui dit **quel** fichier est mal formé, et où : une erreur de syntaxe est la faute la plus banale. */
export function parseJson(text: string, label: string): unknown {
  try {
    return JSON.parse(text);
  } catch (e) {
    throw new Error(`${label} : JSON mal formé — ${e instanceof Error ? e.message : String(e)}`);
  }
}

/** Les problèmes d'un `safeParse` en une ligne lisible : chemin du champ, puis ce qui ne va pas. */
export const issuesText = (error: z.ZodError): string => error.issues.map((i) => `${i.path.join('.') || '(racine)'} — ${i.message}`).join(' ; ');

/**
 * Charge et valide chaque `*.json` d'un dossier. `dir` est relatif à packages/content (`varieties`)
 * ou une URL absolue (tests). Le nom de fichier sans `.json` doit être égal à `data.id` : les pages
 * Astro (collections `glob`) lient par nom de fichier, les outils par `id` — un écart casse les liens.
 */
export function loadDir<T extends { id: string }>(dir: string | URL, schema: z.ZodType<T>): T[] {
  const url = typeof dir === 'string' ? new URL(`${dir}/`, root) : new URL(dir.href.endsWith('/') ? dir.href : `${dir.href}/`);
  const label = typeof dir === 'string' ? dir : url.pathname.replace(/\/$/, '');
  return readdirSync(url).filter((f) => f.endsWith('.json')).sort().map((f) => {
    // Sans ce garde-fou, une virgule en trop sort une `SyntaxError` anonyme et une pile : avec 1 500
    // fiches à venir, le rédacteur ne sait pas **quel** fichier relire.
    const raw = parseJson(readFileSync(new URL(f, url), 'utf8'), `${label}/${f}`);
    const r = schema.safeParse(raw);
    if (!r.success) throw new Error(`${label}/${f} : ${issuesText(r.error)}`);
    const stem = f.slice(0, -'.json'.length);
    if (r.data.id !== stem) throw new Error(`${label}/${f} : le nom de fichier « ${stem} » diffère de l'id « ${r.data.id} »`);
    return r.data;
  });
}
/**
 * Le manifeste d'images. Une entrée fautive est nommée par **son chemin d'image**, pas par son
 * index dans le tableau : `images.json : entrée 9 (bishops-crown/flower.webp) — license …` se
 * corrige, `ZodError: [{ path: [9, …` ne se corrige pas.
 */
export function loadImages(): Content['images'] {
  const url = new URL('images.json', root);
  const raw = parseJson(readFileSync(url, 'utf8'), 'images.json');
  const r = imagesManifestSchema.safeParse(raw);
  if (r.success) return r.data;
  const rows = Array.isArray(raw) ? (raw as Array<{ path?: unknown }>) : [];
  const where = (path: (string | number | symbol)[]): string => {
    const i = path[0];
    if (typeof i !== 'number') return 'images.json';
    const p = rows[i]?.path;
    return `images.json : entrée ${i} (${typeof p === 'string' ? p : 'sans chemin'})`;
  };
  throw new Error(r.error.issues.map((i) => `${where(i.path)} — ${i.path.slice(1).join('.') || 'entrée'} : ${i.message}`).join(' ; '));
}

let cache: Content | undefined;
export function loadContent(): Content {
  if (cache) return cache;
  const content: Content = {
    families: loadDir('families', familySchema),
    crops: loadDir('crops', cropSchema), varieties: loadDir('varieties', varietySchema), pages: loadDir('pages', pageSchema),
    paths: loadDir('paths', pathSchema), glossary: loadDir('glossary', glossarySchema), setups: loadDir('setups', setupModelSchema),
    things: loadDir('things', thingSchema), organisms: loadDir('organisms', organismSchema),
    doctor: loadDir('doctor', doctorEntrySchema), chapters: loadDir('chapters', chapterSchema),
    images: loadImages(),
  };
  cache = content; return content;
}
export const getVariety = (id: string): Variety | undefined => loadContent().varieties.find((v) => v.id === id);

/**
 * Les axes notés dont `refs/scores/<axe>.json` porte les notes (§ 3.1) ; `heat` n'y est pas : la
 * force est une tranche de `chili.scovilleShu`, sans fichier de preuves. La clé est celle de
 * `scores` sur une fiche, la valeur le nom du fichier.
 */
export const SCORE_FILES = { taste: 'taste', earliness: 'earliness', ease: 'ease', productivity: 'productivity', smallContainer: 'small-container', pruning: 'pruning' } as const;
export type ScoredAxis = keyof typeof SCORE_FILES;

/** Référentiels de packages/content/refs (produits par tools/refs, jamais édités à la main), validés par leurs schémas. */
export type Refs = { breeders: Breeder[]; selectedAt: VarietySelectedAt[]; cities: ReferenceCity[]; suppliers: Supplier[]; scores: Record<ScoredAxis, ScoresFile> };
let refsCache: Refs | undefined;
export function loadRefs(): Refs {
  if (refsCache) return refsCache;
  const read = (f: string): unknown => JSON.parse(readFileSync(new URL(`refs/${f}`, root), 'utf8'));
  const scores = Object.fromEntries(Object.entries(SCORE_FILES).map(([axis, file]) => [axis, scoresFileSchema.parse(read(`scores/${file}.json`))])) as Record<ScoredAxis, ScoresFile>;
  const refs: Refs = {
    breeders: breedersGeographySchema.parse(read('breeders-geography.json')).breeders,
    selectedAt: varietySelectedAtFileSchema.parse(read('variety-selected-at.json')).entries,
    cities: z.array(referenceCitySchema).parse(read('climate/cities.json')),
    suppliers: suppliersFileSchema.parse(read('suppliers.json')).suppliers,
    scores,
  };
  refsCache = refs; return refs;
}
export type { Content, Breeder, ReferenceCity, ScoresFile, Supplier, VarietySelectedAt };
