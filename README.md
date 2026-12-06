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

### Sauvegarder les sources hors Git

Les images brutes, fiches illustrées et documents de référence lourds placés sous `sources/` sont
ignorés par Git. Ils peuvent être sauvegardés dans un dossier local synchronisé par Google Drive
pour ordinateur. La configuration est propre au clone et reste dans `.git/` :

```powershell
pnpm sources:configure -- "G:\Mon Drive\Capi-sources"
pnpm sources:status                          # montre les ajouts, conflits et fichiers récupérables
pnpm sources:backup                          # envoie seulement les ajouts et changements
pnpm sources:restore                         # récupère les absents, sans écraser les conflits
pnpm sources:restore -- --overwrite          # Drive remplace les conflits, après vérification
```

La sauvegarde ne supprime jamais un fichier parce qu'il a disparu du dépôt. Avant chaque
remplacement, l'ancienne version est conservée dans `history/` sur Drive. Sur une nouvelle machine,
il suffit de cloner le dépôt, de relancer `sources:configure` vers le même dossier Drive, puis
`sources:restore`. La variable `CAPI_SOURCES_DRIVE_DIR` peut remplacer la configuration locale.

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
└── deploy/           brindilo.caddy (bloc Caddy du site sur le VPS)
```

## Déploiement

`main` se déploie sur **https://brindilo.com**, servi par le VPS OVH du propriétaire derrière le
Caddy qu'il partage avec hyphagraph ([ADR 0008](docs/decisions/0008-hebergement-vps-ovh.md)). Le
DevOps et les serveurs sont réservés à une session Opus (décision du propriétaire, 2026-09-27).

- **Déploiement depuis le poste (voie actuelle).** Décision du propriétaire, 2026-12-06 : pas
  d'abonnement payant aux minutes GitHub Actions ; les jobs de la CI ne démarrent plus (dépôt privé,
  quota gratuit épuisé). Après un gate local vert (AGENTS.md § 9) et un push sur `main` :
  `bash scripts/deploy-local.sh`. Le script construit `origin/main` en préversion dans une copie
  propre (`tmp/deploy-worktree`, jamais le dossier de travail partagé par les sessions) puis lance
  `scripts/deploy-vps.sh` dans un conteneur Alpine (Docker Desktop requis : rsync n'existe pas dans
  Git Bash). Il lit la clé `~/.ssh/brindilo_deploy` et l'empreinte `~/.ssh/brindilo_known_hosts`
  (vérifiée le 2026-12-06 : même clé d'hôte que le VPS déjà connu). Retour arrière :
  `ROLLBACK_TO=<horodatage> bash scripts/deploy-local.sh`.
- Le job `deploy` de la CI (quand elle tourne) construit le site après le gate et lance `scripts/deploy-vps.sh` : rsync
  de `apps/web/dist` dans `/srv/brindilo/releases/<horodatage>`, puis bascule du lien `current`.
  Aucun rechargement de Caddy. Une tâche cron du serveur ne garde que les cinq dernières versions.
- Secrets GitHub (Settings → Secrets and variables → Actions) : `BRINDILO_DEPLOY_KEY` (clé privée
  de déploiement, bridée côté serveur par `rrsync /srv/brindilo`), `BRINDILO_DEPLOY_HOST`,
  `BRINDILO_KNOWN_HOSTS` (empreinte du serveur, ligne `ssh-keyscan`). Sans la clé, le job est sauté
  et reste vert.
- **Retour arrière** : `ROLLBACK_TO=<horodatage> DEPLOY_HOST=… DEPLOY_KEY=… bash scripts/deploy-vps.sh`
  rebascule `current` sur une version gardée.
- **Bloc Caddy** : `deploy/brindilo.caddy`, copié à la main dans `/srv/caddy-sites/` puis
  `docker exec hyphagraph-dev-caddy-1 caddy reload --config /etc/caddy/Caddyfile --adapter caddyfile`.
- URL publique : la variable de dépôt `SITE` vaut `https://brindilo.com` par défaut dans la CI ; en
  local, `SITE=https://brindilo.com pnpm --filter web build`. Sans elle, `astro.config.mjs` retombe
  sur `https://capi.example`.
- **Préversion par défaut, mise en ligne explicite.** Tant que la variable de dépôt `STAGE` ne vaut
  pas `production`, tout déploiement est une préversion invisible des moteurs : `noindex` sur chaque
  page, `robots.txt` en `Disallow: /`, pas de plan du site. brindilo.com peut donc servir de préversion
  pour tester sur téléphone sans rien exposer. Le gate de la CI construit toujours en `production`
  (plan du site et budgets SEO vérifiés). La mise en ligne = poser `STAGE=production` le jour venu.

## Licences

- Le code est privé pour l'instant.
- Polices : SIL OFL 1.1 et Apache 2.0, détail dans [apps/web/public/fonts/LICENSES.md](apps/web/public/fonts/LICENSES.md).
- Images de contenu : chacune a son entrée (licence, auteur, source, texte alternatif) dans
  [packages/content/images.json](packages/content/images.json), validée en CI ; seulement libres de
  droits (Wikimedia Commons, Creative Commons sans NC/ND, domaine public) ou générées sur prompt.
- Sources documentaires : lues et citées, jamais recopiées ; droits notés par entrée dans `sources/`.
