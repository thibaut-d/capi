import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { climateGuideZoneSchema, climateNormalsSchema, cropSchema, doctorEntrySchema, engineCitySchema, glossarySchema, imageEntrySchema, organismSchema, pageSchema, pathSchema, chapterSchema, setupModelSchema, supplierSchema, thingSchema, varietySchema } from '@capi/content/schemas';

const base = '../../packages/content';
// Le manifeste d'images est un tableau sans champ `id` : le chemin de l'image sert d'identifiant.
const withPathAsId = (text: string): Array<Record<string, unknown>> =>
  (JSON.parse(text) as Array<Record<string, unknown>>).map((entry) => ({ id: entry['path'], ...entry }));
// Le référentiel des semenciers (structure § 4.7) est un objet : la collection en prend le tableau
// `suppliers`, dont chaque entrée porte déjà son `id`. C'est ainsi qu'une page l'atteint — jamais
// par l'entrée Node de @capi/content (AGENTS.md § 6, règle 2).
const suppliersOf = (text: string): Array<Record<string, unknown>> =>
  (JSON.parse(text) as { suppliers: Array<Record<string, unknown>> }).suppliers;
// Le climat des villes du moteur est un tableau sans `id`, où deux villes peuvent porter le même nom :
// le rang dans le fichier sert d'identifiant.
const withIndexAsId = (text: string): Array<Record<string, unknown>> =>
  (JSON.parse(text) as Array<Record<string, unknown>>).map((entry, i) => ({ id: String(i).padStart(4, '0'), ...entry }));

export const collections = {
  varieties: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/varieties` }), schema: varietySchema }),
  pages: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/pages` }), schema: pageSchema }),
  chapters: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/chapters` }), schema: chapterSchema }),
  paths: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/paths` }), schema: pathSchema }),
  glossary: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/glossary` }), schema: glossarySchema }),
  crops: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/crops` }), schema: cropSchema }),
  things: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/things` }), schema: thingSchema }),
  organisms: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/organisms` }), schema: organismSchema }),
  doctor: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/doctor` }), schema: doctorEntrySchema }),
  images: defineCollection({ loader: file(`${base}/images.json`, { parser: withPathAsId }), schema: imageEntrySchema }),
  suppliers: defineCollection({ loader: file(`${base}/refs/suppliers.json`, { parser: suppliersOf }), schema: supplierSchema }),
  climateCities: defineCollection({ loader: file(`${base}/refs/climate/engine.json`, { parser: withIndexAsId }), schema: engineCitySchema }),
  climateNormals: defineCollection({ loader: glob({ pattern: '{ca,de,fr,ghcn,uk}.json', base: `${base}/refs/climate` }), schema: climateNormalsSchema }),
  climateGuideZones: defineCollection({ loader: file(`${base}/refs/climate/cities.json`, { parser: withIndexAsId }), schema: climateGuideZoneSchema }),
  setups: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/setups` }), schema: setupModelSchema }),
};
