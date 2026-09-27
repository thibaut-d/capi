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

**Relevé du serveur (2026-09-27, lecture seule, avec l'accord du propriétaire).**
- Ubuntu 24.04 LTS ; 13 Go libres sur 38 ; mémoire largement disponible ; `rsync` installé.
- Les ports 80 et 443 sont tenus par **Caddy 2.11 dans Docker**, service `caddy` du projet compose
  de hyphagraph (`/srv/hyphagraph/docker-compose.remote-dev.yml`) ; son Caddyfile est
  `/srv/hyphagraph/deploy/caddy/Caddyfile.dev`, **versionné dans le dépôt hyphagraph** (un
  redéploiement de hyphagraph l'écrase). Caddy obtient et renouvelle seul les certificats
  Let's Encrypt : rien à installer pour le HTTPS.
- Aucun Nginx ni Apache. `/srv` ne contient que `hyphagraph`.

**Mise en œuvre retenue (découle du relevé).**
1. *Dans le dépôt hyphagraph* (deux lignes, une fois) : le Caddyfile se termine par
   `import /etc/caddy/sites/*.caddy`, et le service `caddy` monte `/srv/caddy-sites` sur
   `/etc/caddy/sites` et `/srv/brindilo` sur `/srv/brindilo`, tous deux en lecture seule. Chaque
   site garde ainsi son propre bloc, sans que hyphagraph connaisse Brindilo.
2. *Dans ce dépôt* : `deploy/brindilo.caddy` — `brindilo.com, www.brindilo.com` (seul le .com a été
   réservé, le 2026-09-27), redirection de `www` vers `brindilo.com`, `root * /srv/brindilo/current`,
   `file_server`, `encode zstd gzip`, cache long pour `/_astro/*`, aucun cache pour `sw.js`, le
   manifeste et le HTML, CSP, page 404 d'Astro.
3. *Déploiement* : un utilisateur `brindilo-deploy` sans sudo ni Docker, qui n'écrit que dans
   `/srv/brindilo` ; la CI envoie `dist/` dans `/srv/brindilo/releases/<horodatage>` puis bascule le
   lien relatif `current` ; on garde les cinq dernières versions. Aucun rechargement de Caddy pour une
   mise à jour du contenu ; un rechargement (`caddy reload`) seulement quand `brindilo.caddy` change,
   fait par le propriétaire.

**À faire.**
- ~~Relevé du serveur~~ fait (ci-dessus).
- ~~Étape 1 (dépôt hyphagraph)~~ **faite le 2026-09-27** avec le feu vert du propriétaire : commit
  « Serve extra sites from /srv/caddy-sites alongside hyphagraph » sur la branche déployée
  `codex/expand-extraction-observational-types` (poussée avec ses deux commits en attente, session
  hyphagraph abandonnée), dossiers `/srv/caddy-sites` et `/srv/brindilo` créés, configuration validée
  par `caddy validate`, conteneur Caddy recréé (`docker compose -p hyphagraph-dev -f
  docker-compose.remote-dev.yml up -d --no-deps caddy`) ; algiagraph.com répond 200 avant et après.
  **À ne pas perdre** : cette branche n'est pas `main` — le changement doit rejoindre `main` de
  hyphagraph (fusion ou PR) avant tout déploiement depuis une autre branche.
- ~~Étapes 2 et 3~~ **faites le 2026-09-27** : utilisateur `brindilo-deploy` (mot de passe
  verrouillé, ni sudo ni Docker), clé dédiée bridée par `command="/usr/bin/rrsync /srv/brindilo",restrict`
  (vérifié : toute autre commande est refusée), élagage quotidien à cinq versions (cron de
  l'utilisateur) ; `deploy/brindilo.caddy` posé dans `/srv/caddy-sites/`, Caddy validé puis rechargé
  (algiagraph.com toujours en 200) ; premier envoi par `scripts/deploy-vps.sh` (`--link-dest=/current/`,
  ancré à la racine comme l'exige rrsync). Vérifié en ligne : https://brindilo.com en 200, certificat
  Let's Encrypt, `www` redirigé en 301, `noindex` et `robots.txt` en `Disallow` (préversion), zstd,
  cache d'un an sur `/_astro/*`, `no-cache` sur les pages et `sw.js`, page 404 d'Astro. Job `deploy` de
  la CI remplacé (rsync, secrets `BRINDILO_DEPLOY_KEY`, `BRINDILO_DEPLOY_HOST`,
  `BRINDILO_KNOWN_HOSTS`) ; `wrangler.toml` et la dépendance `wrangler` retirés.
- Secrets GitHub posés le 2026-09-27 (`gh secret set`, clé lue depuis son fichier, jamais affichée).
  Premier déploiement par la CI : la bascule visait `…:current` et rsync était entré dans l'ancienne
  version ; corrigé (rsync récursif du contenu d'un dossier ne contenant que le lien, puis relecture
  de la cible par `--list-only`, échec explicite sinon). Vérifié ensuite de bout en bout par la CI.
- Sécurité, hors Brindilo, signalée au propriétaire : le serveur SSH accepte encore les mots de
  passe (`PasswordAuthentication yes`) ; le Caddyfile de hyphagraph n'est pas formaté (`caddy fmt`).
- *Historique — pour une session Opus* (décision du propriétaire, 2026-09-27 : le DevOps et les
  serveurs ne sont pas confiés à Sonnet) : job de déploiement rsync dans la CI, configuration de
  l'hôte virtuel et des en-têtes (fichier dans `deploy/`), procédure de retour arrière dans
  `README.md`, retrait de `wrangler.toml`, spec socle § 8 et SPEC.md alignés.
- *Actions du propriétaire* : ~~faire pointer les enregistrements DNS `A` / `AAAA` de brindilo.com
  et de `www` vers le VPS~~ fait le 2026-09-27 et vérifié le même jour (serveurs OVH faisant
  autorité, Google, Cloudflare : A et AAAA de la racine et de `www` sur le VPS) ; ajouter la clé de déploiement et le secret GitHub.
