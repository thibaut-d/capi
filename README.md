# Capi

Capi est un guide et un planificateur de culture des piments, hors ligne et sans serveur : on décrit
où l'on peut cultiver, ce qu'on aime et quelles graines on a, et l'app dit quoi planter, où, quand
et pourquoi. C'est une PWA (Astro + îlots React) construite pour deux lecteurs à la fois, un enfant
dyslexique et un adulte expert ; l'application mobile suivra dans le même monorepo.

Le produit : [SPEC.md](SPEC.md). La méthode : [AGENTS.md](AGENTS.md) (et [CLAUDE.md](CLAUDE.md)
pour Claude Code). Les chantiers : [TODO.md](TODO.md). Les raisons : [docs/decisions/](docs/decisions/).

## Lancer

Node 22 et pnpm 10.

```
pnpm install
pnpm --filter web dev        # http://localhost:4321/fr/
```

Site construit : `pnpm --filter web build` puis `pnpm --filter web preview`.

## Quality gate

Chaque commande séparément, chaque code de sortie lu ; la même séquence tourne en CI
(`.github/workflows/ci.yml`).

```
pnpm lint
pnpm typecheck
pnpm test
pnpm validate:content
pnpm build:refs
pnpm build:tokens              # dist/tokens.css doit être à jour (pnpm --filter @capi/tokens build)
pnpm --filter web build
pnpm --filter web e2e          # une fois : pnpm --filter web exec playwright install chromium
pnpm --filter web lighthouse   # reconstruit lui-même en STAGE=production ; Chrome installé, ou CHROME_PATH vers un Chromium
```

`lighthouse` reconstruit `dist/` en production : relancer `pnpm --filter web build` avant un nouvel
`e2e` si l'on veut tester la préversion (celle que sert le site tant que `STAGE` n'est pas
`production` : `noindex` sur chaque page, `robots.txt` fermé, pas de plan du site).

## Structure

```
capi/
├── packages/
│   ├── content/      données éditoriales validées : schemas/ (Zod), crops/, varieties/, pages/, paths/,
│   │                 glossary/, setups/, images.json, refs/climate/ (produit par tools/refs), src/index.ts
│   ├── domain/       logique pure, sans React ni DOM : setup/ (schéma), recommend/ (checkHeight), repo/
│   └── tokens/       couleurs, typo, espacements → dist/tokens.css (pnpm build:tokens vérifie)
├── apps/web/         Astro statique + PWA : src/pages/[lang]/ (fiche, guide, recherche), src/pages/app/
│                     (l'application React : src/app/ — routeur, Dexie, écrans, i18n), src/ui/, src/i18n/,
│                     public/ (polices, icônes, images), e2e/ (Playwright + axe), lighthouserc.cjs
├── tools/
│   ├── validate-content/   pnpm validate:content
│   └── refs/               pnpm build:refs (climat → packages/content/refs)
├── docs/             product/vision.md, superpowers/specs/, superpowers/plans/, content/ (notes et preuves),
│                     design/reference/, decisions/
├── sources/ scripts/ ideas/   matière première, pipelines hérités, boîte d'entrée
└── wrangler.toml     déploiement Cloudflare Workers (assets statiques)
```

## Déploiement

`main` se déploie sur Cloudflare Workers en assets statiques (`wrangler.toml`, ADR 0006).

- Une fois, par le propriétaire : `pnpm exec wrangler login` puis `pnpm run deploy` (construit le
  site et publie sur l'URL `*.workers.dev` ; `run` est obligatoire, `pnpm deploy` seul est une
  commande interne de pnpm).
- Ensuite, le job `deploy` de la CI publie chaque push sur `main`, après le gate. Il a besoin du
  secret GitHub `CLOUDFLARE_API_TOKEN` (jeton « Edit Cloudflare Workers ») ; tant que le secret
  n'existe pas, ce job est sauté (toutes ses étapes passent en *skipped*, le job reste vert) et
  seul le gate compte.
- URL publique : le propriétaire renseigne la variable de dépôt GitHub `SITE` (Settings → Secrets
  and variables → Actions → Variables) avec l'URL réelle — `https://<nom>.workers.dev` ou le
  domaine — pour que `hreflang`, canoniques et sitemap pointent vers le vrai site ; en local,
  `SITE=https://… pnpm --filter web build` fait de même. Sans elle, `astro.config.mjs` retombe sur
  `https://capi.example`.
- **Préversion par défaut, mise en ligne explicite.** Tant que la variable de dépôt `STAGE` ne vaut
  pas `production`, tout déploiement est une préversion invisible des moteurs : `noindex` sur chaque
  page, `robots.txt` en `Disallow: /`, pas de plan du site. On peut donc déployer sur `*.workers.dev`
  pour tester sur téléphone sans rien exposer. Le gate de la CI construit toujours en `production`
  (plan du site et budgets SEO vérifiés). La mise en ligne = poser `STAGE=production` le jour venu.

## Licences

- Le code est privé pour l'instant.
- Polices : SIL OFL 1.1 et Apache 2.0, détail dans [apps/web/public/fonts/LICENSES.md](apps/web/public/fonts/LICENSES.md).
- Images de contenu : chacune a son entrée (licence, auteur, source, texte alternatif) dans
  [packages/content/images.json](packages/content/images.json), validée en CI ; seulement libres de
  droits (Wikimedia Commons, Creative Commons sans NC/ND, domaine public) ou générées sur prompt.
- Sources documentaires : lues et citées, jamais recopiées ; droits notés par entrée dans `sources/`.
