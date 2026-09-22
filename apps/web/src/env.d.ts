/// <reference types="astro/client" />
/// <reference types="vite-plugin-pwa/client" />

// `astro-pagefind@2` expose son composant de recherche via `astro-pagefind/components/Search.astro`
// (export par défaut). TypeScript ne sait pas typer un `.astro` importé depuis un sous-chemin de
// package (contrairement aux imports relatifs de ce projet, résolus par le plugin Astro) : on
// déclare la forme minimale utilisée ici pour garder `astro check` vert sans perdre le typage
// des props qu'on passe au composant.
declare module 'astro-pagefind/components/Search.astro' {
  const Search: (props: {
    instance?: string;
    className?: string;
    searchboxOptions?: Record<string, unknown>;
    configOptions?: Record<string, unknown>;
  }) => unknown;
  export default Search;
}

// Étape de publication injectée par astro.config.mjs (vite.define) : "preview" ou "production".
interface ImportMetaEnv { readonly STAGE: "preview" | "production" }
