#!/usr/bin/env bash
# Depuis Git Bash, avec Ubuntu/WSL, rsync et openssh-client. Aucune publication implicite.
set -euo pipefail
cd "$(dirname "$0")/.."
if [[ $# != 1 || ( $1 != --check && $1 != --local ) ]]; then
  echo 'Usage : bash scripts/deploy-wsl.sh --check | --local' >&2
  exit 2
fi
mode=$1
key=${DEPLOY_KEY:-$HOME/.ssh/brindilo_deploy}
known=${DEPLOY_KNOWN_HOSTS:-$HOME/.ssh/brindilo_known_hosts}
[[ -s $key && -s $known ]] || { echo "Clé ou empreinte SSH manquante." >&2; exit 1; }
win() { (cd "$(dirname "$1")" && echo "$(pwd -W)/$(basename "$1")"); }
if [[ $mode == --local ]]; then
  bash scripts/deploy-local.sh --local --build-only
fi

# Exécuter le transfert avec le script du poste, dans un répertoire indépendant des clés.
# Le fichier de clé temporaire reste en mémoire et est retiré à la sortie.
MSYS_NO_PATHCONV=1 wsl.exe -d Ubuntu --exec bash -c '
  set -euo pipefail
  command -v rsync >/dev/null
  command -v ssh >/dev/null
  cd "$(wslpath -u "$1")"
  umask 077
  d=$(mktemp -d /dev/shm/brindilo.XXXXXXXX)
  cleanup() { rm -f -- "$d/key" "$d/known"; rmdir "$d"; }
  trap cleanup EXIT
  install -m 600 "$(wslpath -u "$2")" "$d/key"
  install -m 600 "$(wslpath -u "$3")" "$d/known"
  export DEPLOY_HOST=brindilo.com DEPLOY_USER=brindilo-deploy
  export DEPLOY_KEY="$d/key" DEPLOY_KNOWN_HOSTS="$d/known"
  unset ROLLBACK_TO
  if [[ $4 == --check ]]; then
    rsync -l --list-only -e "ssh -o BatchMode=yes -o ConnectTimeout=10 -o IdentitiesOnly=yes -o UserKnownHostsFile=$d/known -o StrictHostKeyChecking=yes -i $d/key" "$DEPLOY_USER@$DEPLOY_HOST:current"
  elif [[ $4 == --local ]]; then
    DIST=tmp/deploy-worktree/apps/web/dist bash scripts/deploy-vps.sh
  else
    exit 2
  fi
' bash "$(pwd -W)" "$(win "$key")" "$(win "$known")" "$mode"
