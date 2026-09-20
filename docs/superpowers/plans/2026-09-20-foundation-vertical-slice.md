# Socle Capi — tranche verticale (web) : plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Une fiche variété statique et un formulaire de setup hors ligne, en traversant une fois toutes les couches du socle (contenu validé → domaine pur → PWA Astro + React → Dexie → CI → déploiement).

**Architecture:** Monorepo pnpm avec trois paquets sans plateforme (`packages/content` = JSON validé par Zod, `packages/domain` = fonctions pures, `packages/tokens` = jetons de design) et une application web Astro statique (`apps/web`) : pages de contenu générées au build depuis les collections de contenu Astro déclarées avec nos schémas Zod, application React sous `/app/*` (TanStack Router) qui lit Dexie/IndexedDB, service worker qui pré-cache l'application, l'index léger et les pages de la tranche. Les pipelines de données (`tools/refs`) et le validateur (`tools/validate-content`) tournent dans le gate.

**Tech Stack:** pnpm ≥ 10 workspaces · Node ≥ 22 · TypeScript strict (≥ 5.9 ; TypeScript 7 accepté) · Zod ≥ 4 · Astro ≥ 7 + `@astrojs/react` + `@astrojs/sitemap` + `@vite-pwa/astro` + `astro-pagefind` · React 19 · TanStack Router · Dexie 4 + `dexie-react-hooks` · React Hook Form + `@hookform/resolvers` · Zustand 5 · i18next + react-i18next (dans `/app` seulement) · Vitest ≥ 3 · Playwright + `@axe-core/playwright` · Lighthouse CI (`@lhci/cli`) · ESLint ≥ 9 (flat config) + `eslint-plugin-import` · Prettier · `fake-indexeddb` · GitHub Actions · Cloudflare Workers (assets statiques, `wrangler`) + R2.

**Spec:** [docs/superpowers/specs/2026-09-16-capi-foundation-design.md](../specs/2026-09-16-capi-foundation-design.md) (révision 4, § 2, 3, 4, 5, 6, 7, 8, 9, 10, 11) ; modèle des setups : [2026-09-17-growing-setup-model-design.md](../specs/2026-09-17-growing-setup-model-design.md) § 3 ; fiche variété : [docs/content/variety-card-structure.md](../../content/variety-card-structure.md) § 4.

## Global Constraints

- **Cinq règles de dépendance** (spec § 3.2) : `packages/domain` n'importe ni `react`, ni `react-dom`, ni `astro`, ni le DOM ; le code ne lit `packages/content` que par `content/src/index.ts` (les pages Astro par les collections de contenu déclarées sur les mêmes schémas) ; `packages/tokens` ne connaît aucune plateforme ; les apps implémentent les interfaces de `domain/repo` et ne contiennent aucune règle métier ; `ui/` ne connaît ni la base, ni le contenu, ni les écrans. Vérifiées par ESLint `import/no-restricted-paths`.
- **Aucune chaîne visible en dur** dans un composant ou un écran de `/app` (spec § 7) : tout passe par `src/i18n/locales/<lang>.json`. Les pages Astro statiques prennent leurs libellés dans `apps/web/src/i18n/ui.ts` par locale.
- **Langues** : `fr` obligatoire partout, `en` partiel ; ordre `fr`, `en`, `de`, `es`, `it`. Texte localisé = `{ fr: string, en?: string, de?: string, es?: string, it?: string }`.
- **`crop` partout**, valeur `chili` ; aucun nom de table, route, clé i18n, type ou composant ne dit « piment » pour dire « plante cultivée » (spec § 1, § 4.6).
- **Contenu en deux niveaux** : `varieties.index.json` (léger) + une fiche complète par variété ; pas de bundle du catalogue entier (spec § 3.3).
- **Pré-cache limité** : l'application, l'index et les pages de la tranche — jamais des milliers de pages (spec § 2.2).
- **Identifiants** : UUID `crypto.randomUUID()` côté app ; `varietyId` référence l'`id` du contenu, jamais une copie.
- **Le socle ne crée que la table `setups`** (Dexie version 1) ; `volumeL` est interdit quand `container.kind === 'ground'` (spec § 5, § 9.6).
- **Lisibilité d'abord** : une colonne, jamais deux sections importantes côte à côte, PICTO + MOT-CLÉ + VALEUR, 3 à 5 informations par section, jamais un bloc de trois lignes ou plus (spec § 1).
- **Quality gate** (spec § 8.1) : `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm validate:content`, `pnpm build:refs`, `pnpm --filter web build`, `pnpm --filter web e2e`, `pnpm --filter web lighthouse` — chaque code de sortie lu séparément, même séquence en CI.
- **Git** : dépôt `capi`, branche `main`, commit à chaque tâche, messages « quoi et pourquoi », aucune mention de modèle dans les commits. Une autre session travaille dans le même arbre : **`git add` avec chemins explicites, jamais `git commit -am`**.
- **Shell** : le propriétaire est sous Windows ; les commandes ci-dessous sont en PowerShell (`pnpm` partout, pas de `&&`, chaîner avec `;`).
- **Ce que le socle ne construit pas** : recherche du catalogue, Mes graines, setups complets, moteur au-delà de `checkHeight`, sauvegarde ZIP, accès payant (spec § 9, dernier paragraphe).

---

## Structure des fichiers

```
capi/
├── package.json  pnpm-workspace.yaml  tsconfig.base.json  eslint.config.js  .prettierrc  .gitignore  .github/workflows/ci.yml
├── packages/
│   ├── tokens/                 src/index.ts (objet theme) · src/css.ts (→ variables CSS) · scripts/build-css.ts · dist/tokens.css
│   ├── content/                schemas/{common,enums,crop,variety,page,path,collection,glossary,setup-model}.ts
│   │                           crops/chili.json · varieties/carolina-reaper.json · pages/*.json · paths/commencer.json
│   │                           glossary/scoville.json · setups/etagere-led-coco.json · images.json · refs/climate/{cities,fr,de}.json
│   │                           src/index.ts (charge + valide + expose) · src/index-light.ts (index léger) · __fixtures__/invalid-variety.json
│   └── domain/                 src/setup/{openEnum,schema}.ts · src/recommend/{height,types}.ts · src/repo/setupRepo.ts · src/index.ts
├── apps/web/                   astro.config.mjs · src/pages/[lang]/varietes/[id].astro · src/pages/[lang]/guide/index.astro · src/pages/[lang]/guide/[path].astro
│                               src/pages/app/[...all].astro · src/app/{router.tsx,db.ts,repos/DexieSetupRepo.ts,screens/*.tsx,store/lang.ts,i18n.ts}
│                               src/ui/{astro,react}/* · src/i18n/{ui.ts,locales/fr.json,locales/en.json} · src/content.config.ts · public/{fonts,icons,manifest}
├── tools/
│   ├── validate-content/       src/validate.ts · src/cli.ts · test/validate.test.ts
│   └── refs/                   src/climate/{classify,normals-fr,normals-de,build}.ts · test/*.test.ts (migration de scripts/)
├── AGENTS.md  CLAUDE.md  SPEC.md  README.md  TODO.md  docs/decisions/000{1..6}-*.md  wrangler.toml
```

Chaque tâche ci-dessous crée un sous-ensemble de cette arborescence et se termine par un gate vert et un commit.

---

### Task 1 : Scaffold du monorepo et gate vide

**Files:**
- Create: `package.json`, `pnpm-workspace.yaml`, `tsconfig.base.json`, `eslint.config.js`, `.prettierrc`, `.prettierignore`, `.npmrc`, `.github/workflows/ci.yml`, `vitest.workspace.ts`
- Modify: `.gitignore` (ajouter `node_modules/`, `dist/`, `.astro/`, `apps/web/dist/`, `playwright-report/`, `test-results/`, `.lighthouseci/`)
- Create: `packages/tokens/package.json`, `packages/content/package.json`, `packages/domain/package.json`, `tools/validate-content/package.json`, `tools/refs/package.json` (coquilles avec `"type": "module"`, scripts `test`, `typecheck`)

**Interfaces:**
- Produces : les scripts racine `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm validate:content`, `pnpm build:refs` (les deux derniers exécutent des paquets encore vides et sortent en 0) ; alias TypeScript `@capi/tokens`, `@capi/content`, `@capi/domain`.

- [ ] **Step 1 : Vérifier les outils**

Run : `node --version; pnpm --version`
Expected : Node ≥ 22, pnpm ≥ 10 (sinon `corepack enable; corepack prepare pnpm@latest --activate`).

- [ ] **Step 2 : Écrire `pnpm-workspace.yaml` et `package.json` racine**

```yaml
# pnpm-workspace.yaml
packages:
  - packages/*
  - apps/*
  - tools/*
```

```json
{
  "name": "capi",
  "private": true,
  "type": "module",
  "packageManager": "pnpm@10.0.0",
  "engines": { "node": ">=22" },
  "scripts": {
    "lint": "eslint .",
    "typecheck": "pnpm -r --if-present typecheck",
    "test": "vitest run",
    "validate:content": "pnpm --filter @capi/validate-content run validate",
    "build:refs": "pnpm --filter @capi/refs run build",
    "format": "prettier --write ."
  },
  "devDependencies": {
    "@types/node": "^22",
    "eslint": "^9",
    "eslint-plugin-import": "^2.32",
    "prettier": "^3",
    "typescript": "^5.9",
    "typescript-eslint": "^8",
    "vitest": "^3"
  }
}
```

(`pnpm add -Dw` installera les dernières versions ; adapter `packageManager` à la version installée.)

- [ ] **Step 3 : `tsconfig.base.json` strict et alias**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "verbatimModuleSyntax": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "paths": {
      "@capi/tokens": ["./packages/tokens/src/index.ts"],
      "@capi/content": ["./packages/content/src/index.ts"],
      "@capi/content/*": ["./packages/content/src/*"],
      "@capi/domain": ["./packages/domain/src/index.ts"],
      "@capi/domain/*": ["./packages/domain/src/*"]
    }
  }
}
```

- [ ] **Step 4 : ESLint flat config avec les règles de couches**

```js
// eslint.config.js
import tseslint from 'typescript-eslint';
import importPlugin from 'eslint-plugin-import';

const noPlatformInDomain = {
  files: ['packages/domain/**/*.ts'],
  rules: {
    'no-restricted-imports': ['error', { paths: ['react', 'react-dom', 'react-native', 'astro', 'dexie'], patterns: ['expo*', '@capi/content', '@capi/content/*'] }],
    'no-restricted-globals': ['error', 'window', 'document', 'navigator', 'localStorage', 'indexedDB'],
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
  { ignores: ['**/dist/**', '**/.astro/**', 'node_modules/**', 'sources/**', 'docs/**', 'scripts/**', 'tmp*/**'] },
  ...tseslint.configs.recommended,
  { plugins: { import: importPlugin } },
  noPlatformInDomain,
  contentIsData,
  noHardcodedStrings,
);
```

(`react/jsx-no-literals` demande `eslint-plugin-react` : l'ajouter à la tâche 8 quand `/app` existe ; d'ici là commenter le bloc `noHardcodedStrings`.)

- [ ] **Step 5 : Coquilles des paquets**

`packages/domain/package.json` :

```json
{ "name": "@capi/domain", "version": "0.0.0", "private": true, "type": "module",
  "exports": { ".": "./src/index.ts", "./*": "./src/*.ts" },
  "scripts": { "typecheck": "tsc --noEmit -p tsconfig.json" },
  "dependencies": { "zod": "^4" } }
```

`packages/domain/tsconfig.json` : `{ "extends": "../../tsconfig.base.json", "include": ["src", "test"] }` ; même modèle pour `@capi/content` (dépendance `zod`), `@capi/tokens` (sans dépendance), `@capi/validate-content` (script `validate`: `tsx src/cli.ts`, dépendances `@capi/content`, `tsx`), `@capi/refs` (script `build`: `tsx src/build.ts`). `packages/domain/src/index.ts` exporte `export const DOMAIN = 'capi-domain';` pour l'instant.

`vitest.workspace.ts` :

```ts
export default ['packages/*/vitest.config.ts', 'tools/*/vitest.config.ts', 'apps/web/vitest.config.ts'];
```

et dans chaque paquet `vitest.config.ts` : `import { defineConfig } from 'vitest/config'; export default defineConfig({ test: { include: ['test/**/*.test.ts'] } });` (un test trivial `test/smoke.test.ts` : `expect(1).toBe(1)`).

- [ ] **Step 6 : CI**

```yaml
# .github/workflows/ci.yml
name: ci
on: [push, pull_request]
jobs:
  gate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: pnpm }
      - run: pnpm install --frozen-lockfile
      - run: pnpm lint
      - run: pnpm typecheck
      - run: pnpm test
      - run: pnpm validate:content
      - run: pnpm build:refs
