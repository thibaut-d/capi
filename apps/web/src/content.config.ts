import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { cropSchema, glossarySchema, imageEntrySchema, pageSchema, pathSchema, setupModelSchema, supplierSchema, varietySchema } from '@capi/content/schemas';

const base = '../../packages/content';
// Le manifeste d'images est un tableau sans champ `id` : le chemin de l'image sert d'identifiant.
const withPathAsId = (text: string): Array<Record<string, unknown>> =>
  (JSON.parse(text) as Array<Record<string, unknown>>).map((entry) => ({ id: entry['path'], ...entry }));
// Le référentiel des semenciers (structure § 4.7) est un objet : la collection en prend le tableau
// `suppliers`, dont chaque entrée porte déjà son `id`. C'est ainsi qu'une page l'atteint — jamais
// par l'entrée Node de @capi/content (AGENTS.md § 6, règle 2).
const suppliersOf = (text: string): Array<Record<string, unknown>> =>
  (JSON.parse(text) as { suppliers: Array<Record<string, unknown>> }).suppliers;

export const collections = {
  varieties: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/varieties` }), schema: varietySchema }),
  pages: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/pages` }), schema: pageSchema }),
  paths: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/paths` }), schema: pathSchema }),
  glossary: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/glossary` }), schema: glossarySchema }),
  crops: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/crops` }), schema: cropSchema }),
  images: defineCollection({ loader: file(`${base}/images.json`, { parser: withPathAsId }), schema: imageEntrySchema }),
  suppliers: defineCollection({ loader: file(`${base}/refs/suppliers.json`, { parser: suppliersOf }), schema: supplierSchema }),
  setups: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/setups` }), schema: setupModelSchema }),
};
