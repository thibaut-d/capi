import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { buildVarietyIndex, packVarietyIndex } from '@capi/content';
import { families } from '../lib/families';

// Index léger des variétés, figé au build : le service worker le pré-cache et l'app hors ligne
// s'appuie dessus pour lister les variétés sans le reste du contenu éditorial.
// loadContent() n'est pas utilisable ici, son chemin de lecture ne survit pas au bundle de prérendu
// (même contrainte que src/pages/app/models.json.ts).
export const GET: APIRoute = async () => {
  const varieties = await getCollection('varieties');
  const crops = await getCollection('crops');
  return new Response(JSON.stringify(packVarietyIndex(buildVarietyIndex(
    varieties.map((v) => v.data),
    crops.map((c) => c.data),
    families,
  ))), {
    headers: { 'content-type': 'application/json' },
  });
};
