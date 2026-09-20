import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { buildVarietyIndex } from '@capi/content/index-light';

// Index léger des variétés, figé au build : le service worker le pré-cache et l'app hors ligne
// s'appuie dessus pour lister les variétés sans le reste du contenu éditorial.
// loadContent() n'est pas utilisable ici, son chemin de lecture ne survit pas au bundle de prérendu
// (même contrainte que src/pages/app/models.json.ts).
export const GET: APIRoute = async () => {
  const varieties = await getCollection('varieties');
  return new Response(JSON.stringify(buildVarietyIndex(varieties.map((v) => v.data))), {
    headers: { 'content-type': 'application/json' },
  });
};
