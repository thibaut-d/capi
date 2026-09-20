import { readdirSync, readFileSync } from 'node:fs';
import { z } from 'zod';
import type { Lang, LocalizedText } from '../schemas/common';
import { cropSchema, type Crop } from '../schemas/crop';
import { varietySchema, type Variety } from '../schemas/variety';
import { pageSchema, type Page } from '../schemas/page';
import { pathSchema, type Path } from '../schemas/path';
import { glossarySchema, type GlossaryTerm } from '../schemas/glossary';
import { imagesManifestSchema, type ImageEntry } from '../schemas/images';
import { setupModelSchema, type SetupModel } from '../schemas/setup-model';

const root = new URL('../', import.meta.url);
function loadDir<T>(dir: string, schema: z.ZodType<T>): T[] {
  const url = new URL(`${dir}/`, root);
  return readdirSync(url).filter((f) => f.endsWith('.json')).sort().map((f) => {
    const raw = JSON.parse(readFileSync(new URL(f, url), 'utf8'));
    const r = schema.safeParse(raw);
    if (!r.success) throw new Error(`${dir}/${f} : ${r.error.issues.map((i) => `${i.path.join('.')} — ${i.message}`).join(' ; ')}`);
    return r.data;
  });
}
export type Content = { crops: Crop[]; varieties: Variety[]; pages: Page[]; paths: Path[]; glossary: GlossaryTerm[]; images: ImageEntry[]; setups: SetupModel[] };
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
export const pick = (text: LocalizedText, lang: Lang): string => text[lang] ?? text.fr;
export type { Lang, LocalizedText, Variety, Page, Path, GlossaryTerm, Crop, ImageEntry, SetupModel };
export { LANGS } from '../schemas/common';
