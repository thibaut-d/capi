#!/usr/bin/env bash
# Déploie apps/web/dist sur le VPS OVH (ADR 0008), sans recharger Caddy :
#   1. envoie dist/ dans releases/<horodatage>/ (rsync, en réutilisant la version précédente pour ne
#      transférer que ce qui change) ;
#   2. bascule le lien relatif `current` vers cette version — rsync remplace un lien par renommage,
#      donc la bascule est atomique pour les visiteurs.
# La clé de déploiement est bridée côté serveur par `rrsync /srv/brindilo` : chemins relatifs à
# /srv/brindilo, rsync seulement. Les anciennes versions sont élaguées par une tâche cron du serveur.
#
# Usage : DEPLOY_HOST=<hôte> DEPLOY_KEY=<fichier de clé> [DEPLOY_KNOWN_HOSTS=<fichier>] scripts/deploy-vps.sh
# Retour arrière : relancer avec ROLLBACK_TO=<horodatage> (le lien pointe alors sur cette version).
set -euo pipefail

: "${DEPLOY_HOST:?DEPLOY_HOST manquant}"
: "${DEPLOY_KEY:?DEPLOY_KEY manquant}"
DEPLOY_USER="${DEPLOY_USER:-brindilo-deploy}"
DIST="${DIST:-apps/web/dist}"
SSH_OPTS=(-i "$DEPLOY_KEY" -o IdentitiesOnly=yes -o BatchMode=yes)
if [ -n "${DEPLOY_KNOWN_HOSTS:-}" ]; then
  SSH_OPTS+=(-o UserKnownHostsFile="$DEPLOY_KNOWN_HOSTS" -o StrictHostKeyChecking=yes)
fi
RSH="ssh ${SSH_OPTS[*]}"
REMOTE="$DEPLOY_USER@$DEPLOY_HOST"
STAGE_DIR="$(mktemp -d)"
trap 'rm -rf "$STAGE_DIR"' EXIT

if [ -n "${ROLLBACK_TO:-}" ]; then
  RELEASE="$ROLLBACK_TO"
else
  [ -f "$DIST/index.html" ] || { echo "Pas de $DIST/index.html : construire le site d'abord." >&2; exit 1; }
  if [ "$DEPLOY_HOST" = brindilo.com ]; then
    bash "$(dirname "$0")/check-public-build.sh" "$DIST"
  fi
  RELEASE="$(date -u +%Y%m%dT%H%M%SZ)"
  # --link-dest : chemin ancré à la racine de /srv/brindilo, comme l’exige rrsync ; les fichiers identiques à la version en ligne deviennent des liens durs côté serveur.
  rsync -a --delete --rsh="$RSH" --link-dest=/current/ "$DIST/" "$REMOTE:releases/$RELEASE/"
fi

ln -s "releases/$RELEASE" "$STAGE_DIR/current"
# On synchronise le *contenu* de STAGE_DIR (qui ne contient que le lien) vers la racine : rsync
# remplace alors le lien `current` existant. Viser `…:current` directement ferait entrer rsync dans
# le dossier pointé et y déposer le nouveau lien (constaté au premier déploiement de la CI).
rsync -rl --include=current --exclude='*' --rsh="$RSH" "$STAGE_DIR/" "$REMOTE:./"

# Vérification : on relit la cible du lien sur le serveur (rrsync permet --list-only).
LIVE="$(rsync -l --list-only --rsh="$RSH" "$REMOTE:current" | sed -n 's/.* -> //p')"
if [ "$LIVE" != "releases/$RELEASE" ]; then
  echo "Échec de la bascule : current pointe sur « $LIVE », attendu « releases/$RELEASE »." >&2
  exit 1
fi
echo "En ligne : releases/$RELEASE"
