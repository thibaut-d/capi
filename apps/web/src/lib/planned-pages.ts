// Pages du guide sans corps publié, lues au démarrage d'Astro (config, côté Node) pour les tenir
// hors du plan du site : `astro.config.mjs` ne connaît pas le statut des collections, seul le
// dossier `packages/content/pages/` le porte. Lecture par `fs` volontaire : la config n'a pas accès
// aux collections Astro, et l'entrée `@capi/content/node` reste réservée aux outils (AGENTS.md § 6).
import { readdirSync, readFileSync } from 'node:fs';

const pagesDir = new URL('../../../../packages/content/pages/', import.meta.url);

/** Identifiants (= noms de fichier) des pages dont `status` n'est pas `published`. */
export function unpublishedPageIds(): string[] {
  return readdirSync(pagesDir)
    .filter((f) => f.endsWith('.json'))
    .filter((f) => {
      const data = JSON.parse(readFileSync(new URL(f, pagesDir), 'utf8')) as { status?: string };
      return (data.status ?? 'planned') !== 'published';
    })
    .map((f) => f.slice(0, -'.json'.length))
    .sort();
}

/** Vrai si l'URL est une page de guide `/<lang>/guide/page/<id>/` dont l'id est dans `ids`. */
export function isGuidePageUrl(page: string, ids: ReadonlySet<string>): boolean {
  const m = /^\/[a-z]{2}\/guide\/page\/([^/]+)\/?$/.exec(new URL(page).pathname);
  return m?.[1] !== undefined && ids.has(m[1]);
}