```

(les étapes `build`, `e2e`, `lighthouse` s'ajoutent aux tâches 6, 11 et 12.)

- [ ] **Step 7 : Installer et lancer le gate**

Run : `pnpm install; pnpm lint; pnpm typecheck; pnpm test`
Expected : trois codes de sortie 0 (tests « smoke » verts).

- [ ] **Step 8 : Commit**

```powershell
git add package.json pnpm-workspace.yaml pnpm-lock.yaml tsconfig.base.json eslint.config.js .prettierrc .prettierignore .npmrc .gitignore .github vitest.workspace.ts packages tools
git commit -m "Socle : monorepo pnpm, TypeScript strict, ESLint avec règles de couches, Vitest, CI vide"
```

---

### Task 2 : `packages/tokens` — jetons et variables CSS

**Files:**
- Create: `packages/tokens/src/index.ts`, `packages/tokens/src/css.ts`, `packages/tokens/scripts/build-css.ts`, `packages/tokens/test/css.test.ts`
- Modify: `packages/tokens/package.json` (script `build`: `tsx scripts/build-css.ts`, `exports` `"./tokens.css": "./dist/tokens.css"`)

**Interfaces:**
- Produces : `export const theme = { color: {...}, radius: {...}, space: {...}, font: {...}, shadow: {...} } as const` ; `export type Theme = typeof theme` ; `export function toCssVariables(theme: Theme): string` (retourne `:root { --color-paper: #F4EFE6; … }`) ; fichier `dist/tokens.css` consommé par `apps/web`.

- [ ] **Step 1 : Test du rendu CSS**

```ts
// packages/tokens/test/css.test.ts
import { describe, expect, it } from 'vitest';
import { theme } from '../src/index';
import { toCssVariables } from '../src/css';

describe('toCssVariables', () => {
  it('aplatit les jetons en variables CSS kebab-case', () => {
    const css = toCssVariables(theme);
    expect(css).toContain(':root {');
    expect(css).toContain('--color-paper: #F4EFE6;');
    expect(css).toContain('--color-stage-fruiting: #F28C28;');
    expect(css).toContain('--space-md: 16px;');
    expect(css).toContain('--font-display: "Anton", sans-serif;');
  });
});
```

- [ ] **Step 2 : Lancer, voir échouer**

Run : `pnpm --filter @capi/tokens test`
Expected : FAIL (module `../src/css` introuvable).

- [ ] **Step 3 : Implémenter les jetons (valeurs de la spec § 6.2)**

```ts
// packages/tokens/src/index.ts
export const theme = {
  color: {
    paper: '#F4EFE6', surface: '#FFFFFF', ink: '#111111', inkMuted: '#6B6B6B',
    brushRed: '#D2261C', leafGreen: '#2E8B3A', iconOff: '#C9C9C9', stickyNote: '#FFF3B0',
    stage: { seedling: '#4FA3E0', growth: '#7CC24A', flowering: '#F2B233', fruiting: '#F28C28', production: '#D2261C' },
    accent: { purple: '#7B3FA0', sun: '#F5B800', basket: '#B23A1E' },
  },
  radius: { sm: '8px', md: '16px', lg: '24px' },
  space: { xs: '4px', sm: '8px', md: '16px', lg: '24px', xl: '32px' },
  font: {
    display: '"Anton", sans-serif', brush: '"Permanent Marker", cursive', hand: '"Caveat", cursive',
    kicker: '"Oswald", sans-serif', body: '"Atkinson Hyperlegible", "Inter", sans-serif',
  },
  fontSize: { xs: '0.875rem', sm: '1rem', md: '1.25rem', lg: '1.5rem', xl: '2rem', display: '3rem', value: '2.5rem' },
  shadow: { card: '0 6px 20px rgba(17, 17, 17, 0.08)' },
} as const;
export type Theme = typeof theme;
```

```ts
// packages/tokens/src/css.ts
import type { Theme } from './index';
const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());
function flatten(obj: Record<string, unknown>, prefix: string, out: string[]): void {
  for (const [k, v] of Object.entries(obj)) {
    const name = `${prefix}-${kebab(k)}`;
    if (typeof v === 'object' && v !== null) flatten(v as Record<string, unknown>, name, out);
    else out.push(`  ${name}: ${String(v)};`);
  }
}
export function toCssVariables(theme: Theme): string {
  const lines: string[] = [];
  flatten(theme as unknown as Record<string, unknown>, '-', lines);
  return `:root {\n${lines.join('\n')}\n}\n`;
}
```

```ts
// packages/tokens/scripts/build-css.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { theme } from '../src/index';
import { toCssVariables } from '../src/css';
mkdirSync(new URL('../dist/', import.meta.url), { recursive: true });
writeFileSync(new URL('../dist/tokens.css', import.meta.url), toCssVariables(theme));
console.log('tokens.css écrit');
```

- [ ] **Step 4 : Lancer, voir passer ; générer le CSS**

Run : `pnpm --filter @capi/tokens test; pnpm --filter @capi/tokens build`
Expected : PASS ; `packages/tokens/dist/tokens.css` existe et commence par `:root {`. Ajouter `packages/tokens/dist/` à `.gitignore` ? **Non** : le CSS généré est petit et relu en diff ; on le commite.

- [ ] **Step 5 : Commit**

```powershell
git add packages/tokens
git commit -m "Tokens : objet theme (couleurs, espacements, polices) et génération des variables CSS"
```

---

### Task 3 : `packages/content` — schémas Zod et contenu de la tranche

**Files:**
- Create: `packages/content/schemas/common.ts`, `schemas/enums.ts`, `schemas/crop.ts`, `schemas/variety.ts`, `schemas/page.ts`, `schemas/path.ts`, `schemas/glossary.ts`, `schemas/images.ts`, `schemas/index.ts`
- Create: `packages/content/crops/chili.json`, `varieties/carolina-reaper.json`, `paths/commencer.json`, `pages/le-cycle-de-vie-du-piment.json` (+ 4 autres pages `planned` du parcours), `glossary/scoville.json`, `images.json`
- Create: `packages/content/src/index.ts`, `src/index-light.ts`, `test/content.test.ts`, `__fixtures__/invalid-variety.json`

**Interfaces:**
- Produces : `localizedText` (Zod) et `type LocalizedText = { fr: string; en?: string; de?: string; es?: string; it?: string }` ; `varietySchema`, `pageSchema`, `pathSchema`, `glossarySchema`, `cropSchema`, `imagesManifestSchema` ; `type Variety = z.infer<typeof varietySchema>` ; `loadContent(): Content` où `Content = { crops: Crop[]; varieties: Variety[]; pages: Page[]; paths: Path[]; glossary: GlossaryTerm[]; images: ImageEntry[] }` ; `getVariety(id: string): Variety | undefined` ; `pick(text: LocalizedText, lang: Lang): string` (repli `fr`) ; `buildVarietyIndex(varieties: Variety[]): VarietyIndexEntry[]` où `VarietyIndexEntry = { id, crop, name: LocalizedText, species, heightCm: [number, number], maturationDays: [number, number], scores: Record<string, number>, access, level }`.

- [ ] **Step 1 : Test de validation (fixture invalide refusée, fiche réelle acceptée)**

```ts
// packages/content/test/content.test.ts
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { varietySchema } from '../schemas/variety';
import { loadContent, getVariety, pick } from '../src/index';
import { buildVarietyIndex } from '../src/index-light';

describe('contenu', () => {
  it('refuse une fiche sans fr ni id', () => {
    const invalid = JSON.parse(readFileSync(new URL('../__fixtures__/invalid-variety.json', import.meta.url), 'utf8'));
    const r = varietySchema.safeParse(invalid);
    expect(r.success).toBe(false);
    const paths = r.success ? [] : r.error.issues.map((i) => i.path.join('.'));
    expect(paths).toContain('name.fr');
  });
  it('charge le contenu de la tranche', () => {
    const c = loadContent();
    expect(c.crops.map((x) => x.id)).toEqual(['chili']);
    expect(getVariety('carolina-reaper')?.crop).toBe('chili');
    expect(c.paths[0]?.id).toBe('commencer');
    expect(c.paths[0]?.pages.every((id) => c.pages.some((p) => p.id === id))).toBe(true);
  });
  it('retombe sur fr', () => {
    expect(pick({ fr: 'Piment', en: 'Pepper' }, 'de')).toBe('Piment');
    expect(pick({ fr: 'Piment', en: 'Pepper' }, 'en')).toBe('Pepper');
  });
  it('construit un index léger sans les textes longs', () => {
    const idx = buildVarietyIndex(loadContent().varieties);
    expect(idx[0]).toMatchObject({ id: 'carolina-reaper', crop: 'chili', heightCm: [60, 100] });
    expect(JSON.stringify(idx[0])).not.toContain('tagline');
  });
});
```

`__fixtures__/invalid-variety.json` : `{ "crop": "chili", "name": { "en": "No French" } }`.

- [ ] **Step 2 : Lancer, voir échouer**

Run : `pnpm --filter @capi/content test`
Expected : FAIL (modules absents).

- [ ] **Step 3 : Schémas communs et énumérations**

```ts
// packages/content/schemas/common.ts
import { z } from 'zod';
export const LANGS = ['fr', 'en', 'de', 'es', 'it'] as const;
export type Lang = (typeof LANGS)[number];
export const localizedText = z.object({ fr: z.string().min(1), en: z.string().optional(), de: z.string().optional(), es: z.string().optional(), it: z.string().optional() });
export type LocalizedText = z.infer<typeof localizedText>;
export const id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'identifiant en kebab-case');
export const score = z.number().min(1).max(5).refine((v) => Number.isInteger(v * 2), 'pas de 0,5');
export const range = z.tuple([z.number(), z.number()]).refine(([a, b]) => a <= b, 'min ≤ max');
export const grade = z.enum(['A', 'B', 'C', 'D', 'E']);
export const access = z.enum(['free', 'premium']);
export const level = z.union([z.literal(1), z.literal(2), z.literal(3)]);
export const crop = z.literal('chili');   // élargi quand une seconde culture arrive (spec § 4.6)
```

```ts
// packages/content/schemas/enums.ts
import { z } from 'zod';
export const levelTag = z.enum(['low', 'medium', 'high']);
export const lightLevel = z.enum(['low', 'medium', 'high', 'veryHigh']);
export const frostLevel = z.enum(['none', 'light', 'moderate', 'hardy']);
export const habitTag = z.enum(['upright', 'bushy', 'spreading', 'compact', 'trailing']);
export const maturationFrom = z.enum(['sowing', 'transplant']);
export const species = z.enum(['annuum', 'baccatum', 'chinense', 'frutescens', 'pubescens', 'other']);
```

- [ ] **Step 4 : Schéma de la variété (sous-ensemble suffisant pour la tranche ; les autres champs restent optionnels)**

```ts
// packages/content/schemas/variety.ts
import { z } from 'zod';
import { access, crop, grade, id, level, localizedText, range, score } from './common';
import { frostLevel, habitTag, levelTag, lightLevel, maturationFrom, species } from './enums';

const scoreBlock = z.object({ score, label: localizedText, why: localizedText.optional(), grade: grade.optional(), caveat: localizedText.nullable().optional(), estimated: z.boolean().optional() });
const textTags = z.object({ text: localizedText, tags: z.array(z.string()).optional() });

export const varietySchema = z.object({
  id, crop, kind: z.enum(['variety', 'infoOnly']).default('variety'), access: access.default('free'), level: level.optional(),
  name: localizedText, subtitle: localizedText, tagline: localizedText.optional(),
  images: z.object({ hero: z.string(), plant: z.string(), fruit: z.string(), fruitCut: z.string(), flower: z.string(), potScale: z.string().nullable().optional(), seedling: z.string().nullable().optional() }),
  annotations: z.array(z.object({ image: z.string(), text: localizedText })).default([]),
  highlights: z.array(z.object({ icon: z.string(), text: localizedText, value: z.string().optional() })).min(1).max(2),
  aliases: z.array(z.string()).default([]),
  related: z.array(id).max(4).default([]),
  scores: z.object({ taste: scoreBlock, heat: scoreBlock, earliness: scoreBlock, ease: scoreBlock, productivity: scoreBlock, smallContainer: scoreBlock, pruning: scoreBlock.optional() }),
  plant: z.object({ heightCm: z.object({ range, note: localizedText.optional() }), widthCm: z.object({ range }).optional(), habit: z.object({ text: localizedText, tag: habitTag }), decorative: z.object({ score, label: localizedText }).optional() }),
  fruit: z.object({ color: textTags.extend({ sequence: z.array(z.string()).optional() }), sizeCm: z.object({ text: localizedText, range }), shape: textTags }),
  taste: z.object({ aromas: textTags, sensation: z.object({ text: localizedText }), uses: textTags }),
  traits: z.object({
    lightNeed: z.object({ level: lightLevel, ppfdMin: z.number().optional(), why: localizedText.optional() }),
    coldTolerance: z.object({ level: levelTag, minNightC: z.number().optional(), why: localizedText.optional() }),
    frostTolerance: z.object({ level: frostLevel, minC: z.number().optional() }).optional(),
    heatTolerance: z.object({ level: levelTag, maxDayC: z.number().optional() }),
    shortSeason: z.object({ level: levelTag }),
    maturationDays: z.object({ range, from: maturationFrom }),
    rootVolume: z.object({ level: levelTag }),
    potMinL: z.object({ value: z.number().positive() }),
    potRecommendedL: z.object({ range }),
    pruningTolerance: z.object({ level: levelTag, note: localizedText.optional() }),
    droughtTolerance: z.object({ level: levelTag }).optional(),
    lateSeason: z.object({ level: levelTag }).optional(),
    perennial: z.object({ value: z.boolean() }),
  }),
  estimated: z.array(z.string()).default([]),
  strengths: z.array(z.object({ icon: z.string(), text: localizedText })).default([]),
  weaknesses: z.array(z.object({ icon: z.string(), text: localizedText })).default([]),
  tips: z.array(z.object({ icon: z.string(), text: localizedText })).min(3).max(5),
  identity: z.object({ origin: localizedText, breeder: localizedText.optional(), highlight: localizedText.optional(), species,
    selectedAt: z.object({ breederId: z.string().optional(), place: localizedText.optional(), refCity: z.string().optional(), zone: z.number().int().min(1).max(14).optional(), environment: z.enum(['field', 'tunnel', 'greenhouse', 'indoor', 'mixed', 'unknown']).default('unknown') }).optional() }),
  summary: localizedText, closing: localizedText.optional(),
  sources: z.array(z.object({ title: z.string(), url: z.string().url(), supports: z.array(z.string()).default([]) })).min(1),
});
export type Variety = z.infer<typeof varietySchema>;
```

(Le bloc `market`, `evidence`, `forms` et les autres champs de la structure v3 sont ajoutés par le chantier 1 du TODO, chacun avec son test ; le schéma refuse aujourd'hui les clés inconnues ? **Non** : `z.object` ignore les clés inconnues par défaut, ce qui laisse la fiche réelle porter plus que le schéma ne valide. Le validateur signale les clés inconnues en avertissement, pas en erreur — tâche 4.)

- [ ] **Step 5 : Schémas page, parcours, glossaire, culture, images**

```ts
// packages/content/schemas/page.ts
import { z } from 'zod';
import { access, crop, id, level, localizedText } from './common';
export const pageSchema = z.object({
  id, crop: crop.optional(), domain: z.string(), title: localizedText, level, scope: z.enum(['universel', 'piment']).default('universel'),
  access: access.default('free'), status: z.enum(['planned', 'draft', 'published']).default('planned'),
  summary: localizedText, body: z.array(z.object({ kind: z.enum(['keyPoints', 'infoRow', 'stepFlow', 'doDont', 'callout', 'text']), items: z.array(localizedText).optional(), text: localizedText.optional() })).default([]),
  related: z.array(id).default([]), tags: z.array(z.string()).default([]),
});
export type Page = z.infer<typeof pageSchema>;
```

```ts
// packages/content/schemas/path.ts
import { z } from 'zod';
import { id, localizedText } from './common';
export const pathSchema = z.object({ id, title: localizedText, intro: localizedText, kind: z.enum(['curated', 'contextual']).default('curated'), pages: z.array(id).min(1) });
export type Path = z.infer<typeof pathSchema>;
```

```ts
// packages/content/schemas/glossary.ts
import { z } from 'zod';
import { id, localizedText } from './common';
export const glossarySchema = z.object({ id, term: localizedText, definition: localizedText, related: z.array(id).default([]) });
export type GlossaryTerm = z.infer<typeof glossarySchema>;
```

```ts
// packages/content/schemas/crop.ts
import { z } from 'zod';
import { localizedText } from './common';
export const cropSchema = z.object({
  id: z.literal('chili'), name: localizedText,
  scoreAxes: z.array(z.object({ key: z.string(), label: localizedText, icon: z.string(), screen: z.enum(['plant', 'culture']) })).min(1),
  filters: z.array(z.object({ key: z.string(), label: localizedText })).default([]),
});
export type Crop = z.infer<typeof cropSchema>;
```

```ts
// packages/content/schemas/images.ts
import { z } from 'zod';
export const imageEntrySchema = z.object({
  path: z.string(), alt: z.object({ fr: z.string(), en: z.string().optional() }),
  license: z.enum(['CC0', 'CC-BY-4.0', 'CC-BY-SA-4.0', 'CC-BY-3.0', 'CC-BY-SA-3.0', 'public-domain', 'generated']),
  author: z.string(), sourceUrl: z.string().url().optional(), prompt: z.string().optional(), width: z.number().int(), height: z.number().int(),
}).refine((e) => e.license !== 'generated' || !!e.prompt, 'une image générée porte son prompt')
  .refine((e) => e.license === 'generated' || !!e.sourceUrl, 'une image libre porte son URL');
export const imagesManifestSchema = z.array(imageEntrySchema);
export type ImageEntry = z.infer<typeof imageEntrySchema>;
```

`schemas/index.ts` ré-exporte tout.

- [ ] **Step 6 : Contenu de la tranche**

`crops/chili.json` :

```json
{
  "id": "chili", "name": { "fr": "Piments", "en": "Chili peppers" },
  "scoreAxes": [
    { "key": "taste", "label": { "fr": "Goût", "en": "Taste" }, "icon": "taste", "screen": "plant" },
    { "key": "heat", "label": { "fr": "Force", "en": "Heat" }, "icon": "flame", "screen": "plant" },
    { "key": "earliness", "label": { "fr": "Précocité", "en": "Earliness" }, "icon": "clock", "screen": "culture" },
    { "key": "ease", "label": { "fr": "Facilité", "en": "Ease" }, "icon": "leaf", "screen": "culture" },
    { "key": "productivity", "label": { "fr": "Productivité", "en": "Yield" }, "icon": "basket", "screen": "culture" },
    { "key": "smallContainer", "label": { "fr": "Petit pot", "en": "Small pot" }, "icon": "pot", "screen": "culture" }
  ]
}
```

`varieties/carolina-reaper.json` : reprendre le modèle de `variety-card-structure.md` § 4 (les blocs cités à la tâche 3, étape 4, avec les valeurs de la structure : hauteur 60-100, `maturationDays` [100, 120] `transplant`, `potMinL` 5, `tips` : « Démarre tôt, en février » remplacé par « Démarre tôt, huit semaines avant la plantation » — *jamais un nom de mois pour dire quand*), `identity.selectedAt` = `{ "breederId": "puckerbutt", "refCity": "Rock Hill", "zone": 2, "environment": "mixed" }`, `sources` = les entrées de `sources/guide/varietes/carolina-reaper/sources.md`, `images` = cinq chemins `carolina-reaper/{hero,plant,fruit,fruit-cut,flower}.webp`.

`images.json` : cinq entrées Wikimedia Commons pour ces chemins, chacune avec `license`, `author`, `sourceUrl`, `alt.fr`, dimensions ; les fichiers eux-mêmes vont dans `apps/web/public/images/varieties/carolina-reaper/` (tâche 6) après vérification de la licence page par page.

`paths/commencer.json` :

```json
{ "id": "commencer", "title": { "fr": "Commencer", "en": "Getting started" },
  "intro": { "fr": "Cinq pages pour réussir un premier piment." },
  "pages": ["le-cycle-de-vie-du-piment", "choisir-sa-premiere-variete", "semer-au-chaud", "planter-quand-le-sol-est-pret", "la-routine-que-regarder-chaque-jour"] }
```

Cinq fichiers `pages/<id>.json` avec `status: "planned"`, `domain`, `title`, `level`, `summary` repris de `docs/content/guide-plan-pages.json` (copier le champ `summary` de la page correspondante ; identifiants = `slug`).

`glossary/scoville.json` : `{ "id": "scoville", "term": { "fr": "Scoville (SHU)" }, "definition": { "fr": "Unité qui mesure le piquant d'un piment. 0 pour le poivron, 1 à 2 millions pour les plus forts." }, "related": ["carolina-reaper"] }`.

- [ ] **Step 7 : Chargeur et index léger**

```ts
// packages/content/src/index.ts
import { readdirSync, readFileSync } from 'node:fs';
import { z } from 'zod';
import type { Lang, LocalizedText } from '../schemas/common';
import { cropSchema, type Crop } from '../schemas/crop';
import { varietySchema, type Variety } from '../schemas/variety';
import { pageSchema, type Page } from '../schemas/page';
import { pathSchema, type Path } from '../schemas/path';
import { glossarySchema, type GlossaryTerm } from '../schemas/glossary';
import { imagesManifestSchema, type ImageEntry } from '../schemas/images';

const root = new URL('../', import.meta.url);
function loadDir<T>(dir: string, schema: z.ZodType<T>): T[] {
  const url = new URL(`${dir}/`, root);
  return readdirSync(url).filter((f) => f.endsWith('.json')).sort().map((f) => {
    const raw = JSON.parse(readFileSync(new URL(f, url), 'utf8'));
    const r = schema.safeParse(raw);
    if (!r.success) throw new Error(`${dir}/${f} : ${r.error.issues.map((i) => `${i.path.join('.')} — ${i.message}`).join(' ; ')}`);
    return r.data;
  });
}
export type Content = { crops: Crop[]; varieties: Variety[]; pages: Page[]; paths: Path[]; glossary: GlossaryTerm[]; images: ImageEntry[] };
let cache: Content | undefined;
export function loadContent(): Content {
  if (cache) return cache;
  const content: Content = {
    crops: loadDir('crops', cropSchema), varieties: loadDir('varieties', varietySchema), pages: loadDir('pages', pageSchema),
    paths: loadDir('paths', pathSchema), glossary: loadDir('glossary', glossarySchema),
    images: imagesManifestSchema.parse(JSON.parse(readFileSync(new URL('images.json', root), 'utf8'))),
  };
  cache = content; return content;
}
export const getVariety = (id: string): Variety | undefined => loadContent().varieties.find((v) => v.id === id);
export const pick = (text: LocalizedText, lang: Lang): string => text[lang] ?? text.fr;
export type { Lang, LocalizedText, Variety, Page, Path, GlossaryTerm, Crop, ImageEntry };
export { LANGS } from '../schemas/common';
```

```ts
// packages/content/src/index-light.ts
import type { Variety } from '../schemas/variety';
import type { LocalizedText } from '../schemas/common';
export type VarietyIndexEntry = { id: string; crop: string; name: LocalizedText; species: string; heightCm: [number, number]; maturationDays: [number, number]; scores: Record<string, number>; access: string; level?: number };
export function buildVarietyIndex(varieties: Variety[]): VarietyIndexEntry[] {
  return varieties.map((v) => ({
    id: v.id, crop: v.crop, name: v.name, species: v.identity.species,
    heightCm: v.plant.heightCm.range, maturationDays: v.traits.maturationDays.range,
    scores: Object.fromEntries(Object.entries(v.scores).flatMap(([k, s]) => (s ? [[k, s.score]] : []))),
    access: v.access, ...(v.level !== undefined ? { level: v.level } : {}),
  }));
}
```

- [ ] **Step 8 : Lancer les tests, puis le typecheck**

Run : `pnpm --filter @capi/content test; pnpm --filter @capi/content typecheck`
Expected : PASS × 4 ; typecheck 0.

- [ ] **Step 9 : Commit**

```powershell
git add packages/content
git commit -m "Contenu : schémas Zod (variété, page, parcours, glossaire, culture, images), chargeur validé, index léger, Carolina Reaper et parcours Commencer"
```

---

### Task 4 : `tools/validate-content` — références croisées, images, licences

**Files:**
- Create: `tools/validate-content/src/validate.ts`, `src/cli.ts`, `test/validate.test.ts`, `vitest.config.ts`

**Interfaces:**
- Consumes : `loadContent()` de `@capi/content`.
- Produces : `validateContent(content: Content, opts: { imageExists: (path: string) => boolean }): { errors: string[]; warnings: string[] }` ; commande `pnpm validate:content` qui sort en 1 si `errors.length > 0`.

- [ ] **Step 1 : Test**

```ts
// tools/validate-content/test/validate.test.ts
import { describe, expect, it } from 'vitest';
import { loadContent } from '@capi/content';
import { validateContent } from '../src/validate';

const ok = { imageExists: () => true };
describe('validateContent', () => {
  it('accepte le contenu de la tranche', () => {
    expect(validateContent(loadContent(), ok).errors).toEqual([]);
  });
  it('signale une page de parcours inexistante', () => {
    const c = loadContent();
    const broken = { ...c, paths: [{ ...c.paths[0]!, pages: ['page-qui-n-existe-pas'] }] };
    expect(validateContent(broken, ok).errors.join('\n')).toMatch(/commencer.*page-qui-n-existe-pas/);
  });
  it('signale une image sans entrée de manifeste ou sans fichier', () => {
    const c = loadContent();
    const noManifest = { ...c, images: [] };
    expect(validateContent(noManifest, ok).errors.join('\n')).toMatch(/carolina-reaper\/hero\.webp.*manifeste/);
    expect(validateContent(c, { imageExists: () => false }).errors.join('\n')).toMatch(/fichier/);
  });
  it('signale un related vers une fiche absente en avertissement, pas en erreur', () => {
    const c = loadContent();
    const r = validateContent(c, ok);
    expect(r.warnings.some((w) => w.includes('related'))).toBe(true);   // 7-pot-primo n'a pas de fiche dans la tranche
    expect(r.errors).toEqual([]);
  });
});
```

- [ ] **Step 2 : Lancer, voir échouer** — Run : `pnpm --filter @capi/validate-content test` — Expected : FAIL.

- [ ] **Step 3 : Implémenter**

```ts
// tools/validate-content/src/validate.ts
import type { Content } from '@capi/content';
export function validateContent(c: Content, opts: { imageExists: (path: string) => boolean }): { errors: string[]; warnings: string[] } {
  const errors: string[] = []; const warnings: string[] = [];
  const pageIds = new Set(c.pages.map((p) => p.id)); const varietyIds = new Set(c.varieties.map((v) => v.id));
  const manifest = new Map(c.images.map((i) => [i.path, i]));
  for (const p of c.paths) for (const id of p.pages) if (!pageIds.has(id)) errors.push(`parcours ${p.id} : page ${id} introuvable`);
  for (const v of c.varieties) {
    if (!c.crops.some((cr) => cr.id === v.crop)) errors.push(`variété ${v.id} : culture ${v.crop} inconnue`);
    for (const r of v.related) if (!varietyIds.has(r)) warnings.push(`variété ${v.id} : related ${r} sans fiche (accepté tant que le catalogue est incomplet)`);
    for (const [slot, path] of Object.entries(v.images)) {
      if (!path) continue;
      if (!manifest.has(path)) errors.push(`variété ${v.id} : image ${slot} ${path} sans entrée de manifeste`);
      else if (!opts.imageExists(path)) errors.push(`variété ${v.id} : image ${path} sans fichier`);
    }
  }
  for (const g of c.glossary) for (const r of g.related) if (!varietyIds.has(r) && !pageIds.has(r)) warnings.push(`glossaire ${g.id} : related ${r} inconnu`);
  return { errors, warnings };
}
```

```ts
// tools/validate-content/src/cli.ts
import { existsSync } from 'node:fs';
import { loadContent } from '@capi/content';
import { validateContent } from './validate';
const imagesRoot = new URL('../../../apps/web/public/images/varieties/', import.meta.url);
const { errors, warnings } = validateContent(loadContent(), { imageExists: (p) => existsSync(new URL(p, imagesRoot)) });
for (const w of warnings) console.warn('avertissement :', w);
for (const e of errors) console.error('erreur :', e);
console.log(`${errors.length} erreur(s), ${warnings.length} avertissement(s)`);
process.exit(errors.length ? 1 : 0);
```

- [ ] **Step 4 : Lancer** — Run : `pnpm --filter @capi/validate-content test; pnpm validate:content` — Expected : tests PASS ; la commande sort en **1** tant que les images ne sont pas dans `apps/web/public` (tâche 6 les ajoute) — noter ce résultat, ne pas le masquer.

- [ ] **Step 5 : Commit** — `git add tools/validate-content; git commit -m "Validateur de contenu : références croisées, manifeste d'images, fichiers présents"`

---

### Task 5 : `tools/refs` — premier pipeline migré (villes de référence)

**Files:**
- Create: `tools/refs/src/climate/classify.ts` (copie typée de `scripts/climate-city-classify.mjs` : fonction `classify(city, monthly)` uniquement, sans réseau), `src/climate/build.ts`, `src/build.ts`, `test/classify.test.ts`, `vitest.config.ts`
- Create: `packages/content/refs/climate/cities.json` (généré : index léger des 1 150 villes — `name, country, lat, alt, zone, cases, modifiers, tnWarm, tnCold, gdd, frostFreeDays?`), `packages/content/refs/climate/fr.json` et `de.json` (copies de `docs/content/climate-normals-{fr,de}.json`)
- Create: `packages/content/schemas/refs.ts` (`referenceCitySchema`, `climateNormalsSchema`)

**Interfaces:**
- Produces : `pnpm build:refs` régénère `packages/content/refs/climate/cities.json` depuis `docs/content/climate-reference-cities.csv` et échoue (code 1) si la sortie diffère du fichier commité (`--check` en CI) ; `classify(input: { lat: number; alt: number }, d: { tn: number[]; tx: number[]; tm: number[]; pr: (number | null)[] })` retourne `{ E, H, zone, mods, gdd, tnWarm, tnCold, … }` — même contrat que le script d'origine.

- [ ] **Step 1 : Test de la classification sur deux villes connues**

```ts
// tools/refs/test/classify.test.ts
import { describe, expect, it } from 'vitest';
import { classify } from '../src/climate/classify';
const nice = { tn: [5.8, 6.2, 8.1, 10.5, 14.1, 17.7, 20.5, 21.1, 17.9, 14.2, 9.9, 6.7], tx: [13.3, 13.6, 15.5, 17.6, 21.1, 24.8, 27.6, 27.9, 24.8, 21.0, 16.8, 14.0], tm: [9.5, 9.9, 11.8, 14.1, 17.6, 21.3, 24.1, 24.5, 21.4, 17.6, 13.4, 10.4], pr: [69, 45, 39, 69, 45, 34, 12, 18, 73, 133, 104, 92] };
const rovaniemi = { tn: [-15, -14.5, -10, -4, 2, 8, 11, 9.5, 4.5, -1, -7, -12], tx: [-7, -6, -1, 4, 11, 17, 20, 17, 11, 3, -3, -6], tm: [-11, -10, -5.5, 0, 6.5, 12.5, 15.5, 13, 7.5, 1, -5, -9], pr: [40, 33, 32, 32, 40, 55, 70, 65, 50, 55, 50, 45] };
describe('classify', () => {
  it('range Nice en E1 × H0, zone 1', () => { expect(classify({ lat: 43.7, alt: 10 }, nice)).toMatchObject({ E: 'E1', H: 'H0', zone: 1 }); });
  it('range Rovaniemi en E4 × H2, zone 9, jours longs', () => { const r = classify({ lat: 66.5, alt: 100 }, rovaniemi); expect(r).toMatchObject({ E: 'E4', H: 'H2', zone: 9 }); expect(r.mods).toContain('jours longs'); });
});
```

- [ ] **Step 2 : Lancer, voir échouer** — Run : `pnpm --filter @capi/refs test` — Expected : FAIL.

- [ ] **Step 3 : Porter `classify`** — Copier la fonction `classify` de `scripts/climate-city-classify.mjs` dans `tools/refs/src/climate/classify.ts` en TypeScript (types `City = { lat: number; alt: number }`, `Monthly = { tn: number[]; tx: number[]; tm: number[]; pr: (number | null)[] }`), sans la partie réseau ni les `console.log` ; exporter aussi `MON` et `DAYS`.

- [ ] **Step 4 : Générateur de `cities.json` avec `--check`**

```ts
// tools/refs/src/climate/build.ts
import { readFileSync, writeFileSync } from 'node:fs';
const CSV = new URL('../../../../docs/content/climate-reference-cities.csv', import.meta.url);
const OUT = new URL('../../../../packages/content/refs/climate/cities.json', import.meta.url);
function split(line: string): string[] { const f: string[] = []; let cur = ''; let q = false; for (const ch of line) { if (ch === '"') q = !q; else if (ch === ';' && !q) { f.push(cur); cur = ''; } else cur += ch; } f.push(cur); return f; }
export function buildCities(): string {
  const lines = readFileSync(CSV, 'utf8').split('\n').filter(Boolean); const head = split(lines[0]!);
  const ix = (k: string) => head.indexOf(k);
  const rows = lines.slice(1).map(split).map((f) => ({
    name: f[ix('ville')], country: f[ix('pays')], zone: f[ix('zone_capi_groupe_initial')],
    lat: Number(f[ix('latitude_N')]) || null, alt: Number(f[ix('altitude_m')]) || null,
    tnWarm: Number(f[ix('tn_mois_chaud_C')]) || null, tnCold: Number(f[ix('tmin_moyen_mois_froid_C')]) || null,
    gdd: Number(f[ix('gdd_base10_ete_12moyennes')]) || null, gddDaily: Number(f[ix('gdd_base10_ete_quotidien')]) || null,
    frostFreeDays: Number(f[ix('jours_sans_gel_mesures')]) || null, cases: f[ix('cases')], modifiers: f[ix('modificateurs')]?.split(', ').filter(Boolean) ?? [],
    hemisphere: f[ix('hemisphere')],
  }));
  return JSON.stringify(rows, null, 1) + '\n';
}
export function run(check: boolean): number {
  const next = buildCities();
  if (check) { const current = readFileSync(OUT, 'utf8'); if (current !== next) { console.error('refs/climate/cities.json diffère du CSV : lancer pnpm build:refs'); return 1; } console.log('cities.json à jour'); return 0; }
  writeFileSync(OUT, next); console.log('cities.json écrit'); return 0;
}
```

```ts
// tools/refs/src/build.ts
import { run } from './climate/build';
process.exit(run(process.argv.includes('--check')));
```

`tools/refs/package.json` scripts : `"build": "tsx src/build.ts"`, `"check": "tsx src/build.ts --check"` ; à la racine `"build:refs": "pnpm --filter @capi/refs run check"` (la CI vérifie ; on régénère à la main avec `pnpm --filter @capi/refs run build`).

- [ ] **Step 5 : Générer, tester, vérifier** — Run : `pnpm --filter @capi/refs run build; pnpm --filter @capi/refs test; pnpm build:refs` — Expected : `cities.json` écrit (1 150 entrées), tests PASS, check 0. Copier `docs/content/climate-normals-fr.json` et `-de.json` dans `packages/content/refs/climate/` (les scripts Météo-France et DWD restent dans `scripts/` jusqu'au chantier 5, étape 7 : ils dépendent du réseau et de gros fichiers).

- [ ] **Step 6 : Commit** — `git add tools/refs packages/content/refs packages/content/schemas/refs.ts package.json; git commit -m "tools/refs : classification climatique portée en TypeScript et testée ; refs/climate/cities.json généré depuis le CSV et vérifié en CI"`

---

### Task 6 : `apps/web` — Astro, collections de contenu, fiche variété statique

**Files:**
- Create: `apps/web/package.json`, `astro.config.mjs`, `tsconfig.json`, `src/content.config.ts`, `src/i18n/ui.ts`, `src/layouts/Base.astro`, `src/styles/global.css`, `src/pages/index.astro`, `src/pages/[lang]/index.astro`, `src/pages/[lang]/varietes/[id].astro`, `public/fonts/*`, `public/images/varieties/carolina-reaper/*.webp`
- Create: `src/ui/astro/{Card,Text,PageHeader,BrushBanner,InfoRow,RatingRow,TintedPanel,KeyPoints,Annotation}.astro`, `src/ui/react/RatingRow.tsx`, `src/ui/react/RatingRow.test.tsx`, `apps/web/vitest.config.ts`

**Interfaces:**
- Consumes : `varietySchema`, `pageSchema`, `pathSchema`, `glossarySchema`, `cropSchema` de `@capi/content/schemas` ; `pick`, `LANGS` ; `@capi/tokens/tokens.css`.
- Produces : routes `/fr/varietes/carolina-reaper` et `/en/varietes/carolina-reaper` ; composants `RatingRow` (Astro et React) avec props `{ label: string; value: number; icon: string; max?: number }` ; layout `Base.astro` avec props `{ lang: Lang; title: string; description: string }`.

- [ ] **Step 1 : Créer l'app Astro**

Run : `pnpm create astro@latest apps/web -- --template minimal --typescript strict --no-install --no-git; cd apps/web; pnpm add astro @astrojs/react @astrojs/sitemap react react-dom; pnpm add -D @types/react @types/react-dom @testing-library/react @testing-library/jest-dom jsdom vitest`
Expected : `apps/web` existe, `pnpm --filter web dev` démarre (nom du paquet : `"name": "web"`).

- [ ] **Step 2 : `astro.config.mjs` avec i18n natif, React, sitemap**

```js
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: 'https://capi.example',            // remplacé par le domaine quand il existe
  output: 'static',
  integrations: [react(), sitemap({ i18n: { defaultLocale: 'fr', locales: { fr: 'fr-FR', en: 'en-GB' } } })],
  i18n: { defaultLocale: 'fr', locales: ['fr', 'en'], routing: { prefixDefaultLocale: true }, fallback: { en: 'fr' } },
});
```

- [ ] **Step 3 : Collections de contenu sur nos schémas Zod**

```ts
// apps/web/src/content.config.ts
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { varietySchema, pageSchema, pathSchema, glossarySchema, cropSchema } from '@capi/content/schemas';
const base = '../../packages/content';
export const collections = {
  varieties: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/varieties` }), schema: varietySchema }),
  pages: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/pages` }), schema: pageSchema }),
  paths: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/paths` }), schema: pathSchema }),
  glossary: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/glossary` }), schema: glossarySchema }),
  crops: defineCollection({ loader: glob({ pattern: '*.json', base: `${base}/crops` }), schema: cropSchema }),
};
```

