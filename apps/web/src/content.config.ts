import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { cropSchema, glossarySchema, imageEntrySchema, pageSchema, pathSchema, setupModelSchema, varietySchema } from '@capi/content/schemas';

const base = '../../packages/content';
// Le manifeste d'images est un tableau sans champ `id` : le chemin de l'image sert d'identifiant.
const withPathAsId = (text: string): Array<Record<string, unknown>> =>
  (JSON.parse(text) as Array<Record<string, unknown>>).map((entry) => ({ id: entry['path'], ...entry }));

export const collections = {
  varieties: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/varieties` }), schema: varietySchema }),
  pages: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/pages` }), schema: pageSchema }),
  paths: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/paths` }), schema: pathSchema }),
  glossary: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/glossary` }), schema: glossarySchema }),
  crops: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/crops` }), schema: cropSchema }),
  images: defineCollection({ loader: file(`${base}/images.json`, { parser: withPathAsId }), schema: imageEntrySchema }),
  setups: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/setups` }), schema: setupModelSchema }),
};
