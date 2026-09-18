# Sources de travail

Matière première pour rédiger le contenu de Capi. Rien ici n'est du contenu final ; le contenu
final vit dans `src/content/` (JSON validé par Zod) et sa planification dans `docs/content/`.

- `guide/` — arborescence du [plan du guide](../docs/content/guide-plan.md) : un dossier par
  domaine, par page, par collection, par variété ; chaque dossier a un `readme.md` (ce que la page
  doit contenir, fiches brouillon présentes). Généré par `scripts/build-guide-tree.mjs` ; les fiches
  brouillon ChatGPT y ont été rangées par `scripts/sort-draft-cards.mjs`. Les images (1,5 Go) restent
  hors git, seuls les readmes et les descriptions JSON sont versionnés.
- À venir : notes markdown avec URL pour les sources trouvées sur internet (par domaine ou par
  page, dans le dossier de la page concernée), documents téléchargés (PDF, ignorés par git).

Voir aussi `ideas/` (boîte d'entrée du propriétaire) et
[docs/content/sources-catalogue.md](../docs/content/sources-catalogue.md) (catalogue des sites de référence).
