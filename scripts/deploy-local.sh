#!/usr/bin/env bash
# Déploiement de main depuis le poste du propriétaire (Windows, Git Bash), sans la CI GitHub.
#
# Décision du propriétaire (2026-12-06) : pas d'abonnement payant aux minutes GitHub Actions.
# Le gate se lance en local (AGENTS.md § 9) ; ce script construit une révision en production dans
# une copie propre (git worktree sous tmp/, jamais le dossier de travail, où d'autres sessions ont
# souvent des changements non commités) et l'envoie au VPS avec scripts/deploy-vps.sh, exécuté
# dans un conteneur Alpine (rsync n'existe pas dans Git Bash). La clé reste sur le poste ; elle est
# copiée dans le conteneur le temps de l'envoi, en 600, puis disparaît avec lui.
#
# Usage : bash scripts/deploy-local.sh                        (construit puis envoie origin/main)
#         bash scripts/deploy-local.sh --local                (HEAD local, sans contacter origin)
#         bash scripts/deploy-local.sh --local --build-only   (contrôle sans transfert)
#         ROLLBACK_TO=<horodatage> bash scripts/deploy-local.sh   (retour arrière, sans construire)
# SKIP_BUILD=1 renvoie le dernier build de tmp/deploy-worktree sans reconstruire (envoi interrompu).
# DEPLOY_SHA=<commit> choisit une révision précise, déjà disponible sur le poste avec --local.
# Variables facultatives : DEPLOY_HOST (brindilo.com), DEPLOY_KEY (~/.ssh/brindilo_deploy),
# DEPLOY_KNOWN_HOSTS (~/.ssh/brindilo_known_hosts), SITE. Le site public exige STAGE=production.
set -euo pipefail

cd "$(dirname "$0")/.."
ROOT="$(pwd)"
DEPLOY_HOST="${DEPLOY_HOST:-brindilo.com}"
DEPLOY_KEY="${DEPLOY_KEY:-$HOME/.ssh/brindilo_deploy}"
DEPLOY_KNOWN_HOSTS="${DEPLOY_KNOWN_HOSTS:-$HOME/.ssh/brindilo_known_hosts}"
WT="$ROOT/tmp/deploy-worktree"
LOCAL=0
BUILD_ONLY=0
for arg in "$@"; do
  case "$arg" in
    --local) LOCAL=1 ;;
    --build-only) BUILD_ONLY=1 ;;
    *) echo "Option inconnue : $arg" >&2; exit 2 ;;
  esac
done
if (( LOCAL || BUILD_ONLY )) && [ -n "${ROLLBACK_TO:-}${SKIP_BUILD:-}" ]; then
  echo "Options incompatibles avec ROLLBACK_TO ou SKIP_BUILD." >&2
  exit 2
fi
if (( ! BUILD_ONLY )); then
  [ -f "$DEPLOY_KEY" ] || { echo "Clé introuvable : $DEPLOY_KEY" >&2; exit 1; }
  [ -f "$DEPLOY_KNOWN_HOSTS" ] || { echo "Empreinte du serveur introuvable : $DEPLOY_KNOWN_HOSTS" >&2; exit 1; }
  docker info >/dev/null 2>&1 || { echo "Docker ne répond pas : lancer Docker Desktop." >&2; exit 1; }
fi

if [ -n "${SKIP_BUILD:-}" ] && [ -z "${ROLLBACK_TO:-}" ]; then
  # SKIP_BUILD=1 : renvoie tmp/deploy-worktree déjà construit (envoi interrompu), sans reconstruire.
  [ -d "$WT/apps/web/dist" ] || { echo "Rien à renvoyer : $WT/apps/web/dist absent." >&2; exit 1; }
  echo "Envoi du build existant de tmp/deploy-worktree ($(git -C "$WT" rev-parse --short HEAD))"
elif [ -z "${ROLLBACK_TO:-}" ]; then
  if (( LOCAL )); then
    REF="${DEPLOY_SHA:-HEAD}"
  else
    git fetch -q origin main
    REF="${DEPLOY_SHA:-origin/main}"
  fi
  SHA="$(git rev-parse --verify --end-of-options "$REF^{commit}")"
  if [ -d "$WT" ]; then
    changes="$(git -C "$WT" status --porcelain)"
    [ -z "$changes" ] || { echo "Copie de déploiement modifiée : $WT" >&2; exit 1; }
    git -C "$WT" checkout -q --detach "$SHA"
  else
    git worktree add -q --detach "$WT" "$SHA"
  fi
  echo "Construction de $REF ($SHA) dans tmp/deploy-worktree"
  (cd "$WT" && pnpm install --frozen-lockfile --silent && STAGE=production SITE="${SITE:-https://brindilo.com}" pnpm --filter web build)
fi

# Contrôler aussi les renvois SKIP_BUILD et les versions antérieures au garde-fou du serveur.
if [ -z "${ROLLBACK_TO:-}" ]; then
  bash scripts/check-public-build.sh "$WT/apps/web/dist"
fi
if (( BUILD_ONLY )); then
  echo "Compilation de production vérifiée. Aucun transfert."
  exit 0
fi

# Chemins Windows pour Docker Desktop ; MSYS_NO_PATHCONV empêche Git Bash de réécrire /repo, /keys…
win() { (cd "$(dirname "$1")" && echo "$(pwd -W)/$(basename "$1")"); }
SRC="$ROOT"; [ -z "${ROLLBACK_TO:-}" ] && SRC="$WT"
MSYS_NO_PATHCONV=1 docker run --rm \
  -v "$(cd "$SRC" && pwd -W):/repo:ro" \
  -v "$(win "$DEPLOY_KEY"):/keys/deploy:ro" \
  -v "$(win "$DEPLOY_KNOWN_HOSTS"):/keys/known_hosts:ro" \
  -e DEPLOY_HOST="$DEPLOY_HOST" \
  -e ROLLBACK_TO="${ROLLBACK_TO:-}" \
  -w /repo \
  alpine:3.20 sh -c '
    set -e
    apk add --no-cache -q bash rsync openssh-client >/dev/null
    install -m 600 /keys/deploy /tmp/deploy
    install -m 644 /keys/known_hosts /tmp/known_hosts
    DEPLOY_KEY=/tmp/deploy DEPLOY_KNOWN_HOSTS=/tmp/known_hosts bash scripts/deploy-vps.sh
  '
