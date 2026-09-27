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

## Parcours « Commencer » (guide en écrans, spec 2026-09-27)

Une illustration par écran, **placée au-dessus du titre de l'écran** ; tant qu'elle manque, l'écran
montre un picto et le chiffre clé en grand, donc rien ne presse, mais chaque image livrée rend la page
plus lisible pour l'enfant. Dépôt : `apps/web/public/images/guide/<page>/<écran>.webp` ; manifeste :
`"path": "guide/<page>/<écran>.webp"` ; puis ajouter `"image": "guide/<page>/<écran>.webp"` à l'écran
dans `packages/content/pages/<page>.json` (le validateur refuse une image absente du manifeste).

**Style commun à tout le parcours** (à recopier en tête de chaque prompt) : illustration simple et
colorée, à plat, contours épais et arrondis, fond crème uni (#F3EEE6), une seule scène centrée, gros
plan sur le geste ou l'objet, mains d'enfant (9-11 ans) quand il y a un geste, couleurs vives mais
douces (rouge piment #D2261C, vert feuille #2E8B3A, jaune soleil #F5B800), **aucun texte, aucun
chiffre, aucune lettre dans l'image**, pas de mascotte, pas de décor de fond ; format paysage 4:3,
1200 × 900 px ; lisible en vignette de 72 px.

### guide/semer-une-graine-de-piment/le-materiel.webp
- Statut : todo
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Sur une table, posés côte à côte et bien séparés : un sac ouvert de terreau fin et sombre, trois petits godets carrés vides de 7 cm, un tapis chauffant plat rectangulaire noir avec son fil, un brumisateur transparent à gâchette. Vue de trois quarts, tout est reconnaissable d'un coup d'œil.

### guide/semer-une-graine-de-piment/humidifie.webp
- Statut : todo
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Une main d'enfant presse une poignée de terreau humide au-dessus d'un godet : le terreau tient en boule, quelques gouttes perlent, aucune flaque. Le terreau est sombre et brillant d'humidité, pas boueux.

### guide/semer-une-graine-de-piment/une-graine.webp
- Statut : todo
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Vue de dessus d'un godet carré rempli de terreau lisse ; au centre, une seule graine de piment plate, beige, en forme de petite virgule, posée à plat ; deux doigts d'enfant viennent de la lâcher.

### guide/semer-une-graine-de-piment/recouvre.webp
- Statut : todo
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Coupe transversale d'un godet de 7 cm de haut, comme une vue en tranche : le terreau remplit le godet, la graine est couchée à plat **à 0,5 cm sous la surface** (la couche au-dessus de la graine fait environ un quinzième de la hauteur du godet), un doigt tasse doucement la surface. Pas de règle, pas de chiffre : la profondeur se voit à la proportion.

### guide/semer-une-graine-de-piment/au-chaud.webp
- Statut : todo
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Des godets posés sur un tapis chauffant noir, sous un couvercle transparent légèrement embué ; un brumisateur envoie un nuage de fines gouttelettes (pas un jet) ; une petite sonde de thermomètre est plantée **dans le terreau** d'un godet, pas posée sur le tapis. Ambiance chaude, légère lueur orangée.

### guide/semer-une-graine-de-piment/patience.webp
- Statut : todo
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Trois godets alignés de gauche à droite montrant la levée dans le temps : le premier, terreau nu ; le deuxième, une petite crosse vert pâle qui sort de terre ; le troisième, une plantule droite avec deux feuilles rondes (cotylédons) ouvertes. Pas de flèche, pas de calendrier.

## Socle

_Le socle n'a pas encore été implémenté ; les entrées apparaîtront avec la première fiche
(Carolina Reaper) : héros, fruit, coupe du fruit, et les coups de pinceau du design system._
