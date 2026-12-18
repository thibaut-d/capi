#!/usr/bin/env bash
# Usage : bash scripts/check-public-build.sh apps/web/dist (avant transfert vers brindilo.com).
set -euo pipefail
cd "${1:?répertoire de compilation requis}"
refuse() { echo "Publication refusée : $1" >&2; exit 1; }
grep -Fxq 'Disallow: /app/' robots.txt || refuse 'directive du jardin absente'
if grep -Eq '^Disallow:[[:space:]]*/[[:space:]]*$' robots.txt; then refuse 'site fermé aux robots'; fi
grep -Fxq 'Sitemap: https://brindilo.com/sitemap-index.xml' robots.txt || refuse 'adresse du plan'
grep -Fq 'https://brindilo.com/sitemap-' sitemap-index.xml || refuse 'plan du site absent'
for page in fr/index.html en/index.html fr/guide/index.html fr/varietes/index.html; do
  [ -s "$page" ] || refuse "$page absent"
  if grep -Fq 'name="robots" content="noindex"' "$page"; then refuse "$page hors index"; fi
done
grep -Fq 'name="robots" content="noindex"' app/index.html || refuse 'jardin indexable'