(`packages/content/schemas/index.ts` doit être exporté par `package.json` : `"./schemas": "./schemas/index.ts"`.)

- [ ] **Step 4 : Libellés d'interface des pages statiques**

```ts
// apps/web/src/i18n/ui.ts
import type { Lang } from '@capi/content';
export const ui = {
  fr: { siteName: 'Capi', varieties: 'Variétés', guide: 'Guide', scoresPlant: 'Le piment', scoresCulture: 'La culture', plant: 'La plante', fruit: 'Les fruits', taste: 'Goût et arômes', tips: 'Conseils', strengths: 'Points forts', weaknesses: 'Points faibles', height: 'Hauteur', days: 'Jours avant fruits', pot: 'Pot minimum', app: 'Mon jardin', outOf: '/5' },
  en: { siteName: 'Capi', varieties: 'Varieties', guide: 'Guide', scoresPlant: 'The pepper', scoresCulture: 'Growing', plant: 'The plant', fruit: 'Fruits', taste: 'Taste and aromas', tips: 'Tips', strengths: 'Strengths', weaknesses: 'Weaknesses', height: 'Height', days: 'Days to fruit', pot: 'Minimum pot', app: 'My garden', outOf: '/5' },
} as const satisfies Record<'fr' | 'en', Record<string, string>>;
export const t = (lang: Lang) => (key: keyof (typeof ui)['fr']): string => (ui as Record<string, Record<string, string>>)[lang]?.[key] ?? ui.fr[key];
```

