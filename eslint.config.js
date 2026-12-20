import tseslint from 'typescript-eslint';
import importPlugin from 'eslint-plugin-import';
import astro from 'eslint-plugin-astro';
import react from 'eslint-plugin-react';

// Sans résolveur, `import/no-restricted-paths` ne résout ni les imports relatifs .ts/.tsx/.astro ni
// les spécificateurs `@capi/*` : les zones ci-dessous seraient inertes. Le résolveur TypeScript suit
// les tsconfig de chaque paquet (alias, `exports`, liens pnpm) jusqu'au fichier réel.
const resolver = {
  settings: {
    'import/resolver': {
      typescript: { project: ['apps/web/tsconfig.json', 'packages/*/tsconfig.json', 'tools/*/tsconfig.json'], noWarnOnMultipleProjects: true },
    },
  },
};

const noPlatformInDomain = {
  files: ['packages/domain/**/*.ts'],
  rules: {
    'no-restricted-imports': ['error', { paths: ['react', 'react-dom', 'react-native', 'astro', 'dexie'], patterns: ['expo*', '@capi/content', '@capi/content/*'] }],
    'no-restricted-globals': ['error', 'window', 'document', 'navigator', 'localStorage', 'indexedDB'],
  },
};
const noPlatformInTokens = {
  files: ['packages/tokens/**/*.ts'],
  rules: {
    'no-restricted-imports': ['error', { paths: ['react', 'react-dom', 'react-native', 'astro', 'dexie'], patterns: ['expo*'] }],
    'no-restricted-globals': ['error', 'window', 'document', 'navigator'],
  },
};
// Règle 2 (AGENTS.md § 6) : le code lit packages/content par `@capi/content` (entrée navigateur) ou
// `@capi/content/node` (outils et tests) ; les apps n'ont jamais accès à l'entrée node ni aux JSON.
const contentIsData = {
  files: ['apps/**/*.{ts,tsx,astro}', 'packages/domain/**/*.ts'],
  rules: {
    'import/no-restricted-paths': ['error', {
      zones: [
        { target: './apps', from: './packages/content', except: ['./src/index.ts', './src/index-light.ts', './schemas'], message: 'Lire le contenu par @capi/content (entrée navigateur) ou les collections Astro' },
        { target: './apps/web/src/ui', from: './apps/web/src/app', message: 'ui/ ne connaît pas les écrans' },
        { target: './apps/web/src/ui', from: './packages/content', message: 'ui/ ne connaît pas le contenu' },
      ],
    }],
  },
};
// Ceinture et bretelles sur les mêmes règles, par spécificateur (indépendant du résolveur).
const noNodeContentInApps = {
  files: ['apps/**/*.{ts,tsx,astro}'],
  rules: {
    'no-restricted-imports': ['error', { patterns: [{ group: ['@capi/content/node'], message: 'Entrée Node de @capi/content : outils et tests seulement (AGENTS.md § 6, règle 2)' }] }],
  },
};
const uiKnowsNothing = {
  files: ['apps/web/src/ui/**/*.{ts,tsx,astro}'],
  rules: {
    'no-restricted-imports': ['error', {
      paths: ['dexie', 'astro:content'],
      patterns: [{ group: ['@capi/content', '@capi/content/*', '**/app/**', '**/screens/**'], message: 'ui/ ne connaît ni la base, ni le contenu, ni les écrans (AGENTS.md § 6, règle 5)' }],
    }],
  },
};
const noHardcodedStrings = {
  files: ['apps/web/src/app/**/*.tsx'],
  rules: { 'react/jsx-no-literals': ['error', { noStrings: true, ignoreProps: true, allowedStrings: ['·', '—', '/', ':'] }] },
};

export default tseslint.config(
  { ignores: ['**/dist/**', '**/.astro/**', '**/.capi-dev/**', '**/tmp/**', 'node_modules/**', 'sources/**', 'docs/**', 'scripts/**', 'tmp*/**', '.dev/**', '.codex-attachments/**'] },
  ...tseslint.configs.recommended,
  ...astro.configs['flat/recommended'],
  { plugins: { import: importPlugin, react }, ...resolver },
  noPlatformInDomain,
  noPlatformInTokens,
  contentIsData,
  noNodeContentInApps,
  uiKnowsNothing,
  noHardcodedStrings,
);
