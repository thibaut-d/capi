# 0006 — Web d'abord, en monorepo

Date : 2026-09-18. Complété le 2026-09-20 (hébergement). Statut : accepté ; précise le calendrier
de 0001 sans l'annuler.

**Contexte.** Le premier format prévu était l'app mobile. Or le catalogue et le guide sont du
contenu indexable, partageable par URL, et le premier public se trouve sur le web (recherche,
forums, marchés déjà équipés) ; un store ajoute des frais, des délais et un compte développeur.
Expo web n'offre pas de PWA de première classe et charge le runtime React Native Web sur chaque
page.

**Décision.** La PWA sort en premier : Astro en sortie statique, îlots React pour l'interactif,
application `/app` en React (TanStack Router, Dexie), `@vite-pwa/astro`. Monorepo pnpm où
`packages/content`, `packages/domain` et `packages/tokens` ne dépendent d'aucune plateforme ;
`apps/mobile` (Expo) viendra ensuite dans le même dépôt. Hébergement (2026-09-20) : **Cloudflare
Workers avec assets statiques** (`wrangler.toml`, `wrangler deploy`) plutôt que Cloudflare Pages —
un seul modèle de déploiement pour aujourd'hui (statique) et pour demain (une fonction pour Stripe,
R2 pour les images), URL `*.workers.dev` avant le nom de domaine.

**Conséquences.** Canal d'acquisition à coût ≈ 0, zéro store ; contenu, moteur et jetons partagés
avec le mobile sans réécriture ; les cinq règles de dépendance (AGENTS.md § 6) sont ce qui rend ce
partage réel. Le déploiement de `main` est automatique dès que le secret `CLOUDFLARE_API_TOKEN`
existe dans la CI.
