import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// Modèles de lieux de culture, figés au build : l'app les lit par fetch('/app/models.json').
// La collection Astro `setups` lit packages/content/setups avec setupModelSchema (blocs = setupSchema du domaine) ;
// loadContent() n'est pas utilisable ici, son chemin de lecture ne survit pas au bundle de prérendu.
export const GET: APIRoute = async () => {
  const models = (await getCollection('setups')).map(({ data: { id, name, description, blocks } }) => ({ id, name, description, blocks }));
  return new Response(JSON.stringify(models), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