- [ ] **Step 5 : Test du composant React `RatingRow`**

```tsx
// apps/web/src/ui/react/RatingRow.test.tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RatingRow } from './RatingRow';
describe('RatingRow', () => {
  it('affiche le libellé, la valeur sur 5 et cinq icônes dont les pleines', () => {
    render(<RatingRow label="Goût" value={4} icon="taste" outOf="/5" />);
    expect(screen.getByText('Goût')).toBeTruthy();
    expect(screen.getByText('4/5')).toBeTruthy();
    expect(screen.getAllByTestId('rating-icon')).toHaveLength(5);
    expect(screen.getAllByTestId('rating-icon').filter((el) => el.dataset.on === 'true')).toHaveLength(4);
  });
  it('accepte un demi-point', () => {
    render(<RatingRow label="Facilité" value={3.5} icon="leaf" outOf="/5" />);
    expect(screen.getByText('3,5/5')).toBeTruthy();
  });
});
```

`apps/web/vitest.config.ts` : `environment: 'jsdom'`, `include: ['src/**/*.test.{ts,tsx}']`, plugin React (`@vitejs/plugin-react`), `setupFiles: ['./src/test-setup.ts']` (`import '@testing-library/jest-dom/vitest'`).

- [ ] **Step 6 : Lancer, voir échouer** — Run : `pnpm --filter web test` — Expected : FAIL.

- [ ] **Step 7 : Implémenter `RatingRow` (React) et sa jumelle Astro**

```tsx
// apps/web/src/ui/react/RatingRow.tsx
import type { CSSProperties } from 'react';
export type RatingRowProps = { label: string; value: number; icon: string; outOf: string; max?: number };
export function RatingRow({ label, value, icon, outOf, max = 5 }: RatingRowProps) {
  const shown = Number.isInteger(value) ? String(value) : value.toFixed(1).replace('.', ',');
  return (
    <div className="rating-row" role="group" aria-label={`${label} ${shown}${outOf}`}>
      <span className="rating-row__icon" aria-hidden="true" data-icon={icon} />
      <span className="rating-row__label">{label}</span>
      <span className="rating-row__icons" aria-hidden="true">
        {Array.from({ length: max }, (_, i) => (
          <span key={i} data-testid="rating-icon" data-on={i + 1 <= Math.round(value) ? 'true' : 'false'} className="rating-row__dot" style={{ '--dot-fill': i + 1 <= Math.round(value) ? 'var(--color-accent-sun)' : 'var(--color-icon-off)' } as CSSProperties} />
        ))}
      </span>
      <span className="rating-row__value">{shown}{outOf}</span>
    </div>
  );
}
```

