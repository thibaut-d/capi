import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// Climat des villes pour le moteur (refs/climate/engine.json, ~180 Ko), figé au build et pré-caché
// comme l'index des variétés. Lu par la collection `climateCities` (AGENTS.md § 6, règle 2).
export const GET: APIRoute = async () => {
  const cities = await getCollection('climateCities');
  return new Response(JSON.stringify(cities.map((c) => c.data)), { headers: { 'content-type': 'application/json' } });
};
