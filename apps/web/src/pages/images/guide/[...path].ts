import type { APIRoute } from 'astro';

// Les illustrations conservées dans le paquet de contenu doivent être servies à la même
// adresse que les premières images du guide, déjà dans public/. L'import reste côté build :
// aucun original ni URI de données n'entre dans les bundles du navigateur.
const images = import.meta.glob<string>(
  '../../../../../../packages/content/images/guide/**/*.webp',
  { eager: true, query: '?inline', import: 'default' },
);

export function getStaticPaths() {
  return Object.entries(images).map(([file, data]) => ({
    params: { path: file.split('/images/guide/')[1]! },
    props: { data },
  }));
}

export const GET: APIRoute = ({ props }) => {
  const encoded = (props as { data: string }).data.split(',')[1]!;
  const bytes = Uint8Array.from(atob(encoded), (character) => character.charCodeAt(0));
  return new Response(bytes, { headers: { 'Content-Type': 'image/webp' } });
};
