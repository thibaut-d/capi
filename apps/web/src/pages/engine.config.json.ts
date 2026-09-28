import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// Seuils et estimations du moteur (bloc `engine` de crops/chili.json), figés au build et pré-cachés :
// l'application juge hors ligne avec les mêmes valeurs que le build des besoins (spec moteur § 2).
export const GET: APIRoute = async () => {
  const crops = await getCollection('crops');
  const engine = crops.find((c) => c.data.id === 'chili')?.data.engine;
  if (!engine) throw new Error('crops/chili.json : bloc engine absent');
  return new Response(JSON.stringify(engine), { headers: { 'content-type': 'application/json' } });
};
