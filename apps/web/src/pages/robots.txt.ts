import type { APIRoute } from 'astro';

// Préversion : tout est interdit aux robots (en plus du noindex de chaque page). Production : tout
// est permis sauf l'application, et le plan du site est annoncé.
export const GET: APIRoute = ({ site }) => {
  const production = import.meta.env.STAGE === 'production';
  const body = production
    ? `User-agent: *\nDisallow: /app/\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