`src/ui/astro/RatingRow.astro` : même balisage en Astro (`const { label, value, icon, outOf, max = 5 } = Astro.props;`). Styles dans `src/styles/global.css` : `.rating-row { display: grid; grid-template-columns: 2rem 1fr auto auto; align-items: center; gap: var(--space-sm); font-size: var(--font-size-lg); }`, `.rating-row__dot { width: 1.5rem; height: 1.5rem; border-radius: 50%; background: var(--dot-fill); display: inline-block; margin-right: 4px; }`, `.rating-row__value { font-family: var(--font-display); font-size: var(--font-size-value); }`.

Autres composants Astro (mêmes règles : une colonne, valeurs énormes, pas de paragraphe) :
- `Card.astro` : `<section class="card"><slot /></section>` — fond `--color-surface`, `--radius-md`, `--shadow-card`, padding `--space-md`.
- `Text.astro` : prop `variant` ∈ `display | brush | hand | kicker | title | body | muted` → classe `text-<variant>` (polices et tailles des jetons).
- `PageHeader.astro` : props `kicker`, `title`, `titleAccent` (mot en rouge brossé), `subtitle`, `image`, `imageAlt`, `annotation?`.
- `BrushBanner.astro` : prop `tone` ∈ `red | green`, slot ; fond `--color-brush-red` / `--color-leaf-green`, police `brush`.
- `InfoRow.astro` : props `icon`, `label`, `value` — PICTO + MOT-CLÉ + VALEUR sur une ligne.
- `TintedPanel.astro` : prop `tone`, `items: string[]`, `mark` ∈ `check | cross`.
- `KeyPoints.astro` : `items: { icon: string; text: string; value?: string }[]`.
- `Annotation.astro` : texte manuscrit + flèche SVG.

- [ ] **Step 8 : Layout, CSS global, polices**

