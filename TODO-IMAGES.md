# TODO — Images à produire (pour ChatGPT Codex)

Point d'entrée Codex : [TODO-CODEX.md](TODO-CODEX.md) (images + Reddit). Ce fichier reste la liste des images.

Liste des images à générer ou à trouver. Le pipeline, les formats et le manifeste sont décrits dans
[docs/content/images.md](docs/content/images.md) ; la charte visuelle dans
[docs/content/prompts/visual-charter.md](docs/content/prompts/visual-charter.md) ; les fiches de
référence dans [docs/design/reference/](docs/design/reference/).

Règles (chemins et commandes corrigés le 2026-09-23) : une entrée par image ; le prompt est complet
et se suffit ; **jamais de texte dans l'image** ; format WebP, déposé dans
`apps/web/public/images/varieties/<chemin>` ; ajouter l'entrée au manifeste
`packages/content/images.json` (tableau d'objets, `"license": "generated"` **avec** son `prompt`) ;
`pnpm validate:content` puis `pnpm --filter web build` doivent passer ; statut `todo` → `done`
(ou `rejected` avec le motif, puis nouveau prompt).

## Format d'une entrée

```
### <chemin cible>
- Statut : todo | done | rejected
- Taille : 1600 px de large, vertical 4:5 | carré | bandeau 3:1
- Style : photo réaliste premium | illustration simple et colorée | pictogramme plein
- Référence : docs/design/reference/<fichier>.png (pour l'ambiance, jamais pour le contenu)
- Prompt : …
- Commentaire : … (si rejected)
```

## Socle

_Le socle n'a pas encore été implémenté ; les entrées apparaîtront avec la première fiche
(Carolina Reaper) : héros, fruit, coupe du fruit, et les coups de pinceau du design system._
