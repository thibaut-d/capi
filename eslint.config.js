import tseslint from 'typescript-eslint';
import importPlugin from 'eslint-plugin-import';
import astro from 'eslint-plugin-astro';
import react from 'eslint-plugin-react';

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
const contentIsData = {
  files: ['apps/**/*.{ts,tsx,astro}', 'packages/domain/**/*.ts'],
  rules: {
    'import/no-restricted-paths': ['error', {
      zones: [
        { target: './apps', from: './packages/content', except: ['./src/index.ts', './src/index-light.ts', './schemas'], message: 'Lire le contenu par content/src/index.ts ou les collections Astro' },
        { target: './apps/web/src/ui', from: './apps/web/src/app', message: 'ui/ ne connaît pas les écrans' },
        { target: './apps/web/src/ui', from: './packages/content', message: 'ui/ ne connaît pas le contenu' },
      ],
    }],
  },
};
const noHardcodedStrings = {
  files: ['apps/web/src/app/**/*.tsx'],
  rules: { 'react/jsx-no-literals': ['error', { noStrings: true, ignoreProps: true, allowedStrings: ['·', '—', '/', ':'] }] },
};

export default tseslint.config(
  { ignores: ['**/dist/**', '**/.astro/**', 'node_modules/**', 'sources/**', 'docs/**', 'scripts/**', 'tmp*/**', '.dev/**'] },
  ...tseslint.configs.recommended,
  ...astro.configs['flat/recommended'],
  { plugins: { import: importPlugin, react } },
  noPlatformInDomain,
  noPlatformInTokens,
  contentIsData,
  noHardcodedStrings,
);
