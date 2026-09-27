# 0008 — Hébergement sur le VPS OVH du propriétaire

Date : 2026-09-27. Statut : accepté (décision du propriétaire). **Remplace la partie « Hébergement »
de [0006](0006-web-first-monorepo.md)** (Cloudflare Workers avec assets statiques) ; le reste de 0006
(web d'abord, monorepo) ne change pas.

**Contexte.** Le propriétaire entretient déjà un VPS OVH (gamme VPS 2020 Essential : 2 vCores, 8 Go,
40 Go, Gravelines, sauvegarde automatisée quotidienne) qui sert un autre site (hyphagraph). Il a
préféré un seul endroit, qu'il connaît et maintient déjà, à un second fournisseur. Le site Brindilo
est statique (Astro + PWA) : aucun service à faire tourner pour le servir. Domaines chez OVH
(registraire), [ADR 0007](0007-nom-public-brindilo.md).

**Décision.** Brindilo est servi par le VPS OVH, à côté du site existant :
- un hôte virtuel de plus dans le serveur web déjà en place (à relever sur le serveur : Nginx,
  Apache, Caddy ou conteneur), racine `…/brindilo/current` ;
- HTTPS par Let's Encrypt, renouvellement automatique ;
- déploiement par la CI : après le gate vert sur `main`, `pnpm --filter web build` en
  `STAGE=production`, puis envoi de `apps/web/dist/` par **rsync sur SSH** vers un dossier daté, et
  bascule d'un lien `current` (retour arrière = rebasculer le lien) ;
- une **clé SSH de déploiement dédiée**, limitée à ce dossier, rangée dans les secrets GitHub ;
  jamais d'adresse, de nom d'hôte ni de clé dans le dépôt ;
- en-têtes servis par le serveur web : cache long pour les fichiers à empreinte (`/_astro/*`), pas
  de cache pour `sw.js` et le manifeste, CSP, types MIME `webmanifest` et `woff2`.

**Conséquences.**
- Coût supplémentaire nul ; tout chez OVH.
- Pas de CDN mondial : très bien pour la France et l'Europe, plus lent au loin ; un CDN pourra se
  placer devant plus tard sans changer le déploiement.
- Le VPS devient un point unique : une panne ou une maintenance coupe les deux sites.
- Le futur petit service de paiement (feature 13) et le stockage des images de contenu (prévus sur
  Workers et R2 dans 0006) sont à reprendre quand la feature 13 sera spécifiée : service sur le VPS
  ou service géré, à décider alors.
- `wrangler.toml` et le job `deploy` de `.github/workflows/ci.yml` sont à remplacer.

**À faire.**
- *Relevé du serveur* (serveur web, utilisateur, dossiers, pare-feu) : à faire avec l'accord du
  propriétaire, sans rien modifier sur le serveur sans son feu vert.
- *Pour Sonnet*, une fois le relevé fait : job de déploiement rsync dans la CI, configuration de
  l'hôte virtuel et des en-têtes (fichier dans `deploy/`), procédure de retour arrière dans
  `README.md`, retrait de `wrangler.toml`, spec socle § 8 et SPEC.md alignés.
- *Actions du propriétaire* : faire pointer les enregistrements DNS `A` / `AAAA` de brindilo.com et
  brindilo.fr vers le VPS dans la zone DNS OVH ; ajouter la clé de déploiement et le secret GitHub.
