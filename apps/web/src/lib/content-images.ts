// Routes statiques et serveur de développement. Ne charger qu'une photo par
// réponse, sans intégrer tous les originaux en base64 dans le module de rendu.
import { readFile, readdir } from 'node:fs/promises';
import { join, relative, resolve, sep } from 'node:path';
import type { APIRoute } from 'astro';

export async function imagePaths(section: 'guide' | 'organisms' | 'things') {
  const root = resolve('../../packages/content/images', section);
  const files = await readdir(root, { recursive: true, withFileTypes: true });
  return files.filter(file => file.isFile() && file.name.endsWith('.webp'))
    .map(file => {
      const path = join(file.parentPath, file.name);
      return { params: { path: relative(root, path).split(sep).join('/') }, props: { path } };
    });
}

// Chemin fourni par getStaticPaths, jamais par les paramètres de l'URL.
export const serveImage: APIRoute = async ({ props }) => {
  const bytes = await readFile((props as { path: string }).path);
  return new Response(new Uint8Array(bytes), { headers: { 'Content-Type': 'image/webp' } });
};