`src/layouts/Base.astro` : `<html lang={lang}>`, `<head>` avec `<title>`, `<meta name="description">`, `<link rel="alternate" hreflang>` pour chaque locale (`getRelativeLocaleUrl` d'`astro:i18n`), `<link rel="manifest" href="/manifest.webmanifest">` (tâche 10), import de `@capi/tokens/tokens.css` et `../styles/global.css`, préchargement des polices. Polices locales dans `public/fonts/` : Atkinson Hyperlegible (SIL OFL) pour `body`, Anton, Permanent Marker, Caveat, Oswald (toutes OFL, téléchargées depuis Google Fonts) — `@font-face` avec `font-display: swap`. `global.css` : `body { background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--font-size-md); line-height: 1.5; max-width: 40rem; margin: 0 auto; padding: var(--space-md); }` — une colonne, jamais deux.

- [ ] **Step 9 : Page de la fiche**

```astro
---
// apps/web/src/pages/[lang]/varietes/[id].astro
import { getCollection, getEntry } from 'astro:content';
import { pick, LANGS, type Lang } from '@capi/content';
import Base from '../../../layouts/Base.astro';
import PageHeader from '../../../ui/astro/PageHeader.astro';
import Card from '../../../ui/astro/Card.astro';
import RatingRow from '../../../ui/astro/RatingRow.astro';
import InfoRow from '../../../ui/astro/InfoRow.astro';
import TintedPanel from '../../../ui/astro/TintedPanel.astro';
import KeyPoints from '../../../ui/astro/KeyPoints.astro';
import BrushBanner from '../../../ui/astro/BrushBanner.astro';
import { t } from '../../../i18n/ui';
export async function getStaticPaths() {
  const varieties = await getCollection('varieties');
  return LANGS.filter((l) => l === 'fr' || l === 'en').flatMap((lang) => varieties.map((v) => ({ params: { lang, id: v.id }, props: { variety: v.data } })));
}
const { lang } = Astro.params as { lang: Lang };
const { variety: v } = Astro.props;
const crop = (await getEntry('crops', v.crop))!.data;
const T = t(lang); const p = (x: Parameters<typeof pick>[0]) => pick(x, lang);
const axes = (screen: 'plant' | 'culture') => crop.scoreAxes.filter((a) => a.screen === screen);
const img = (path: string) => `/images/varieties/${path}`;
---
<Base lang={lang} title={p(v.name)} description={p(v.subtitle)}>
  <PageHeader kicker={`Capsicum ${v.identity.species}`} title={p(v.name)} subtitle={p(v.subtitle)} image={img(v.images.hero)} imageAlt={p(v.name)} annotation={v.annotations[0] ? p(v.annotations[0].text) : undefined} />
  {v.tagline && <p class="text-hand">{p(v.tagline)}</p>}
  <Card><BrushBanner tone="red">{T('scoresPlant')}</BrushBanner>
    {axes('plant').map((a) => { const s = v.scores[a.key as keyof typeof v.scores]; return s ? <RatingRow label={p(a.label)} value={s.score} icon={a.icon} outOf={T('outOf')} /> : null; })}
  </Card>
  <Card><BrushBanner tone="red">{T('scoresCulture')}</BrushBanner>
    {axes('culture').map((a) => { const s = v.scores[a.key as keyof typeof v.scores]; return s ? <RatingRow label={p(a.label)} value={s.score} icon={a.icon} outOf={T('outOf')} /> : null; })}
  </Card>
  <Card><BrushBanner tone="red">{T('plant')}</BrushBanner>
    <img src={img(v.images.plant)} alt={p(v.name)} loading="lazy" />
    <InfoRow icon="ruler" label={T('height')} value={`${v.plant.heightCm.range[0]}–${v.plant.heightCm.range[1]} cm`} />
    <InfoRow icon="clock" label={T('days')} value={`${v.traits.maturationDays.range[0]}–${v.traits.maturationDays.range[1]}`} />
    <InfoRow icon="pot" label={T('pot')} value={`${v.traits.potMinL.value} L`} />
  </Card>
  <Card><BrushBanner tone="red">{T('fruit')}</BrushBanner>
    <img src={img(v.images.fruit)} alt={p(v.fruit.color.text)} loading="lazy" />
    <InfoRow icon="palette" label={p(v.fruit.color.text)} value={p(v.fruit.sizeCm.text)} />
  </Card>
  <Card><BrushBanner tone="red">{T('taste')}</BrushBanner>
    <KeyPoints items={[{ icon: 'taste', text: p(v.taste.aromas.text) }, { icon: 'flame', text: p(v.taste.sensation.text) }, { icon: 'chef', text: p(v.taste.uses.text) }]} />
  </Card>
  {v.strengths.length > 0 && <TintedPanel tone="green" mark="check" items={v.strengths.map((s) => p(s.text))} />}
  {v.weaknesses.length > 0 && <TintedPanel tone="red" mark="cross" items={v.weaknesses.map((s) => p(s.text))} />}
  <Card><BrushBanner tone="green">{T('tips')}</BrushBanner><KeyPoints items={v.tips.map((x) => ({ icon: x.icon, text: p(x.text) }))} /></Card>
  <p class="text-hand">{p(v.summary)}</p>
</Base>
```

`src/pages/index.astro` redirige vers `/fr/` (`return Astro.redirect('/fr/')`) ; `src/pages/[lang]/index.astro` liste les variétés et les parcours (liens).

- [ ] **Step 10 : Images** — Télécharger les cinq images Commons listées dans `packages/content/images.json` (vérifier la licence sur la page du fichier, noter auteur et URL), convertir en WebP ≤ 1 200 px (`sharp` en script ponctuel ou `cwebp`), placer dans `apps/web/public/images/varieties/carolina-reaper/`. Afficher la pastille de licence : `PageHeader` reçoit `credit` (auteur · licence) rendu en petit sous l'image.

- [ ] **Step 11 : Build, tests, validateur** — Run : `pnpm --filter web test; pnpm --filter web build; pnpm validate:content` — Expected : tests PASS ; `apps/web/dist/fr/varietes/carolina-reaper/index.html` et `dist/en/varietes/carolina-reaper/index.html` existent ; `dist/sitemap-index.xml` existe ; validateur 0 (les fichiers d'images sont là). Ouvrir `pnpm --filter web preview` et comparer à `docs/design/reference/` (le propriétaire tranche la police sur cette capture).

- [ ] **Step 12 : Commit** — `git add apps/web packages/content/package.json; git commit -m "Web : Astro + collections de contenu sur nos schémas, i18n natif fr/en, design system (RatingRow, Card, PageHeader…), fiche Carolina Reaper statique en /fr et /en"`

---

### Task 7 : Guide statique (parcours et pages `planned`) et recherche Pagefind

**Files:**
- Create: `apps/web/src/pages/[lang]/guide/index.astro`, `src/pages/[lang]/guide/[path].astro`, `src/pages/[lang]/guide/page/[id].astro`, `src/ui/astro/StepList.astro`, `src/pages/[lang]/recherche.astro`
- Modify: `astro.config.mjs` (intégration `astro-pagefind`), `apps/web/package.json` (`astro-pagefind`, `pagefind`)

**Interfaces:**
- Produces : `/fr/guide` (liste des parcours), `/fr/guide/commencer` (pages du parcours dans l'ordre, grisées si `status === 'planned'`, avec `aria-disabled`), `/fr/guide/page/<id>` (page publiée ou « bientôt »), `/fr/recherche` (Pagefind UI).

- [ ] **Step 1 : Test Playwright de la structure du guide** (écrit maintenant, exécuté à la tâche 11 avec l'infra e2e — le créer dans `apps/web/e2e/guide.spec.ts`) :

```ts
import { expect, test } from '@playwright/test';
test('le parcours Commencer liste ses pages, grisées si planifiées', async ({ page }) => {
  await page.goto('/fr/guide/commencer');
  const items = page.getByRole('listitem');
  await expect(items).toHaveCount(5);
  await expect(items.first()).toHaveAttribute('aria-disabled', 'true');
});
```

- [ ] **Step 2 : Pages du guide**

```astro
---
// apps/web/src/pages/[lang]/guide/[path].astro
import { getCollection } from 'astro:content';
import { pick, type Lang } from '@capi/content';
import Base from '../../../layouts/Base.astro';
import PageHeader from '../../../ui/astro/PageHeader.astro';
import StepList from '../../../ui/astro/StepList.astro';
export async function getStaticPaths() {
  const paths = await getCollection('paths');
  return ['fr', 'en'].flatMap((lang) => paths.map((p) => ({ params: { lang, path: p.id }, props: { path: p.data } })));
}
const { lang } = Astro.params as { lang: Lang }; const { path } = Astro.props;
const pages = await getCollection('pages');
const steps = path.pages.map((id) => pages.find((p) => p.id === id)!.data).map((p) => ({ id: p.id, title: pick(p.title, lang), summary: pick(p.summary, lang), planned: p.status === 'planned', href: `/${lang}/guide/page/${p.id}` }));
---
<Base lang={lang} title={pick(path.title, lang)} description={pick(path.intro, lang)}>
  <PageHeader kicker="Guide" title={pick(path.title, lang)} subtitle={pick(path.intro, lang)} />
  <StepList steps={steps} />
</Base>
```

`StepList.astro` : `<ol>` d'`<li aria-disabled={step.planned}>` — titre en `text-title`, résumé en une microphrase, lien seulement si non planifié ; les planifiées portent un badge « bientôt » (libellé dans `ui.ts` : `soon`). `guide/index.astro` liste les parcours ; `guide/page/[id].astro` rend `body` (chaque `kind` vers son composant : `keyPoints` → `KeyPoints`, `doDont` → `TintedPanel`, `text` → `Text body`) ou, si `planned`, le résumé et le badge.

- [ ] **Step 3 : Pagefind** — `pnpm --filter web add astro-pagefind pagefind` ; dans `astro.config.mjs` : `import pagefind from 'astro-pagefind'; integrations: [react(), sitemap(...), pagefind()]` ; `recherche.astro` rend `<Search id="search" className="pagefind-ui" uiOptions={{ showImages: false }} />` d'`astro-pagefind/components/Search`. Les pages de contenu portent `data-pagefind-body` sur leur conteneur principal (`Base.astro`, prop `indexable`).

- [ ] **Step 4 : Build** — Run : `pnpm --filter web build` — Expected : `dist/fr/guide/commencer/index.html`, `dist/pagefind/` présents ; `pnpm --filter web preview` : la recherche « Reaper » trouve la fiche.

- [ ] **Step 5 : Commit** — `git add apps/web; git commit -m "Guide statique : parcours Commencer avec pages planifiées grisées, pages de guide, recherche Pagefind"`

---

### Task 8 : `packages/domain` — schéma `Setup`, `usablePlantHeightCm`, `checkHeight`

**Files:**
- Create: `packages/domain/src/setup/openEnum.ts`, `src/setup/schema.ts`, `src/recommend/types.ts`, `src/recommend/height.ts`, `src/repo/setupRepo.ts`, `src/index.ts`
- Create: `packages/domain/test/setup-schema.test.ts`, `test/height.test.ts`

**Interfaces:**
- Produces : `setupSchema` (Zod) et `type Setup` (spec setups § 3.2 : `schemaVersion: 1`, blocs optionnels `location`, `environment`, `light`, `container`, `medium`, `management`) ; `usablePlantHeightCm(setup: Setup): { valueCm: number; confidence: 'measured' | 'computed' | 'unknown'; missing: string[] }` ; `checkHeight(variety: VarietyHeightTraits, setup: Setup, pruning: boolean): Check` avec `type Check = { criterion: 'height'; status: 'ok' | 'warn' | 'no'; reason: string; expert?: Record<string, number | string> }` et `type VarietyHeightTraits = { heightCm: [number, number]; pruningTolerance: 'low' | 'medium' | 'high' }` ; `interface SetupRepo { list(): Promise<SetupRecord[]>; get(id: string): Promise<SetupRecord | undefined>; put(r: SetupRecord): Promise<void>; remove(id: string): Promise<void> }` avec `type SetupRecord = { id: string; name: string; blocks: Setup; archived: boolean; createdAt: string; updatedAt: string }`.
- Les `reason` sont des **clés i18n** (`height.fitsWithMargin`, `height.fitsIfPruned`, `height.tooTall`, `height.unknown`), jamais des phrases : `/app` les traduit.

- [ ] **Step 1 : Tests du schéma**

```ts
// packages/domain/test/setup-schema.test.ts
import { describe, expect, it } from 'vitest';
import { setupSchema } from '../src/setup/schema';
describe('setupSchema', () => {
  it('accepte une étagère LED avec pots de 10 L', () => {
    const r = setupSchema.safeParse({ schemaVersion: 1, environment: { kind: 'shelf', heightCm: 60 }, light: { sources: [{ kind: 'led', powerW: 120, fixtureHeightCm: 4, distanceCm: 20 }] }, container: { kind: 'pot', volumeL: 10, heightCm: 22 } });
    expect(r.success).toBe(true);
  });
  it('refuse volumeL en pleine terre', () => {
    const r = setupSchema.safeParse({ schemaVersion: 1, container: { kind: 'ground', volumeL: 30 } });
    expect(r.success).toBe(false);
    expect(r.success ? '' : r.error.issues[0]?.path.join('.')).toBe('container.volumeL');
  });
  it('accepte une valeur inconnue dans une énumération ouverte', () => {
    expect(setupSchema.safeParse({ schemaVersion: 1, environment: { kind: 'yourte' } }).success).toBe(true);
  });
});
```

- [ ] **Step 2 : Tests de hauteur**

```ts
// packages/domain/test/height.test.ts
import { describe, expect, it } from 'vitest';
import { usablePlantHeightCm, checkHeight } from '../src/recommend/height';
const shelf = { schemaVersion: 1 as const, environment: { kind: 'shelf', heightCm: 60 }, light: { sources: [{ kind: 'led', fixtureHeightCm: 4, distanceCm: 20 }] }, container: { kind: 'pot', volumeL: 10, heightCm: 22 } };
const reaper = { heightCm: [60, 100] as [number, number], pruningTolerance: 'high' as const };
const apache = { heightCm: [30, 45] as [number, number], pruningTolerance: 'medium' as const };
describe('usablePlantHeightCm', () => {
  it('soustrait pot, lampe et distance de la hauteur totale', () => {
    expect(usablePlantHeightCm(shelf)).toEqual({ valueCm: 14, confidence: 'computed', missing: [] });
  });
  it('préfère la hauteur utile saisie', () => {
    expect(usablePlantHeightCm({ ...shelf, environment: { kind: 'shelf', heightCm: 60, usableHeightCm: 30 } })).toMatchObject({ valueCm: 30, confidence: 'measured' });
  });
  it('nomme ce qui manque', () => {
    expect(usablePlantHeightCm({ schemaVersion: 1, environment: { kind: 'shelf' } })).toEqual({ valueCm: Number.POSITIVE_INFINITY, confidence: 'unknown', missing: ['environment.heightCm'] });
  });
  it('en plein air, la hauteur est illimitée', () => {
    expect(usablePlantHeightCm({ schemaVersion: 1, environment: { kind: 'openAir' } })).toMatchObject({ valueCm: Number.POSITIVE_INFINITY, confidence: 'computed' });
  });
});
describe('checkHeight', () => {
  it('refuse un Reaper sur une étagère de 14 cm utiles, même taillé', () => {
    expect(checkHeight(reaper, shelf, true)).toMatchObject({ status: 'no', reason: 'height.tooTall' });
  });
  it('accepte Apache dans 60 cm utiles avec marge', () => {
    const tall = { ...shelf, environment: { kind: 'shelf', heightCm: 100 } };
    expect(checkHeight(apache, tall, false)).toMatchObject({ status: 'ok', reason: 'height.fitsWithMargin' });
  });
  it('avertit quand ça passe seulement avec la taille', () => {
    const mid = { ...shelf, environment: { kind: 'shelf', usableHeightCm: 70 } };
    expect(checkHeight(reaper, mid, true)).toMatchObject({ status: 'warn', reason: 'height.fitsIfPruned' });
    expect(checkHeight(reaper, mid, false)).toMatchObject({ status: 'no' });
  });
  it('dit quand la donnée manque au lieu de juger', () => {
    expect(checkHeight(reaper, { schemaVersion: 1, environment: { kind: 'shelf' } }, false)).toMatchObject({ status: 'warn', reason: 'height.unknown' });
  });
});
```

- [ ] **Step 3 : Lancer, voir échouer** — Run : `pnpm --filter @capi/domain test` — Expected : FAIL.

- [ ] **Step 4 : Implémenter**

```ts
// packages/domain/src/setup/openEnum.ts
import { z } from 'zod';
export type Open<K extends string> = K | (string & {});
export const openEnum = <K extends string>(_known: readonly K[]) => z.string().min(1).max(60) as unknown as z.ZodType<Open<K>>;
export const isKnown = <K extends string>(known: readonly K[], v: string): v is K => (known as readonly string[]).includes(v);
```

```ts
// packages/domain/src/setup/schema.ts
import { z } from 'zod';
import { openEnum } from './openEnum';
export const LOCATION_KINDS = ['indoor', 'outdoor', 'livingRoom', 'kitchen', 'garage', 'window', 'terrace', 'balcony', 'garden', 'frontYard', 'greenhouse'] as const;
export const ENVIRONMENT_KINDS = ['openRoom', 'shelf', 'tent', 'greenhouse', 'heatedGreenhouse', 'miniGreenhouse', 'coldFrame', 'lowTunnel', 'openAir', 'shelter', 'rooftop', 'cellar', 'cabinet', 'growBox', 'counterUnit', 'wall'] as const;
export const LIGHT_KINDS = ['sun', 'window', 'led', 'fluorescent', 'hps'] as const;
export const CONTAINER_KINDS = ['pot', 'fabricPot', 'airPot', 'selfWatering', 'trough', 'planter', 'raisedBed', 'ground', 'strawBale', 'soilBag', 'reservoir', 'dutchBucket', 'tray', 'bonsaiPot', 'bottle'] as const;
export const UNBOUNDED_ENVIRONMENTS = ['openAir', 'rooftop', 'greenhouse', 'heatedGreenhouse'] as const;
const cm = z.number().positive();
export const setupSchema = z.object({
  schemaVersion: z.literal(1),
  location: z.object({ kind: openEnum(LOCATION_KINDS), label: z.string().max(60).optional(), orientation: z.enum(['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']).optional() }).optional(),
  environment: z.object({ kind: openEnum(ENVIRONMENT_KINDS), heightCm: cm.optional(), usableHeightCm: cm.optional(), heated: z.boolean().optional(), temporary: z.boolean().optional() }).optional(),
  light: z.object({ sources: z.array(z.object({ kind: openEnum(LIGHT_KINDS), label: z.string().max(60).optional(), powerW: z.number().positive().optional(), ppfd: z.number().positive().optional(), fixtureHeightCm: cm.optional(), distanceCm: cm.optional(), photoperiodH: z.number().min(0).max(24).optional(), directSunHours: z.number().min(0).max(24).optional() })).min(1) }).optional(),
  container: z.object({ kind: openEnum(CONTAINER_KINDS), volumeL: z.number().positive().optional(), heightCm: cm.optional(), depthCm: cm.optional(), count: z.number().int().positive().optional() })
    .refine((c) => !(c.kind === 'ground' && c.volumeL !== undefined), { message: 'pas de volume en pleine terre', path: ['volumeL'] }).optional(),
  management: z.object({ pruningAccepted: z.boolean().optional() }).optional(),
});
export type Setup = z.infer<typeof setupSchema>;
```

```ts
// packages/domain/src/recommend/types.ts
export type CheckStatus = 'ok' | 'warn' | 'no';
export type Check = { criterion: 'height'; status: CheckStatus; reason: string; expert?: Record<string, number | string> };
export type VarietyHeightTraits = { heightCm: [number, number]; pruningTolerance: 'low' | 'medium' | 'high' };
export type Derived<T> = { valueCm: T; confidence: 'measured' | 'computed' | 'unknown'; missing: string[] };
```

```ts
// packages/domain/src/recommend/height.ts
import type { Setup } from '../setup/schema';
import { UNBOUNDED_ENVIRONMENTS } from '../setup/schema';
import type { Check, Derived, VarietyHeightTraits } from './types';
const PRUNED_FRACTION = { high: 0.5, medium: 0.7, low: 0.9 } as const;   // hauteur atteignable avec taille, part de la hauteur naturelle min (règle à sourcer, feature 6)
const MARGIN = 1.15;                                                     // 15 % d'air au-dessus du plant
export function usablePlantHeightCm(setup: Setup): Derived<number> {
  const env = setup.environment;
  if (!env) return { valueCm: Number.POSITIVE_INFINITY, confidence: 'unknown', missing: ['environment.kind'] };
  if ((UNBOUNDED_ENVIRONMENTS as readonly string[]).includes(env.kind)) return { valueCm: Number.POSITIVE_INFINITY, confidence: 'computed', missing: [] };
  if (env.usableHeightCm !== undefined) return { valueCm: env.usableHeightCm, confidence: 'measured', missing: [] };
  if (env.heightCm === undefined) return { valueCm: Number.POSITIVE_INFINITY, confidence: 'unknown', missing: ['environment.heightCm'] };
  const pot = setup.container?.heightCm ?? 0;
  const lamp = setup.light?.sources.reduce((m, s) => Math.max(m, (s.fixtureHeightCm ?? 0) + (s.distanceCm ?? 0)), 0) ?? 0;
  return { valueCm: Math.max(0, env.heightCm - pot - lamp), confidence: 'computed', missing: [] };
}
export function checkHeight(variety: VarietyHeightTraits, setup: Setup, pruning: boolean): Check {
  const usable = usablePlantHeightCm(setup);
  if (usable.confidence === 'unknown') return { criterion: 'height', status: 'warn', reason: 'height.unknown', expert: { missing: usable.missing.join(',') } };
  const [minH, maxH] = variety.heightCm;
  const expert = { usableCm: usable.valueCm, varietyMinCm: minH, varietyMaxCm: maxH };
  if (maxH * MARGIN <= usable.valueCm) return { criterion: 'height', status: 'ok', reason: 'height.fitsWithMargin', expert };
  if (minH <= usable.valueCm) return { criterion: 'height', status: 'ok', reason: 'height.fitsTight', expert };
  const pruned = minH * PRUNED_FRACTION[variety.pruningTolerance];
  if (pruning && variety.pruningTolerance !== 'low' && pruned <= usable.valueCm) return { criterion: 'height', status: 'warn', reason: 'height.fitsIfPruned', expert: { ...expert, prunedCm: pruned } };
  return { criterion: 'height', status: 'no', reason: 'height.tooTall', expert };
}
```

```ts
// packages/domain/src/repo/setupRepo.ts
import type { Setup } from '../setup/schema';
export type SetupRecord = { id: string; name: string; blocks: Setup; archived: boolean; createdAt: string; updatedAt: string };
export interface SetupRepo { list(): Promise<SetupRecord[]>; get(id: string): Promise<SetupRecord | undefined>; put(record: SetupRecord): Promise<void>; remove(id: string): Promise<void>; }
export const setupRecordSchema = (setupSchema: import('zod').ZodType<Setup>) => import('zod').then(({ z }) => z.object({ id: z.string().uuid(), name: z.string().min(1).max(80), blocks: setupSchema, archived: z.boolean(), createdAt: z.string().datetime(), updatedAt: z.string().datetime() }));
```

(Simplifier : définir `setupRecordSchema` directement avec `import { z } from 'zod'` et `setupSchema` importé — pas de dynamique.) `src/index.ts` ré-exporte `setupSchema`, `Setup`, `usablePlantHeightCm`, `checkHeight`, `SetupRepo`, `SetupRecord`, `setupRecordSchema`, les constantes `*_KINDS`, `isKnown`.

- [ ] **Step 5 : Lancer** — Run : `pnpm --filter @capi/domain test; pnpm --filter @capi/domain typecheck; pnpm lint` — Expected : 7 tests PASS ; lint 0 (aucun import de plateforme dans `domain`).

- [ ] **Step 6 : Commit** — `git add packages/domain; git commit -m "Domaine : schéma Setup (énumérations ouvertes, pas de volume en pleine terre), usablePlantHeightCm et checkHeight testés, interface SetupRepo"`

---

### Task 9 : `/app` — TanStack Router, Dexie, formulaire de setup, liste réactive

**Files:**
- Create: `apps/web/src/pages/app/[...all].astro`, `src/app/main.tsx`, `src/app/router.tsx`, `src/app/db.ts`, `src/app/repos/DexieSetupRepo.ts`, `src/app/repos/DexieSetupRepo.test.ts`, `src/app/screens/SetupsScreen.tsx`, `src/app/screens/SetupForm.tsx`, `src/app/screens/SetupForm.test.tsx`, `src/app/screens/SettingsScreen.tsx`, `src/app/i18n.ts`, `src/i18n/locales/fr.json`, `src/i18n/locales/en.json`, `packages/content/setups/etagere-led-coco.json`, `packages/content/schemas/setup-model.ts`

**Interfaces:**
- Consumes : `setupSchema`, `SetupRepo`, `SetupRecord`, `setupRecordSchema`, `ENVIRONMENT_KINDS`, `LOCATION_KINDS`, `LIGHT_KINDS`, `CONTAINER_KINDS` de `@capi/domain` ; `RatingRow` non (pas de note ici) ; composants React `Button`, `TextField`, `Select` créés dans `src/ui/react/`.
- Produces : routes `/app` (liste des setups), `/app/setups/nouveau`, `/app/reglages` ; `class CapiDb extends Dexie` avec `setups: Table<SetupRecord, string>` version 1 ; `DexieSetupRepo implements SetupRepo` ; `useSetups(): SetupRecord[] | undefined` (`useLiveQuery`).

- [ ] **Step 1 : Dépendances** — `pnpm --filter web add dexie dexie-react-hooks @tanstack/react-router react-hook-form @hookform/resolvers zustand i18next react-i18next; pnpm --filter web add -D fake-indexeddb eslint-plugin-react @testing-library/user-event` ; activer le bloc `noHardcodedStrings` d'ESLint (tâche 1).

- [ ] **Step 2 : Test du dépôt Dexie sur `fake-indexeddb`**

```ts
// apps/web/src/app/repos/DexieSetupRepo.test.ts
import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it } from 'vitest';
import { CapiDb } from '../db';
import { DexieSetupRepo } from './DexieSetupRepo';
const record = (name: string) => ({ id: crypto.randomUUID(), name, blocks: { schemaVersion: 1 as const, environment: { kind: 'shelf', heightCm: 60 } }, archived: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
describe('DexieSetupRepo', () => {
  let repo: DexieSetupRepo;
  beforeEach(async () => { const db = new CapiDb(`test-${crypto.randomUUID()}`); repo = new DexieSetupRepo(db); });
  it('écrit, relit, liste par date et supprime', async () => {
    const a = record('Étagère'); await repo.put(a);
    expect((await repo.get(a.id))?.name).toBe('Étagère');
    const b = record('Balcon'); await repo.put(b);
    expect((await repo.list()).map((s) => s.name)).toEqual(['Étagère', 'Balcon']);
    await repo.remove(a.id); expect(await repo.list()).toHaveLength(1);
  });
  it('refuse un document invalide à l\'écriture', async () => {
    await expect(repo.put({ ...record('x'), blocks: { schemaVersion: 1, container: { kind: 'ground', volumeL: 5 } } } as never)).rejects.toThrow(/volumeL/);
  });
});
```

- [ ] **Step 3 : Test du formulaire**

```tsx
// apps/web/src/app/screens/SetupForm.test.tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SetupForm } from './SetupForm';
import { I18nextProvider } from 'react-i18next';
import { i18n } from '../i18n';
describe('SetupForm', () => {
  it('soumet un setup minimal validé', async () => {
    const onSubmit = vi.fn();
    render(<I18nextProvider i18n={i18n}><SetupForm onSubmit={onSubmit} /></I18nextProvider>);
    await userEvent.type(screen.getByLabelText('Nom'), 'Étagère du salon');
    await userEvent.selectOptions(screen.getByLabelText('Lieu'), 'livingRoom');
    await userEvent.selectOptions(screen.getByLabelText('Environnement'), 'shelf');
    await userEvent.selectOptions(screen.getByLabelText('Lumière'), 'led');
    await userEvent.selectOptions(screen.getByLabelText('Contenant'), 'pot');
    await userEvent.type(screen.getByLabelText('Volume (L)'), '10');
    await userEvent.click(screen.getByRole('button', { name: 'Enregistrer' }));
    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ name: 'Étagère du salon', blocks: expect.objectContaining({ container: { kind: 'pot', volumeL: 10 } }) }));
  });
  it('refuse un nom vide et un volume en pleine terre', async () => {
    const onSubmit = vi.fn();
    render(<I18nextProvider i18n={i18n}><SetupForm onSubmit={onSubmit} /></I18nextProvider>);
    await userEvent.selectOptions(screen.getByLabelText('Contenant'), 'ground');
    await userEvent.type(screen.getByLabelText('Volume (L)'), '10');
    await userEvent.click(screen.getByRole('button', { name: 'Enregistrer' }));
    expect(onSubmit).not.toHaveBeenCalled();
    expect(await screen.findAllByRole('alert')).not.toHaveLength(0);
  });
});
```

- [ ] **Step 4 : Lancer, voir échouer** — Run : `pnpm --filter web test` — Expected : FAIL (modules absents).

- [ ] **Step 5 : Implémenter la base et le dépôt**

```ts
// apps/web/src/app/db.ts
import Dexie, { type Table } from 'dexie';
import type { SetupRecord } from '@capi/domain';
export class CapiDb extends Dexie {
  setups!: Table<SetupRecord, string>;
  constructor(name = 'capi') { super(name); this.version(1).stores({ setups: 'id, createdAt, updatedAt, archived' }); }
}
export const db = new CapiDb();
```

```ts
// apps/web/src/app/repos/DexieSetupRepo.ts
import { setupRecordSchema, type SetupRecord, type SetupRepo } from '@capi/domain';
import type { CapiDb } from '../db';
export class DexieSetupRepo implements SetupRepo {
  constructor(private readonly db: CapiDb) {}
  list() { return this.db.setups.orderBy('createdAt').toArray(); }
  get(id: string) { return this.db.setups.get(id); }
  async put(record: SetupRecord) { const r = setupRecordSchema.safeParse(record); if (!r.success) throw new Error(r.error.issues.map((i) => i.path.join('.') + ' ' + i.message).join(' ; ')); await this.db.setups.put(r.data); }
  async remove(id: string) { await this.db.setups.delete(id); }
}
```

- [ ] **Step 6 : i18n de `/app` et formulaire**

`src/i18n/locales/fr.json` :

```json
{ "app": { "title": "Mon jardin", "setups": "Mes lieux de culture", "newSetup": "Nouveau lieu", "settings": "Réglages", "empty": "Aucun lieu pour l'instant." },
  "setupForm": { "name": "Nom", "location": "Lieu", "environment": "Environnement", "light": "Lumière", "container": "Contenant", "volumeL": "Volume (L)", "submit": "Enregistrer", "errors": { "name": "Donne un nom", "volumeGround": "Pas de volume en pleine terre" } },
  "kinds": { "location": { "indoor": "Intérieur", "livingRoom": "Salon", "kitchen": "Cuisine", "window": "Fenêtre", "balcony": "Balcon", "terrace": "Terrasse", "garden": "Jardin", "greenhouse": "Serre" },
             "environment": { "openRoom": "Pièce", "shelf": "Étagère", "tent": "Tente", "greenhouse": "Serre", "openAir": "Plein air", "growBox": "Grow box" },
             "light": { "sun": "Soleil", "window": "Fenêtre", "led": "LED", "fluorescent": "Néon", "hps": "HPS" },
             "container": { "pot": "Pot", "fabricPot": "Pot tissu", "raisedBed": "Bac", "ground": "Pleine terre", "selfWatering": "Réserve d'eau" } },
  "settings": { "language": "Langue", "fr": "Français", "en": "English" },
  "height": { "fitsWithMargin": "Bonne hauteur", "fitsTight": "Hauteur juste", "fitsIfPruned": "Passe si tu tailles", "tooTall": "Trop haut pour cet espace", "unknown": "Hauteur de l'espace inconnue" } }
```

`en.json` : mêmes clés en anglais. `src/app/i18n.ts` : `i18next.use(initReactI18next).init({ resources: { fr: { translation: fr }, en: { translation: en } }, lng: 'fr', fallbackLng: 'fr', interpolation: { escapeValue: false } })`, exporte `i18n`.

```tsx
// apps/web/src/app/screens/SetupForm.tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslation } from 'react-i18next';
import { CONTAINER_KINDS, ENVIRONMENT_KINDS, LIGHT_KINDS, LOCATION_KINDS, setupSchema, type SetupRecord } from '@capi/domain';
import { Button, Select, TextField } from '../../ui/react';
const formSchema = z.object({ name: z.string().min(1, 'name'), location: z.string().min(1), environment: z.string().min(1), light: z.string().min(1), container: z.string().min(1), volumeL: z.coerce.number().positive().optional().or(z.literal('')) })
  .refine((f) => !(f.container === 'ground' && typeof f.volumeL === 'number'), { message: 'volumeGround', path: ['volumeL'] });
type FormValues = z.infer<typeof formSchema>;
export type SetupFormProps = { onSubmit: (record: SetupRecord) => void };
export function SetupForm({ onSubmit }: SetupFormProps) {
  const { t } = useTranslation();
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({ resolver: zodResolver(formSchema), defaultValues: { name: '', location: 'livingRoom', environment: 'shelf', light: 'led', container: 'pot', volumeL: '' } });
  const submit = (f: FormValues) => {
    const blocks = setupSchema.parse({ schemaVersion: 1, location: { kind: f.location }, environment: { kind: f.environment }, light: { sources: [{ kind: f.light }] }, container: { kind: f.container, ...(typeof f.volumeL === 'number' ? { volumeL: f.volumeL } : {}) } });
    const now = new Date().toISOString();
    onSubmit({ id: crypto.randomUUID(), name: f.name, blocks, archived: false, createdAt: now, updatedAt: now });
  };
  const options = (group: string, kinds: readonly string[]) => kinds.map((k) => ({ value: k, label: t(`kinds.${group}.${k}`, { defaultValue: k }) }));
  return (
    <form onSubmit={handleSubmit(submit)} noValidate>
      <TextField label={t('setupForm.name')} error={errors.name && t(`setupForm.errors.${errors.name.message}`)} {...register('name')} />
      <Select label={t('setupForm.location')} options={options('location', LOCATION_KINDS)} {...register('location')} />
      <Select label={t('setupForm.environment')} options={options('environment', ENVIRONMENT_KINDS)} {...register('environment')} />
      <Select label={t('setupForm.light')} options={options('light', LIGHT_KINDS)} {...register('light')} />
      <Select label={t('setupForm.container')} options={options('container', CONTAINER_KINDS)} {...register('container')} />
      <TextField label={t('setupForm.volumeL')} type="number" inputMode="decimal" error={errors.volumeL && t(`setupForm.errors.${errors.volumeL.message}`)} {...register('volumeL')} />
      <Button type="submit">{t('setupForm.submit')}</Button>
    </form>
  );
}
```

`src/ui/react/index.ts` exporte `Button`, `TextField` (label lié par `htmlFor`/`id`, message d'erreur dans `<p role="alert">`), `Select` (idem). Ces composants ne connaissent pas i18n : ils reçoivent des chaînes.

- [ ] **Step 7 : Routeur et écrans**

```tsx
// apps/web/src/app/router.tsx
import { createRootRoute, createRoute, createRouter, Outlet, Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { SetupsScreen } from './screens/SetupsScreen';
import { NewSetupScreen } from './screens/NewSetupScreen';
import { SettingsScreen } from './screens/SettingsScreen';
function Shell() { const { t } = useTranslation(); return (<div className="app"><nav aria-label={t('app.title')}><Link to="/app">{t('app.setups')}</Link><Link to="/app/reglages">{t('app.settings')}</Link></nav><Outlet /></div>); }
const root = createRootRoute({ component: Shell });
const setups = createRoute({ getParentRoute: () => root, path: '/app', component: SetupsScreen });
const newSetup = createRoute({ getParentRoute: () => root, path: '/app/setups/nouveau', component: NewSetupScreen });
const settings = createRoute({ getParentRoute: () => root, path: '/app/reglages', component: SettingsScreen });
export const router = createRouter({ routeTree: root.addChildren([setups, newSetup, settings]) });
declare module '@tanstack/react-router' { interface Register { router: typeof router } }
```

`SetupsScreen` : `const setups = useLiveQuery(() => repo.list())` (`dexie-react-hooks`), liste `<ul>` des noms + lien « Nouveau lieu » ; message `app.empty` si vide. `NewSetupScreen` : `<SetupForm onSubmit={async (r) => { await repo.put(r); navigate({ to: '/app' }); }} />`. `main.tsx` : `createRoot(document.getElementById('app')!).render(<I18nextProvider i18n={i18n}><RouterProvider router={router} /></I18nextProvider>)`. `src/pages/app/[...all].astro` : `<Base lang="fr" title="…"><div id="app"></div><script>import '../../app/main';</script></Base>` — en Astro, une île `client:only="react"` `<App client:only="react" />` est plus simple : `src/app/App.tsx` exporte le composant qui rend `RouterProvider`. `getStaticPaths` retourne `[{ params: { all: undefined } }, { params: { all: 'setups/nouveau' } }, { params: { all: 'reglages' } }]` pour que chaque route ait son HTML.

Modèle de setup : `packages/content/setups/etagere-led-coco.json` (`{ "id": "etagere-led-coco", "name": {"fr": "Étagère LED en coco"}, "description": {"fr": "…"}, "blocks": { "schemaVersion": 1, "environment": {"kind": "shelf", "heightCm": 60}, "light": {"sources": [{"kind": "led", "powerW": 120, "fixtureHeightCm": 4, "distanceCm": 20}]}, "container": {"kind": "pot", "volumeL": 10, "heightCm": 22} } }`) validé par `schemas/setup-model.ts` (`id`, `name`, `description`, `blocks: setupSchema`) — le chargeur (`loadContent`) l'ajoute à `Content.setups` ; `NewSetupScreen` propose « Partir d'un modèle » qui pré-remplit le formulaire.

- [ ] **Step 8 : Lancer** — Run : `pnpm --filter web test; pnpm lint; pnpm --filter web build` — Expected : PASS ; lint 0 (`jsx-no-literals` ne signale rien) ; `dist/app/index.html`, `dist/app/setups/nouveau/index.html`, `dist/app/reglages/index.html`.

- [ ] **Step 9 : Commit** — `git add apps/web packages/content/setups packages/content/schemas/setup-model.ts packages/content/src; git commit -m "Application /app : TanStack Router, Dexie (table setups v1) derrière SetupRepo, formulaire de setup minimal validé, liste réactive, i18n de l'app"`

---

### Task 10 : PWA — manifeste, service worker, hors ligne, stockage persistant

**Files:**
- Modify: `apps/web/astro.config.mjs` (intégration `@vite-pwa/astro`), `src/layouts/Base.astro` (`<link rel="manifest">`, `pwa-info`), `src/app/App.tsx` (`navigator.storage.persist()` au montage)
- Create: `apps/web/public/icons/{icon-192.png,icon-512.png,maskable-512.png}`, `apps/web/src/pwa.ts`

**Interfaces:**
- Produces : `dist/manifest.webmanifest`, `dist/sw.js` ; pré-cache = `/app/**`, `/fr/`, `/en/`, `/fr/varietes/carolina-reaper/`, `/fr/guide/**`, `/pagefind/**`, `/fonts/**`, `/varieties.index.json` ; `runtimeCaching` `stale-while-revalidate` pour `/images/**` et `/fr/varietes/**`.

- [ ] **Step 1 : Générer l'index léger au build** — dans `apps/web/src/pages/varieties.index.json.ts` : `import { loadContent } from '@capi/content'; import { buildVarietyIndex } from '@capi/content/index-light'; export const GET = () => new Response(JSON.stringify(buildVarietyIndex(loadContent().varieties)), { headers: { 'content-type': 'application/json' } });` (endpoint statique Astro).

- [ ] **Step 2 : Configurer la PWA**

```js
// dans astro.config.mjs
import AstroPWA from '@vite-pwa/astro';
// integrations: [..., AstroPWA({
//   registerType: 'autoUpdate', manifest: { name: 'Capi', short_name: 'Capi', lang: 'fr', start_url: '/app', display: 'standalone', background_color: '#F4EFE6', theme_color: '#D2261C',
//     icons: [{ src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' }, { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }] },
//   workbox: { navigateFallback: '/app', globPatterns: ['app/**/*.{html,js,css}', 'fr/index.html', 'en/index.html', 'fr/varietes/carolina-reaper/index.html', 'fr/guide/**/*.html', 'pagefind/**', 'fonts/*.woff2', 'varieties.index.json', '_astro/*.{js,css}'],
//     runtimeCaching: [{ urlPattern: ({ url }) => url.pathname.startsWith('/images/'), handler: 'StaleWhileRevalidate', options: { cacheName: 'images' } }, { urlPattern: ({ url }) => /^\/(fr|en)\/varietes\//.test(url.pathname), handler: 'StaleWhileRevalidate', options: { cacheName: 'varieties' } }] },
// })]
```

`src/pwa.ts` : `import { registerSW } from 'virtual:pwa-register'; registerSW({ immediate: true });` importé par `Base.astro` (`<script>import '../pwa';</script>`). Dans `App.tsx` : `useEffect(() => { void navigator.storage?.persist?.(); }, [])`.

- [ ] **Step 3 : Icônes** — trois PNG dessinés depuis le pinceau rouge des jetons (script `sharp` ponctuel ou export du propriétaire) dans `public/icons/`.

- [ ] **Step 4 : Vérifier** — Run : `pnpm --filter web build; pnpm --filter web preview` — puis dans Chrome : installer (icône dans la barre), créer un setup, couper le réseau (DevTools → Offline), recharger `/app` : la liste s'affiche. Expected : `dist/sw.js` existe ; le pré-cache liste ≤ 60 entrées (pas des milliers).

- [ ] **Step 5 : Commit** — `git add apps/web; git commit -m "PWA : manifeste, service worker qui pré-cache l'app, l'index léger et les pages de la tranche, stockage persistant demandé"`

---

### Task 11 : Store de langue, réglages, tests e2e Playwright + axe

**Files:**
- Create: `apps/web/src/app/store/lang.ts`, `src/app/store/lang.test.ts`, `src/app/screens/SettingsScreen.tsx`, `apps/web/playwright.config.ts`, `e2e/variety.spec.ts`, `e2e/app-offline.spec.ts`, `e2e/a11y.spec.ts` (+ `e2e/guide.spec.ts` de la tâche 7)
- Modify: `apps/web/package.json` (`e2e`: `playwright test`), `.github/workflows/ci.yml` (build + e2e)

**Interfaces:**
- Produces : `useLangStore` (Zustand, `persist` sur `localStorage`, clé `capi.lang`) : `{ lang: 'fr' | 'en'; setLang(l): void }` ; changer la langue appelle `i18n.changeLanguage`.

- [ ] **Step 1 : Test du store**

```ts
// apps/web/src/app/store/lang.test.ts
import { describe, expect, it } from 'vitest';
import { useLangStore } from './lang';
import { i18n } from '../i18n';
describe('useLangStore', () => {
  it('change la langue et la persiste', () => {
    useLangStore.getState().setLang('en');
    expect(useLangStore.getState().lang).toBe('en');
    expect(i18n.language).toBe('en');
    expect(JSON.parse(localStorage.getItem('capi.lang') ?? '{}').state.lang).toBe('en');
  });
});
```

- [ ] **Step 2 : Implémenter**

```ts
// apps/web/src/app/store/lang.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { i18n } from '../i18n';
type Lang = 'fr' | 'en';
type LangState = { lang: Lang; setLang: (lang: Lang) => void };
export const useLangStore = create<LangState>()(persist((set) => ({ lang: 'fr', setLang: (lang) => { void i18n.changeLanguage(lang); set({ lang }); } }), { name: 'capi.lang', onRehydrateStorage: () => (state) => { if (state) void i18n.changeLanguage(state.lang); } }));
```

`SettingsScreen` : deux boutons radio `settings.fr` / `settings.en` liés au store. Langue initiale : celle du navigateur si `fr` ou `en`, sinon `fr` (dans `i18n.ts`, `lng: navigator.language.startsWith('en') ? 'en' : 'fr'` — garder `fr` en test).

- [ ] **Step 3 : Playwright et axe**

`pnpm --filter web add -D @playwright/test @axe-core/playwright; pnpm --filter web exec playwright install --with-deps chromium`

```ts
// apps/web/playwright.config.ts
import { defineConfig } from '@playwright/test';
export default defineConfig({ testDir: 'e2e', webServer: { command: 'pnpm preview --port 4321', url: 'http://localhost:4321/fr/', reuseExistingServer: true }, use: { baseURL: 'http://localhost:4321', viewport: { width: 390, height: 844 } } });
```

```ts
// apps/web/e2e/variety.spec.ts
import { expect, test } from '@playwright/test';
test('la fiche Carolina Reaper s\'affiche en fr et en en', async ({ page }) => {
  await page.goto('/fr/varietes/carolina-reaper/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Carolina Reaper');
  await expect(page.getByRole('group', { name: /Goût/ })).toBeVisible();
  await page.goto('/en/varietes/carolina-reaper/');
  await expect(page.getByRole('group', { name: /Taste/ })).toBeVisible();
  await expect(page).toHaveScreenshot('variety-fr.png', { fullPage: true, maxDiffPixelRatio: 0.02 });
});
```

```ts
// apps/web/e2e/app-offline.spec.ts
import { expect, test } from '@playwright/test';
test('créer un setup, puis le retrouver hors ligne', async ({ page, context }) => {
  await page.goto('/app/setups/nouveau');
  await page.getByLabel('Nom').fill('Étagère du salon');
  await page.getByLabel('Volume (L)').fill('10');
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(page.getByText('Étagère du salon')).toBeVisible();
  await page.waitForFunction(() => navigator.serviceWorker?.controller !== null);
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByText('Étagère du salon')).toBeVisible();
});
```

```ts
// apps/web/e2e/a11y.spec.ts
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
for (const url of ['/fr/', '/fr/varietes/carolina-reaper/', '/fr/guide/commencer/', '/app', '/app/setups/nouveau']) {
  test(`axe : ${url}`, async ({ page }) => {
    await page.goto(url);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(results.violations).toEqual([]);
  });
}
```

- [ ] **Step 4 : Lancer** — Run : `pnpm --filter web test; pnpm --filter web build; pnpm --filter web e2e` — Expected : store PASS ; e2e PASS (la première exécution enregistre la capture de référence ; la relire à l'œil contre `docs/design/reference/` avant de la commiter).

- [ ] **Step 5 : CI** — ajouter à `ci.yml` : `- run: pnpm --filter web build`, `- run: pnpm --filter web exec playwright install --with-deps chromium`, `- run: pnpm --filter web e2e`, et `actions/upload-artifact` pour `apps/web/playwright-report` en cas d'échec.

- [ ] **Step 6 : Commit** — `git add apps/web .github/workflows/ci.yml; git commit -m "Langue persistée (Zustand) et réglages ; Playwright : fiche fr/en avec capture, setup hors ligne, axe sur cinq pages ; CI complète"`

---

### Task 12 : Lighthouse CI, Cloudflare Workers, documents de méthode

**Files:**
- Create: `apps/web/lighthouserc.cjs`, `wrangler.toml`, `AGENTS.md`, `CLAUDE.md` (mise à jour), `SPEC.md`, `README.md`, `docs/decisions/0001-react-native-expo.md` … `0006-web-first-monorepo.md`
- Modify: `apps/web/package.json` (`lighthouse`: `lhci autorun`), `.github/workflows/ci.yml`, `TODO.md` (cocher le chantier 0)

**Interfaces:**
- Produces : `pnpm --filter web lighthouse` (budgets : performance ≥ 90, accessibilité ≥ 95, SEO ≥ 90, PWA installable) ; déploiement de `main` sur Cloudflare Workers (`wrangler deploy`) avec URL `*.workers.dev`.

- [ ] **Step 1 : Lighthouse**

```js
// apps/web/lighthouserc.cjs
module.exports = { ci: {
  collect: { staticDistDir: './dist', url: ['http://localhost/fr/varietes/carolina-reaper/index.html', 'http://localhost/app/index.html'], settings: { preset: 'desktop' } },
  assert: { assertions: { 'categories:performance': ['error', { minScore: 0.9 }], 'categories:accessibility': ['error', { minScore: 0.95 }], 'categories:seo': ['error', { minScore: 0.9 }], 'categories:best-practices': ['warn', { minScore: 0.9 }] } },
  upload: { target: 'temporary-public-storage' } } };
```

`pnpm --filter web add -D @lhci/cli` ; script `"lighthouse": "lhci autorun"` ; étape CI `- run: pnpm --filter web lighthouse`.

- [ ] **Step 2 : Cloudflare Workers (assets statiques)**

```toml
# wrangler.toml
name = "capi"
compatibility_date = "2026-09-01"
[assets]
directory = "./apps/web/dist"
not_found_handling = "404-page"
```

`pnpm add -Dw wrangler` ; script racine `"deploy": "pnpm --filter web build; wrangler deploy"`. Le propriétaire crée le compte Cloudflare et exécute `wrangler login` puis `pnpm deploy` une fois ; ensuite un job `deploy` dans `ci.yml` sur `push` vers `main` avec le secret `CLOUDFLARE_API_TOKEN` (`cloudflare/wrangler-action@v3`). R2 n'est branché qu'à la feature images (les cinq images de la tranche sont dans `public/`).

- [ ] **Step 3 : Documents**

- `AGENTS.md` : autorité des documents (spec § 8), les cinq règles de dépendance, i18n obligatoire, contenu = données validées, quality gate (les huit commandes), git (chemins explicites, jamais `-am`, pas de nom de modèle), ADR, deux agents (Claude Code, Codex pour les images).
- `CLAUDE.md` : PowerShell, `pnpm`, aperçu `pnpm --filter web preview`, captures Playwright, skills superpowers (brainstorming → spec → plan → subagent-driven), rappel « scripts en `.mjs` via Write, jamais de backticks dans une chaîne bash ».
- `SPEC.md` : la vision, les quinze features avec leur état (*socle* pour 1, 4, 7 partiellement ; *awaiting specification* pour les autres), liens vers les specs et les notes de contenu.
- `README.md` : ce qu'est Capi, comment lancer (`pnpm install; pnpm --filter web dev`), le gate, la structure.
- Six ADR d'un paragraphe chacun (spec § 8), `0006` incluant la note Workers.

- [ ] **Step 4 : Gate complet** — Run, chaque commande séparément : `pnpm lint; pnpm typecheck; pnpm test; pnpm validate:content; pnpm build:refs; pnpm --filter web build; pnpm --filter web e2e; pnpm --filter web lighthouse` — Expected : huit codes 0. Cocher les dix cases du chantier 0 dans `TODO.md`.

- [ ] **Step 5 : Commit et push** — `git add apps/web/lighthouserc.cjs apps/web/package.json wrangler.toml package.json AGENTS.md CLAUDE.md SPEC.md README.md docs/decisions .github/workflows/ci.yml TODO.md; git commit -m "Lighthouse CI, déploiement Cloudflare Workers, AGENTS/CLAUDE/SPEC/README et six ADR : le socle est livré"; git push -u origin main`

---

## Auto-revue

**Couverture de la spec § 9** : 1 scaffold → tâche 1 ; 2 tokens et design system → tâches 2 et 6 ; 3 contenu (schémas, chili, Reaper, parcours, glossaire, validateur, `tools/refs`, `build:refs`) → tâches 3, 4, 5 ; 4 fiche et guide statiques (collections Astro, i18n natif, sitemap, Pagefind, capture, axe, Lighthouse) → tâches 6, 7, 11, 12 ; 5 application et base → tâche 9 ; 6 domaine → tâche 8 ; 7 PWA (pré-cache limité, `storage.persist`) → tâche 10 ; 8 état → tâche 11 ; 9 tests → tâches 3, 4, 5, 6, 8, 9, 11 ; 10 méthode et déploiement → tâche 12. Spec § 2.2 : Pagefind (7), sitemap (6), images OG — **non couvert** dans le socle : satori demande une police et un gabarit ; à ajouter comme première tâche de la feature « partage » (spec § 13 le tolère : l'OG image n'est pas dans § 9). Spec § 5 : seule la table `setups` (9). Spec § 7 : i18n natif Astro (6), i18next dans `/app` (9), aucune chaîne en dur vérifiée par ESLint (1, 9). Spec § 11 : verdict `{ status, reason }` avec `expert` (8) ; `reason` en clé i18n traduite par `/app` — la fiche ne l'affiche pas encore (feature 6).

**Types** : `SetupRecord`, `SetupRepo`, `setupRecordSchema` définis en 8, consommés en 9 ; `RatingRow` props `{ label, value, icon, outOf, max? }` en 6, test en 6 ; `Check.reason` en 8, clés `height.*` dans `fr.json` en 9 ; `buildVarietyIndex` en 3, endpoint en 10 ; `LANGS`/`pick` en 3, utilisés en 6 et 7 ; `Content.setups` ajouté en 9 (mettre à jour le type `Content` et `loadDir('setups', setupModelSchema)` dans `content/src/index.ts` — tâche 9, étape 7).

**Placeholders** : aucun « TBD » ; les valeurs numériques du moteur (`PRUNED_FRACTION`, `MARGIN`) sont marquées « règle à sourcer, feature 6 » — ce sont des constantes du socle, pas des trous. Le domaine public ou le nom de domaine restent des décisions du propriétaire (spec § 13), non des placeholders du plan.
