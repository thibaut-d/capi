// Entrée Node de @capi/content (`@capi/content/node`) : lit packages/content par le système de
// fichiers et valide tout avec les schémas Zod. Réservée aux outils (validate-content, refs) et aux
// tests ; jamais importée par apps/web — les pages Astro lisent les collections, l'app lit
// l'entrée navigateur `@capi/content` (pick, LANGS, types, index léger).
import { readdirSync, readFileSync } from 'node:fs';
import { z } from 'zod';
import { cropSchema } from '../schemas/crop';
import { varietySchema, type Variety } from '../schemas/variety';
import { pageSchema } from '../schemas/page';
import { pathSchema } from '../schemas/path';
import { glossarySchema } from '../schemas/glossary';
import { imagesManifestSchema } from '../schemas/images';
import { setupModelSchema } from '../schemas/setup-model';
import type { Content } from './index';

const root = new URL('../', import.meta.url);
export function loadDir<T>(dir: string, schema: z.ZodType<T>): T[] {
  const url = new URL(`${dir}/`, root);
  return readdirSync(url).filter((f) => f.endsWith('.json')).sort().map((f) => {
    const raw = JSON.parse(readFileSync(new URL(f, url), 'utf8'));
    const r = schema.safeParse(raw);
    if (!r.success) throw new Error(`${dir}/${f} : ${r.error.issues.map((i) => `${i.path.join('.')} — ${i.message}`).join(' ; ')}`);
    return r.data;
  });
}
let cache: Content | undefined;
export function loadContent(): Content {
  if (cache) return cache;
  const content: Content = {
    crops: loadDir('crops', cropSchema), varieties: loadDir('varieties', varietySchema), pages: loadDir('pages', pageSchema),
    paths: loadDir('paths', pathSchema), glossary: loadDir('glossary', glossarySchema), setups: loadDir('setups', setupModelSchema),
    images: imagesManifestSchema.parse(JSON.parse(readFileSync(new URL('images.json', root), 'utf8'))),
  };
  cache = content; return content;
}
export const getVariety = (id: string): Variety | undefined => loadContent().varieties.find((v) => v.id === id);
export type { Content };
