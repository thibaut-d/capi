# TODO — Images à produire (pour ChatGPT Codex)

Point d'entrée Codex : [TODO-CODEX.md](TODO-CODEX.md) (images + Reddit). Ce fichier reste la liste des images.

Liste des images à générer ou à trouver. Le pipeline, les formats et le manifeste sont décrits dans
[docs/content/images.md](docs/content/images.md) ; la charte visuelle dans
[docs/design/charte-graphique.md](docs/design/charte-graphique.md) ; les fiches de
référence dans [docs/design/reference/](docs/design/reference/).

Règles (chemins et commandes corrigés le 2026-09-23) : une entrée par image ; le prompt est complet
et se suffit ; **jamais de texte dans l'image** ; format WebP, déposé dans
`apps/web/public/images/varieties/<chemin>` pour les variétés ou `apps/web/public/images/<chemin>` pour le guide ; ajouter l'entrée au manifeste
`packages/content/images.json` (tableau d'objets, `"license": "generated"` **avec** son `prompt`) ;
`pnpm validate:content` puis `pnpm --filter web build` doivent passer ; statut `todo` → `done`
(ou `rejected` avec le motif, puis nouveau prompt).

## Priorité du 2026-11-05 : tout passer en photoréaliste

Décision du propriétaire ([charte graphique](docs/design/charte-graphique.md) § 2,
[ADR 0009](docs/decisions/0009-charte-premium-photorealiste.md)) : **le dessin à plat et la planche peinte sont
abandonnés.** Les entrées `done` ci-dessous gardent la trace de ce qui a été fait, mais leur style et leurs
« mains d'enfant » sont **obsolètes** : on ne les réutilise pas. Un prompt repris d'ici garde son sujet et prend
le style commun de la charte.

Les vraies photos libres ont été posées le 2026-11-05 ; le lot complémentaire ci-dessous a été achevé le 2026-11-06.

## Format d'une entrée

```
### <chemin cible>
- Statut : todo | done | rejected
- Taille : 1600 px de large, vertical 4:5 | carré | bandeau 3:1
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/<fichier>.png (pour l'ambiance, jamais pour le contenu)
- Prompt : …
- Commentaire : … (si rejected)
```

<!-- prompts-photoreal:debut -->
## Lot photoréaliste du 2026-11-05 (généré par `scripts/build-photoreal-prompts.mjs`)

**Lot initial de 94 images : 94 livrées le 2026-11-06, 0 restent à produire : 0 pour le guide, 0 fiches de variétés.** Une vraie photo libre a déjà été cherchée sur Wikimedia Commons, sans résultat retenu. Toutes les images sont photoréalistes, avec des proportions réalistes, et relues avant livraison.

État initial des champs de fiche incomplets sur le fruit (avant génération) : les portraits ont été relus contre les notes de sources, complétées lorsque nécessaire dans les dossiers concernés. Les champs structurés ne sont pas déduits des images générées. Liste initiale : 7-pot-bubblegum (couleur, forme, taille) ; 7-pot-chaguanas (taille) ; aji-omnicolor (forme, taille) ; aji-pineapple (couleur, forme, taille) ; aji-white-fantasy (forme, taille) ; anaheim (couleur, forme, taille) ; aribibi-gusano (couleur, forme, taille) ; bahamian-goat (taille) ; basket-of-fire (taille) ; big-yellow-mama (taille) ; biquinho (couleur, forme, taille) ; borg-9 (taille) ; buena-mulata (couleur, forme, taille) ; bulgarian-carrot (couleur, forme, taille) ; carbonero (taille) ; chupetinho (couleur, taille) ; death-spiral (taille) ; diavolicchio-calabrese (taille) ; explosive-ember (taille) ; fidalgo-roxa (taille) ; fish-pepper (couleur, forme, taille) ; golden-nugget (taille) ; goronong (taille) ; jalapeno-m (couleur, forme, taille) ; jamaican-hot (taille) ; jays-red-ghost-scorpion (taille) ; lemon-starrburst (taille) ; marconi (couleur) ; naga-morich (couleur, forme, taille) ; piment-vegetarien (couleur, forme, taille) ; pink-tiger (couleur, forme, taille) ; primotalii (couleur) ; purple-tiger (forme) ; purple-ufo (taille) ; ring-of-fire (taille) ; sweet-banana (taille) ; zebrange (couleur, forme, taille).

Dépôt : variétés dans `apps/web/public/images/varieties/<chemin>`, guide dans `apps/web/public/images/<chemin>`. Manifeste : `"license": "generated"` avec le prompt réellement utilisé. Puis `pnpm validate:content` et `pnpm --filter web build`.

### Commencer par ce pilote

Pilote livré le 2026-11-06 : les trois premières images de chaque liste, comparées à `docs/design/reference/charte-2026-11/` et contrôlées sur mobile. Prompts réellement utilisés dans le manifeste ; conserver ce rendu pour le reste du lot.

## Guide : 34 images

### guide/semer-une-graine-de-piment/le-materiel.webp
- Statut : done — 2026-11-06, pilote photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image pédagogique de guide de semis Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Sur une table de bois clair, posés côte à côte et bien séparés : un petit sac kraft neutre ouvert contenant du terreau fin et sombre, trois petits godets carrés vides de 7 cm, un tapis chauffant plat rectangulaire noir avec son fil électrique et un brumisateur transparent à gâchette. Vue de trois quarts, tout est reconnaissable d'un coup d'œil. Les quatre types de matériel forment une composition unique lisible. Aucun emballage imprimé. Tous les godets sont identiques, le brumisateur est de taille usuelle (environ 20 cm de haut), le tapis peut accueillir plusieurs godets. Netteté suffisante sur chaque objet essentiel, arrière-plan doux. Aucun objet géant ni miniature, aucune main.

### guide/semer-une-graine-de-piment/humidifie.webp
- Statut : done — 2026-11-06, pilote photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: guide de semis Brindilo, image seule paysage 4:3, cible 1200 × 900. Sujet : une seule main d'adulte presse doucement une petite poignée de terreau de semis humide, au-dessus d'un petit godet carré noir de 7 cm. La boule de terreau tient entre les doigts, quelques gouttes d'eau claires perlent sous la motte et tombent vers le godet. Le terreau est sombre, granuleux, humidifié, jamais boueux ; aucune flaque. Vue rapprochée de trois quarts, main et texture du terreau nettes, godet visible en dessous. Proportions anatomiques naturelles : cinq doigts au total, une motte qui tient dans la paume et un godet large de 7 cm. Table horticole sobre, fond de jardin vert flou. Pas de visage, pas d'enfant, pas de gant, pas de texte, pas de watermark. Le geste doit être compris immédiatement.

### guide/semer-une-graine-de-piment/une-graine.webp
- Statut : done — 2026-11-06, pilote photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: guide de semis Brindilo, image seule paysage 4:3, cible 1200 × 900. Sujet : vue du dessus d'un seul petit godet carré noir de 7 cm de large, rempli de terreau de semis fin, humide et égalisé. Au centre de la surface sombre, une seule graine de piment beige pâle de 3 à 4 mm, plate et légèrement réniforme, vient d'être déposée. Le pouce et l'index d'une main adulte, au bord du cadre, sont entrouverts et se retirent après l'avoir lâchée. La graine occupe environ un vingtième de la largeur du godet : elle est minuscule, bien visible par contraste mais jamais surdimensionnée. Les doigts font environ 15 à 20 mm de large. Aucun trou profond, graine encore à la surface, aucune autre graine. Composition sobre sur table claire, texture fine du terreau lisible, godet et graine nets, arrière-plan discret. Pas de texte ni d'annotation.

### guide/semer-une-graine-de-piment/recouvre.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Coupe transversale d'un godet de 7 cm de haut, en coupe réaliste comme une photo de pot scié : le terreau remplit le godet, la graine est couchée à plat **à 0,5 cm sous la surface** (la couche au-dessus de la graine fait environ un quinzième de la hauteur du godet), un doigt tasse doucement la surface. Pas de règle, pas de chiffre : la profondeur se voit à la proportion. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou les étapes doivent être lisibles immédiatement. Tous les éléments pédagogiques restent nets. Pour une coupe ou un cycle : photomontage scientifique réaliste de matière, aucune flèche, aucune annotation. Révision : Corriger uniquement l'échelle pédagogique : le godet mesure 7 cm de large et 7 cm de haut. La graine entière doit mesurer 3 mm, soit un vingt-troisième de la largeur intérieure visible du godet : réduire la graine à environ 40% de sa taille actuelle. Placer le haut de la graine à 0,5 cm sous la surface du terreau, soit un quatorzième de la hauteur du pot. Garder le doigt adulte, le pot scié, la lumière et les matières identiques. Aucune annotation ni texte.

### guide/semer-une-graine-de-piment/au-chaud.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Des godets posés sur un tapis chauffant noir, sous un couvercle transparent légèrement embué ; un brumisateur envoie un nuage de fines gouttelettes (pas un jet) ; une petite sonde de thermomètre est plantée **dans le terreau** d'un godet, pas posée sur le tapis. Ambiance chaude, légère lueur orangée. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou les étapes doivent être lisibles immédiatement. Tous les éléments pédagogiques restent nets. Pour une coupe ou un cycle : photomontage scientifique réaliste de matière, aucune flèche, aucune annotation. Révision : Corriger cette photo de semis : enlever toutes les plantules, chaque godet ne contient que du terreau fin humide fraîchement semé. Le couvercle transparent doit être soulevé du côté droit, tenu ouvert et incliné, afin que le brumisateur passe réellement par l'ouverture et envoie une fine brume sur le terreau : aucune goutte ne traverse du plastique fermé. Garder le tapis noir dessous, la sonde enfoncée dans le terreau et toutes les proportions. Pas de texte, pas de chiffre. Rendu photo horticole haut de gamme.

### guide/le-cycle-complet-du-piment/le-voyage.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Une frise horizontale de cinq petites scènes alignées de gauche à droite sur une même ligne de sol, sans flèche ni séparation : une graine beige en forme de virgule posée sur la terre ; une plantule avec deux feuilles rondes ; un jeune plant en pot avec quelques vraies feuilles pointues ; une plante plus haute portant une petite fleur blanche à cinq pétales ; la même plante portant un piment vert allongé et un piment rouge vif. Chaque étape est un peu plus grande que la précédente. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou les étapes doivent être lisibles immédiatement. Tous les éléments pédagogiques restent nets. Pour une coupe ou un cycle : photomontage scientifique réaliste de matière, aucune flèche, aucune annotation.

### guide/un-premier-piment-facile/un-piment-qui-pardonne.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Un petit plant de piment touffu, en pot, bien vert et couvert de petits piments rouges, posé sur un rebord de fenêtre ; à côté, un petit arrosoir métallique sobre couché sur le côté, comme oublié. La plante a l'air en pleine forme malgré l'oubli. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/un-premier-piment-facile/precoce.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Deux plants de piment côte à côte dans un jardin de fin d'été, sous un ciel pâle avec quelques feuilles d'arbre qui tombent : celui de gauche porte déjà des piments rouges mûrs ; celui de droite, de même taille, ne porte encore que des piments verts. Aucune horloge, aucun calendrier. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/un-premier-piment-facile/productif.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Deux mains d'adulte tiennent un petit panier en osier rempli à ras bord de petits piments rouges et verts d'environ 5 cm, fraîchement cueillis ; derrière le panier, le petit plant en pot d'où ils viennent, encore chargé de fruits. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/un-premier-piment-facile/selon-ta-situation.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Quatre petits plants en pot alignés sur une étagère, chacun dans un décor minimal qui dit sa situation : (1) un tout petit plant d'environ 15 cm, couvert de petits piments coniques rouges dressés vers le haut (type QuickFire) ; (2) un plant nain en pot, environ deux fois plus haut, portant des jalapeños verts et rouges épais et lisses (type Pot-a-Peño) ; (3) un plant buissonnant sur un rebord de fenêtre, lumière du jour qui entre, sans lampe, petits piments coniques dressés (type Siberian Indoor) ; (4) un plant plus haut portant de gros piments allongés, lisses et cireux, jaune pâle à orange (type Hungarian Hot Wax). Aucune étiquette, aucun texte. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/un-premier-piment-facile/le-catalogue.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Une main d'adulte tient un téléphone vu de face ; l'écran montre trois cartes empilées, chacune avec la photographie d'un piment différent (rouge, jaune, violet foncé) et, à côté, une rangée de pastilles rondes dont certaines sont pleines et d'autres vides, comme une note en points. Aucun texte, aucun chiffre à l'écran. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/les-premieres-semaines/la-lumiere.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Trois godets carrés de 7 cm alignés, chacun avec une plantule droite et trapue à deux feuilles rondes ; juste au-dessus, une réglette lumineuse plate blanche suspendue par deux chaînettes, **à environ 5 cm du haut des feuilles**, soit moins que la hauteur d'un godet ; une lumière blanche douce descend sur les plants. Un petit minuteur de prise branché sur le côté, sans cadran chiffré. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/les-premieres-semaines/le-plant-file.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Deux godets identiques côte à côte, comparaison avant/après sans flèche : à gauche, une plantule trapue, tige courte et épaisse, bien droite, sous une lampe proche ; à droite, une plantule filante, tige trois fois plus longue, fine comme un fil, pâle, couchée et penchée vers une fenêtre lointaine suggérée par une lumière latérale naturelle, sans lampe au-dessus. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/les-premieres-semaines/moins-chaud.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Une main d'adulte soulève un plateau de godets où des plantules viennent de lever, et le déplace d'un tapis chauffant noir avec son fil, non lumineux, vers une étagère voisine sous une lampe blanche. Ambiance plus fraîche du côté de l'étagère, tons légèrement bleutés. Pas de thermomètre chiffré. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/les-premieres-semaines/arrose-par-le-bas.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Vue en coupe de côté : un plateau plat contenant un fond d'eau bleue d'environ 1 cm ; dedans, deux godets percés au fond, remplis de terreau ; l'eau monte dans le terreau par les trous, montrée par un dégradé plus sombre qui remonte du bas vers le haut du godet ; une petite plantule droite dans chaque godet. Une main d'adulte verse l'eau avec un petit arrosoir **dans le plateau, à côté des godets**, jamais sur les plantes. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/les-premieres-semaines/pas-trop-d-eau.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Deux godets côte à côte : à gauche, terreau mat, légèrement plus clair en surface, plantule droite et verte ; à droite, terreau noir et luisant, une flaque dans la soucoupe, et une plantule effondrée dont la tige est **pincée, brune et amincie juste au ras du terreau**, la tête verte couchée sur la surface. Le contraste doit se lire en vignette. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/les-premieres-semaines/rempote.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Deux mains d'adulte rempotent un jeune plant à quatre vraies feuilles : une main tient le plant **par une feuille**, l'autre soulève la motte entière, racines blanches visibles et intactes, avec une cuillère ; à côté, le petit godet de 5 cm vide et le nouveau pot rond de 10 cm à moitié rempli de terreau, percé au fond. Le nouveau pot est à peine plus grand que l'ancien : environ deux fois sa largeur. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/quand-planter/apres-le-gel.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Un jeune plant de piment en pot posé à l'intérieur, derrière une vitre ; de l'autre côté de la vitre, au petit matin, de l'herbe et un carré de potager couverts de givre blanc et de petits cristaux. Le plant est au chaud et bien vert ; le contraste chaud dedans / froid dehors se lit d'un coup d'œil. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/quand-planter/nuits-douces.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Un potager de nuit sous un ciel bleu nuit doux avec une lune et quelques étoiles ; un jeune plant de piment planté en terre, bien droit et vert, sans givre ; à côté, un thermomètre à aiguille planté dans un piquet, dont l'aiguille est dans une zone colorée vert tendre, **sans aucun chiffre ni graduation lisible**. Ambiance calme et tiède, pas de froid. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/quand-planter/sol-chaud.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Vue en coupe du sol, comme une tranche : en haut la surface avec un peu d'herbe, dessous la terre brune ; Une main d'adulte enfonce un thermomètre de sol à tige métallique dont la pointe est **à 10 cm sous la surface, soit la longueur de la paume d'Une main d'adulte** ; le cadran rond est au-dessus du sol, sans chiffre, l'aiguille dans une zone verte. Un jeune plant de piment attend dans son pot à côté. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/quand-planter/endurcis.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Trois scènes en frise de gauche à droite, séparées par un simple espace, montrant le même jeune plant en pot : d'abord posé dehors à l'ombre d'un mur, à l'abri ; puis au bord de l'ombre, à moitié au soleil ; enfin en plein soleil, feuilles bien vertes et droites. Pas de flèche, pas de calendrier, pas de chiffre. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/quand-planter/plante.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Sous un ciel gris et doux, sans soleil visible, Deux mains d'adulte posent dans un trou de terre un jeune plant de piment avec sa motte intacte ; le haut de la motte est **exactement au niveau de la surface du sol**, ni enterré plus profond ni surélevé ; un petit arrosoir attend à côté. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation. Révision : Abaisser la motte dans le trou jusqu'à ce que sa face supérieure soit exactement au même niveau que la terre du jardin autour. Aucun flanc de la motte ni aucune racine ne dépasse au-dessus du niveau du sol. Les deux mains d'adulte accompagnent les côtés de la motte, sans pincer la tige. Garder le jeune plant entier, le cadrage et l'arrosoir identiques. Il s'agit d'une plantation à niveau, sans monticule surélevé. Photo réelle de matière, aucune flèche ni texte.

### guide/quand-planter/garde-la-chaleur.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Un jeune plant de piment planté dans un trou découpé d'une bâche plastique noire tendue sur le sol ; par-dessus, une cloche transparente en forme de dôme, légèrement embuée à l'intérieur ; de légères gouttes de condensation sont visibles dans la cloche. Fond crème uni, pas de paysage. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/quand-planter/ou-dedans.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Un rebord de fenêtre très ensoleillé, vu de l'intérieur : un seul plant de piment compact et buissonnant, haut comme son pot, dans un pot rond d'environ 22 cm de diamètre, portant quelques petits piments rouges dressés ; le soleil entre franchement par la vitre. Aucun rideau, aucun objet décoratif. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/la-routine-que-regarder-chaque-jour-chaque-semaine/touche-la-terre.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Coupe transversale d'un pot de piment rempli de terreau, vue en tranche : l'index d'Une main d'adulte est enfoncé dans la terre jusqu'à la deuxième phalange, soit **5 cm sous la surface** (la phalange enfoncée fait environ un quart de la hauteur d'un pot de 20 cm). La couche du haut, sur la profondeur du doigt, est claire et sèche ; plus bas, la terre est sombre et humide. Un jeune plant de piment vert au centre du pot. Pas de règle, pas de chiffre : la profondeur se voit au doigt. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/la-routine-que-regarder-chaque-jour-chaque-semaine/arrose-au-pied.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Un petit arrosoir tenu par Une main d'adulte verse un filet d'eau doux directement sur la terre, au pied d'un plant de piment en pot, bec de l'arrosoir sous les feuilles. Les feuilles restent sèches, aucune goutte dessus ; la terre au pied est juste assombrie, sans flaque. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/la-routine-que-regarder-chaque-jour-chaque-semaine/feuilles-molles.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Deux pots de piment côte à côte, même plant aux feuilles molles et pendantes. À gauche, la terre du pot est claire, craquelée et sèche ; à droite, la terre est très sombre et luisante, avec un peu d'eau qui reste dans la soucoupe. Même forme de plante dans les deux pots, seule la terre change. Pas de flèche, pas de symbole. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/la-routine-que-regarder-chaque-jour-chaque-semaine/jet-d-eau.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Une main d'adulte tient un pulvérisateur ou un petit tuyau et envoie un jet d'eau net sous les feuilles d'un plant de piment en pot ; quelques pucerons verts minuscules tombent avec les gouttes. Le plant est penché sur le côté pour que le jet atteigne le dessous des feuilles. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/la-routine-que-regarder-chaque-jour-chaque-semaine/engrais.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Une main d'adulte verse quelques gouttes d'engrais liquide brun, depuis un petit bouchon doseur, dans un arrosoir rempli d'eau ; l'eau prend une teinte à peine dorée. À côté, un plant de piment en pot, vert et en bonne santé. Flacon sans étiquette lisible, aucune lettre. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/la-routine-que-regarder-chaque-jour-chaque-semaine/croissance.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Trois pots de piment côte à côte. À gauche, un plant petit aux feuilles vert pâle, un peu jaunes. Au centre, un plant de taille moyenne, vert franc, avec quelques fleurs blanches. À droite, un plant très grand, touffu, aux feuilles vert foncé, sans aucune fleur. Pots identiques, seule la plante change. Pas de flèche, pas de signe. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/recolter/couleur-finale.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Cinq piments mûrs posés côte à côte sur la table, chacun d'une couleur finale différente : rouge, jaune, orange, violet foncé, brun chocolat. Formes variées mais simples (allongé, lanterne, petit rond), tous brillants et fermes. Aucun fruit vert. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/recolter/ferme.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Gros plan : le pouce et l'index d'Une main d'adulte serrent très doucement un piment rouge brillant encore accroché à la plante ; le fruit ne se déforme pas, sa peau reste lisse et tendue. Geste délicat, pas de pincement fort. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/recolter/coupe.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Gros plan : Une main d'adulte tient une petite paire de ciseaux à bouts ronds et coupe la queue verte d'un piment rouge, juste au-dessus du fruit, en laissant un petit bout de queue sur le piment ; l'autre main tient le fruit par en dessous. La branche reste intacte. Petits ciseaux horticoles sobres. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

### guide/recolter/gants.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste, proportions réalistes
- Après livraison : au manifeste, écrire le nouveau prompt et retirer la clé `retired` si elle est présente
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: image du guide horticole Brindilo. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Deux mains d'adulte portant des gants jetables bleus en nitrile tiennent un petit piment orange très fort, type habanero, en forme de lanterne. À côté, un lavabo avec un savon et un filet d'eau qui coule. Aucun visage, aucun œil dans l'image. Proportions réalistes, à l'échelle d'une main d'adulte : un godet de 7 cm tient dans la paume, une graine de piment fait 3 à 4 mm, une plantule 3 à 8 cm, une feuille de piment 5 à 12 cm. Aucun objet géant ni miniature. Le geste ou la comparaison se lit immédiatement. Les éléments pédagogiques essentiels sont nets. Pour une coupe ou un cycle : photomontage réaliste de matières, aucune flèche, aucune annotation.

## Fiches de variétés : 60 images

### 7-pot-bubblegum/hero.webp
- Statut : done — 2026-11-06, pilote photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `7-pot-bubblegum/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo, image seule verticale 4:5, cible 960 × 1200. Sujet : 7 Pot Bubblegum rouge (Capsicum chinense), encore sur le plant. Un fruit mûr principal pendant, rouge vif, charnu, arrondi et irrégulièrement bosselé, peau naturellement ridée. Montrer clairement son caractère distinctif : un calice épais rouge au contact du fruit, la couleur rouge remontant à la base du pédoncule tandis que le reste de la tige demeure vert. Le fruit est réellement attaché à une fine branche de piment, feuilles vertes normales et lancéolées. Un second fruit plus petit et flou reste en arrière-plan. Gros plan de fruit de piment de quelques centimètres, plus petit que les feuilles voisines adultes (5 à 12 cm) ; aucun fruit de taille poivron géant. Sujet net dans le centre et le haut, bas plus calme de feuillage flou. Pas de longue queue de scorpion spectaculaire, pas de forme inventée fantastique, pas de texte, pas d'étiquette. Rendre une plante vivante photographiée, pas un objet posé ni un fruit flottant.

### 7-pot-chaguanas/hero.webp
- Statut : done — 2026-11-06, pilote photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `7-pot-chaguanas/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo, image seule verticale 4:5, cible 960 × 1200. Sujet : 7 Pot Chaguanas rouge (Capsicum chinense) encore sur le plant. Gros plan d'un fruit principal rouge vif mûr, forme irrégulière trapue avec de nombreuses bosses et rides, calice vert et pédoncule fin vert attaché naturellement à une branche. Deux fruits secondaires flous, l'un vert immature et l'autre rouge, montrent une variation naturelle de forme. Pas de longue queue fine de Primo ou de Reaper, pas de calice rouge de Bubblegum. Feuilles vertes adultes de piment, à nervures fines, plus longues que les fruits : fruits de taille horticole normale de quelques centimètres, feuilles voisines de 5 à 12 cm, aucune taille précise prétendument mesurée. Un seul fruit vraiment net au centre-haut ; feuillage vert doux flou dans le bas, espace calme. Texture de peau cireuse ridée, reflets doux naturels, pas de luisance plastique ni d'effet vernis. Aucune main, aucun texte, aucune étiquette.

### 7-pot-primo/hero.webp
- Statut : done — 2026-11-06, pilote photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `7-pot-primo/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo, image seule verticale 4:5, cible 960 × 1200. Sujet : 7 Pot Primo rouge (Capsicum chinense) encore sur le plant. Gros plan d'un fruit rouge mûr principal, naturellement très ridé et bosselé, épaules lobées et extrémité portant une longue pointe fine caractéristique légèrement recourbée. Taille documentée du fruit : environ 2,5 à 5 cm, représenté à cette échelle par rapport aux feuilles adultes de piment voisines (5 à 12 cm), jamais un fruit géant. Calice vert, pédoncule fin vert, connexion botanique crédible à une branche de piment. Fruit pendant, corps du fruit au centre-haut et pointe entière visible sans sortir du cadre. Un second fruit rouge plus petit et flou en retrait, feuilles vertes naturelles sur fond de feuillage flou. Sujet net et riche de détails, bas calme et doux. Pas de calice rouge de Bubblegum. Pas de main ni de règle, pas de texte, pas de logo, pas de vignette, pas de collage.

### aji-challuaruro/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `aji-challuaruro/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Aji Challuaruro » (Capsicum baccatum) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Blanc ivoire taché de violet → jaune. Forme du fruit : Long et lisse. Taille du fruit : Environ 10 cm. Port de la plante : Grand port ramifié. Hauteur de la plante : 150 à 200 cm. Proportions réalistes : chaque fruit mesure bien Environ 10 cm, à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### aji-mochero/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `aji-mochero/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Aji Mochero » (Capsicum chinense) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Vert → jaune. Forme du fruit : Rond à forme de goutte. Taille du fruit : 2 à 3 cm. Proportions réalistes : chaque fruit mesure bien 2 à 3 cm, à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### aji-omnicolor/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `aji-omnicolor/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Ají Omnicolor (Capsicum baccatum) sur son plant compact : petits fruits minces allongés de 5 à 6 cm, légèrement courbes et pointus, mûrs rouges, avec quelques fruits ivoire, tachés de violet et orange aux stades intermédiaires. Montrer ces couleurs sur des fruits distincts, pas un dégradé arc-en-ciel artificiel sur chaque fruit. Feuillage vert ordinaire, pédoncules fins. Fruits proportionnés aux feuilles voisines de 5 à 12 cm. Gros plan d'une branche authentique de piment, un fruit principal net. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### aji-pineapple/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `aji-pineapple/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Aji Pineapple (Capsicum baccatum), fruits pendants allongés, minces, parfois légèrement ridés, verts puis jaune clair à maturité, environ 5 à 8 cm selon le producteur DG Seeds & Plants. Une branche portant deux ou trois fruits, majorité jaune clair, un fruit principal net, feuilles vertes ordinaires de 5 à 12 cm, pédoncules fins. Gros plan botanique vivant, échelle naturelle, aucun fruit géant. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### aji-white-fantasy/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `aji-white-fantasy/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Aji White Fantasy (Capsicum baccatum) sur son plant : fruits pendants blanc crème, courts et larges, forme de petite cloche ou chapeau aux épaules arrondies et au bord inférieur lobé, peau légèrement plissée, calices verts. Un fruit blanc crème principal net, quelques autres fruits en arrière-plan, feuilles vertes de taille naturelle. Les fruits sont petits par rapport au feuillage de 5 à 12 cm, jamais de gros poivrons ni de longues gousses coniques. Gros plan d'une branche vivante. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### anaheim/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `anaheim/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Anaheim, sélection NuMex Joe E. Parker (Capsicum annuum), sur le plant : gros fruits allongés légèrement incurvés en forme de dague, larges épaules et extrémité progressivement effilée, 15 à 20 cm de long, environ 5 cm de large selon Sea Spring Seeds. Montrer surtout les fruits verts lisses cireux au stade usuel de récolte, feuillage vert normal. Fruits plus longs que les feuilles, proportions cohérentes, attachés aux branches. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### apocalypse-scorpion/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `apocalypse-scorpion/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Apocalypse Scorpion » (Capsicum chinense) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Vert → rouge. Forme du fruit : Bosselée avec un dard. Taille du fruit : 5 – 8 cm. Proportions réalistes : chaque fruit mesure bien 5 – 8 cm, à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### aribibi-gusano/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `aribibi-gusano/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Aribibi Gusano, piment bolivien de type chenille : petits fruits pendants étroits de 2,5 à 4 cm environ, peau ridée en petits bourrelets irréguliers, légèrement tordus comme des chenilles végétales, vert pâle puis blanc crème à maturité. Montrer une branche de piment vert portant plusieurs petits fruits blanc crème, calices verts. Ce sont des piments, jamais de véritables vers ni insectes. Feuilles de 5 à 12 cm beaucoup plus grandes que les petits fruits, proportions naturelles. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### bahamian-goat/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `bahamian-goat/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Bahamian Goat » (Capsicum chinense) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Vert → orange vif. Forme du fruit : Froissé, en petite citrouille. Port de la plante : Vigoureux et dense. Proportions réalistes : fruits à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### basket-of-fire/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `basket-of-fire/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Basket of Fire » (Capsicum annuum) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Violet → crème → orange → rouge. Forme du fruit : Petit fruit conique et dressé. Port de la plante : Port compact et retombant. Proportions réalistes : fruits à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### bhut-orange-copenhagen/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `bhut-orange-copenhagen/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Bhut Orange Copenhagen » (Capsicum chinense) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Vert → orange. Forme du fruit : Ridé, presque aussi large que long. Taille du fruit : 5 – 8 cm. Port de la plante : Port ramifié. Hauteur de la plante : 90 à 120 cm. Proportions réalistes : chaque fruit mesure bien 5 – 8 cm, à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### bhutlah/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `bhutlah/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Bhutlah » (Capsicum chinense) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Vert → brun chocolat pour la forme historique. Forme du fruit : Larme ridée. Taille du fruit : 5 – 8 cm. Hauteur de la plante : 120 à 160 cm. Proportions réalistes : chaque fruit mesure bien 5 – 8 cm, à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### big-black-mama/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `big-black-mama/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Big Black Mama » (Capsicum chinense) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Vert → brun chocolat presque noir. Forme du fruit : Très bosselée, variable. Taille du fruit : 5 – 7 cm. Hauteur de la plante : 90 à 110 cm. Proportions réalistes : chaque fruit mesure bien 5 – 7 cm, à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### big-yellow-mama/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `big-yellow-mama/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Big Yellow Mama » (Capsicum chinense) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Vert → jaune. Forme du fruit : Rugueux, à paroi fine. Proportions réalistes : fruits à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### biquinho/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `biquinho/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Biquinho rouge (Capsicum chinense) sur le plant : petits fruits pendants de 3 cm environ, corps rond en goutte qui se termine par un petit bec fin bien distinct. Majorité de fruits rouge vif mûrs, quelques verts immatures. Peau lisse brillante, calice vert, pédoncule fin. Les petites gouttes sont beaucoup plus petites que les feuilles vertes voisines de 5 à 12 cm. Une branche portant plusieurs fruits, un fruit principal très net, pas de fruits géants ni de forme longue de cayenne. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### borg-9/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `borg-9/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Borg 9 » (Capsicum chinense) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Vert → rouge. Forme du fruit : Très ridé et irrégulier. Port de la plante : Port ramifié. Hauteur de la plante : 110 à 130 cm. Proportions réalistes : fruits à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### buena-mulata/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `buena-mulata/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Buena Mulata (Capsicum annuum) sur le plant : fruits fins de type cayenne, longs de 10 à 15 cm environ, légèrement serpentins. Montrer un fruit violet profond net et quelques fruits distincts au stade saumon, orange et rouge mûr en arrière-plan, sur le même plant vert. Peau lisse à légèrement plissée, pédoncules fins. Aucun fruit de type habanero ni dard de scorpion. Fruits plus longs que les feuilles, échelle crédible. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### bulgarian-carrot/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `bulgarian-carrot/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Bulgarian Carrot (Capsicum annuum, Shipkas) sur son plant : fruits orange vif brillants, effilés comme de petites carottes, longs d'environ 7 à 9 cm, épaule assez large et extrémité pointue, peau plutôt lisse, fruits disposés près des tiges parmi le feuillage vert. Gros plan d'une branche portant plusieurs fruits orange, un vert immature en retrait. Pas de vraie carotte ni feuilles de carotte, ce sont des piments sur leur plant. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### california-wonder/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `california-wonder/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « California Wonder » (Capsicum annuum) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Vert → rouge. Forme du fruit : Bloc carré à quatre lobes. Taille du fruit : Environ 10 cm. Proportions réalistes : chaque fruit mesure bien Environ 10 cm, à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### candlelight-mutant/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `candlelight-mutant/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Candlelight Mutant (Capsicum annuum), petite plante naine à mutation foliaire : feuillage extrêmement étroit, filiforme, fin et tortillé en dentelle, jamais de larges feuilles de piment ordinaire. Plusieurs fruits très fins dressés, de 2,5 à 5 cm, légèrement aplatis en flamme de bougie, verts à orange-rouge. Montrer surtout des fruits orange-rouge sur leurs pédoncules, avec ce feuillage filiforme nettement visible. Photo macro horticole, proportions d'un plant nain de 15 à 30 cm, pas de vraie bougie ni flamme. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### capsicum-eximium/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `capsicum-eximium/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Capsicum eximium, espèce sauvage : petite baie principale globuleuse rouge vif de 7 à 10 mm, avec quelques autres baies vertes ou rouges réellement attachées à des pédicelles fins parmi les rameaux en zigzag d'un arbuste très ramifié. Les baies sont minuscules par rapport au feuillage de l'arbuste, ne jamais en faire des cerises de 2 cm ou des gros piments. Une petite fleur étoilée lilas à centre blanc et zone jaune-verdâtre peut rester discrète dans l'arrière-plan, de taille comparable à la baie. Cadre botanique naturel, pas de fruit géant. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### carbonero/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `carbonero/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Carbonero » (Capsicum chinense) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Vert → orange. Forme du fruit : Ridé et allongé. Port de la plante : Port ramifié, précoce et productif. Hauteur de la plante : 90 à 110 cm. Proportions réalistes : fruits à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### chiltepin/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `chiltepin/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Chiltepin, Capsicum annuum var. glabriusculum : très petits fruits presque sphériques, rouges mûrs, dressés individuellement sur des pédicelles fins parmi les rameaux d'un arbuste vert. Quelques petites baies vertes immatures. Les baies sont minuscules, bien plus petites que les feuilles voisines, pas de tomates cerises ni de gros fruits. Gros plan rapproché d'une branche vivante et ramifiée, feuilles naturelles, aucun texte. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### chupetinho/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `chupetinho/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Chupetinho (Capsicum chinense) sur son petit plant : fruits rouges pendants, petits, arrondis en tétine ou goutte avec un bec terminal fin. Quelques fruits verts immatures, calices verts et tiges fines. Les fruits sont nettement plus petits que les feuilles vertes voisines, pas de gros habaneros ni de grands poivrons. Une petite grappe naturelle au centre-haut, photo macro éditoriale. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### corno-di-toro/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `corno-di-toro/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Corno di Toro rouge (Capsicum annuum), long poivron doux italien en corne : fruits de 20 à 25 cm, épaules assez larges, courbure douce et longue extrémité effilée pointue. Montrer un grand fruit rouge mûr lisse et un fruit vert immature sur le même plant. Aucun fruit jaune ou chocolat sur ce plant de forme rouge. Feuilles normales de 5 à 12 cm, fruits beaucoup plus longs que les feuilles, échelle horticole naturelle, gros plan sur branche solide. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### death-spiral/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `death-spiral/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Death Spiral » (Capsicum chinense) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Vert → pêche → orange → rouge. Forme du fruit : Très ridé, parfois en spirale. Port de la plante : Port ramifié et productif. Hauteur de la plante : 120 à 140 cm. Proportions réalistes : fruits à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté. Révision : Corriger tous les fruits : supprimer la forme de ressort, de corde enroulée ou d'intestin en spirale. Death Spiral est un vrai piment chinense très bosselé et irrégulier, avec une silhouette allongée pleine, des plis profonds désordonnés, des lobes et une petite pointe. Aucun ruban de chair en hélice ni creux qui traverse le fruit. Conserver les couleurs rouge mûr, orange et pêche sur des fruits distincts, le calice vert, les branches et les feuilles. Faire une vraie morphologie de superhot vivant, jamais un objet sculpté. Aucune lettre ni texte.

### devils-tongue/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `devils-tongue/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Devil's Tongue » (Capsicum chinense) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Vert → jaune orangé. Forme du fruit : Allongé, ridé et pointu. Taille du fruit : 5 – 8 cm. Port de la plante : Port arbustif. Proportions réalistes : chaque fruit mesure bien 5 – 8 cm, à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### diavolicchio-calabrese/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `diavolicchio-calabrese/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Diavolicchio Calabrese » (Capsicum annuum) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Vert → rouge. Forme du fruit : Petit cône dressé. Port de la plante : Port compact et buissonnant. Proportions réalistes : fruits à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### erotica/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `erotica/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Erotica » (Capsicum baccatum) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Vert clair → orange doré. Forme du fruit : Base renflée et longue pointe. Taille du fruit : 7 – 9 cm. Port de la plante : Haut et étalé. Hauteur de la plante : 100 à 120 cm. Proportions réalistes : chaque fruit mesure bien 7 – 9 cm, à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### explosive-ember/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `explosive-ember/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Explosive Ember (Capsicum annuum), plante naine ornementale au feuillage très sombre pourpre-améthyste et aux tiges pourpres. Petits fruits coniques dressés, plusieurs violets immatures, quelques orange puis rouge mûr. Une grappe de ces petits fruits parmi les feuilles sombres, un fruit rouge principal net. Proportions d'une petite plante de 25 à 35 cm, fruits bien plus petits que les feuilles. Pas de feuillage vert ordinaire dominant, ni de grosses baies rondes. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### fidalgo-roxa/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `fidalgo-roxa/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Fidalgo Roxa (Capsicum chinense), branche de piment aux tiges et feuilles pourpres : petits fruits pendants en lanterne de la taille d'une noix, roses pêche avec des stries plus claires blanches ou jaune pâle, quelques nuances violettes naturelles. Un fruit rose strié principal net, les autres plus flous. Feuillage sombre pourpre visible, échelle naturelle par rapport aux feuilles, aucune couleur fluorescente ni rayures peintes régulières. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### fish-pepper/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `fish-pepper/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Fish Pepper (Capsicum annuum), piment au feuillage panaché irrégulier vert et blanc crème. Fruits coniques allongés de 4 à 7 cm environ : un fruit immature blanc crème strié de vert bien visible, un autre passant orange avec stries brunes, un fruit rouge mûr. Les rayures sont longitudinales naturelles, irrégulières, jamais un damier. Toutes ces maturités appartiennent au même plant, calices et tiges verts, proportions cohérentes, pas de poisson ni accessoires. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### golden-nugget/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `golden-nugget/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Golden Nugget (Capsicum annuum), petite plante ornementale au feuillage panaché de violet : petits fruits irrégulièrement froissés, certains violets immatures, d'autres dorés orange mûrs comme de petites pépites. Un fruit doré-orange principal net au milieu des feuilles marquées de violet. Les fruits sont beaucoup plus petits que les feuilles, peau végétale naturelle, pas de métal ni de vraie pépite d'or. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### goronong/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `goronong/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Goronong » (Capsicum chinense) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Vert → jaune-orange. Forme du fruit : Tordu, bosselé et froissé. Proportions réalistes : fruits à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### habanada/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `habanada/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Habanada » (Capsicum chinense) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Vert → orange vif. Forme du fruit : Allongée et effilée. Taille du fruit : 5 – 7,5 cm. Hauteur de la plante : 50 à 70 cm. Proportions réalistes : chaque fruit mesure bien 5 – 7,5 cm, à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### hot-lemon/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `hot-lemon/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Hot Lemon » (Capsicum baccatum) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Vert → jaune vif. Forme du fruit : Conique, légèrement ridé. Taille du fruit : 6 – 8 cm. Hauteur de la plante : 150 à 200 cm. Proportions réalistes : chaque fruit mesure bien 6 – 8 cm, à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### jalapeno-m/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `jalapeno-m/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Jalapeño M (Capsicum annuum), fruits pendants lisses et épais en ogive à extrémité émoussée, 7,5 à 9 cm de long et environ 2,5 cm de large. Majorité vert foncé brillant et un fruit rouge mûr sur le même plant, feuilles vertes naturelles. Gros plan horticole réaliste. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### jamaican-hot/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `jamaican-hot/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Jamaican Hot, forme rouge : quelques fruits rouges mûrs et verts immatures sur un même plant, aplatis et froissés en bonnet ou petit champignon, feuillage vert naturel. Aucun fruit jaune ou chocolat sur ce plant. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### jays-red-ghost-scorpion/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `jays-red-ghost-scorpion/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Jay's Red Ghost Scorpion » (Capsicum chinense) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Vert → rouge vif. Forme du fruit : Bosselé, parfois à queue. Proportions réalistes : fruits à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### jimmy-nardello/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `jimmy-nardello/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Jimmy Nardello » (Capsicum annuum) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Vert → bordeaux → rouge. Forme du fruit : Long, fin et effilé. Taille du fruit : 15 – 23 cm. Hauteur de la plante : 60 à 60 cm. Proportions réalistes : chaque fruit mesure bien 15 – 23 cm, à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### large-red-cherry/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `large-red-cherry/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Large Red Cherry : petits piments ronds brillants de 2 à 4 cm, dressés au-dessus de leur pédoncule, verts immatures et rouge intense mûrs, sur un plant compact à feuilles vertes. Fruit entier globuleux, calice de piment, pas une tomate. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### lemon-starrburst/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `lemon-starrburst/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Lemon Starrburst » (Capsicum chinense) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Vert → jaune citron. Forme du fruit : Soucoupe avec une petite pointe. Port de la plante : Port ramifié. Hauteur de la plante : 90 à 120 cm. Proportions réalistes : fruits à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### marconi/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `marconi/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Marconi rouge (Capsicum annuum), longs poivrons pendants à trois lobes, 25 à 30 cm, charnus, vert immature puis rouge mûr, forme allongée légèrement effilée, feuillage vert. Échelle réelle, fruits longs environ trois fois une feuille, pas un énorme poivron carré. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### naga-morich/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `naga-morich/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Naga Morich rouge (Capsicum chinense), petits fruits pendants irréguliers à peau ridée, 3 à 4 cm de long sur 1 à 1,5 cm de large, vert pâle immature et rouge vif mûr, allongés et pointus sans queue de scorpion exagérée, grandes feuilles vertes. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### pasilla-bajio/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `pasilla-bajio/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Pasilla Bajio » (Capsicum annuum) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Vert foncé → brun presque noir. Forme du fruit : Long, étroit et souvent torsadé. Taille du fruit : 15 – 25 cm. Port de la plante : Port dressé. Proportions réalistes : chaque fruit mesure bien 15 – 25 cm, à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### peppapeach/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `peppapeach/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Peppapeach (Capsicum baccatum), petits fruits ronds de 2 à 3 cm dressés sur leurs pédoncules, lisses, pêche orangé pâle mûrs et crème immatures, feuilles vertes. Forme ronde du Peppadew, aucune rayure rouge, pas la variante Stripey. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### pepperoncini/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `pepperoncini/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Pepperoncini (Golden Greek) » (Capsicum annuum) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Vert clair → jaune → rouge. Forme du fruit : Allongé et courbé. Taille du fruit : 7 – 10 cm. Port de la plante : Port compact et dressé. Proportions réalistes : chaque fruit mesure bien 7 – 10 cm, à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### piment-vegetarien/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `piment-vegetarien/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Piment végétarien antillais (Capsicum chinense), petits fruits coniques pendants, lisses, légèrement cornus, rouge mûr et vert immature sur un plant à feuilles vertes naturelles. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### pink-tiger/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `pink-tiger/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Pink Tiger (Capsicum chinense), fruits allongés légèrement ridés type Bhut, pendants, mûrissant du violet sombre au pêche crème avec des plages et stries irrégulières violettes et roses, couleurs naturelles sans rayures uniformes peintes. Feuillage vert sombre teinté de pourpre, tiges foncées. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### piri-piri/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `piri-piri/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Piri-piri » (Capsicum frutescens) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Vert → rouge vif. Forme du fruit : Petit cône dressé. Taille du fruit : 2 – 4 cm. Hauteur de la plante : 80 à 120 cm. Proportions réalistes : chaque fruit mesure bien 2 – 4 cm, à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### primotalii/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `primotalii/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Primotalii rouge (Capsicum chinense), fruits fins très ridés de 5 à 8 cm sur 1,3 à 2 cm, avec un dard fin prolongé jusqu'à 2,5 cm, rouge mûr et vert immature, fruits pendants sur feuilles vertes naturelles. Le dard prolonge le fruit et n'est pas un pédoncule. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### purple-tiger/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `purple-tiger/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Purple Tiger / Trifetti (Capsicum annuum), petit plant compact avec feuillage panaché vert, crème et violet, petits fruits d'environ 2 cm en cône court violet immature et rouge mûr. Feuilles de piment naturelles, panachure irrégulière, fruits entiers encore attachés. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### purple-ufo/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `purple-ufo/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Purple UFO » (Capsicum annuum) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Violet-noir → rouge. Forme du fruit : Soucoupe aplatie. Port de la plante : Port dressé et productif. Hauteur de la plante : 65 à 85 cm. Proportions réalistes : fruits à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### ring-of-fire/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `ring-of-fire/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Ring Of Fire » (Capsicum annuum) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Vert → rouge. Forme du fruit : Long et fin. Port de la plante : Port dressé et productif. Proportions réalistes : fruits à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### santa-fe-grande/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `santa-fe-grande/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Santa Fe Grande, petits fruits coniques obtus de 5 à 7 cm dressés au-dessus de leur pédoncule, jaune pâle immature, orange intermédiaire et rouge mûr sur le même plant vert compact. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### sweet-banana/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `sweet-banana/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : des fruits du piment « Sweet Banana » (Capsicum annuum) encore sur la plante, en gros plan, sur fond de feuillage flou, les fruits occupent le centre et le haut de l'image. Couleur du fruit : Jaune → orange → rouge. Forme du fruit : Long et courbé comme une banane. Port de la plante : Port dressé et productif. Proportions réalistes : fruits à l'échelle des feuilles de piment voisines (5 à 12 cm) et d'un pédoncule fin ; aucun fruit géant, aucune feuille miniature. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.

### zebrange/hero.webp
- Statut : done — 2026-11-06, photoréaliste relu
- Taille : 960 × 1200, vertical 4:5
- Style : photoréaliste, proportions réalistes
- Après livraison : mettre `images.hero` à `zebrange/hero.webp` dans la fiche, remplacer son entrée au manifeste, supprimer l'ancienne image
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Asset type: héros de fiche variété Brindilo. Image seule verticale 4:5, cible 960 × 1200. Sujet : Zebrange (Capsicum baccatum), fruits pendants de 4 à 7 cm en cloche lobée, mûrs orange striés de rayures rouges irrégulières longitudinales, quelques immatures crème. Feuilles vertes naturelles non panachées. Pas des sphères ni des poivrons longs. Fruit principal net au centre-haut, feuilles et branche botaniquement crédibles. Conserver le fruit entier et une marge autour pour le recadrage carré du catalogue. Bas calme, feuillage flou. Pas de fruit flottant, pas de fruits géants. Aucune main ni objet ajouté.
<!-- prompts-photoreal:fin -->

## Parcours « Commencer » (guide en écrans, spec 2026-09-27)

Une illustration par écran, **placée au-dessus du titre de l'écran** ; tant qu'elle manque, l'écran
montre un picto et le chiffre clé en grand, donc rien ne presse, mais chaque image livrée rend la page
plus lisible pour l'enfant. Dépôt : `apps/web/public/images/guide/<page>/<écran>.webp` ; manifeste :
`"path": "guide/<page>/<écran>.webp"` ; puis ajouter `"image": "guide/<page>/<écran>.webp"` à l'écran
dans `packages/content/pages/<page>.json` (le validateur refuse une image absente du manifeste).

**Ancien style, obsolète depuis le 2026-11-05, conservé pour mémoire :** illustration simple et
colorée, à plat, contours épais et arrondis, fond crème uni (#F3EEE6), une seule scène centrée, gros
plan sur le geste ou l'objet, mains d'enfant (9-11 ans) quand il y a un geste, couleurs vives mais
douces (rouge piment #D2261C, vert feuille #2E8B3A, jaune soleil #F5B800), **aucun texte, aucun
chiffre, aucune lettre dans l'image**, pas de mascotte, pas de décor de fond ; format paysage 4:3,
1200 × 900 px ; lisible en vignette de 72 px.

### guide/semer-une-graine-de-piment/le-materiel.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Sur une table, posés côte à côte et bien séparés : un sac ouvert de terreau fin et sombre, trois petits godets carrés vides de 7 cm, un tapis chauffant plat rectangulaire noir avec son fil, un brumisateur transparent à gâchette. Vue de trois quarts, tout est reconnaissable d'un coup d'œil.

### guide/semer-une-graine-de-piment/humidifie.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Une main d'enfant presse une poignée de terreau humide au-dessus d'un godet : le terreau tient en boule, quelques gouttes perlent, aucune flaque. Le terreau est sombre et brillant d'humidité, pas boueux.

### guide/semer-une-graine-de-piment/une-graine.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Vue de dessus d'un godet carré rempli de terreau lisse ; au centre, une seule graine de piment plate, beige, en forme de petite virgule, posée à plat ; deux doigts d'enfant viennent de la lâcher.

### guide/semer-une-graine-de-piment/recouvre.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Coupe transversale d'un godet de 7 cm de haut, comme une vue en tranche : le terreau remplit le godet, la graine est couchée à plat **à 0,5 cm sous la surface** (la couche au-dessus de la graine fait environ un quinzième de la hauteur du godet), un doigt tasse doucement la surface. Pas de règle, pas de chiffre : la profondeur se voit à la proportion.

### guide/semer-une-graine-de-piment/au-chaud.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Des godets posés sur un tapis chauffant noir, sous un couvercle transparent légèrement embué ; un brumisateur envoie un nuage de fines gouttelettes (pas un jet) ; une petite sonde de thermomètre est plantée **dans le terreau** d'un godet, pas posée sur le tapis. Ambiance chaude, légère lueur orangée.

### guide/semer-une-graine-de-piment/patience.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Trois godets alignés de gauche à droite montrant la levée dans le temps : le premier, terreau nu ; le deuxième, une petite crosse vert pâle qui sort de terre ; le troisième, une plantule droite avec deux feuilles rondes (cotylédons) ouvertes. Pas de flèche, pas de calendrier.

#### Page « De la graine au fruit »

### guide/le-cycle-complet-du-piment/le-voyage.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Une frise horizontale de cinq petites scènes alignées de gauche à droite sur une même ligne de sol, sans flèche ni séparation : une graine beige en forme de virgule posée sur la terre ; une plantule avec deux feuilles rondes ; un jeune plant en pot avec quelques vraies feuilles pointues ; une plante plus haute portant une petite fleur blanche à cinq pétales ; la même plante portant un piment vert allongé et un piment rouge vif. Chaque étape est un peu plus grande que la précédente.

### guide/le-cycle-complet-du-piment/la-graine-germe.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Coupe transversale de terreau sombre et humide, vue en tranche : une graine de piment beige, plate, ouverte ; une fine racine blanche en sort et descend vers le bas ; au-dessus, une tige vert pâle courbée en crosse perce la surface, ses deux premières feuilles rondes encore serrées. Légère lueur chaude orangée.

### guide/le-cycle-complet-du-piment/le-jeune-plant.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Un godet carré de 7 cm posé près d'une fenêtre lumineuse suggérée par un rectangle de lumière douce ; dedans, un jeune plant de piment d'environ trois fois la hauteur du godet : en bas, deux petites feuilles rondes et lisses ; au-dessus, deux ou trois paires de vraies feuilles plus grandes, ovales et pointues, bien vertes. Tige droite et trapue.

### guide/le-cycle-complet-du-piment/la-plante-grandit.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Un plant de piment touffu dans un grand pot en terre cuite : la tige principale monte puis se sépare en deux branches en forme de Y ; exactement à cet endroit, à la fourche, une seule petite fleur blanche en bouton. Beaucoup de feuilles vertes ovales et pointues, aucune autre fleur, aucun fruit.

### guide/le-cycle-complet-du-piment/les-fleurs.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Gros plan : une main d'enfant tient un pinceau doux dont la pointe touche le cœur d'une fleur de piment blanche à cinq pétales, tournée vers le bas ; une fine poussière jaune de pollen brille sur la pointe du pinceau ; une deuxième fleur ouverte attend à côté sur la même branche.

### guide/le-cycle-complet-du-piment/le-fruit-vert.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Une branche de piment vue de côté portant trois fruits verts de tailles croissantes, de gauche à droite : un tout petit fruit encore coiffé des restes secs de la fleur, un fruit à mi-longueur, un fruit à sa longueur finale, lisse et brillant. Tous sont du même vert franc, aucun n'est coloré.

### guide/le-cycle-complet-du-piment/le-fruit-mur.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Quatre piments de même forme et de même taille alignés de gauche à droite pour montrer la maturation : vert franc ; vert avec une zone qui brunit ; brun-rouge ; rouge vif brillant. À droite, une main d'enfant cueille le piment rouge en tenant la queue, avec de petits ciseaux.

#### Page « Choisir son premier piment »

### guide/un-premier-piment-facile/un-piment-qui-pardonne.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Un petit plant de piment touffu, en pot, bien vert et couvert de petits piments rouges, posé sur un rebord de fenêtre ; à côté, un petit arrosoir d'enfant couché sur le côté, comme oublié. La plante a l'air en pleine forme malgré l'oubli.

### guide/un-premier-piment-facile/precoce.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Deux plants de piment côte à côte dans un jardin de fin d'été, sous un ciel pâle avec quelques feuilles d'arbre qui tombent : celui de gauche porte déjà des piments rouges mûrs ; celui de droite, de même taille, ne porte encore que des piments verts. Aucune horloge, aucun calendrier.

### guide/un-premier-piment-facile/compact.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Un rebord de fenêtre intérieur : un pot rond d'environ 17 cm de diamètre, soit un pot de 3 litres ; dedans, un plant de piment compact et arrondi, aussi large que haut, sans tuteur, à peu près trois fois la hauteur du pot, couvert de petits piments coniques dressés ou pendants, verts et rouges.

### guide/un-premier-piment-facile/productif.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Deux mains d'enfant tiennent un petit panier en osier rempli à ras bord de petits piments rouges et verts d'environ 5 cm, fraîchement cueillis ; derrière le panier, le petit plant en pot d'où ils viennent, encore chargé de fruits.

### guide/un-premier-piment-facile/des-feuilles-saines.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Gros plan sur une branche de piment après la pluie : feuilles vert franc, lisses et brillantes, sans tache ni trou, quelques gouttes d'eau posées dessus ; un piment vert pend sous les feuilles. Lumière douce qui revient.

### guide/un-premier-piment-facile/selon-ta-situation.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Quatre petits plants en pot alignés sur une étagère, chacun dans un décor minimal qui dit sa situation : (1) un tout petit plant d'environ 15 cm, couvert de petits piments coniques rouges dressés vers le haut (type QuickFire) ; (2) un plant nain en pot, environ deux fois plus haut, portant des jalapeños verts et rouges épais et lisses (type Pot-a-Peño) ; (3) un plant buissonnant sur un rebord de fenêtre, lumière du jour qui entre, sans lampe, petits piments coniques dressés (type Siberian Indoor) ; (4) un plant plus haut portant de gros piments allongés, lisses et cireux, jaune pâle à orange (type Hungarian Hot Wax). Aucune étiquette, aucun texte.

### guide/un-premier-piment-facile/le-catalogue.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Une main d'enfant tient un téléphone vu de face ; l'écran montre trois cartes empilées, chacune avec la silhouette colorée d'un piment différent (rouge, jaune, violet foncé) et, à côté, une rangée de pastilles rondes dont certaines sont pleines et d'autres vides, comme une note en points. Aucun texte, aucun chiffre à l'écran.

#### Page « Les premières semaines »

### guide/les-premieres-semaines/la-lumiere.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Trois godets carrés de 7 cm alignés, chacun avec une plantule droite et trapue à deux feuilles rondes ; juste au-dessus, une réglette lumineuse plate blanche suspendue par deux chaînettes, **à environ 5 cm du haut des feuilles**, soit moins que la hauteur d'un godet ; une lumière blanche douce descend sur les plants. Un petit minuteur de prise branché sur le côté, sans cadran chiffré.

### guide/les-premieres-semaines/le-plant-file.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Deux godets identiques côte à côte, comparaison avant/après sans flèche : à gauche, une plantule trapue, tige courte et épaisse, bien droite, sous une lampe proche ; à droite, une plantule filante, tige trois fois plus longue, fine comme un fil, pâle, couchée et penchée vers une fenêtre lointaine suggérée par un rayon jaune pâle venant du côté, sans lampe au-dessus.

### guide/les-premieres-semaines/moins-chaud.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Une main d'enfant soulève un plateau de godets où des plantules viennent de lever, et le déplace d'un tapis chauffant noir avec son fil, qui brille d'une lueur orangée, vers une étagère voisine sous une lampe blanche. Ambiance plus fraîche du côté de l'étagère, tons légèrement bleutés. Pas de thermomètre chiffré.

### guide/les-premieres-semaines/arrose-par-le-bas.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Vue en coupe de côté : un plateau plat contenant un fond d'eau bleue d'environ 1 cm ; dedans, deux godets percés au fond, remplis de terreau ; l'eau monte dans le terreau par les trous, montrée par un dégradé plus sombre qui remonte du bas vers le haut du godet ; une petite plantule droite dans chaque godet. Une main d'enfant verse l'eau avec un petit arrosoir **dans le plateau, à côté des godets**, jamais sur les plantes.

### guide/les-premieres-semaines/pas-trop-d-eau.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Deux godets côte à côte : à gauche, terreau mat, légèrement plus clair en surface, plantule droite et verte ; à droite, terreau noir et luisant, une flaque dans la soucoupe, et une plantule effondrée dont la tige est **pincée, brune et amincie juste au ras du terreau**, la tête verte couchée sur la surface. Le contraste doit se lire en vignette.

### guide/les-premieres-semaines/vraies-feuilles.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Gros plan de face sur une seule plantule de piment dans son godet : en bas, les deux premières feuilles, ovales, lisses et arrondies au bout, opposées ; au centre, au-dessus d'elles, une paire de petites vraies feuilles plus pointues, en forme de fer de lance, avec une nervure centrale bien visible, comme une feuille de piment adulte en miniature. Les vraies feuilles sont d'un vert un peu plus foncé.

### guide/les-premieres-semaines/rempote.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Deux mains d'enfant rempotent un jeune plant à quatre vraies feuilles : une main tient le plant **par une feuille**, l'autre soulève la motte entière, racines blanches visibles et intactes, avec une cuillère ; à côté, le petit godet de 5 cm vide et le nouveau pot rond de 10 cm à moitié rempli de terreau, percé au fond. Le nouveau pot est à peine plus grand que l'ancien : environ deux fois sa largeur.

#### Page « Dehors ou dedans ? »

### guide/quand-planter/apres-le-gel.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Un jeune plant de piment en pot posé à l'intérieur, derrière une vitre ; de l'autre côté de la vitre, au petit matin, de l'herbe et un carré de potager couverts de givre blanc et de petits cristaux. Le plant est au chaud et bien vert ; le contraste chaud dedans / froid dehors se lit d'un coup d'œil.

### guide/quand-planter/nuits-douces.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Un potager de nuit sous un ciel bleu nuit doux avec une lune et quelques étoiles ; un jeune plant de piment planté en terre, bien droit et vert, sans givre ; à côté, un thermomètre à aiguille planté dans un piquet, dont l'aiguille est dans une zone colorée vert tendre, **sans aucun chiffre ni graduation lisible**. Ambiance calme et tiède, pas de froid.

### guide/quand-planter/sol-chaud.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Vue en coupe du sol, comme une tranche : en haut la surface avec un peu d'herbe, dessous la terre brune ; une main d'enfant enfonce un thermomètre de sol à tige métallique dont la pointe est **à 10 cm sous la surface, soit la longueur de la paume d'une main d'enfant** ; le cadran rond est au-dessus du sol, sans chiffre, l'aiguille dans une zone verte. Un jeune plant de piment attend dans son pot à côté.

### guide/quand-planter/endurcis.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Trois scènes en frise de gauche à droite, séparées par un simple espace, montrant le même jeune plant en pot : d'abord posé dehors à l'ombre d'un mur, à l'abri ; puis au bord de l'ombre, à moitié au soleil ; enfin en plein soleil, feuilles bien vertes et droites. Pas de flèche, pas de calendrier, pas de chiffre.

### guide/quand-planter/plante.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Sous un ciel gris et doux, sans soleil visible, deux mains d'enfant posent dans un trou de terre un jeune plant de piment avec sa motte intacte ; le haut de la motte est **exactement au niveau de la surface du sol**, ni enterré plus profond ni surélevé ; un petit arrosoir attend à côté.

### guide/quand-planter/garde-la-chaleur.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Un jeune plant de piment planté dans un trou découpé d'une bâche plastique noire tendue sur le sol ; par-dessus, une cloche transparente en forme de dôme, légèrement embuée à l'intérieur ; quelques ondes de chaleur orangées très discrètes montent de la bâche noire sous la cloche. Fond crème uni, pas de paysage.

### guide/quand-planter/ou-dedans.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Un rebord de fenêtre très ensoleillé, vu de l'intérieur : un seul plant de piment compact et buissonnant, haut comme son pot, dans un pot rond d'environ 22 cm de diamètre, portant quelques petits piments rouges dressés ; le soleil entre franchement par la vitre. Aucun rideau, aucun objet décoratif.

#### Page « Chaque jour, chaque semaine »

### guide/la-routine-que-regarder-chaque-jour-chaque-semaine/touche-la-terre.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Coupe transversale d'un pot de piment rempli de terreau, vue en tranche : l'index d'une main d'enfant est enfoncé dans la terre jusqu'à la deuxième phalange, soit **5 cm sous la surface** (la phalange enfoncée fait environ un quart de la hauteur d'un pot de 20 cm). La couche du haut, sur la profondeur du doigt, est claire et sèche ; plus bas, la terre est sombre et humide. Un jeune plant de piment vert au centre du pot. Pas de règle, pas de chiffre : la profondeur se voit au doigt.

### guide/la-routine-que-regarder-chaque-jour-chaque-semaine/arrose-au-pied.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Un petit arrosoir tenu par une main d'enfant verse un filet d'eau doux directement sur la terre, au pied d'un plant de piment en pot, bec de l'arrosoir sous les feuilles. Les feuilles restent sèches, aucune goutte dessus ; la terre au pied est juste assombrie, sans flaque.

### guide/la-routine-que-regarder-chaque-jour-chaque-semaine/feuilles-molles.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Deux pots de piment côte à côte, même plant aux feuilles molles et pendantes. À gauche, la terre du pot est claire, craquelée et sèche ; à droite, la terre est très sombre et luisante, avec un peu d'eau qui reste dans la soucoupe. Même forme de plante dans les deux pots, seule la terre change. Pas de flèche, pas de symbole.

### guide/la-routine-que-regarder-chaque-jour-chaque-semaine/sous-les-feuilles.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Gros plan : deux doigts d'enfant retournent délicatement une feuille de piment pour en montrer le dessous. Sous la feuille, un petit groupe de pucerons verts, ronds et minuscules, près de la nervure ; la feuille voisine est légèrement enroulée vers le bas. Les insectes sont petits mais reconnaissables, pas effrayants.

### guide/la-routine-que-regarder-chaque-jour-chaque-semaine/jet-d-eau.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Une main d'enfant tient un pulvérisateur ou un petit tuyau et envoie un jet d'eau net sous les feuilles d'un plant de piment en pot ; quelques pucerons verts minuscules tombent avec les gouttes. Le plant est penché sur le côté pour que le jet atteigne le dessous des feuilles.

### guide/la-routine-que-regarder-chaque-jour-chaque-semaine/engrais.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Une main d'enfant verse quelques gouttes d'engrais liquide brun, depuis un petit bouchon doseur, dans un arrosoir rempli d'eau ; l'eau prend une teinte à peine dorée. À côté, un plant de piment en pot, vert et en bonne santé. Flacon sans étiquette lisible, aucune lettre.

### guide/la-routine-que-regarder-chaque-jour-chaque-semaine/croissance.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Trois pots de piment côte à côte. À gauche, un plant petit aux feuilles vert pâle, un peu jaunes. Au centre, un plant de taille moyenne, vert franc, avec quelques fleurs blanches. À droite, un plant très grand, touffu, aux feuilles vert foncé, sans aucune fleur. Pots identiques, seule la plante change. Pas de flèche, pas de signe.

#### Page « Récolter »

### guide/recolter/vert-ou-mur.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Une branche de piment porte trois fruits de même forme allongée, type jalapeño, alignés de gauche à droite : un vert foncé brillant, un vert qui vire au rouge par plaques, un rouge vif. Tous ont la même taille : seule la couleur change. Pas de flèche, pas de calendrier.

### guide/recolter/couleur-finale.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Cinq piments mûrs posés côte à côte sur la table, chacun d'une couleur finale différente : rouge, jaune, orange, violet foncé, brun chocolat. Formes variées mais simples (allongé, lanterne, petit rond), tous brillants et fermes. Aucun fruit vert.

### guide/recolter/ferme.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Gros plan : le pouce et l'index d'une main d'enfant serrent très doucement un piment rouge brillant encore accroché à la plante ; le fruit ne se déforme pas, sa peau reste lisse et tendue. Geste délicat, pas de pincement fort.

### guide/recolter/coupe.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Gros plan : une main d'enfant tient une petite paire de ciseaux à bouts ronds et coupe la queue verte d'un piment rouge, juste au-dessus du fruit, en laissant un petit bout de queue sur le piment ; l'autre main tient le fruit par en dessous. La branche reste intacte. Ciseaux adaptés à un enfant.

### guide/recolter/cueille-souvent.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Un plant de piment en pot, à côté d'un petit panier contenant quelques piments rouges fraîchement cueillis. Sur le plant, plusieurs fleurs blanches ouvertes et de tout petits fruits verts qui commencent à pousser là où l'on a cueilli. Pas de flèche.

### guide/recolter/gants.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Deux mains d'enfant portant des gants jetables bleus en nitrile tiennent un petit piment orange très fort, type habanero, en forme de lanterne. À côté, un lavabo avec un savon et un filet d'eau qui coule. Aucun visage, aucun œil dans l'image.

### guide/recolter/avant-le-gel.webp
- Statut : done
- Taille : 1200 × 900, paysage 4:3
- Style : illustration simple et colorée (style commun ci-dessus)
- Prompt : [style commun] Un plant de piment au jardin, un soir de fin de saison : un peu de givre blanc sur l'herbe au premier plan, ciel froid bleu pâle. Une main d'enfant dépose dans un panier des piments rouges et des piments encore verts, cueillis ensemble. Le plant porte encore des feuilles vertes, pas encore gelées.

## Socle

_Le socle n'a pas encore été implémenté ; les entrées apparaîtront avec la première fiche
(Carolina Reaper) : héros, fruit, coupe du fruit, et les coups de pinceau du design system._

### quickfire/hero.webp
- Statut : done
- Taille : 960 × 1200, vertical 4:5
- Style : photo réaliste premium générée, fond crème
- Prompt : Plant de Quickfire F1 compact et buissonnant en pot de terre cuite, portant de nombreux petits piments coniques pointus dressés, surtout rouges avec quelques verts. Vue entière, lumière douce, sans texte ni logo. Illustration générée de la variété, pas une photographie documentaire.

### jalapeno-pot-a-peno/hero.webp
- Statut : done
- Taille : 960 × 1200, vertical 4:5
- Style : photo réaliste premium générée, fond crème
- Prompt : Plant de Pot-a-Peño F1 nain, en dôme compact dans un pot de terre cuite, portant des jalapeños épais et lisses, pendants, verts et rouges. Vue entière, lumière douce, sans texte ni logo. Illustration générée de la variété, pas une photographie documentaire.

### siberian-indoor-pepper/hero.webp
- Statut : done
- Taille : 960 × 1200, vertical 4:5
- Style : photo réaliste premium générée, lumière de fenêtre
- Prompt : Plant buissonnant de Siberian Indoor Pepper en pot sur un rebord de fenêtre, portant de nombreux petits piments coniques dressés, rouges et verts. Vue entière, lumière du jour, sans texte ni logo. Illustration générée de la variété, pas une photographie documentaire.

### hungarian-hot-wax/hero.webp
- Statut : done
- Taille : 960 × 1200, vertical 4:5
- Style : photo réaliste premium générée, fond crème
- Prompt : Plant dressé de Hungarian Hot Wax en pot de terre cuite, portant de longs piments lisses et effilés pendants, surtout jaune cire, avec quelques fruits orange et un rouge. Vue entière, lumière douce, sans texte ni logo. Illustration générée de la variété, pas une photographie documentaire.

### aji-charapita/hero.webp
- Statut : done
- Taille : 960 × 1200, vertical 4:5
- Style : photo réaliste premium générée, fond crème
- Prompt : Buisson d'Aji Charapita Yellow en pot de terre cuite, portant de nombreuses billes minuscules, surtout jaune doré avec quelques fruits verts. Vue entière, lumière douce, sans texte ni logo. Illustration générée de la variété, pas une photographie documentaire.

### black-pearl/hero.webp
- Statut : done
- Taille : 960 × 1200, vertical 4:5
- Style : photo réaliste premium générée, fond crème
- Prompt : Buisson compact de Black Pearl en pot de terre cuite, feuillage violet-noir brillant et grappes dressées de petites billes noires avec quelques fruits rouge cerise. Vue entière, lumière douce, sans texte ni logo. Illustration générée de la variété, pas une photographie documentaire.

### barkers-hot/hero.webp
- Statut : done
- Taille : 960 × 1200, vertical 4:5
- Style : photo réaliste premium générée, fond crème
- Prompt : Plant dressé de Barker's Hot tuteuré en pot de terre cuite, portant de longs piments de type Anaheim à peau fine, verts et rouges, pendants. Vue entière, lumière douce, sans texte ni logo. Illustration générée de la variété, pas une photographie documentaire.

### psychedelic-black-pearl/hero.webp
- Statut : done
- Taille : 960 × 1200, vertical 4:5
- Style : photo réaliste premium générée, fond crème
- Prompt : Buisson compact de Psychedelic Black Pearl en pot de terre cuite, feuilles irrégulièrement panachées de blanc, vert et violet, et petites perles dressées violet-noir, orange et rouges. Vue entière, lumière douce, sans texte ni logo. Illustration générée de la variété, pas une photographie documentaire.

### rawit/hero.webp
- Statut : done
- Taille : 960 × 1200, vertical 4:5
- Style : photo réaliste premium générée, fond crème
- Prompt : Plant buissonnant de Rawit en pot de terre cuite, portant de nombreux petits piments étroits et pointus dressés ou obliques, rouges, orange et verts. Plant et pot entièrement visibles, lumière douce, sans texte ni logo. Illustration générée de la variété, pas une photographie documentaire.

### rocoto-turbo-pube/hero.webp
- Statut : done
- Taille : 960 × 1200, vertical 4:5
- Style : photo réaliste premium générée, fond crème
- Prompt : Plant buissonnant de Rocoto Turbo Pube en pot de terre cuite, portant de gros fruits charnus ronds à cordiformes, surtout orange avec quelques verts foncés. Plant et pot entièrement visibles, lumière douce, sans texte ni logo. Illustration générée de la variété, pas une photographie documentaire.

### aji-charapita/fruit.webp
- Statut : done
- Taille : 960 × 1200, vertical 4:5
- Style : gros plan photo réaliste premium générée
- Prompt : Gros plan d'une grappe d'Aji Charapita Yellow sur le plant, minuscules fruits sphériques jaune doré et quelques verts, avec des feuilles montrant leur échelle. Lumière douce, sans texte ni logo. Illustration générée de la variété, pas une photographie documentaire.

### black-pearl/fruit.webp
- Statut : done
- Taille : 960 × 1200, vertical 4:5
- Style : gros plan photo réaliste premium générée
- Prompt : Gros plan d'une grappe de Black Pearl sur le plant, petites perles rondes violet-noir et rouge cerise parmi les feuilles sombres. Lumière douce, sans texte ni logo. Illustration générée de la variété, pas une photographie documentaire.

### quickfire/fruit.webp
- Statut : done
- Taille : 960 × 1200, vertical 4:5
- Style : gros plan photo réaliste premium générée
- Prompt : Gros plan de petits piments coniques Quickfire dressés sur le plant, surtout rouges avec quelques verts, feuilles vertes en bord de cadre. Lumière douce, sans texte ni logo. Illustration générée de la variété, pas une photographie documentaire.

### jalapeno-pot-a-peno/fruit.webp
- Statut : done
- Taille : 960 × 1200, vertical 4:5
- Style : gros plan photo réaliste premium générée
- Prompt : Gros plan de jalapeños Pot-a-Peño charnus, verts et rouges, pendant sur le plant avec leurs feuilles. Lumière douce, sans texte ni logo. Illustration générée de la variété, pas une photographie documentaire.

## Illustrations principales du catalogue — 2026-10-21

84 images livrées le 2026-10-22. Prompts finaux ci-dessous ; sources et relecture dans
`docs/content/variety-illustrations-2026-10-21-sources.md`.

### aji-amarillo/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Aji Amarillo. Documented fruit morphology: Vert → orange doré; Gousse épaisse et allongée; 10 – 12 cm. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### aji-challuaruro/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: aji-challuaruro. Mature fruits are LONG SMOOTH CLEAN YELLOW pods with NO purple marking. Exactly one immature ivory fruit with purple mottling. Green foliage. These are interpretive botanical illustrations; accurate distinctive foliage and fruit phenotype matter. No other colors or varieties.

### aji-mochero/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Aji Mochero. Documented fruit morphology: Vert → jaune; Rond à forme de goutte; 2 à 3 cm. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### 7-pot-primo/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: 7 Pot Primo. Documented fruit morphology: Vert → rouge; Très ridé avec une longue pointe; 2,5 – 5 cm. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### 7-pot-chaguanas/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: 7 Pot Chaguanas. Documented fruit morphology: Vert → rouge vif; Très bosselé et irrégulier. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### california-wonder/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: California Wonder. Documented fruit morphology: Vert → rouge; Bloc carré à quatre lobes; Environ 10 cm. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### apocalypse-scorpion/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Apocalypse Scorpion. Documented fruit morphology: Vert → rouge; Bosselée avec un dard; 5 – 8 cm. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### bahamian-goat/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Bahamian Goat. Documented fruit morphology: Vert → orange vif; Froissé, en petite citrouille. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### basket-of-fire/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Basket of Fire. Documented fruit morphology: Violet → crème → orange → rouge; Petit fruit conique et dressé. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### bhut-orange-copenhagen/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Bhut Orange Copenhagen. Documented fruit morphology: Vert → orange; Ridé, presque aussi large que long; 5 – 8 cm. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### bhutlah/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Bhutlah. Documented fruit morphology: Vert → brun chocolat pour la forme historique; Larme ridée; 5 – 8 cm. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### big-black-mama/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Big Black Mama. Documented fruit morphology: Vert → brun chocolat presque noir; Très bosselée, variable; 5 – 7 cm. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### big-yellow-mama/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Big Yellow Mama. Documented fruit morphology: Vert → jaune; Rugueux, à paroi fine. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### borg-9/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Borg 9. Documented fruit morphology: Vert → rouge; Très ridé et irrégulier. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### candlelight-mutant/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: candlelight-mutant. CRITICAL: foliage consists of extremely thin threadlike filament leaves, almost needles, NOT broad pepper leaves. Slender upright pointed flame-shaped fruits orange to red, one green immature fruit. These are interpretive botanical illustrations; accurate distinctive foliage and fruit phenotype matter. No other colors or varieties.

### capsicum-eximium/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Capsicum eximium. Documented fruit morphology: Vert, parfois taché de sombre, puis rouge vif.; Petite baie globuleuse.; 7 à 10 mm. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### carbonero/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Carbonero. Documented fruit morphology: Vert → orange; Ridé et allongé. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### chiltepin/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Chiltepin. Documented fruit morphology: Vert → rouge; Rond et dressé; Petit fruit rond. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### corno-di-toro/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: corno-di-toro. Depict ONLY the RED form. Three long thick smooth curved bull-horn red ripe peppers and one green immature pepper. NO yellow or chocolate fruits. These are interpretive botanical illustrations; accurate distinctive foliage and fruit phenotype matter. No other colors or varieties.

### death-spiral/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Death Spiral. Documented fruit morphology: Vert → pêche → orange → rouge; Très ridé, parfois en spirale. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### devils-tongue/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Devil's Tongue. Documented fruit morphology: Vert → jaune orangé; Allongé, ridé et pointu; 5 – 8 cm. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### diavolicchio-calabrese/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Diavolicchio Calabrese. Documented fruit morphology: Vert → rouge; Petit cône dressé. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### dorset-naga/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Dorset Naga. Documented fruit morphology: Vert → rouge; Allongé et ridé. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### erotica/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Erotica. Documented fruit morphology: Vert clair → orange doré; Base renflée et longue pointe; 7 – 9 cm. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### etna/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Etna. Documented fruit morphology: Vert → rouge; Petits fruits dressés en bouquets. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### explosive-ember/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: explosive-ember. CRITICAL: foliage is dark PURPLE, nearly black purple lanceolate leaves, purple stems. Small upright conical peppers purple immature to orange and red ripe. These are interpretive botanical illustrations; accurate distinctive foliage and fruit phenotype matter. No other colors or varieties.

### fidalgo-roxa/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: fidalgo-roxa. CRITICAL: dark PURPLE foliage and purple stems. Pendant small pointed lantern-shaped peach fruits with purple blush/stripes. No green foliage. These are interpretive botanical illustrations; accurate distinctive foliage and fruit phenotype matter. No other colors or varieties.

### golden-nugget/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Golden Nugget. Documented fruit morphology: Violet → doré-orange; Petit fruit froissé. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### goronong/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Goronong. Documented fruit morphology: Vert → jaune-orange; Tordu, bosselé et froissé. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### habanada/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Habanada. Documented fruit morphology: Vert → orange vif; Allongée et effilée; 5 – 7,5 cm. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### habanero-orange/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Habanero orange. Documented fruit morphology: Orange à maturité.; Lanterne plissée.; Environ 2 à 6 cm.. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### hot-lemon/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Hot Lemon. Documented fruit morphology: Vert → jaune vif; Conique, légèrement ridé; 6 – 8 cm. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### jamaican-hot/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: jamaican-hot. Depict ONLY the RED form, three squat lobed wrinkled red ripe peppers and one green immature pepper. NO yellow or chocolate fruits on this branch. These are interpretive botanical illustrations; accurate distinctive foliage and fruit phenotype matter. No other colors or varieties.

### jays-red-ghost-scorpion/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Jay's Red Ghost Scorpion. Documented fruit morphology: Vert → rouge vif; Bosselé, parfois à queue. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### jimmy-nardello/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Jimmy Nardello. Documented fruit morphology: Vert → bordeaux → rouge; Long, fin et effilé; 15 – 23 cm. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### large-red-cherry/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Large Red Cherry. Documented fruit morphology: Vert → rouge intense; Rond comme une cerise; 2 – 4 cm. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### lemon-starrburst/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Lemon Starrburst. Documented fruit morphology: Vert → jaune citron; Soucoupe avec une petite pointe. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### madame-jeanette/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Madame Jeanette. Documented fruit morphology: Vert → jaune vif; Petite cloche froissée. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### numex-suave-orange/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: NuMex Suave Orange. Documented fruit morphology: Vert → orange; Type habanero. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### pasilla-bajio/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: pasilla-bajio. Show FRESH glossy smooth long slender dark chocolate brown ripe pods, with one green immature pod. All fruits attached to living branch. NO dried shriveled wrinkled pods. These are interpretive botanical illustrations; accurate distinctive foliage and fruit phenotype matter. No other colors or varieties.

### peppapeach/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Peppapeach. Documented fruit morphology: Vert → pêche; Rond; 2 – 3 cm. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### pepperoncini/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Pepperoncini (Golden Greek). Documented fruit morphology: Vert clair → jaune → rouge; Allongé et courbé; 7 – 10 cm. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### pequin/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Pequin. Documented fruit morphology: Vert → rouge; Très petit fruit; Moins de 2 cm. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### pimenta-da-neyde/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: pimenta-da-neyde. CRITICAL: all leaves dark purple with purple-green subtle undertones, dark purple stems, elongated conical hanging fruits deep glossy black-purple at ALL stages. No red fruit, no green fruit. These are interpretive botanical illustrations; accurate distinctive foliage and fruit phenotype matter. No other colors or varieties.

### piri-piri/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Piri-piri. Documented fruit morphology: Vert → rouge vif; Petit cône dressé; 2 – 4 cm. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### prairie-fire/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Prairie Fire. Documented fruit morphology: Vert ou jaune, puis orange et rouge.; Petite goutte pointée vers le haut.. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### purple-ufo/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Purple UFO. Documented fruit morphology: Violet-noir → rouge; Soucoupe aplatie. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### ring-of-fire/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Ring Of Fire. Documented fruit morphology: Vert → rouge; Long et fin. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### santa-fe-grande/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Santa Fe Grande. Documented fruit morphology: Jaune pâle → orange → rouge; Conique et obtus; 5 – 7 cm. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### sweet-banana/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Sweet Banana. Documented fruit morphology: Jaune → orange → rouge; Long et courbé comme une banane. Show mostly mature fruits; at most one immature fruit in the documented immature color. Retain realistic botanical proportions, not giant fantasy fruits.

### 7-pot-bubblegum/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: 7 Pot Bubblegum. Selected documented phenotype: Forme BBG White : fruits trapus bosselés blanc crème, avec calice et début du pédoncule rougis. Une seule forme blanche sur la branche ; tiges principales et feuilles vertes. Pas de fruits rouges ou chocolat. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### aji-omnicolor/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Ají Omnicolor. Selected documented phenotype: Petits fruits coniques de 2,5 à 3 cm, dressés. Plusieurs stades de maturation sur la même branche : blanc ivoire, violet, orange et rouge mûr. Feuilles vertes. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### aji-pineapple/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Aji Pineapple. Selected documented phenotype: Gousses allongées de 5 à 7,5 cm à pointe effilée, pendantes, jaune vif à maturité ; un petit fruit vert immature. Feuilles vertes. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### aji-white-fantasy/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Aji White Fantasy. Selected documented phenotype: Petits fruits en cloche arrondie et lobée, blanc crème à pleine maturité. Aucun fruit rouge, jaune vif ou violet. Feuillage vert. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### anaheim/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Anaheim (NuMex Joe E. Parker). Selected documented phenotype: Forme NuMex Joe E. Parker : gros fruits frais allongés en dague, lisses, à larges épaules et pointe effilée, environ 15 à 20 cm. Rouge mûr avec un fruit vert immature. Feuilles vertes. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### aribibi-gusano/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Aribibi Gusano. Selected documented phenotype: Forme blanche : petits fruits étroits, sinueux et légèrement ridés évoquant des chenilles ; vert pâle immature puis blanc crème. Feuillage vert. Ne pas dessiner de véritables insectes. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### bhut-jolokia/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Bhut Jolokia. Selected documented phenotype: Forme rouge classique : fruits allongés pendants, peau ridée, épaules irrégulières et pointe effilée ; rouge vif à maturité avec un fruit vert. Pas de dard démesuré. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### biquinho/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Biquinho. Selected documented phenotype: Forme rouge : petits fruits ronds en goutte avec un petit bec bien visible, environ 3 cm, lisses et pendants ; rouge vif avec un fruit vert. Feuilles vertes. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### bolivian-rainbow/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Bolivian Rainbow. Selected documented phenotype: Petits fruits coniques de 2 cm, dressés ; plusieurs stades de maturation violet, crème, jaune, orange et rouge sur la même branche. Feuilles vertes teintées de violet. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### buena-mulata/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Buena Mulata. Selected documented phenotype: Fruits de type cayenne longs et fins, effilés, légèrement courbés. Plusieurs stades de maturation violet profond, saumon-orange et rouge mûr sur la même branche. Feuilles vertes. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### bulgarian-carrot/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Bulgarian Carrot. Selected documented phenotype: Fruits lisses de 7 à 8 cm en forme de petite carotte, épais à la base et effilés à la pointe, orange vif à maturité ; un fruit vert. Aucun légume racine. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### cayenne/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Cayenne. Selected documented phenotype: Forme rouge : fruits frais longs, fins, lisses à légèrement plissés, courbés et effilés, pendants ; rouge vif mûr avec un fruit vert. Ne pas montrer de poudre. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### chupetinho/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Chupetinho. Selected documented phenotype: Forme rouge : petits fruits ronds en goutte avec un petit bec ou mamelon à leur extrémité, peau lisse, pendants, rouge vif avec un fruit vert. Feuillage vert. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### fatalii/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Fatalii. Selected documented phenotype: Forme jaune classique : gousses pendantes allongées de 6 à 9 cm, un peu plissées, effilées en pointe ; jaune citron mûr avec un fruit vert pâle. Pas de fruits rouges. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### fish-pepper/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Fish Pepper. Selected documented phenotype: Fruits coniques pendants de 4 à 7 cm : un fruit immature blanc crème strié de vert, un fruit intermédiaire orange strié de brun, deux fruits mûrs rouges. Feuilles réellement panachées de vert et de blanc. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### guajillo/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Guajillo. Selected documented phenotype: Forme Mirasol fraîche : fruits allongés coniques à pointe effilée, peau lisse et brillante, rouge foncé à maturité ; un fruit vert. Aucun fruit sec ou fripé attaché à la branche. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### jalapeno-m/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Jalapeño M. Selected documented phenotype: Fruits charnus de 8 à 9 cm, coniques à extrémité arrondie, peau lisse et ferme. Rouge mûr avec un fruit vert foncé. Feuilles vertes. Ne pas transformer les fruits en longues cornes. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### jalapeno/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Jalapeno. Selected documented phenotype: Forme rouge classique : fruits courts, charnus et lisses, cylindriques à légèrement coniques, extrémité arrondie. Rouge mûr avec un fruit vert foncé. Feuilles vertes. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### marconi/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Marconi. Selected documented phenotype: Forme Marconi Red : grands fruits doux allongés de type poivron italien, épaules larges, pointe effilée et légère courbure, environ 25 cm. Tous les fruits mûrs sont rouges ; un vert immature. Pas de forme jaune sur cette branche. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### naga-morich/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Naga Morich. Selected documented phenotype: Forme rouge : fruits pendants, allongés et pointus, peau ridée, côtelée et bosselée. Rouge vif mûr avec un fruit vert. Pas de longue queue de scorpion. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### numex-big-jim/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: NuMex Big Jim. Selected documented phenotype: Fruits frais de type New Mexico, grands, allongés et légèrement incurvés, larges épaules et pointe effilée. Trois fruits verts au stade de récolte culinaire et un fruit rouge mûr. Feuilles vertes. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### piment-vegetarien/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Piment Végétarien, red form. Pendant elongated conical chili peppers, small to medium relative to leaves, smooth glossy red skin, gently irregular outline but NOT wrinkled and NOT bumpy, short pointed tips, one green immature pepper. Normal green pepper foliage. Do NOT draw a ghost pepper or a superhot phenotype. Four fresh fruit attached to one living branch. Only red ripe and green immature fruits.

### pimiento-de-padron/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Pimiento De Padron. Selected documented phenotype: Petits fruits frais verts de 3,5 à 5,5 cm, courts et coniques, peau lisse et brillante, épaules légèrement lobées. Trois verts au stade de récolte et un rouge mûr. Feuilles vertes. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### pink-tiger/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Pink Tiger. Selected documented phenotype: Fruits pendants allongés de 5 à 7 cm ; forme blanc crème striée de violet à maturité, un fruit violet immature. Feuilles et tiges sombres pourpres. Aucun fruit entièrement rouge ou rose fluo. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### primotalii/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Primotalii. Selected documented phenotype: Forme rouge : gousses étroites et ridées de 5 à 8 cm se terminant par un long dard effilé, environ un tiers de la longueur du fruit. Rouge mûr avec un fruit vert. Pas de fruits chocolat ou moutarde. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### purple-tiger/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Purple Tiger. Selected documented phenotype: Petits fruits de 2 cm ronds à ovoïdes et brillants, violet foncé puis rouge vif. Feuilles nettement panachées de blanc, de violet et de vert ; plusieurs fruits pourpres et rouges de maturation différente. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### scotch-bonnet/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Scotch Bonnet. Selected documented phenotype: Forme rouge : petits fruits trapus, aplatis et lobés en bonnet écossais, plus larges que hauts. Rouge mûr avec un fruit vert. Pas de mélange jaune ou chocolat sur la même branche. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### serrano/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Serrano. Selected documented phenotype: Fruits frais allongés et étroits, peau lisse, verts foncés au stade de récolte culinaire avec un fruit rouge mûr. Extrémité légèrement pointue et épaules arrondies. Feuilles vertes. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### shishito/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Shishito. Selected documented phenotype: Petits fruits frais de 5 à 9 cm, allongés, peau fine doucement froissée, extrémité plissée et lobée. Trois fruits verts au stade de récolte et un rouge mûr. Pas de peau de superhot bosselée. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### tabasco/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Tabasco. Selected documented phenotype: Petits fruits étroits dressés d'environ 3 cm, pointus et lisses. Plusieurs stades de maturation jaune-vert, orange et rouge. Feuilles vertes. Aucun flacon ni marque commerciale. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### thai-hot/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Thai Hot. Selected documented phenotype: Petits fruits étroits coniques et pointus, dressés ou obliques, rouges mûrs avec un fruit vert. Feuilles vertes, sans panachure. Pas de gros fruits charnus. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### thunder-mountain-longhorn/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Thunder Mountain Longhorn. Selected documented phenotype: Forme rouge : fruits très longs, très fins et tordus, pendants, environ 30 à 38 cm, plusieurs fois la longueur d'une feuille. Rouge mûr avec un fruit vert. Ne pas dessiner de grosses cornes larges. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### trinidad-moruga-scorpion/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Trinidad Moruga Scorpion. Selected documented phenotype: Forme rouge : fruits trapus et arrondis, très bosselés et ridés, avec une petite pointe terminale. Rouge vif mûr avec un fruit vert. Pas de longue queue de Primo. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

### zebrange/hero-illustration.webp
- Statut : done
- Prompt : Use case: scientific-educational. Create ONE premium botanical editorial illustration for a French chili variety catalogue. Portrait 4:5 composition, realistic hand-painted botanical rendering, rich natural colors, fine organic texture, warm clean ivory background, soft diffuse daylight, no lettering, no labels, no text, no numbers, no logo, no watermark. Show a close-up fruit-bearing pepper branch, with 3 to 5 prominent fruits and a few natural leaves. Keep the whole subject centered with breathing room for a square crop, and all identifying fruit details clear at small thumbnail size. No pot, no ruler, no inferred cutaway, no decorative props. This is a generated interpretive illustration, never evidence of a measured plant. Only depict the following documented phenotype; do not invent additional colors or markings. Subject: Zebrange. Selected documented phenotype: Fruits de 4 à 7 cm en cloche lobée, fond orange couvert de rayures rouges longitudinales à maturité. Un fruit immature crème. Les deux couleurs mûres sont des rayures sur chaque fruit, pas deux formes de couleur différentes. Feuilles vertes. Important: this is one real color form on one branch. Do not mix different color variants of a cultivar on one plant. Fresh intact fruits only, not dried peppers. Respect any specified distinctive foliage. No invented markings or flowers.

## Portraits des fruits frais — 2026-11-29

Cinq portraits générés et relus. Les photos consultées et leurs droits sont documentés dans les dossiers de sources des variétés.

### aleppo-halaby/hero.webp
- Statut : done — 2026-11-29, photoréaliste relu
- Taille : 960 × 1 200 px, vertical 4:5
- Style : photographie horticole photoréaliste (charte § 2)
- Prompt : Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Aleppo Halaby (Capsicum annuum), piment frais mûr, rouge écarlate profond, pendant sur le plant. Un fruit principal d’environ 9 à 10 cm de long pour 3 à 4 cm de large, allongé et assez charnu, épaules larges et peu lobées, profil effilé graduellement vers un bout court arrondi, quelques plis longitudinaux peu profonds, peau ferme et brillante. Pédoncule et calice verts, un fruit rouge flou et du feuillage derrière. Portrait botanique vertical 4:5 pour la fiche de la variété, cadrage serré mais fruit entier au centre avec marge sur tous les côtés et arrière-plan de feuillage vert doux. Composition originale, aucun accessoire, aucune main. Use case: photorealistic-natural.

### urfa-biber/hero.webp
- Statut : done — 2026-11-29, photoréaliste relu
- Taille : 960 × 1 200 px, vertical 4:5
- Style : photographie horticole photoréaliste (charte § 2)
- Prompt : Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Urfa biber (Şanlıurfa isotu, Capsicum annuum), un fruit frais mûr pendant sur le plant, rouge grenat naturel lumineux. Fruit d’environ 10 à 12 cm, oblong à légèrement conique, épaules larges, un flanc légèrement courbé, plis longitudinaux irréguliers, pointe courte et discrète. Le pédoncule vert et son petit calice sont attachés à une branche réelle parmi quelques feuilles. Montrer le fruit avant séchage, peau luisante, charnue et intacte, sans flocons ni peau noircie. Portrait botanique vertical 4:5 pour la fiche de la variété, cadrage serré mais fruit entier au centre avec marge sur tous les côtés et arrière-plan de feuillage vert doux. Composition originale, aucun accessoire, aucune main. Use case: photorealistic-natural.

### cumari-do-para/hero.webp
- Statut : done — 2026-11-29, photoréaliste relu
- Taille : 960 × 1 200 px, vertical 4:5
- Style : photographie horticole photoréaliste (charte § 2)
- Prompt : Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Cumari do Pará jaune (Capsicum chinense). Gros plan latéral de deux PETITS fruits frais jaune vif de 2 cm, ovoïdes en petites gouttes, subtile pointe arrondie. Exiger le PORT DRESSÉ : chaque fruit pousse vers le HAUT, son pédoncule part de la branche visible EN DESSOUS, se dresse, et rejoint le calice VERT au BAS du fruit. L’extrémité jaune libre pointe donc vers le haut. Voir en un seul coup d’œil la branche, le pédoncule ascendant et un fruit parfaitement net. La feuille au plan de netteté mesure quatre à cinq fois la hauteur du fruit. Peau discrètement cireuse, fruit plein et légèrement asymétrique. Pas de pédoncule au-dessus des fruits, pas de fruit suspendu. Portrait botanique vertical 4:5 pour la fiche de la variété, cadrage serré mais fruit entier au centre avec marge sur tous les côtés et arrière-plan de feuillage vert doux. Composition originale, aucun accessoire, aucune main. Use case: photorealistic-natural.

### aji-limo/hero.webp
- Statut : done — 2026-11-29, photoréaliste relu
- Taille : 960 × 1 200 px, vertical 4:5
- Style : photographie horticole photoréaliste (charte § 2)
- Prompt : Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Ají Limo péruvien (Capsicum chinense), forme orange à orange rouge. Macro de trois fruits frais pendants en petite grappe, un fruit mûr orange profond net au premier plan. Environ 5 cm sur 2,5 cm, légèrement allongé et conique, épaule arrondie un peu côtelée, peau satinée avec petites ondulations, terminaison en petite pointe souple. Pédoncule vert partant d’une branche fine, feuilles vertes ovales. Les deux fruits voisins, l’un orange-rouge et l’autre vert, restent secondaires. Aspect de petit piment de ceviche, proportion longueur largeur proche de 2:1. Éviter les gousses jaunes très fines de type Lemon Drop. Portrait botanique vertical 4:5 pour la fiche de la variété, cadrage serré mais fruit entier au centre avec marge sur tous les côtés et arrière-plan de feuillage vert doux. Composition originale, aucun accessoire, aucune main. Use case: photorealistic-natural.

### habanero-mellow/hero.webp
- Statut : done — 2026-11-29, photoréaliste relu
- Taille : 960 × 1 200 px, vertical 4:5
- Style : photographie horticole photoréaliste (charte § 2)
- Prompt : Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Habanero Mellow de Fatalii Seeds (Capsicum chinense), fruits mûrs rouges. Montrer un fruit principal frais pendant sur le plant, court et charnu, d’aspect grossièrement triangulaire, épaule large avec quelques lobes irréguliers peu profonds, côtés se resserrant en une pointe courte légèrement infléchie, peau rouge écarlate ferme avec reflets cireux et quelques ondulations souples, pédoncule recourbé vert. Un autre fruit rouge moins net derrière. Pas de forme ronde orange ni de longue queue. Portrait botanique vertical 4:5 pour la fiche de la variété, cadrage serré mais fruit entier au centre avec marge sur tous les côtés et arrière-plan de feuillage vert doux. Composition originale, aucun accessoire, aucune main. Use case: photorealistic-natural.

## Plant Doctor — visuels du 2026-12-03

- **Tiges** · photo libre de la tige d'un jeune poivron, recadrée pour montrer les départs de feuilles
  ([RTG, CC BY-SA 3.0](https://commons.wikimedia.org/wiki/File:Bell_Pepper_about_to_flower.jpg)).
- **Fruit noir au bout** · photo réelle sur poivron, extraite de la figure 4
  ([Kabir et Díaz-Pérez, CC BY 4.0](https://www.mdpi.com/2311-7524/11/7/807)).
- **Feuilles molles qui tombent** · photo réelle sur poivron, recadrée. Elle illustre le flétrissement ;
  la cause bactérienne du cas photographié est précisée dans la page
  ([Scot Nelson, CC0](https://commons.wikimedia.org/wiki/File:Bacterial_wilt_1_(5684778520).jpg)).
- **Fleurs qui tombent** et **Terreau qui reste mouillé** · après recherche de photos libres, deux
  images pédagogiques photoréalistes, marquées « Générée », avec leur prompt au manifeste.

## Repères complémentaires pour les portraits — 2026-12-03

- **Trinidad Perfume** et **Filius Blue** · photos réelles recadrées, respectivement sur le plant et
  après récolte. [Horticulturalist RJ, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Trinidad_Perfume.jpg) ·
  [Vázquez-Espinosa et al., figure 1A, CC BY 4.0](https://www.mdpi.com/2223-7747/9/9/1222).
- **Purple Pumpkin** · fruits côtelés et dressés de 2 à 3 cm selon
  [TummelstaChili](https://tummelstachili.com/capsicum-annuum/purple-pumpkin/) (D, inspiration seule).
- **Quadrato d’Asti** et **T-Rex** · une seule forme représentée par portrait. Pour Quadrato,
  fruits carrés à quatre lobes, forme rouge vendue ; pour T-Rex, forme Red aux longs fruits
  plissés. [Visit Asti](https://visit.asti.it/en/scopri-asti/gusto/materie-prime/peperone-quadrato/)
  (C, inspiration seule) · [notes T-Rex](sources/guide/varietes/t-rex/sources.md).
- **Ají Benito** · fruits mûrs rouges de la forme allongée déjà décrite dans la fiche.
  [Sea Spring Seeds](https://seaspringseeds.co.uk/shop/vegetable-seeds/chilli-seeds/spice-type-chilli-seeds/aji-benito-chilli-seed/)
  (D, inspiration seule).
- **Big Mustard Mama** · environ 6 à 7 cm selon [ChilliChump](https://chillichumpseeds.com/s/big-mustard-mama/).
  **Blue Christmas** · fruits dressés de 2 à 3 cm selon
  [Les Jardins d’Isana](https://les-jardins-disana.sumupstore.com/article/blue-christmas?related-products=1).
  **7 Pot Infinity** · fruit rouge et ridé de 3 à 6 cm selon
  [Towns-End Chili & Spice](https://towns-endchiliandspice.com/products/7-pot-infinity-pepper-seeds)
  (sources D, inspiration seule).
- **Apache F1** · fruits d'environ 4 cm, dirigés vers le haut et vers l'extérieur, d'après les essais
  de la [Royal Horticultural Society](https://www.rhs.org.uk/plants/pdfs/plant-trials-and-awards/plant-bulletins/chilli-peppers.pdf#page=5)
  (B, inspiration seule). **Murupi** · forme commune jaune pâle d'Amazonie, 3,5 à 6 cm d'après
  [Embrapa](https://ainfo.cnptia.embrapa.br/digital/bitstream/item/98413/1/Hortalicas-nao-convnecionais.pdf#page=143)
  (B, inspiration seule). **Vampire** · fruits fins et pendants de 8 à 10 cm selon
  [Tozer Seeds](https://www.tozerseeds.com/wp-content/uploads/2021/10/Pepper-Vampire-2021.pdf#page=1)
  (D, inspiration seule).
- **NuMex Centennial** · fruit d'environ 2 × 1 cm d'après la
  [publication de la sélection](https://cpi.nmsu.edu/_assets/documents/Centtwilight.full11.pdf)
  (A, inspiration seule). **Ají Confusion** · fruit ivoire irrégulier d'environ 4 à 6 cm selon
  [Fatalii Seeds](https://fataliiseeds.net/product/aji-confusion/) (D, inspiration seule).
- Pour les portraits de lignées multicolores, les formes distinctes sont illustrées une à la fois.
  Les prompts réellement utilisés et les crédits des photos libres sont au manifeste.

<!-- prompts-courantes:debut -->
## Variétés courantes sans image — décision du 2026-12-01

Décision du propriétaire : rattraper d'abord les variétés **courantes** (vendues par au moins trois
semenciers), les plus cherchées et les mieux documentées. Pour chacune, une vraie photo libre de
Wikimedia Commons a d'abord été cherchée (charte § 2) ; les entrées ci-dessous sont celles qui n'en ont
pas. Les spécialités rares gardent leur nom en grand (charte § 2 « Sans image ») tant que leur fiche
n'est pas assez précise pour une image fidèle. Liste régénérée par
`node scripts/build-common-variety-prompts.mjs` : 0 variétés restent à illustrer.

<!-- prompts-courantes:fin -->

## Plant Doctor — illustrations livrées le 2026-12-04

La recherche initiale dans Wikimedia Commons, USDA et Bugwood a été complétée par deux photos libres, pour les stries de liège et les aleurodes. Les autres écrans de ce lot utilisent des images photoréalistes signalées « Générée ». Les fichiers sont dans `packages/content/images/guide/plant-doctor/` et les crédits et prompts utilisés sont dans `packages/content/images.json`.

### guide/plant-doctor/trous-dans-les-feuilles/trous-varies.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : trous-dans-les-feuilles / écran ce-que-tu-vois
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant, aucune main sauf indication. Asset type: image pédagogique de diagnostic Plant Doctor Capi. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Une feuille de piment Capsicum annuum verte, de près, trouée de plusieurs petits trous ronds de la taille d'une tête d'épingle et de deux trous plus grands aux bords irréguliers, éclairée par transparence ; une autre feuille intacte à côté pour comparer. Les trous sont nets, on voit le jour à travers. Aucun insecte visible.

### guide/plant-doctor/bords-des-feuilles-bruns/bords-bruns.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : bords-des-feuilles-bruns / écran ce-que-tu-vois
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant, aucune main sauf indication. Asset type: image pédagogique de diagnostic Plant Doctor Capi. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Un plant de piment Capsicum annuum en pot dont plusieurs feuilles ont le bord brun, sec et un peu cassant, sur une bande de 3 à 5 mm, alors que le centre de la feuille reste vert ; les feuilles du bas sont les plus touchées, les jeunes feuilles du haut sont saines. Terreau normal, pot de 3 litres.

### guide/plant-doctor/plant-qui-ne-grandit-plus/plant-nain.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : plant-qui-ne-grandit-plus / écran ce-que-tu-vois
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant, aucune main sauf indication. Asset type: image pédagogique de diagnostic Plant Doctor Capi. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Deux plants de piment du même âge côte à côte, dans des pots identiques sur un rebord de fenêtre lumineux : à gauche un plant normal d'environ 35 cm, bien feuillu ; à droite un plant resté petit, d'environ 10 cm, aux feuilles petites et rapprochées. La différence de taille est évidente au premier regard.

### guide/plant-doctor/fruits-fendus/fruit-fendu.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : fruits-fendus / écran ce-que-tu-vois
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant, aucune main sauf indication. Asset type: image pédagogique de diagnostic Plant Doctor Capi. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Un piment vert-rouge sur le plant, avec une vraie fente de 2 cm dans la peau, du côté de l'épaule, qui laisse voir la chair claire et quelques graines, sur fond de feuillage flou. Le reste du fruit est lisse et brillant.

### guide/plant-doctor/fruits-fendus/fruit-liege.webp
- Statut : done — 2026-12-04, photo libre de Auno3, recadrée, [public-domain](https://commons.wikimedia.org/wiki/File:JalapenoPeppers.JPG)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : fruits-fendus / écran regarde-la-fente
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Visuel : Des jalapeños verts dont la peau porte de fines stries sèches et claires.

### guide/plant-doctor/croute-dure-ou-blanche-sur-le-terreau/croute-blanche.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : croute-dure-ou-blanche-sur-le-terreau / écran ce-que-tu-vois
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant, aucune main sauf indication. Asset type: image pédagogique de diagnostic Plant Doctor Capi. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Le dessus du terreau d'un pot en plastique noir où pousse un petit plant de piment : une croûte blanche et dure, fine et farineuse, forme une couronne le long du bord du pot et par plaques sur le terreau brun foncé ; lumière rasante qui montre le relief de la croûte.

### guide/plant-doctor/racines-brunes/racines-pourries.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : racines-brunes / écran ce-que-tu-vois
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant, aucune main sauf indication. Asset type: image pédagogique de diagnostic Plant Doctor Capi. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Une motte de piment tout juste sortie de son pot, tenue au-dessus du pot : au centre des racines brunes, molles et sombres, d'aspect pourri, en bas ; quelques racines blanches et fermes encore visibles sur le haut. La main qui tient la motte est gantée de gris neutre.

### guide/plant-doctor/racines-brunes/racines-saines-et-pourries.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : racines-brunes / écran regarde-les-racines
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant, aucune main sauf indication. Asset type: image pédagogique de diagnostic Plant Doctor Capi. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Deux racines de piment posées côte à côte sur une table claire : à gauche une racine ferme, brun clair uniforme, avec un cœur blanc visible à la cassure ; à droite une racine brun foncé, molle et visqueuse, dont la peau se détache comme un doigt de gant. Le contraste ferme / mou est lisible.

### guide/plant-doctor/fruit-perce-ou-pique/fruit-troue.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : fruit-perce-ou-pique / écran ce-que-tu-vois
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant, aucune main sauf indication. Asset type: image pédagogique de diagnostic Plant Doctor Capi. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Un piment vert sur le plant avec un petit trou rond de 4 mm près du calice et une zone brune molle autour ; un second fruit sain, intact, juste derrière. Pas d'insecte visible, feuillage flou.

### guide/plant-doctor/petites-betes-sous-les-feuilles/aleurodes.webp
- Statut : done — 2026-12-04, photo libre de CSIRO, redimensionnée, [CC-BY-3.0](https://commons.wikimedia.org/wiki/File:CSIRO_ScienceImage_7704_Silverleaf_whitefly_Bemisia_tabaci_biotype_B.jpg)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : petites-betes-sous-les-feuilles / écran regle-les-aleurodes
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Visuel : Vue très agrandie de petits aleurodes blancs au revers d’une feuille de pastèque.

### guide/plant-doctor/tige-noire-ou-molle/fonte-des-semis.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : tige-noire-ou-molle / écran regle-la-fonte
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant, aucune main sauf indication. Asset type: image pédagogique de diagnostic Plant Doctor Capi. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Un plateau de semis de piment en godets : au premier plan une plantule de 4 cm effondrée, couchée sur le terreau, la tige amincie, brune et translucide au ras du sol ; les plantules voisines sont droites et saines. Terreau fin, lumière douce.

### guide/plant-doctor/feuilles-jaunes/vieilles-feuilles-jaunes.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : feuilles-jaunes / écran ou-ca-jaunit
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant, aucune main sauf indication. Asset type: image pédagogique de diagnostic Plant Doctor Capi. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Un plant de piment Capsicum annuum de 40 cm en pot, vu de côté en entier : les deux ou trois feuilles les plus basses sont jaune clair, les feuilles du milieu et du haut sont d'un vert franc. Le contraste bas jaune / haut vert est net, fond de mur clair.

### guide/plant-doctor/des-moucherons-au-dessus-du-terreau/test-pomme-de-terre.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : ce-qui-vole-au-dessus-du-terreau (parcours des moucherons) / écran test-pomme-de-terre
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant, aucune main sauf indication. Asset type: image pédagogique de diagnostic Plant Doctor Capi. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Sur le terreau sombre et humide d'un pot, un morceau de pomme de terre crue de 3 cm, face coupée contre le terreau ; à côté, un second morceau retourné laisse voir sur sa face coupée quelques minuscules larves blanc translucide à tête noire. Macro, lumière douce.

### guide/plant-doctor/des-moucherons-au-dessus-du-terreau/carton-jaune.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : agir-sur-le-terreau (parcours des moucherons) / écran carton-jaune
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste de magazine d’horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l’entrée, un seul sujet net qui occupe l’image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d’illustration, pas de dessin, pas de rendu 3D, pas d’aspect plastique, pas d’enfant. Image seule au format paysage 4:3. Vue plongeante sur un pot de piment, un petit carton rectangulaire jaune vif est posé exactement à plat et horizontalement sur la surface du terreau, face collante vers le haut. Quelques minuscules moucherons noirs sont collés au carton, autour d’une douzaine visibles comme de petits points avec quelques ailes fines. Le carton est immobile, n’est ni accroché ni piqué sur une tige, et on le voit toucher directement la surface du terreau. Un petit plant de piment grandit dans le même pot et reste en arrière-plan. Le carton et le terreau sont nets et le carton se voit entièrement.


## Chapitre Semer — pages du 2026-12-03

### guide/comment-germe-une-graine/la-racine-sort.webp
- Statut : done — 2026-12-04, photo libre de Sajibur, recadrée, [CC-BY-SA-4.0](https://commons.wikimedia.org/wiki/File:Pepper_seed.jpg)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : comment-germe-une-graine / écran la-racine-sort
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Visuel : Dans la terre, une petite racine claire sort d’une des deux graines de piment.

## Chapitres Démarrer et Installer — pages du 2026-12-03

### guide/choisir-son-emplacement/la-fenetre.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : choisir-son-emplacement / écran la-fenetre
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies, couleurs riches et naturelles, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant, aucune main. Asset type: image pédagogique du guide Capi. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Un petit plant de piment compact de 25 cm en pot sur le rebord d'une grande fenêtre très ensoleillée, soleil direct sur les feuilles, quelques fruits verts et rouges, vitre propre, intérieur clair.

### guide/choisir-son-pot/les-trous.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : choisir-son-pot / écran les-trous
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies, couleurs riches et naturelles, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant, aucune main. Asset type: image pédagogique du guide Capi. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Un pot en plastique noir de 13 cm retourné, fond tourné vers l'objectif : quatre trous de drainage nets au fond, un peu de terreau humide sur le bord ; fond de plan de travail clair.

### guide/quand-rempoter/sous-le-pot.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : quand-rempoter / écran sous-le-pot
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies, couleurs riches et naturelles, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant, aucune main. Asset type: image pédagogique du guide Capi. Image seule, paysage 4:3, cible 1200 × 900. Sujet : Le fond d'un pot de piment de 13 cm vu de dessous : plusieurs racines blanc crème de 2 à 3 cm sortent par les trous de drainage ; terreau sombre visible entre elles.

## Chapitre Arroser — pages du 2026-12-03

### guide/le-test-du-doigt/enfonce.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : le-test-du-doigt / écran enfonce
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, macro, lumière naturelle douce, matières vraies, un seul sujet net. Aucun texte, aucune flèche. Sujet : l'index d'une main d'adulte enfoncé dans le terreau d'un pot de piment, près de la tige, jusqu'à la première articulation ; la terre autour du doigt est visible et un peu plus sombre en profondeur. Paysage 4:3, cible 1200 × 900.

### guide/le-test-du-poids-du-pot/soulever.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : le-test-du-poids-du-pot / écran repere
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce, matières vraies, un seul sujet net. Aucun texte, aucune flèche. Sujet : deux mains d'adulte soulèvent un pot en plastique contenant un plant de piment, sur un rebord de fenêtre ; le geste de soupeser se lit immédiatement. Paysage 4:3, cible 1200 × 900.

### guide/partir-en-vacances/meche.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : partir-en-vacances / écran meche
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce, matières vraies, un seul sujet net. Aucun texte, aucune flèche. Sujet : un seau d'eau posé près d'un pot de piment ; une bande de tissu de coton plonge dans l'eau et son autre bout est enfoncé dans la terre du pot, à environ 7 cm. Paysage 4:3, cible 1200 × 900.

## Chapitre Conduire — pages du 2026-12-03

### guide/pincement/ou-couper.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : pincement / écran ou-couper
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce, matières vraies, un seul sujet net. Aucun texte, aucune flèche. Sujet : gros plan sur la pointe d'un jeune plant de piment d'environ 15 cm ; une paire de petits ciseaux propres est posée juste au-dessus d'un étage de feuilles, prête à couper la toute petite pointe tendre ; plusieurs étages de feuilles restent visibles sous la coupe ; le plant est encore sans fleur ni bouton. Paysage 4:3, cible 1200 × 900.

### guide/tuteurage/lien-lache.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : tuteurage / écran attache-sans-serrer
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste de magazine d’horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l’entrée, un seul sujet net qui occupe l’image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d’illustration, pas de dessin, pas de rendu 3D, pas d’aspect plastique, pas d’enfant. Gros plan très lisible en paysage 4:3 sur le tuteurage d’un piment Capsicum annuum. Au premier plan, une tige verte intacte et un tuteur de bambou parallèles, séparés de deux doigts de largeur. Un seul ruban souple plat vert relie les deux en forme de huit : la boucle côté tige est volontairement ample, sa courbe passe à une largeur de tige devant et à gauche de la tige sans la toucher, laissant un jour très visible tout autour. La boucle côté tuteur est nouée sur le bambou. Au milieu, le ruban se croise une fois pour que la tige ne frotte pas le bambou. L’angle trois-quarts plongeant rend visibles le jour dans la boucle large et le croisement du ruban entre le bambou et la tige. Aucun autre lien, aucune main, pas de plaie sur la tige.

## Chapitre Graines — pages du 2026-12-03

### guide/choisir-les-fruits-porte-graines/bien-mur.webp
- Statut : done — 2026-12-04, photo libre de Johnnybam, recadrée, [CC-BY-SA-4.0](https://commons.wikimedia.org/wiki/File:Chili_pepper_plant_with_ripe_red_peppers.jpg)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : choisir-les-fruits-porte-graines / écran bien-mur
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Visuel : Des piments rouges et verts poussent sur le même plant.

### guide/extraire-les-graines/ouvre-le-fruit.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : extraire-les-graines / écran ouvre-le-fruit
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce, matières vraies, un seul sujet net. Aucun texte, aucune flèche. Sujet : sur une planche en bois clair, un piment rouge coupé en deux dans la longueur, le cœur clair couvert de graines ivoire bien visibles ; une main gantée de caoutchouc bleu tient une petite cuillère et gratte les graines vers une assiette blanche. Paysage 4:3, cible 1200 × 900.

### guide/conserver-ses-graines/etiquette.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : conserver-ses-graines / écran etiquette
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce, matières vraies, un seul sujet net. Aucun texte lisible, aucune flèche. Sujet : sur une table en bois, une petite enveloppe en papier kraft ouverte d'où une étiquette en papier blanc dépasse, à côté d'un bocal en verre à couvercle serré contenant quelques enveloppes ; quelques graines de piment ivoire posées devant. Paysage 4:3, cible 1200 × 900.

### guide/isoler-une-fleur/sachet-sur-bouton.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : isoler-une-fleur / écran avant-louverture
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce, matières vraies, un seul sujet net. Aucun texte, aucune flèche. Sujet : gros plan sur un bouton de fleur de piment encore fermé, entouré d'un petit sachet de voile blanc léger et transparent, attaché sans serrer à la tige avec un fil ; une petite étiquette en papier pend à la tige ; feuillage vert net autour. Paysage 4:3, cible 1200 × 900.

## Chapitre Récolter — pages du 2026-12-04

### guide/reconnaitre-un-piment-mur/la-couleur-finale.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : reconnaitre-un-piment-mur / écran la-couleur-finale
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce, matières vraies, un seul sujet net. Aucun texte, aucune flèche. Sujet : trois piments d'une même variété sur une planche en bois clair, du fruit vert au fruit orange puis au fruit rouge vif et brillant, en gros plan, chaque fruit bien net, la queue encore attachée.

### guide/manipuler-un-piment-tres-fort/des-gants.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : manipuler-un-piment-tres-fort / écran des-gants
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce, matières vraies, un seul sujet net. Aucun texte, aucune flèche. Sujet : une main gantée de nitrile bleu qui tient un petit piment rouge très fort au-dessus d'une planche en bois clair, une fenêtre ouverte floue à l'arrière-plan, couteau posé à côté.



## Chapitre Terreau et coco — pages du 2026-12-04

### guide/choisir-son-terreau/lire-le-sac.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : choisir-son-terreau / écran lire-le-sac
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce, matières vraies, un seul sujet net. Aucun texte lisible, aucune marque, aucune flèche. Sujet : un sac de terreau ouvert, posé sur une table en bois clair, dont le bord est replié pour montrer le terreau brun foncé légèrement aéré avec quelques grains blancs de perlite visibles ; l'étiquette du sac est tournée vers l'objectif mais reste floue et sans texte lisible ; une main pose une poignée de terreau dans un pot en terre cuite posé à côté.

### guide/preparer-la-coco/brique-qui-gonfle.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : preparer-la-coco / écran brique-qui-gonfle
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce, matières vraies, un seul sujet net. Aucun texte, aucune marque, aucune flèche. Sujet : à gauche, une brique de fibre de coco sèche, compacte, brun clair ; à droite, dans un grand seau en plastique gris clair, une brique identique déjà trempée qui a gonflé en une masse de fibres brunes foncées, humides, émiettées, qui remplit le seau ; vue légèrement en plongée, fond neutre clair.


## Chapitre Sol vivant et pleine terre — pages du 2026-12-04

### guide/qu-est-ce-que-le-living-soil/une-terre-nourrie.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : qu-est-ce-que-le-living-soil / écran une-terre-nourrie
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce, matières vraies, un seul sujet net. Aucun texte, aucune marque, aucune flèche. Sujet : deux mains qui tiennent une poignée de terre brune foncée, grumeleuse, humide, avec un ver de terre visible et quelques fils blancs de champignon ; au fond, flou, un pot de piment dont la terre est couverte de compost.

### guide/pourquoi-pailler/un-couvercle.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : pourquoi-pailler / écran un-couvercle
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce, matières vraies, un seul sujet net. Aucun texte, aucune marque, aucune flèche. Sujet : un jeune plant de piment en pleine terre entouré d'une couche de paille dorée épaisse, avec un petit cercle de terre nue autour de la tige ; lumière du matin, rangée de plants flous à l'arrière-plan.

### guide/cultiver-en-pleine-terre/espace-tes-plants.webp
- Statut : done — 2026-12-04, image photoréaliste relue, prompt utilisé au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : cultiver-en-pleine-terre / écran espace-tes-plants
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce, matières vraies, un seul sujet net. Aucun texte, aucune marque, aucune flèche. Sujet : une rangée de jeunes plants de piment bien espacés dans une planche de potager aux allées de paille, vue légèrement en plongée, terre brune émiettée, lumière douce.

## Audit des guides publiés — 2026-12-04

**38 écrans illustrés** dans les nouveaux guides et Plant Doctor : 7 photos libres et 31 images photoréalistes générées.

Le lot privilégie les gestes à reproduire, les signes à reconnaître et les comparaisons visibles. Les écrans de seuils et d’explications gardent leur chiffre ou leur pictogramme quand il résume mieux le contenu.

Les quatre repères complémentaires repérés à la relecture sont le gel, le coup de soleil, le manque de lumière et la mycorhize.

- **stress-du-a-la-chaleur** · Une tache blanchâtre marque le côté exposé au soleil d’un poivron rouge. Photo libre de Don Ferrin, Louisiana State University Agricultural Center, Bugwood.org, recadrée, [CC-BY-3.0](https://commons.wikimedia.org/wiki/File:5411486-PPT-Suncald_on_exposed_bell_pepper_fruit.jpg).
- **premieres-gelees** · Après le gel, des feuilles sombres et affaissées pendent de plants qui portent encore des piments. Photo libre de Famartin, recadrée, [CC-BY-SA-4.0](https://commons.wikimedia.org/wiki/File:2021-11-05_11_52_32_Pepper_plants_killed_by_frost_along_Indale_Court_in_the_Franklin_Farm_section_of_Oak_Hill,_Fairfax_County,_Virginia.jpg).
- **les-mycorhizes** · Vue au microscope d’une racine de lin. Les petites formes sombres et ramifiées appartiennent au champignon. Photo libre de Msturmel, redimensionnée, [public-domain](https://commons.wikimedia.org/wiki/File:Arbuscular_mycorrhiza_microscope.jpg).
- **pas-assez-de-lumiere** · À côté d’un piment compact, un jeune plant se penche, avec une tige fine et de grands écarts entre les feuilles. Image photoréaliste relue, prompt utilisé au manifeste.

## Chapitre Comprendre le piment — pages du 2026-12-04

Entrées facultatives : les écrans fonctionnent avec leur picto. Les photos libres de ces signes seraient préférables à une image générée si une licence claire existe.

### guide/capsicum-chinense/le-collier-sous-le-fruit.webp
- Statut : done — 2026-12-04, Panneau L de la figure 47, recadré par Brindilo. [G. E. Barboza, CC-BY-4.0](https://pmc.ncbi.nlm.nih.gov/articles/PMC9881532/#F47)
- Écran : capsicum-chinense / le-collier-sous-le-fruit
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce, matières vraies, un seul sujet net. Aucun texte, aucune marque, aucune flèche. Sujet : gros plan du bas d'un fruit de piment chinense mûr (orange ou rouge) tenu par sa queue : le calice vert plat, en coupelle peu profonde, avec un étranglement net en forme de collier à la jonction avec la queue ; fond neutre clair.

### guide/capsicum-baccatum/une-fleur-tachetee.webp
- Statut : done — 2026-12-04, Redimensionnée par Brindilo. [Rouibi Dhia Eddine Nadjm, CC-BY-SA-4.0](https://commons.wikimedia.org/wiki/File:Capsicum_baccatum_flower_01.jpg)
- Écran : capsicum-baccatum / une-fleur-tachetee
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce, matières vraies, un seul sujet net. Aucun texte, aucune marque, aucune flèche. Sujet : gros plan d'une fleur de piment baccatum ouverte vue de face : pétales blancs en roue avec des taches vert-jaune au centre et anthères blanches ou jaune pâle ; fond vert flou.

### guide/capsicum-frutescens/un-calice-en-coupe.webp
- Statut : done — 2026-12-04, Panneau G de la figure 68, recadré par Brindilo. [G. E. Barboza, CC-BY-4.0](https://pmc.ncbi.nlm.nih.gov/articles/PMC9881532/#F68)
- Écran : capsicum-frutescens / un-calice-en-coupe
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce, matières vraies, un seul sujet net. Aucun texte, aucune marque, aucune flèche. Sujet : petits fruits de piment frutescens dressés sur leur queue, rouges, étroits et pointus, chacun avec un calice vert profond en coupe qui entoure sa base, sans collier ; fond neutre clair.

### guide/pourquoi-un-piment-pique/les-oiseaux-ne-sentent-rien.webp
- Statut : done — 2026-12-04, Recadrée en bandeau par Brindilo. [Alex Popovkin, Bahia, Brazil, CC-BY-2.0](https://commons.wikimedia.org/wiki/File:Sayaca_Tanager_feeding_on_malagueta_peppers.jpg)
- Écran : pourquoi-un-piment-pique / les-oiseaux-ne-sentent-rien
- Taille : bandeau 3:1
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce, matières vraies, un seul sujet net. Aucun texte, aucune marque, aucune flèche. Sujet : un petit oiseau perché sur une branche de piment sauvage, becquetant un petit fruit rouge, à côté de fruits rouges intacts ; lumière douce, fond naturel flou.



## Pages débutants — 2026-12-04

Entrées facultatives : les écrans fonctionnent avec leur picto ou leur chiffre. Une photo libre serait préférable à une image générée si une licence claire existe.

### guide/polliniser-a-la-main/les-gestes.webp
- Statut : done — 2026-12-04, ImageGen intégré, prompt effectivement utilisé au manifeste
- Écran : polliniser-a-la-main / les-gestes
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce, matières vraies, un seul sujet net. Aucun texte, aucune marque, aucune flèche. Sujet : gros plan d'un petit pinceau d'aquarelle qui touche le centre d'une fleur de piment blanche ouverte, étamines jaune pâle visibles, fond vert flou de feuilles de piment.

### guide/premieres-fleurs-les-garder-ou-les-retirer/un-bouton-sur-un-jeune-plant.webp
- Statut : done — 2026-12-04, ImageGen intégré, prompt effectivement utilisé au manifeste
- Écran : premieres-fleurs-les-garder-ou-les-retirer / il-fleurit-tot
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce, matières vraies, un seul sujet net. Aucun texte, aucune marque, aucune flèche. Sujet : un jeune plant de piment d'environ vingt centimètres dans un petit pot de terreau, avec un premier bouton de fleur blanc sur la tige, tenu entre le pouce et l'index d'une main ; fond clair flou.

### guide/quand-sortir-les-plants/un-plant-qui-sort-au-soleil-doux.webp
- Statut : done — 2026-12-04, ImageGen intégré, prompt effectivement utilisé au manifeste
- Écran : quand-sortir-les-plants / endurcis-d-abord
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce, matières vraies, un seul sujet net. Aucun texte, aucune marque, aucune flèche. Sujet : trois jeunes plants de piment en godets posés sur le rebord d'une terrasse à l'ombre claire, un peu de soleil doux sur les feuilles, un thermomètre piqué dans un des pots ; fond de jardin flou.

### guide/combien-arroser/l-eau-sort-par-le-fond.webp
- Statut : done — 2026-12-04, ImageGen intégré, prompt effectivement utilisé au manifeste
- Écran : combien-arroser / jusqu-a-l-ecoulement
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce, matières vraies, un seul sujet net. Aucun texte, aucune marque, aucune flèche. Sujet : un pot en plastique noir contenant un plant de piment, arrosé lentement avec un arrosoir au long bec ; quelques gouttes sortent des trous au fond du pot, au-dessus d'une soucoupe ; fond clair flou.

## Stades de développement en images — 2026-12-04

Les sept visuels suivants accompagnent les écrans de la page. Les crédits et les licences figurent dans le manifeste.

- **D'abord, une racine blanche** · réemploi de `guide/comment-germe-une-graine/la-racine-sort.webp`.
- **Deux feuilles toutes simples** · Recadrée sur les cotylédons par Brindilo. [Salicyna, CC-BY-SA-4.0](https://commons.wikimedia.org/wiki/File:Capsicum_annuum_2020-05-21_8780.jpg).
- **Les vraies feuilles se montrent** · réemploi de `guide/les-premieres-semaines/vraies-feuilles.webp`.
- **La tige se sépare en deux** · réemploi de `guide/le-cycle-complet-du-piment/la-plante-grandit.webp`.
- **La fleur s'ouvre** · réemploi de `guide/le-cycle-complet-du-piment/les-fleurs.webp`.
- **Un petit fruit vert grossit** · Recadrée sur le fruit par Brindilo. [Kolforn (Wikimedia), CC-BY-SA-4.0](https://commons.wikimedia.org/wiki/File:-2019-07-20_Cayenne_pepper_(Capsicum_annuum)_forming_fruit,_Trimingham.JPG).
- **Le fruit change de couleur** · réemploi de `guide/choisir-les-fruits-porte-graines/bien-mur.webp`.

## Plant Doctor — vignettes de diagnostic du 2026-12-04

L’écran « Qu’est-ce que tu vois ? » propose une image par symptôme. Les 23 vignettes reprennent
les visuels des fiches et du parcours associé. Pour « Feuilles collantes », la photo du miellat
montre les gouttes sur une feuille de hêtre. Le fichier du guide a été redimensionné et converti
en WebP. [Rosser1954, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Detail_of_honeydew_rain_on_a_beech_leaf.jpg)

## Plantules et pots — 2026-12-05

### guide/arroser-une-plantule/brumiser.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : arroser-une-plantule / pluie-fine
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Une main adulte tient un petit brumisateur au-dessus d'un plateau de godets de terreau de semis où pointent de jeunes pousses de piment. Aucun texte, aucune marque, aucune flèche.

### guide/rempoter-sans-stresser-la-plante/sortir.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : rempoter-sans-stresser-la-plante / sortir
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Une cuillère soulève la motte de terreau et de racines d'un jeune plant de piment sorti de son godet, une main le tient par une feuille. Aucun texte, aucune marque, aucune flèche.

### guide/quel-volume-de-pot/trois-pots.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : quel-volume-de-pot / par-etapes
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Trois pots de plastique de tailles croissantes alignés (godet, pot de 13 cm, grand pot), chacun avec un plant de piment à son stade. Aucun texte, aucune marque, aucune flèche.

### guide/acclimater-au-soleil/ombre-claire.webp
- Statut : done — 2026-12-06, réemploi de `guide/quand-sortir-les-plants/un-plant-qui-sort-au-soleil-doux.webp`
- Écran : acclimater-au-soleil / ombre-claire
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Un pot avec un jeune plant de piment posé sous un porche, dans l'ombre claire, avec un coin de jardin ensoleillé au fond. Aucun texte, aucune marque, aucune flèche.


## Racines — 2026-12-05

### guide/reconnaitre-des-racines-saines/racines-saines.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : reconnaitre-des-racines-saines / saines
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Une motte de piment sortie de son pot, posée sur un tissu clair : racines blanches, fermes, avec beaucoup de fines racines. Aucun texte, aucune marque, aucune flèche.

### guide/racines-a-l-etroit/motte-serree.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : racines-a-l-etroit / le-pot-plein
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Une motte de plant de piment sortie de son pot, dont les racines blanches font le tour de la motte et laissent à peine voir du terreau. Aucun texte, aucune marque, aucune flèche.

### guide/drainage-et-eau-stagnante/pot-et-soucoupe.webp
- Statut : done — 2026-12-06, réemploi de `guide/plant-doctor/terreau-qui-reste-mouille/pot-dans-leau.webp`
- Écran : drainage-et-eau-stagnante / soucoupe
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Un pot troué avec un plant de piment posé dans une soucoupe pleine d'eau, vu de côté. Aucun texte, aucune marque, aucune flèche.


## Récolter, lot 2 — 2026-12-05

### guide/comment-recolter/couper-avec-un-petit-bout-de-queue.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : comment-recolter / petit-bout-de-queue
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Un piment mûr sur sa branche, la queue coupée net un peu au-dessus du fruit pour en laisser un petit bout, des ciseaux de jardin posés à côté, fermés. Aucun texte, aucune marque, aucune flèche, aucune main.

### guide/vert-ou-mur/vert-et-mur-cote-a-cote.webp
- Statut : done — 2026-12-06, réemploi de `guide/changement-de-couleur/trois-stades.webp`
- Écran : vert-ou-mur / en-bref
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Trois piments du même type côte à côte sur un plan clair : un vert, un en train de changer de couleur, un rouge. Aucun texte, aucune marque, aucune flèche.


## Cuisiner, lot 1 — 2026-12-05

### guide/retirer-graines-et-placenta/piment-ouvert.webp
- Statut : done — 2026-12-06, photo recadrée et convertie en WebP par Brindilo. [Paul Goyette, CC-BY-SA-2.0](https://commons.wikimedia.org/wiki/File:Bell_pepper_cut_apart.jpg)
- Écran : retirer-graines-et-placenta / le-blanc
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Un piment doux coupé en deux dans la longueur sur une planche claire : la partie blanche et tendre qui porte les graines est bien visible, ainsi que les graines et les petites cloisons blanches. Aucun texte, aucune marque, aucune flèche, aucune main.

### guide/manger-un-piment-frais/petit-morceau.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : manger-un-piment-frais / un-petit-morceau
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Sur une planche claire, un piment frais entier et, à côté, un tout petit morceau coupé, avec une petite assiette. Aucun texte, aucune marque, aucune flèche, aucune main.


## Cuisiner, lot 2 — 2026-12-05

### guide/piment-roti/peau-cloquee.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : piment-roti / chauffer
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Sur une plaque de four sombre, trois piments verts allongés dont la peau est cloquée et noircie par endroits, vus de dessus. Aucun texte, aucune marque, aucune flèche, aucune main.

### guide/les-piments-doux-du-gout-sans-la-brulure/piments-doux-assortis.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : les-piments-doux-du-gout-sans-la-brulure / usages
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Sur une planche claire, quelques piments doux de formes différentes : un long et recourbé, un en corne rouge, un petit plissé vert, un jaune en forme de banane. Aucun texte, aucune marque, aucune flèche, aucune main.


## Lumière, lot 2.6 — 2026-12-05

### guide/trop-de-lumiere/feuille-brulee.webp
- Statut : done — 2026-12-06, photo recadrée et convertie en WebP par Brindilo. [Schlaghecken Josef, CC-BY-SA-4.0](https://commons.wikimedia.org/wiki/File:Paprika_Sonnenbrand-4-Schlaghecken.jpg)
- Écran : trop-de-lumiere / les-signes
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Gros plan sur une feuille de piment verte dont une plage claire, beige à blanche, d'aspect papier, touche le bord supérieur, à côté d'une feuille saine. Aucun texte, aucune marque, aucune flèche, aucune main.

### guide/orientation-d-une-fenetre/quatre-orientations.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : orientation-d-une-fenetre / quatre-fenetres
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale d’une maquette vue de dessus : une pièce carrée aux quatre murs percés chacun d'une fenêtre, avec un pot de piment devant chaque fenêtre ; le soleil éclaire fortement la fenêtre du bas, doucement celles des côtés, à peine celle du haut. Aucun texte, aucune marque, aucune lettre ni flèche.


## Graines et germination, lot 2.2 — 2026-12-05

### guide/lire-un-sachet-de-graines/sachets-de-graines.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : lire-un-sachet-de-graines / ce-qu-on-y-trouve
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Sur une table claire, trois petits sachets de graines en papier, vus de dessus, dont un ouvert d'où s'échappent quelques graines de piment plates et beiges. Aucun texte lisible, aucune marque, aucune flèche, aucune main.

### guide/combien-de-temps-une-graine-reste-viable/test-essuie-tout.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : combien-de-temps-une-graine-reste-viable / le-test
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Un essuie-tout humide déplié sur un plan de travail clair, avec dix graines de piment espacées dessus, dont deux ont une petite racine blanche qui sort. Aucun texte, aucune marque, aucune flèche, aucune main.

### guide/trempage-des-graines/graines-dans-l-eau.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : trempage-des-graines / le-principe
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Dans un petit bol en verre transparent rempli d'eau claire, quelques graines de piment beiges, certaines au fond, vues légèrement de dessus. Aucun texte, aucune marque, aucune flèche, aucune main.


## Fleurs et fruits, lot 2.18 et 2.19 — 2026-12-05

### guide/fleur-fecondee-ou-fleur-perdue/petales-tombes-ovaire-reste.webp
- Statut : done — 2026-12-06, réemploi de `guide/les-stades-de-developpement-en-images/le-petit-fruit.webp`
- Écran : fleur-fecondee-ou-fleur-perdue / signe-d-une-fleur-feconde
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Gros plan sur une tige de piment verte : un petit ovaire vert, rond, reste attaché à la tige dans une petite coupe verte, avec seulement quelques pétales blancs fanés encore accrochés. Aucun texte, aucune marque, aucune flèche, aucune main.

### guide/vibrer-les-fleurs/un-doigt-qui-fait-vibrer-la-fleur.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : vibrer-les-fleurs / un-doigt-ou-une-brosse
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Un index adulte, vu de côté, s'apprête à effleurer une fleur blanche de piment ouverte, attachée à la plante, les pétales légèrement flous comme s'ils vibraient. Aucun texte, aucune marque, aucune flèche.


## Nutrition, lot 2.10 — 2026-12-05

### guide/exces-d-engrais/bord-de-feuille-brule.webp
- Statut : done — 2026-12-06, réemploi de `guide/plant-doctor/bords-des-feuilles-bruns/bords-bruns.webp`
- Écran : exces-d-engrais / les-signes
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Gros plan sur une feuille de piment verte dont le bord et le bout sont bruns et secs, le reste de la feuille vert sain, sur un fond de feuillage flou. Aucun texte, aucune marque, aucune flèche, aucune main.

### guide/manque-d-engrais-la-plante-palit-etape-par-etape/feuilles-du-bas-jaunes.webp
- Statut : done — 2026-12-06, réemploi de `guide/plant-doctor/feuilles-jaunes/vieilles-feuilles-jaunes.webp`
- Écran : manque-d-engrais-la-plante-palit-etape-par-etape / le-bas-d-abord
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Un jeune plant de piment en pot vu de côté : les deux feuilles du bas sont d'un jaune uniforme, les feuilles du haut sont d'un vert plus franc. Aucun texte, aucune marque, aucune flèche, aucune main.

### guide/engrais-mineral-ou-organique/deux-engrais-cote-a-cote.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : engrais-mineral-ou-organique / deux-familles
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Sur un plan de travail clair, deux petits bols côte à côte : des granulés minéraux blancs et bleutés à gauche, un engrais organique brun et grumeleux à droite. Aucun texte, aucune marque, aucune flèche, aucune main.


## Hivernage, lot 2.17 — 2026-12-05

### guide/taille-d-hivernage/tige-rabattue-au-noeud.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : taille-d-hivernage / noeuds
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Une tige de piment rabattue, sans feuilles, dans un pot en terre cuite : la tige se divise en deux petites branches en Y, chacune coupée net juste au-dessus d'un nœud, avec un petit bourgeon vert visible. Aucun texte, aucune marque, aucune flèche, aucune main.

### guide/lumiere-et-arrosage-en-hiver/piment-au-repos-pres-d-une-fenetre.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : lumiere-et-arrosage-en-hiver / repos-lumiere
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce d'hiver. Un piment rabattu, presque sans feuilles, dans un pot sur un rebord de fenêtre fraîche, avec une soucoupe vide sous le pot. Aucun texte, aucune marque, aucune flèche, aucune main.


## Terreau, lot 2.11 — 2026-12-06

### guide/arroser-en-terreau/terreau-decolle-du-bord.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : arroser-en-terreau / comment-le-voir
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Un pot en plastique noir vu du dessus et un peu de côté : le terreau très sec, beige et poudreux, s'est décollé de la paroi et laisse un petit vide sombre le long du bord. Une jeune plante de piment au centre. Aucun texte, aucune marque, aucune flèche, aucune main.

### guide/terreau-horticole-aere-ou-riche-lequel/trois-poignees-de-terreau.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : terreau-horticole-aere-ou-riche-lequel / ce-qui-compte
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Sur un plan de travail clair, trois petits tas de terreau côte à côte : un terreau fin et brun foncé, un terreau mêlé de grains blancs de perlite et d'écorce, un terreau brun très grumeleux avec des fibres. Aucun texte, aucune marque, aucune flèche, aucune main.



## Coco, lot 2.12 — 2026-12-06

### guide/coco-et-perlite/coco-et-grains-de-perlite.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : coco-et-perlite / pourquoi-melanger
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Sur un plan de travail clair, deux petits tas côte à côte : de la fibre de coco brune et fine, et des grains blancs et légers de perlite, avec un troisième tas où les deux sont mêlés. Aucun texte, aucune marque, aucune flèche, aucune main.

### guide/coco-trop-humide/coco-sombre-et-mouillee.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : coco-trop-humide / ce-que-tu-vois
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Un pot en plastique noir vu de côté et un peu du dessus, rempli de coco très sombre et gorgée d'eau, avec un jeune plant de piment aux feuilles qui retombent un peu. Une soucoupe pleine d'eau sous le pot. Aucun texte, aucune marque, aucune flèche, aucune main.

## En pot dehors, lot 2.16 — 2026-12-06

### guide/le-pot-qui-chauffe-au-soleil/pot-clair-et-pot-noir.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : le-pot-qui-chauffe-au-soleil / la-couleur
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle de plein soleil. Sur un sol de terrasse en béton gris, deux pots identiques côte à côte, l'un en plastique blanc, l'autre en plastique noir, chacun avec un jeune plant de piment sain. Aucun texte, aucune marque, aucune main.

### guide/proteger-du-vent/ecran-ajoure-sur-un-balcon.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : proteger-du-vent / un-ecran-perce
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce. Un coin de balcon avec un écran à lattes de bois espacées, derrière lequel un pot bas et large porte un plant de piment chargé de fruits, tenu par un tuteur. Les pots sont posés au sol, loin du rebord. Aucun texte, aucune marque, aucune personne.


## Derrière une vitre, lot 2.16 — 2026-12-06

### guide/cultiver-derriere-une-baie-vitree/pimentier-pres-de-la-vitre.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : cultiver-derriere-une-baie-vitree / la-vitre
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière naturelle douce d'hiver. Un jeune plant de piment compact en pot sur le large rebord d'une baie vitrée, le jardin flou derrière la vitre, un petit thermomètre à côté du pot. Aucun texte, aucune marque, aucune main

### guide/cultiver-sur-une-etagere/etagere-a-deux-niveaux.webp
- Statut : done — 2026-12-06, ImageGen intégré, prompt au manifeste
- Écran : cultiver-sur-une-etagere / une-lampe-par-niveau
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière douce de pièce. Une étagère métallique solide à deux niveaux, une lampe de culture suspendue à des chaînes au-dessus de chaque niveau, de jeunes plants de piment en pots sur des bacs, des câbles rangés loin de l'eau. Aucun texte, aucune marque, aucune main

## Audit de compréhension des guides — 2026-12-06

Périmètre : inventaire des pages publiées, relecture des 23 entrées de « Mon plant a un problème » et des fiches de comparaison ou de geste. La capture mobile montre une vignette pour chacun des 23 symptômes et une image pour chacun des cinq groupes. L’inventaire par écran a été recoupé avec les images indirectes des fiches, notamment les cinq photos du comparateur de larves et de moucherons.

Les propositions ci-dessous concernent les écrans où le lecteur doit distinguer deux observations qui changent son geste, reconnaître un détail difficile à voir ou comprendre comment installer quelque chose. Pour les symptômes, chercher d’abord des photos libres et documentées. Garder la provenance lisible pour chaque photo d’une comparaison. Vérifier que le détail utile reste visible à 390 px.

### Mon plant a un problème

| Écran | Proposition | Traitement |
| --- | --- | --- |
| Taches sur les feuilles · `regarde-les-taches` | Mettre côte à côte une zone blanchie par le soleil, une feuille finement ponctuée par des acariens et des taches brunes rondes. Le lecteur compare l’aspect, puis vérifie les autres indices. Le texte garde son incertitude sur les causes qui se ressemblent. | Réemployer la [feuille brûlée](packages/content/images/guide/trop-de-lumiere/feuille-brulee.webp) et la [feuille tachée](packages/content/images/guide/plant-doctor/taches-sur-les-feuilles/taches-bacteriennes.webp). Chercher une photo où les ponctuations dues aux acariens sont nettes. |
| Feuilles molles qui tombent · `ou-et-quand` | Deux plants également affaissés, avec le terreau bien visible. Le lecteur voit pourquoi il faut toucher la terre avant de décider d’arroser. | Réemployer [le comparatif sec et détrempé](packages/content/images/guide/la-routine-que-regarder-chaque-jour-chaque-semaine/feuilles-molles.webp), déjà visible en tête du groupe Feuilles. |
| Fruit noir au bout · `ou-est-la-tache` et vignette | Sur chaque photo, garder le fruit entier avec sa queue pour distinguer une tache au bout d’une tache sur le côté. La vignette actuelle montre une flèche rouge et la lésion reste petite sur téléphone. | Réemployer la [photo du coup de soleil](packages/content/images/guide/stress-du-a-la-chaleur/coup-de-soleil.webp). Chercher une photo de pourriture apicale dont le bout et la queue sont visibles sans annotation. Utiliser le même cliché pour la nouvelle vignette et la comparaison. |
| Tige noire ou molle · `regarde-la-tige` et vignette | Montrer où regarder au ras du sol. Le plant flétri photographié au champ rend cette zone difficile à distinguer en vignette. Dans la fiche, rapprocher une plantule amincie et un plant adulte avec une lésion au pied. | Réemployer la [plantule couchée](packages/content/images/guide/plant-doctor/tige-noire-ou-molle/fonte-des-semis.webp) et chercher un gros plan documenté du pied d’un piment adulte. |
| Croûte dure ou blanche sur le terreau · `ou-est-le-blanc` | Comparer un dépôt granuleux sur le bord du pot à un duvet filamenteux sur le terreau. Le détail aide à décrire ce que le lecteur observe. | Réemployer la [croûte blanche](packages/content/images/guide/plant-doctor/croute-dure-ou-blanche-sur-le-terreau/croute-blanche.webp) si le grain reste lisible. Chercher une photo de filaments en gros plan. |

Les feuilles jaunes, les fruits fendus et les trous dans les feuilles ont déjà des images complémentaires. Le parcours des moucherons permet déjà de comparer cinq organismes en photos.

### Autres guides

| Écran | Proposition | Traitement |
| --- | --- | --- |
| Cultiver sous mini-serre · `la-levee` | Montrer le même plateau avant la levée, couvercle en place, puis dès la levée, couvercle déplacé. Le geste devient lisible en une image. | Créer une scène photoréaliste avec seulement le matériel décrit. |
| Arrosage par le bas · `le-geste` | Montrer une mince couche d’eau sous les godets. Rappeler à côté de l’image que le bain est temporaire, pour que le geste se distingue de l’eau stagnante. | Réemployer les [godets qui boivent par le dessous](packages/content/images/guide/les-premieres-semaines/arrose-par-le-bas.webp). |
| Espacement des plants · `une-place-pour-chaque-plant` | Vue d’en haut de deux rangs. Le lecteur repère quelle distance mesurer dans le rang et laquelle mesurer entre les rangs. | Créer la vue à deux rangs : la [photo du guide pleine terre](packages/content/images/guide/cultiver-en-pleine-terre/espace-tes-plants.webp) ne montre qu’un rang. Garder les distances dans le texte. |
| Cultiver en bac potager · `le-drainage` | Montrer la base de deux bacs, l’un ouvert sur la terre, l’autre posé sur une dalle avec une sortie d’eau visible. | Créer un comparatif photoréaliste cadré sur le bas des bacs. |
| Protéger de la pluie · `un-abri-aere` | Montrer un toit transparent au-dessus des plants et les côtés bien ouverts. | Créer ou trouver une photo où le toit et les ouvertures sont visibles d’un seul regard. |
| Fleur fécondée ou fleur perdue · `signe-d-une-fleur-perdue` | Compléter la photo du petit fruit encore attaché par une fleur entière tombée. | Réemployer les [fleurs sur le terreau](packages/content/images/guide/plant-doctor/fleurs-qui-tombent/fleurs-au-sol.webp) si le détail tient au petit format. |
| Perlite, pouzzolane ou pierre ponce ? · `trois-matieres` | Montrer les trois matériaux du commerce à la même échelle, avec leurs différences de grain et de texture. | Chercher des échantillons photographiés sur la même échelle. Vérifier l’intérêt du rendu avant de créer une image. |

Le premier lot proposé regroupe les cinq repères de diagnostic et les gestes de mini-serre, d’arrosage par le bas et d’espacement. Le bac, l’abri de pluie, la fleur perdue et les trois matières peuvent suivre.

### Intégration du lot approuvé

- **taches-sur-les-feuilles / regarde-les-taches** · `guide/plant-doctor/taches-sur-les-feuilles/taches-bacteriennes.webp`, `guide/trop-de-lumiere/feuille-brulee.webp`, `guide/plant-doctor/taches-sur-les-feuilles/points-clairs-sur-tomate.webp`.
- **feuilles-molles-qui-tombent / ou-et-quand** · `guide/la-routine-que-regarder-chaque-jour-chaque-semaine/feuilles-molles.webp`.
- **fruit-noir-au-bout / ou-est-la-tache** · `guide/plant-doctor/fruit-noir-au-bout/tache-au-bout.webp`, `guide/stress-du-a-la-chaleur/coup-de-soleil.webp`.
- **tige-noire-ou-molle / regarde-la-tige** · `guide/plant-doctor/tige-noire-ou-molle/fonte-des-semis.webp`, `guide/plant-doctor/tige-noire-ou-molle/lesion-au-pied.webp`.
- **croute-dure-ou-blanche-sur-le-terreau / ou-est-le-blanc** · `guide/plant-doctor/croute-dure-ou-blanche-sur-le-terreau/croute-blanche.webp`, `guide/plant-doctor/croute-dure-ou-blanche-sur-le-terreau/duvet-filamenteux.webp`.
- **cultiver-sous-mini-serre / la-levee** · `guide/cultiver-sous-mini-serre/couvercle-et-levee.webp`.
- **arrosage-par-le-bas / le-geste** · `guide/les-premieres-semaines/arrose-par-le-bas.webp`.
- **espacement-des-plants / une-place-pour-chaque-plant** · `guide/espacement-des-plants/deux-rangs.webp`.
- **cultiver-en-bac-potager / le-drainage** · `guide/cultiver-en-bac-potager/drainage-sol-et-dalle.webp`.
- **proteger-de-la-pluie / un-abri-aere** · `guide/proteger-de-la-pluie/abri-ouvert.webp`.
- **fleur-fecondee-ou-fleur-perdue / signe-d-une-fleur-perdue** · `guide/plant-doctor/fleurs-qui-tombent/fleurs-au-sol.webp`.
- **perlite-pouzzolane-ou-pierre-ponce / trois-matieres** · `guide/perlite-pouzzolane-ou-pierre-ponce/trois-granulats.webp`.

Les visuels créés portent leur prompt ImageGen intégré dans le manifeste. Les deux photos de tiers ont été recadrées et converties en WebP. [Natalka Ukraine, CC BY 4.0](https://commons.wikimedia.org/wiki/File:Solanum_lycopersicum_leaves_with_spider_mite_or_thrips_damage_in_Dnipro_by_baby-bear.org.jpg), [Don Ferrin, CC BY 3.0 US](https://commons.wikimedia.org/wiki/File:P._capsici_blight_on_sweet_pepper.jpg).

## Taille et conduite, lot 2.17 — 2026-12-06

### guide/topping/coupe-au-dessus-d-un-noeud.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : topping / le-geste
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste en gros plan, lumière naturelle douce. La tige principale d'un jeune plant de piment en pot, coupée net juste au-dessus d'un nœud, avec deux ou trois étages de feuilles restés dessous et de petits départs de pousses visibles aux nœuds. Des ciseaux propres posés à côté, sans main. Aucun texte, aucune marque

### guide/rajeunir-un-vieux-pied/vieux-pied-rabattu-et-repousse.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : rajeunir-un-vieux-pied / taille-forte
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste, lumière douce de pièce. Un vieux plant de piment à la tige boisée, rabattu à quelques nœuds dans un pot propre, avec de toutes jeunes pousses vertes qui repartent des nœuds. Terreau neuf visible, quelques racines propres posées à côté sur un papier. Aucun texte, aucune marque, aucune main

## Graines et germination, lot 2.2 bis — 2026-12-06

### guide/plantule-bloquee-dans-la-graine/casque-sur-cotyledons.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : plantule-bloquee-dans-la-graine / le-casque
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste en gros plan, lumière naturelle douce. Une toute jeune plantule de piment sortie du terreau d'un godet, dont la coque brune de la graine reste posée sur les deux premières feuilles comme un petit casque. Terreau humide, fond neutre. Aucun texte, aucune marque, aucune main

## Plant Doctor, lot 2.23 bis — 2026-12-06

Aucune photo libre trouvée sur Wikimedia Commons pour ces trois symptômes (recherches : œdème de feuille de piment, fruit de piment déformé, plant mou après rempotage). Les cartes d'entrée de Plant Doctor pour les cloques et les fruits déformés n'ont pas encore d'image : l'ajouter dans `packages/content/doctor/entry.json` avec la même image. La page du choc n'a pas de carte d'entrée (elle s'ouvre depuis « Feuilles molles qui tombent »).

### guide/plant-doctor/fruits-deformes/fruit-aplati.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : fruits-deformes / écran ce-que-tu-vois
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies, couleurs riches et naturelles, un seul sujet net au centre, grande zone calme pour le texte. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque, aucune main. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Paysage 4:3, 1200 × 900. Sujet : Un poivron doux vert sur le plant, nettement aplati et bosselé, à côté d'un fruit de forme normale pour comparaison, sur fond de feuillage flou. Sévérité modérée, symptôme lisible au centre.

### guide/plant-doctor/cloques-sous-les-feuilles/oedeme-sous-la-feuille.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : cloques-sous-les-feuilles / écran ce-que-tu-vois
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies, couleurs riches et naturelles, un seul sujet net au centre, grande zone calme pour le texte. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque, aucune main. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Paysage 4:3, 1200 × 900. Sujet : Le dessous d'une feuille de piment vert, retournée, couvert de petites bosses brunes et liégeuses en relief, surtout près du bord, sans insecte, sans toile, sans trou. Le dessus de la feuille reste vert et sain.

### guide/plant-doctor/choc-apres-rempotage/plant-mou.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : choc-apres-rempotage / écran ce-que-tu-vois
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies, couleurs riches et naturelles, un seul sujet net au centre, grande zone calme pour le texte. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque, aucune main. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Paysage 4:3, 1200 × 900. Sujet : Un jeune plant de piment fraîchement rempoté dans un pot propre en terre cuite, terreau neuf, feuilles molles qui pendent mais vertes, tige droite. Éclairage doux de rebord de fenêtre, fond neutre.

## Plant Doctor, lot 2.23 ter — 2026-12-06

Aucune photo libre vérifiée pour ces deux écrans : picto en attendant.

### guide/plant-doctor/chute-des-jeunes-fruits/petit-fruit-tombe.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : chute-des-jeunes-fruits / écran ce-que-tu-vois
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies, couleurs riches et naturelles, un seul sujet net au centre, grande zone calme pour le texte. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque, aucune main. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Paysage 4:3, 1200 × 900. Sujet : Un tout petit fruit vert de piment, de la taille d'un pouce, tombé sur le terreau d'un pot, avec sa petite tige et le calice (la collerette verte), un plant de piment flou à l'arrière-plan. Éclairage doux de rebord de fenêtre, fond neutre.

### guide/plant-doctor/carence-ou-exces-d-eau/terreau-sec-et-mouille.webp
- Statut : done — 2026-12-09, réemploi de `guide/la-routine-que-regarder-chaque-jour-chaque-semaine/feuilles-molles.webp`
- Écran : carence-ou-exces-d-eau / écran ce-qui-aide-a-trancher
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce et directionnelle, matières vraies, couleurs riches et naturelles, deux sujets nets côte à côte, grande zone calme pour le texte. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque, aucune main. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Paysage 4:3, 1200 × 900. Sujet : Deux pots en plastique identiques avec un piment, vus de face. À gauche, un terreau clair, sec et fissuré, des feuilles molles. À droite, un terreau sombre et mouillé, une soucoupe pleine d'eau, des feuilles du bas jaunes. Fond neutre.

## Anatomie d'un plant de piment — 2026-12-06

Aucune photo libre annotable vérifiée : picto en attendant.

### guide/anatomie-d-un-plant-de-piment/plant-annote.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : anatomie-d-un-plant-de-piment / écran un-plant (puis écrans le-noeud, le-bourgeon, la-fourche)
- Taille : 1200 × 1500, vertical 4:5
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce et directionnelle, matières vraies, couleurs riches et naturelles, un seul plant net au centre, grande zone calme pour le texte. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque, aucune main. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Vertical 4:5, 1200 × 1500. Sujet : Un plant de piment entier d'environ 40 cm dans un pot en terre cuite, vu de face : la tige principale bien visible avec ses nœuds, une première fourche nette où la tige se divise en deux branches avec une fleur blanche dans l'angle, des bourgeons dans le creux de quelques feuilles, le dessus des racines non visible. Fond neutre. Les annotations (nœud, bourgeon, fourche) seront ajoutées par l'interface, jamais dans l'image.

## Graines : lot 2 — 2026-12-06

Aucune photo libre vérifiée pour ces écrans : picto en attendant.

### guide/bouturer-un-piment/la-coupe.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : bouturer-un-piment / écran la-coupe
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies, couleurs riches et naturelles, un seul sujet net au centre, grande zone calme pour le texte. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque, aucune main. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Paysage 4:3, 1200 × 900. Sujet : Une bouture de piment d'environ 12 cm posée sur un plan de travail clair : tige verte coupée en biais juste sous un nœud, feuilles du bas retirées, deux ou trois feuilles gardées au sommet, sans fleur ni fruit. Fond neutre.

### guide/secher-ses-graines/graines-sur-assiette.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : secher-ses-graines / écran ou
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief initial : Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies, couleurs riches et naturelles, un seul sujet net au centre, grande zone calme pour le texte. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque, aucune main. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Paysage 4:3, 1200 × 900. Sujet : Des graines de piment ivoire étalées en une couche mince sur une assiette en céramique blanche, posée près d'une fenêtre dans une pièce lumineuse sans soleil direct. Fond neutre.

## Matériel : lot 2 — 2026-12-07

Aucune photo libre vérifiée pour cet écran : picto en attendant.

### guide/tuteurs-et-attaches/en-huit.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : tuteurs-et-attaches / écran en-huit
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, objectif macro, lumière naturelle douce. Une tige verte de piment et un tuteur en bambou, reliés par une bande de tissu souple nouée en huit : un rond serré sur le tuteur, un rond lâche autour de la tige, avec un peu de jeu. Arrière-plan flou de feuillage, grande zone calme pour le texte. Aucun texte, aucun chiffre, aucune lettre.

## Pots et racines : lot pots-textiles — 2026-12-07

Aucune photo libre vérifiée pour ces écrans : picto en attendant.

### guide/pots-textiles-ou-plastique/tissu-et-plastique.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : pots-textiles-ou-plastique / écran c-est-quoi
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Sur une terrasse en béton clair, un pot en tissu gris épais et un pot en plastique noir de même taille, côte à côte, chacun avec un jeune plant de piment sain. On voit la trame du tissu. Grande zone calme pour le texte. Aucun texte, aucune marque, aucune main.

### guide/terre-cuite-plastique-bois-quel-contenant/trois-matieres.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : terre-cuite-plastique-bois-quel-contenant / écran trois-matieres
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Trois pots vides de même taille alignés sur une table en pierre : un pot en terre cuite non vernie, un pot en plastique noir et un pot en bois de cèdre clair. Grande zone calme pour le texte. Aucun texte, aucune marque, aucune main.

### guide/pots-a-racines-aeriennes/paroi-trouee.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : pots-a-racines-aeriennes / écran le-principe
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, objectif macro, lumière naturelle douce. Gros plan sur la paroi noire percée de trous d'un pot à élagage à l'air, avec de fines racines blanches qui s'arrêtent à l'entrée des trous. Aucun logo, aucune marque, aucun texte, aucune main.

## Pages Maladies — lot 2.24 — 2026-12-07

Photo libre posée : « Oïdium » (vrai piment, Commons, CC BY 3.0). Aucune photo libre de piment trouvée pour la fonte des semis (Commons : haricot, basilic, roquette seulement) : picto en attendant.

### guide/fonte-des-semis/plantule-effondree.webp
- Statut : done — 2026-12-09, réemploi de `guide/plant-doctor/tige-noire-ou-molle/fonte-des-semis.webp`
- Écran : fonte-des-semis / écran ce-que-tu-vois
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, objectif macro, lumière naturelle douce. Un plateau de godets de semis de piment : au premier plan une plantule de 4 cm couchée sur le terreau, la tige amincie, brune et translucide au ras du sol, et des plantules voisines droites et saines. Terreau fin, grande zone calme pour le texte. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

## Pages Maladies — lot 2 — 2026-12-07

Photos libres posées : « Botrytis » (poivron rouge, Commons, CC BY-SA 3.0), « Anthracnose des fruits » (piment fort décrit comme atteint, CC BY-SA 4.0), « Maladies bactériennes » (feuille de piment décrite comme atteinte, CC0). Aucune photo libre trouvée pour la pourriture du collet du piment (Commons : seulement des scans de livres anciens) : picto en attendant.

### guide/pourriture-du-collet-phytophthora/collet-pourri.webp
- Statut : done — 2026-12-09, réemploi de `guide/plant-doctor/tige-noire-ou-molle/lesion-au-pied.webp`
- Écran : pourriture-du-collet-phytophthora / écran ce-que-tu-vois
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, objectif macro, lumière naturelle douce. Le bas de la tige d'un plant de piment, au ras du terreau : le collet est foncé, mouillé et affaissé, et au-dessus les feuilles pendent, molles. Un plant voisin sain en arrière-plan flou. Grande zone calme pour le texte. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.


## Pages Bêtes et lutte, lot 4 : pièges, neem, chenilles, pollinisateurs (2026-12-07)

Photo libre réutilisée : « Chenilles » (sphinx sur piment, Commons, domaine public, déjà dans le dépôt). Aucune photo libre utile trouvée pour un piège collant couvert d'insectes ni pour une abeille sur une fleur de piment : picto en attendant.

### guide/pieges-jaunes-et-bleus/carton-colle.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : pieges-jaunes-et-bleus / écran a-quoi-ca-sert
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, objectif macro, lumière naturelle douce. Un petit carton collant jaune fixé par une pince à linge sur un tuteur en bambou, à côté de feuilles de piment, avec quelques minuscules insectes noirs et blancs collés. Grande zone calme pour le texte. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

### guide/traiter-sans-nuire-aux-pollinisateurs/abeille-sur-fleur.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : traiter-sans-nuire-aux-pollinisateurs / écran pourquoi
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, objectif macro, lumière naturelle douce. Un bourdon posé sur une fleur blanche de piment, pétales ouverts et étamines visibles, feuilles vertes floues en arrière-plan. Grande zone calme pour le texte. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.


## Pages Bêtes et lutte, lot 5 : tarsonèmes, punaises, mineuses, quel ravageur (2026-12-07)

Photos libres posées : « Tarsonèmes » (plant décrit comme atteint, Commons, CC BY 3.0 US, Bugwood) et « Mineuses » (feuilles de piment décrites comme atteintes, Commons, CC BY 3.0, David Riley). Aucune photo libre trouvée pour un fruit de piment piqué par une punaise (Commons : seulement des scans de livres anciens) : picto en attendant. La page « Quel ravageur ? » n'a pas de photo.

### guide/punaises/fruit-pique.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : punaises / écran ce-que-tu-vois
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, objectif macro, lumière naturelle douce. Un fruit de piment vert en train de grossir sur le plant, avec une tache claire un peu enfoncée sur la peau, et une punaise verte en forme de bouclier posée à côté, sur une feuille. Grande zone calme pour le texte. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.


## Pages Bêtes et lutte, lot 7 : auxiliaires, rotation, calendrier IPM, sphinx (2026-12-07)

Photo libre posée : « Sphinx et grosses chenilles » (sphinx du tabac couvert de cocons de guêpes, Commons, CC BY-SA 4.0, Jamesdcarroll, plante de potager qui n'est pas un piment, dit dans la légende). Les trois autres pages restent au picto. Une seule image serait utile.

### guide/auxiliaires-acariens-predateurs-et-parasitoides/acarien-predateur.webp
- Statut : done — 2026-12-09, photo libre au manifeste, convertie en WebP
- Écran : auxiliaires-acariens-predateurs-et-parasitoides / écran contre-les-tetranyques
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, objectif macro, lumière naturelle douce. Le dessous d'une feuille de piment vert, avec un acarien prédateur clair à longues pattes, en forme de goutte, qui avance près de plusieurs minuscules acariens rouges et de fines toiles. Grande zone calme pour le texte. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.


## Pages Comprendre le piment : espèces, origine, diffusion, flexuosum (2026-12-07)

Photos libres posées (Commons, licence et auteur lus par l'API) : fleur de rocoto et fleur de flexuosum, plus trois photos déjà publiées sur les pages d'espèces. Deux cartes seraient utiles. Une carte originale se dessine à la main : aucune carte libre dont le contenu colle n'a été trouvée.

### guide/les-especes-cultivees/une-fleur-de-rocoto.webp
- Statut : done — 2026-12-07, recadrée en carré, 800 × 800. [Micah Talkiewicz, CC-BY-SA-4.0](https://commons.wikimedia.org/wiki/File:Capsicum_pubescens_flower_and_bud.JPG)
- Écran : les-especes-cultivees / la-fleur (comparatif)

### guide/les-especes-cultivees/une-fleur-d-annuum.webp
- Statut : done — 2026-12-09, réemploi de `guide/anatomie-d-une-fleur-de-piment/la-fleur-vue-de-pres.webp`
- Écran : les-especes-cultivees / l-annuum
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief : photo libre d'une fleur d'annuum typique, pétales nettement blancs et anthères violettes ou bleues, licence dans l'enum. Aucune trouvée à ce jour : la fleur de Shizhao (CC BY-SA 2.5) convient mais sa licence n'est pas dans l'enum, les fleurs CC0 de Rulowsinsky sont crème.

### guide/capsicum-flexuosum-le-piment-qui-supporte-le-gel/une-fleur-de-flexuosum.webp
- Statut : done — 2026-12-07, recadrée en carré, 800 × 800. [Horticulturalist RJ, CC-BY-SA-4.0](https://commons.wikimedia.org/wiki/File:Capsicum_flexuosum_at_flowering.jpg)
- Écran : capsicum-flexuosum-le-piment-qui-supporte-le-gel / un-piment-sauvage

### guide/origine-des-piments/ou-l-annuum.webp
- Statut : done — 2026-12-09, carte réalisée avec le fond Natural Earth, zones et routes indicatives
- Écran : origine-des-piments / écran ou-l-annuum
- Taille : 1200 × 900, paysage 4:3
- Style : carte simple, fond ivoire, pinceau (charte § 2), aucun texte dans l'image
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief : carte du Mexique avec trois zones repérées par des taches de couleur, sans noms écrits : le centre-est (vallée de Tehuacán), le nord-est, et les plaines du Yucatán et de la côte sud du Guerrero. Les zones sont des estimations : bords flous.

### guide/diffusion-mondiale-du-piment/les-routes.webp
- Statut : done — 2026-12-09, carte réalisée avec le fond Natural Earth, zones et routes indicatives
- Écran : diffusion-mondiale-du-piment / écran les-routes
- Taille : 1200 × 900, paysage 4:3
- Style : carte simple, fond ivoire, pinceau (charte § 2), aucun texte dans l'image
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief : carte du monde avec deux routes en traits fins : la route portugaise (Brésil, côte d'Afrique, Inde, Chine) et la route espagnole de l'argent (Pérou et Mexique vers la Chine). Routes en pointillés : ce sont des hypothèses.


## Pages Comprendre le piment : rocoto, piments d'ornement, espèces sauvages, oiseaux (2026-12-07)

Quatre photos libres posées (Commons, licence et auteur lus par l'API). Un schéma serait utile.

### guide/le-rocoto-lent-frileux-de-la-chaleur-increvable-en-automne/des-fruits-et-des-graines-noires.webp
- Statut : done — 2026-12-07, 1200 × 1055. [Falcodigiada, CC-BY-SA-4.0](https://commons.wikimedia.org/wiki/File:Capsicum_pubescens_(Rocoto).JPG)
- Écran : le-rocoto-lent-frileux-de-la-chaleur-increvable-en-automne / un-piment-de-montagne

### guide/piments-d-ornement/black-pearl-au-jardin.webp
- Statut : done — 2026-12-07, 1200 × 800. [David J. Stang, CC-BY-SA-4.0](https://commons.wikimedia.org/wiki/File:Capsicum_annuum_Black_Pearl_5zz.jpg)
- Écran : piments-d-ornement / beaux-avant-tout

### guide/especes-sauvages-de-capsicum/un-chiltepin-dans-sa-foret.webp
- Statut : done — 2026-12-07, recadrée en 4:3, 1200 × 900. [NPS, domaine public](https://commons.wikimedia.org/wiki/File:Chiltepin_plant_with_ripe,_red_chilis._(3812acdf-1dd8-b71b-0be4-c8847bc42f61).jpg)
- Écran : especes-sauvages-de-capsicum / presque-toutes-sauvages

### guide/les-oiseaux-disperseurs-des-piments-sauvages/un-chiltepin-sauvage.webp
- Statut : done — 2026-12-07, même photo recadrée en 4:3, 1200 × 900. [NPS, domaine public](https://commons.wikimedia.org/wiki/File:Chiltepin_plant_with_ripe,_red_chilis._(3812acdf-1dd8-b71b-0be4-c8847bc42f61).jpg)
- Écran : les-oiseaux-disperseurs-des-piments-sauvages / un-fruit-qui-attire

### guide/especes-sauvages-de-capsicum/onze-groupes.webp
- Statut : done — 2026-12-09, cladogramme de Barboza et al., figure 1, recadré et converti en WebP, CC BY 4.0
- Écran : especes-sauvages-de-capsicum / écran onze-groupes
- Taille : 1200 × 900, paysage 4:3
- Style : schéma simple, fond ivoire, pinceau (charte § 2), aucun texte dans l'image
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief : un arbre aux branches en éventail, onze rameaux. Trois rameaux voisins, plus fournis, portent des piments cultivés (rouge, jaune, orange). Les huit autres portent de petits fruits sauvages de couleurs variées. Les contours sont flous : le classement peut encore changer.


## Pages Comprendre le piment : formes, couleurs, arômes, comment naît une variété (2026-12-08)

Trois photos libres posées (Commons, licence et auteur lus par l'API). Un schéma serait utile pour les arômes.

### guide/formes-des-fruits/des-piments-de-toutes-formes.webp
- Statut : done — 2026-12-08, 1200 × 952. [Wilfredo Rodríguez, CC-BY-SA-4.0](https://commons.wikimedia.org/wiki/File:Capsicum_baccatum_in_Sa%C3%BAde_flea_market,_S%C3%A3o_Paulo,_Brazil.jpg)
- Écran : formes-des-fruits / des-formes-tres-variees

### guide/couleurs-des-fruits/trois-poivrons.webp
- Statut : done — 2026-12-08, 1200 × 906. [Nikodem Nijaki, CC-BY-SA-3.0](https://commons.wikimedia.org/wiki/File:Capsicum_annuum_fruits_IMGP0044.jpg)
- Écran : couleurs-des-fruits / une-palette

### guide/comment-nait-une-variete/trois-reapers.webp
- Statut : done — 2026-12-08, 1200 × 674, même photo que « Changement de couleur ». [Tpinion3, CC-BY-4.0](https://commons.wikimedia.org/wiki/File:Carolina_Reaper_Stages_of_Ripening.jpg)
- Écran : comment-nait-une-variete / un-exemple-le-carolina-reaper

### guide/aromes-des-piments/des-familles-de-molecules.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : aromes-des-piments / des-familles
- Taille : 1200 × 900, paysage 4:3
- Style : schéma simple, fond ivoire, pinceau (charte § 2), aucun texte dans l'image
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief : un piment coupé en deux d'où s'échappent trois petits nuages de formes différentes. Le premier évoque le fruit (une pomme, un agrume), le deuxième l'herbe et le concombre, le troisième une fleur et un morceau de bois. Aucun nuage plus grand que les autres : ce n'est pas un classement.


## Pages Histoire et Unités (2026-12-08)

Aucune photo libre posée. Deux images seraient utiles.

### guide/les-piments-dans-les-ameriques/carte-des-traces.webp
- Statut : done — 2026-12-09, carte réalisée avec le fond Natural Earth, zones et routes indicatives
- Écran : les-piments-dans-les-ameriques / avant-1492
- Taille : 1200 × 900, paysage 4:3
- Style : carte simple des Amériques, fond ivoire, pinceau (charte § 2), aucun texte dans l'image
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief : une carte douce du continent, du nord du Mexique au sud du Pérou. Deux petits points sobres seulement, un sur la côte nord du Pérou et un groupe de points au Mexique et au sud des États-Unis. Aucun trajet, aucune flèche, aucune date : les traces sont dispersées.

### guide/anecdotes-et-records-du-piment/piments-dans-la-station-spatiale.webp
- Statut : done — 2026-12-09, photo libre au manifeste, convertie en WebP
- Écran : anecdotes-et-records-du-piment / des-piments-dans-l-espace
- Taille : 1200 × 900, paysage 4:3
- Source préférée : photo libre de la NASA (domaine public) des piments Hatch dans la chambre de culture, licence à lire sur la page du fichier. À défaut, illustration pinceau sur fond ivoire.
- Brief : une chambre de culture fermée avec quelques piments rouges et verts, sans astronaute identifiable.

## Pages Lumière, second lot (2026-12-08)

Aucune photo libre posée. Deux images seraient utiles.

### guide/lumiere-derriere-une-vitre/une-fenetre-et-ses-distances.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : lumiere-derriere-une-vitre / plus-loin-moins-de-lumiere
- Taille : 1200 × 900, paysage 4:3
- Style : coupe simple d'une pièce vue de côté, fond ivoire, pinceau (charte § 2), aucun texte ni chiffre dans l'image
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief : une grande fenêtre à gauche, le soleil derrière. Trois pots de piment à trois distances de la vitre, le plus proche en pleine lumière, le deuxième plus doux, le dernier dans une ombre légère. Aucun chiffre de distance : la page ne donne que des ordres de grandeur.

### guide/lux-ou-ppfd/deux-facons-de-voir-la-lumiere.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : lux-ou-ppfd / deux-unites
- Taille : 1200 × 900, paysage 4:3
- Style : illustration pinceau sur fond ivoire, aucun texte dans l'image
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief : à gauche un œil sobre devant une lampe, à droite une feuille de piment devant la même lampe. Deux faisceaux de couleurs différentes qui arrivent sur chacun, pour montrer que l'œil et la feuille ne comptent pas la lumière de la même façon. Aucune unité écrite.

## Pages Comprendre le piment : piments sauvages (2026-12-08)

Trois photos libres posées (chiltepin de Sonora, chacoense en pot, cardenasii de Tarija). Deux images seraient encore utiles.

### guide/cultiver-un-piment-sauvage-chez-soi/ombre-d-un-arbuste.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : cultiver-un-piment-sauvage-chez-soi / quelle-lumiere
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste éditorial, lumière douce de sous-bois, charte § 2
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief : un petit arbuste à fruits rouges ronds, minuscules, au pied d'un arbre plus grand, avec une tache de soleil du matin sur un côté et l'ombre de l'arbre de l'autre. Aucun texte, aucune personne, aucun marquage d'espèce précis.

### guide/recolte-sauvage-et-respect-des-populations/des-fruits-pour-les-oiseaux.webp
- Statut : done — 2026-12-09, réemploi de `guide/pourquoi-un-piment-pique/les-oiseaux-ne-sentent-rien.webp`
- Écran : recolte-sauvage-et-respect-des-populations / des-oiseaux
- Taille : 1200 × 900, paysage 4:3
- Source préférée : photo libre d'un oiseau sur un piment sauvage (Commons), licence à lire sur la page du fichier. À défaut, photoréaliste généré et signalé.
- Brief : un petit oiseau posé près de minuscules fruits rouges ronds sur un arbuste sauvage, fond de broussaille douce.

### guide/autres-especes-rustiques-eximium-cardenasii-chacoense/un-cardenasii-de-la-paz.webp
- Statut : done — 2026-12-09, photo libre au manifeste, convertie en WebP
- Écran : autres-especes-rustiques-eximium-cardenasii-chacoense / cardenasii
- Taille : 1200 × 900, paysage 4:3
- Source préférée : photo libre d'un Capsicum cardenasii identifié avec certitude (fleur campanulée violette, feuilles petites), licence à lire sur la page du fichier. À défaut, photoréaliste généré et signalé.
- Brief : un arbuste dressé de piment sauvage sur une pente sèche, entre des cactus, avec de petits fruits rouges pendants et une fleur violette en cloche. Aucun texte, aucune personne. La photo posée à Tarija sur la page est à l'identification non confirmée : elle illustre l'eximium.

## Pages Histoire : domestication, Europe, Afrique, Asie (2026-12-08)

Aucune photo libre posée. Quatre cartes seraient utiles, à dessiner à la main : aucune carte libre dont le contenu colle n'a été trouvée. Toutes les routes et zones sont des hypothèses : traits en pointillés, bords flous.

### guide/domestication-des-capsicum/foyers-de-domestication.webp
- Statut : done — 2026-12-09, carte réalisée avec le fond Natural Earth, zones et routes indicatives
- Écran : domestication-des-capsicum / cinq-fois
- Taille : 1200 × 900, paysage 4:3
- Style : carte simple, fond ivoire, pinceau (charte § 2), aucun texte dans l'image
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief : carte des Amériques, du Mexique au sud du Pérou, avec quelques taches douces et floues : deux zones de plaines au Mexique (péninsule du Yucatán et côte sud du Guerrero), une zone dans les Andes et une dans le bassin amazonien. Aucune flèche, aucune date : ce sont des zones possibles, pas des centres prouvés.

### guide/arrivee-du-piment-en-europe/entree-par-l-iberie.webp
- Statut : done — 2026-12-09, carte réalisée avec le fond Natural Earth, zones et routes indicatives
- Écran : arrivee-du-piment-en-europe / par-l-iberie
- Taille : 1200 × 900, paysage 4:3
- Style : carte simple, fond ivoire, pinceau (charte § 2), aucun texte dans l'image
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief : carte de l'Europe de l'Ouest et de la Méditerranée avec un point à l'Espagne et au Portugal et trois traits en pointillés fins qui partent vers la Méditerranée, les Balkans et l'Europe centrale. Traits incertains, sans flèche pleine ni date.

### guide/arrivee-du-piment-en-afrique/trois-voies.webp
- Statut : done — 2026-12-09, carte réalisée avec le fond Natural Earth, zones et routes indicatives
- Écran : arrivee-du-piment-en-afrique / trois-voies
- Taille : 1200 × 900, paysage 4:3
- Style : carte simple, fond ivoire, pinceau (charte § 2), aucun texte dans l'image
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief : carte de l'Afrique avec la côte ouest, le bassin du Congo et la côte est en teinte plus douce, et des traits en pointillés qui arrivent de l'Atlantique et du cap de Bonne-Espérance. Aucune date, aucune flèche pleine : voies proposées, non datées.

### guide/arrivee-du-piment-en-asie/deux-routes.webp
- Statut : done — 2026-12-09, carte réalisée avec le fond Natural Earth, zones et routes indicatives
- Écran : arrivee-du-piment-en-asie / deux-routes
- Taille : 1200 × 900, paysage 4:3
- Style : carte simple, fond ivoire, pinceau (charte § 2), aucun texte dans l'image
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief : carte de l'Asie avec deux traits en pointillés : la route portugaise (côte de l'Inde, Asie du Sud-Est, côte de la Chine) et la route de l'argent depuis l'Amérique espagnole vers la Chine. Pas de frontières modernes, aucune date.

## Pages Hydroponie : RDWC, flux et reflux, aéroponie, tour (2026-12-08)

Aucune photo libre posée (pas de fichier Commons vérifié pour ces montages). Quatre schémas seraient utiles, sans texte dans l'image.

### guide/rdwc/seaux-relies.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : rdwc / des-seaux-relies
- Taille : 1200 × 900, paysage 4:3
- Style : schéma simple en vue de dessus, fond ivoire, pinceau (charte § 2), aucun texte dans l'image
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief : trois seaux alignés avec un plant de piment dans chacun, reliés par un tuyau bas, et un quatrième seau de contrôle plus petit à l'extrémité avec une pompe. Une petite pierre à bulles dans chaque seau. Flèches douces qui montrent la solution qui circule, aucune légende.

### guide/ebb-and-flow/cycle-de-marée.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : ebb-and-flow / le-principe
- Taille : 1200 × 900, paysage 4:3
- Style : coupe simple vue de côté, fond ivoire, pinceau (charte § 2), aucun texte dans l'image
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief : à gauche le bac de culture avec des plants dans des billes d'argile, à droite et en dessous la cuve avec une pompe immergée et une minuterie sur le côté. Deux petits dessins côte à côte : bac inondé (niveau haut) et bac vidé (niveau bas, racines à l'air). Aucun chiffre.

### guide/aeroponie/chambre-a-brouillard.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : aeroponie / le-principe
- Taille : 1200 × 900, paysage 4:3
- Style : coupe simple d'une chambre fermée, fond ivoire, pinceau (charte § 2), aucun texte dans l'image
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief : une boîte fermée avec les racines d'un plant qui pendent dans l'air, de fines buses sur les côtés envoyant un brouillard blanc léger, une cuve et une pompe en bas, une minuterie à côté. Aucun chiffre, aucun nom de marque.

### guide/tour-hydroponique/colonne-a-etages.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : tour-hydroponique / l-eau-coule-vers-le-bas
- Taille : 900 × 1200, portrait 3:4
- Style : coupe simple d'une colonne verticale, fond ivoire, pinceau (charte § 2), aucun texte dans l'image
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief : une colonne haute avec trois étages de petites plantes (herbes et salades, pas de piment) dans des pots à filet, une cuve à pied avec une pompe, un tuyau qui monte l'eau au sommet, et de fines flèches qui descendent le long des étages. Aucun chiffre.

## Pages Nutrition, excès : azote, K/Mg/Ca/P, oligoéléments, bore (2026-12-08)

Aucune photo libre posée : Commons n'a pas été fouillé pour ces signes, et aucune source lue ne donne de photo libre de piment atteint d'un excès. Trois images seraient utiles, photoréalistes et signalées comme générées, sans texte.

### guide/exces-d-azote-feuilles-en-griffe/plant-tres-feuillu.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : exces-d-azote-feuilles-en-griffe / beaucoup-de-vert
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Un plant de piment en pot, très feuillu, aux feuilles larges d'un vert foncé, avec seulement deux ou trois fleurs et aucun fruit, posé à côté d'un plant de même taille plus aéré, avec des fleurs et de petits fruits verts. Même terreau, mêmes pots, fond neutre calme. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

### guide/exces-d-oligoelements-mn-zn-cu-fe/eau-qui-sort-du-pot.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : exces-d-oligoelements-mn-zn-cu-fe / verifier
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Un pot de piment en terreau posé sur un bac transparent propre, de l'eau claire qui vient de sortir des trous du fond et qui s'est recueillie dans le bac, un pH-mètre à stylo posé à côté sur un plan de travail. Grande zone calme pour le texte. Aucun texte, aucun chiffre sur l'appareil, aucune lettre, aucune marque, aucune main.

### guide/toxicite-au-bore/vieilles-feuilles-abimees.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : toxicite-au-bore / ce-qu-on-voit
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, objectif macro, lumière naturelle douce. Le bas d'un jeune plant de piment : les trois plus vieilles feuilles sont creusées en coupe et froissées, jaunes entre les nervures restées vertes, avec de petites taches brunes sèches le long du bord ; les feuilles du haut sont vertes et normales. Fond neutre calme. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

## Pages Bêtes : nématodes, araignées rouges, cochenilles, limaces (2026-12-08)

Trois pages reprennent une photo libre déjà au manifeste (toile de tétranyques sur un piment, cochenilles farineuses sur un clivia, limace sur de la sauge). Aucune photo libre de racines à galles, de cochenille à bouclier ni de limace sur un piment n'a été posée : Commons n'a pas été fouillé pour ces signes. Quatre images seraient utiles, photoréalistes et signalées comme générées, sans texte.

### guide/nematodes/racines-a-galles.webp
- Statut : done — 2026-12-09, photo libre au manifeste, convertie en WebP
- Écran : nematodes / galles
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, objectif macro, lumière naturelle douce. Les racines lavées d'un plant de piment posées sur un fond neutre calme : des boules irrégulières, dures, de la couleur de la racine (blanc crème) et d'environ trois millimètres de large, collées le long des racines fines, à côté d'un plant sain aux racines lisses. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

### guide/nematodes/galle-ou-nodosite.webp
- Statut : done — 2026-12-09, photo libre au manifeste, convertie en WebP
- Écran : nematodes / pas-une-nodosite
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, objectif macro, lumière naturelle douce. Côte à côte sur un fond neutre calme : à gauche des racines de pois avec de petites boules rondes et molles, dont une coupée en deux montre un intérieur rose ; à droite des racines avec des boules irrégulières et dures de la couleur de la racine, dont une coupée montre un centre blanc grisâtre. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

### guide/cochenilles/cochenilles-a-bouclier-sur-tige.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : cochenilles / trois-sortes
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, objectif macro, lumière naturelle douce. Une tige de piment en pot avec, près d'un nœud, de petites bosses brunes, plates et ovales, collées à la tige, et un amas blanc cotonneux de cochenilles farineuses un peu plus bas ; quelques gouttes brillantes de miellat sur une feuille. Fond neutre calme. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

### guide/limaces-et-escargots/limace-sur-piment.webp
- Statut : done — 2026-12-09, réemploi de `organisms/limace/hero.webp`
- Écran : limaces-et-escargots / ce-que-tu-vois
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière douce de fin de journée. Un jeune plant de piment en pot dehors, sur une feuille de grands trous irréguliers aux bords lisses et une traînée brillante qui sèche en argent, et une limace grise sur le bord du pot. Fond calme. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

## Lot Graines et germination du 2026-12-08

### guide/quand-retirer-le-dome/buee-sur-le-couvercle.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : quand-retirer-le-dome / ouvre-par-etapes (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Un plateau de semis avec un dôme transparent dont l'intérieur est couvert de buée et de gouttes, et en dessous de petits godets de terreau humide. Fond neutre calme. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

### guide/tester-la-viabilite-d-un-lot/essuie-tout-roule.webp
- Statut : done — 2026-12-09, réemploi de `guide/combien-de-temps-une-graine-reste-viable/test-essuie-tout.webp`
- Écran : tester-la-viabilite-d-un-lot / pourquoi-tester (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Un essuie-tout humide déroulé sur une table, avec dix graines de piment pâles et plates, bien espacées, dont trois ont une petite racine blanche sortie. À côté, un sachet refermable transparent. Fond neutre calme. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

## Lot Contenants et rempotage du 2026-12-08

### guide/bac-auto-irrigant-sip-earthbox/bac-en-coupe.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : bac-auto-irrigant-sip-earthbox / le-principe (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Un bac auto-irrigant en plastique, ouvert sur le côté pour montrer l'intérieur : un réservoir d'eau au fond, un panier de terreau qui y trempe comme une mèche, le terreau au-dessus avec un jeune plant de piment, un trou de trop-plein sur le côté. Fond neutre calme. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

### guide/le-premier-rempotage/motte-sur-la-cuillere.webp
- Statut : done — 2026-12-09, réemploi de `guide/rempoter-sans-stresser-la-plante/sortir.webp`
- Écran : le-premier-rempotage / les-gestes (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Un jeune plant de piment avec ses premières vraies feuilles, sa motte de racines blanches posée sur une cuillère à côté de son godet, et un petit pot neuf rempli de terreau humide. Fond neutre calme. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

## Lot Température, humidité et climat du 2026-12-08

### guide/dernieres-gelees/thermometre-au-matin.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : dernieres-gelees / ton-coin (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière douce de petit matin. Un thermomètre mini-maxi fixé à un piquet près d'un pot de piment sur un balcon, l'herbe et le bord du pot couverts d'une fine gelée blanche. Fond calme. Aucun texte, aucun chiffre lisible, aucune lettre, aucune marque, aucune main.

### guide/microclimats/mur-et-creux.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : microclimats / le-creux (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière de petit matin. Un jardin en légère pente : en haut, un mur clair au soleil avec un pot de piment contre lui, l'herbe verte ; en bas, un creux entouré d'une haie où l'herbe est blanche de givre. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

### guide/creer-un-microclimat/pot-contre-un-mur.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : creer-un-microclimat / un-pot-pres-d-un-mur (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle de fin d'après-midi. Un pot de piment avec quelques fruits verts posé sur un balcon contre un mur clair exposé au soleil, à côté d'un écran en lattes qui coupe le vent. Fond calme. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

### guide/humidite-et-maladies/feuilles-mouillees.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : humidite-et-maladies / l-eau-qui-reste (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, objectif macro, lumière douce. Des feuilles de piment couvertes de gouttes d'eau après une arrosée par-dessus, avec une fleur fanée brune au milieu des feuilles serrées. Fond calme. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

## Pages Lumière, troisième lot (2026-12-08)

Aucune photo libre posée. Deux images seraient utiles.

### guide/lire-une-carte-ppfd/carte-vue-de-dessus.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : lire-une-carte-ppfd / centre-et-bords
- Taille : 1200 × 900, paysage 4:3
- Style : schéma simple sur fond ivoire, pinceau (charte § 2), aucun texte ni chiffre dans l'image
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief : une grille de carrés vue de dessus sous une lampe rectangulaire, du doré chaud au centre vers un jaune pâle aux bords et aux quatre coins, en dégradé doux. Aucune échelle chiffrée, aucune marque, aucun logo.

### guide/dli/lumiere-qui-s-additionne.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : dli / la-somme-du-jour
- Taille : 1200 × 900, paysage 4:3
- Style : illustration pinceau sur fond ivoire, aucun texte dans l'image
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Brief : une plante de piment sous une lampe, avec une pile de petits grains de lumière dorés qui s'accumulent comme des gouttes dans un verre du matin au soir. Pour montrer qu'un jour de lumière est une somme, sans chiffre ni unité.

## Pages pH et EC, corrections du pH (2026-12-08)

Aucune photo libre posée. Deux images seraient utiles.

### guide/ph-trop-haut/jeunes-feuilles-nervures-vertes.webp
- Statut : done — 2026-12-09, réemploi de `guide/plant-doctor/feuilles-jaunes/feuille-pale.webp`
- Écran : ph-trop-haut / les-signes (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Gros plan sur le haut d'un plant de piment en pot : les jeunes feuilles sont jaune pâle entre les nervures, qui restent bien vertes, tandis que les feuilles du bas sont vertes. Fond calme. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

### guide/corriger-le-ph-vers-le-bas/gobelet-et-ph-metre.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : corriger-le-ph-vers-le-bas / doucement (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière claire sur un plan de travail de cuisine. Un gobelet transparent d'eau avec un stylo pH-mètre plongé dedans, à côté d'un pot de piment et de gants de protection posés à plat. Aucun flacon étiqueté, aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

## Pages pH et EC, unités et lecture de l'EC (2026-12-08)

Aucune photo libre posée. Deux images seraient utiles.

### guide/ec-trop-elevee/bords-bruns-et-croute.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : ec-trop-elevee / les-signes (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Gros plan sur un pot de piment : une feuille dont le bord est jaune puis brun, et à côté une fine croûte blanche sur le terreau. Fond calme. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

### guide/ec-entree-et-ec-sortie/recueillir-l-eau-du-fond.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : ec-entree-et-ec-sortie / quelle-methode (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière claire sur un plan de travail. Un pot de piment posé sur une soucoupe transparente où quelques gouttes d'eau viennent de sortir par le fond, et un stylo EC-mètre posé à côté sur un chiffon propre. Aucun flacon étiqueté, aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

## Pages Eau et arrosage, quelle eau utiliser (2026-12-08)

Aucune photo libre posée. Deux images seraient utiles.

### guide/eau-de-pluie/cuve-couverte.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : eau-de-pluie / cuve-fermee (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Un jardin ou un balcon : une cuve de récupération d'eau de pluie sombre, fermée par un couvercle et un grillage fin à l'entrée, reliée à une gouttière. À côté, un arrosoir et un pot de piment. Aucun texte dans l'image.

### guide/eau-osmosee-et-filtree/trois-eaux.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : eau-osmosee-et-filtree / trois-eaux (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière claire sur un plan de travail. Trois carafes transparentes d'eau côte à côte, d'aspect identique : l'une remplie au robinet, l'autre après une carafe filtrante, la troisième d'une eau osmosée, avec un pot de piment en arrière-plan. Aucun texte dans l'image.

# Entrées TODO-IMAGES à reporter (lot aqua, 2026-12-08)

### guide/aquaponie-et-piment-potassium-calcium-ph/trois-signes.webp
- Statut : done — 2026-12-09, réemploi de `guide/plant-doctor/feuilles-jaunes/feuille-pale.webp`
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste (style commun de la charte § 2)
- Prompt : Trois feuilles de piment côte à côte sur fond ivoire : une vieille feuille aux bords bruns brûlés, une jeune feuille déformée en crochet, une jeune feuille jaune aux nervures vertes, lumière douce, aucun texte.

### guide/choisir-ses-poissons-pour-une-aquaponie/poissons.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste
- Prompt : Un bac d'eau claire avec quelques tilapias et une carpe koï, un plant de piment au-dessus sur un lit de billes d'argile, fond neutre ivoire, lumière douce, aucun texte.

### guide/bioponie-hydroponie-organique/biofiltre.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste
- Prompt : Un petit bac transparent rempli de petits supports plastiques en suspension dans l'eau, avec des bulles d'air, relié par un tuyau à une cuve où pendent des racines blanches de piment, fond neutre ivoire, aucun texte.

### guide/fogponie/brouillard.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste
- Prompt : Une chambre fermée transparente où pendent des racines blanches de piment dans un brouillard très fin et blanc, fond neutre ivoire, lumière douce, aucun texte.

## Pages Coco, comprendre, tamponner, pH, EC (2026-12-08)

Aucune photo libre posée. Une image serait utile.

### guide/comprendre-la-fibre-de-coco/trois-tailles.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : comprendre-la-fibre-de-coco / trois-tailles (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie macro éditoriale réaliste, lumière naturelle douce. Trois petits tas de coco horticole côte à côte sur un plan clair : de la fine poussière brune, des fibres brunes enchevêtrées, de gros morceaux irréguliers (chips). Fond calme. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

# Images à produire : lot espaces (2026-12-08)

Aucune image posée : pictos. Entrées au format de TODO-IMAGES.md, à fusionner par le coordinateur.

### guide/ventilation-et-brassage/brasser-ou-renouveler.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (ambiance seulement)
- Prompt : Photo réaliste d'une petite tente de culture d'intérieur ouverte, un petit ventilateur oscillant posé au sol dirigé vers le haut et une gaine d'extraction fixée en haut de la tente, deux piments en pot sous une lampe LED plate, éclairage doux de pièce, aucune marque visible, aucun texte.

### guide/armoire-ou-placard-de-culture/un-petit-volume.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (ambiance seulement)
- Prompt : Photo réaliste d'une armoire blanche ouverte aménagée en petite culture de piments, parois claires, un piment en pot, une barre LED plate fixée en haut, un thermomètre posé à hauteur des feuilles, câbles rangés et dégagés, aucune marque visible, aucun texte.

### guide/grow-box-du-commerce/c-est-quoi.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (ambiance seulement)
- Prompt : Photo réaliste d'une petite tente de culture noire fermée par une fermeture éclair, intérieur réfléchissant visible par la fenêtre d'observation, un piment en pot à l'intérieur, dans un coin de salon, aucune marque visible, aucun texte.

## Pages Nutrition, fertiliser par stade (2026-12-08)

Aucune photo libre posée. Deux images seraient utiles.

### guide/quand-commencer-a-fertiliser/vraies-feuilles.webp
- Statut : done — 2026-12-09, réemploi de `guide/les-stades-de-developpement-en-images/vraies-feuilles.webp`
- Écran : quand-commencer-a-fertiliser / le-repere (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie macro éditoriale réaliste, lumière naturelle douce. Un jeune plant de piment dans un petit pot de terreau : deux feuilles rondes et épaisses à la base, et au-dessus plusieurs paires de feuilles allongées en forme de feuille de piment, de plus en plus grandes vers le haut. Fond calme. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

### guide/quand-commencer-a-fertiliser/sac-de-terreau.webp
- Statut : done — 2026-12-09, réemploi de `guide/choisir-son-terreau/lire-le-sac.webp`
- Écran : quand-commencer-a-fertiliser / trois-departs (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Un sac de terreau neuf ouvert sur un plan de travail, avec un peu de terreau sur une petite pelle posée à côté, et un petit pot vide prêt à être rempli. L'emballage est neutre, sans marque. Aucun texte dans l'image, aucune lettre, aucun chiffre, aucune main.

## Pages Semer, aides à la germination : KNO₃, GA₃, scarification, eau oxygénée (2026-12-08)

Aucune photo libre posée. Une image serait utile par page ; aucun produit, aucune étiquette, aucun enfant, aucune main.

### guide/kno-et-germination/comparaison-levee.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : kno-et-germination / chaleur-d-abord (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Deux godets de terreau côte à côte sur un tapis chauffant, dans chacun une jeune plantule de piment qui vient de lever, de même taille. Aucun produit, aucun flacon, aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

### guide/ga-et-germination/graines-lentes.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : ga-et-germination / dernier-recours (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, macro, lumière naturelle douce. Quelques graines de piment posées sur un essuie-tout humide dans une boîte transparente, certaines avec une toute petite racine blanche, d'autres encore intactes. Aucun produit, aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

### guide/scarification-et-bain-de-the/graine-de-piment-gros-plan.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : scarification-et-bain-de-the / ce-qui-freine (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, macro, lumière naturelle douce. Une graine de piment beige, plate, entière, posée sur une surface neutre, avec à côté une graine coupée en deux montrant l'intérieur. Fond calme. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

### guide/eau-oxygenee-h-o-et-germination/pas-de-produit.webp
- Statut : done — 2026-12-09, réemploi de `guide/semer-une-graine-de-piment/au-chaud.webp`
- Écran : eau-oxygenee-h-o-et-germination / la-regle (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Un germoir transparent avec couvercle posé sur un tapis chauffant, quelques plantules de piment qui lèvent dans du terreau humide, un thermomètre de sol planté à côté. Aucun produit, aucun flacon, aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

## Pages Graines : anatomie d'une graine, de la graine aux cotylédons (2026-12-08)

Aucune photo libre posée. Trois images seraient utiles ; aucun texte dans l'image, aucune main, aucune marque.

### guide/anatomie-d-une-graine/graine-coupee.webp
- Statut : done — 2026-12-09, photo libre au manifeste, convertie en WebP
- Écran : anatomie-d-une-graine / trois-parties (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie macro éditoriale réaliste, lumière douce sur fond neutre. Une graine de piment couleur paille, de forme aplatie, posée entière à côté d'une autre graine ouverte en deux qui laisse voir une petite plante enroulée dans sa réserve claire. Aucun texte, aucun chiffre, aucune lettre, aucune flèche, aucune main.

### guide/de-la-graine-aux-cotyledons/crosse.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : de-la-graine-aux-cotyledons / la-tige-en-crosse (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Gros plan sur un godet de terreau dont sort une jeune tige de piment courbée en arc, comme le manche d'une canne, la graine encore au bout. Fond calme. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

### guide/de-la-graine-aux-cotyledons/cotyledons.webp
- Statut : done — 2026-12-09, réemploi de `guide/les-stades-de-developpement-en-images/deux-feuilles.webp`
- Écran : de-la-graine-aux-cotyledons / les-cotyledons (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Une jeune plantule de piment fraîchement levée, tige droite et deux petites feuilles ouvertes, dans un godet de terreau sur un tapis chauffant. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

# Images à produire : lot humid (2026-12-08)

Aucune image posée : pictos. Entrées au format de TODO-IMAGES.md, à fusionner par le coordinateur.

### guide/vent/leger-ou-fort.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (ambiance seulement)
- Prompt : Photo réaliste en deux moitiés côte à côte, deux piments en pot sur un balcon : à gauche, un plant droit dont les feuilles bougent à peine dans une brise très légère ; à droite, le même type de plant penché, feuilles déchirées et une branche cassée par un vent fort, lumière naturelle, aucune marque visible, aucun texte.

### guide/vent/les-degats.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (ambiance seulement)
- Prompt : Photo réaliste en gros plan d'un jeune plant de piment dont la tige est pliée près du sol, une feuille déchirée et quelques grains de terre soulevés autour, jardin ouvert, lumière naturelle, aucune main d'enfant, aucun texte.

### guide/vpd/un-exemple.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (ambiance seulement)
- Prompt : Photo réaliste d'un petit thermo-hygromètre numérique posé à hauteur des feuilles d'un piment en pot, près d'une fenêtre lumineuse, l'écran flou et sans chiffre lisible, aucune marque visible, aucun texte.

### guide/deshumidifier-humidifier/le-deshumidificateur.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (ambiance seulement)
- Prompt : Photo réaliste d'un déshumidificateur domestique blanc, réservoir intégré visible, branché directement à une prise murale sans rallonge, dans une pièce sèche avec un piment en pot à bonne distance, aucune marque visible, aucun texte.

# Entrées TODO-IMAGES à reporter (chapitre Hydroponie, 2026-12-04)

TODO-IMAGES.md avait des changements non commités d'une autre session : entrées gardées ici.

### guide/les-systemes-hydroponiques/dwc.webp
- Statut : done — 2026-12-09, réemploi de `guide/dwc/le-principe.webp`
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste (style commun de la charte § 2)
- Prompt : Coupe d'un seau d'eau opaque avec un plant de poivron dans un panier au couvercle, racines blanches plongées dans l'eau, bulles fines montant d'une pierre à bulles reliée à une pompe à air, fond neutre ivoire, lumière douce, aucun texte.

### guide/les-systemes-hydroponiques/kratky.webp
- Statut : done — 2026-12-09, réemploi de `guide/kratky/la-poche-d-air.webp`
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste
- Prompt : Coupe d'une cuve fermée avec un pot-panier posé sur le couvercle : racines du haut dans l'air humide, racines du bas dans la solution, un vide visible entre l'eau et le pot, aucun texte.

### guide/oxygenation-de-la-solution/pompe-a-air.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste
- Prompt : Gros plan d'une pierre à bulles poreuse dans l'eau claire d'un réservoir, fines bulles d'air montant vers la surface, tuyau d'air souple vers une petite pompe, aucun texte.

# Entrées TODO-IMAGES à reporter (lot hydro4, 2026-12-08)

### guide/dft-et-radeau-flottant/radeau.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste (style commun de la charte § 2)
- Prompt : Vue de dessus et en coupe d'un bassin de culture peu profond rempli d'eau claire, un radeau blanc en mousse flottant avec des trous où tiennent de jeunes plants, racines blanches pendant dans l'eau, un diffuseur à bulles discret au fond, fond neutre ivoire, lumière douce, aucun texte.

### guide/drain-to-waste/ecoulement.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste
- Prompt : Un pot de plant de piment posé sur un bac blanc propre, un filet d'eau claire sortant par les trous du fond du pot et tombant dans le bac, fond neutre ivoire, lumière douce, aucun texte.

### guide/cultiver-en-hydroponie/sans-terre.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste
- Prompt : Un plant de piment avec ses racines blanches visibles, plongées dans un bocal d'eau claire, à côté d'un autre plant de piment dans un pot de terreau, fond neutre ivoire, lumière douce, aucun texte.

## Pages Lumière : lumière latérale (2026-12-08)

Aucune photo libre posée. Une image serait utile.

### guide/lumiere-laterale/lampe-sur-le-cote.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : lumiere-laterale / c-est-quoi (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière claire. Une étagère de culture d'intérieur avec trois pots de piments : une barre LED fixée au-dessus et une seconde barre LED plus étroite fixée verticalement sur le côté, à bonne distance des feuilles et hors de la ligne de vue. Une prise protégée au mur et un câble bien rangé. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

# Images à faire, lot recolte2 (2026-12-08)

Pages : recolter-sans-abimer-la-plante, faire-des-flocons, faire-un-moulin-a-piment, manipuler-de-la-poudre-de-piment. Toutes n'ont que des pictos ; aucune photo libre cherchée (l'agent ne voit pas l'écran, aucun besoin bloquant).

### guide/recolter-sans-abimer-la-plante/le-geste.webp
- Statut : done — 2026-12-09, réemploi de `guide/comment-recolter/couper-avec-un-petit-bout-de-queue.webp`
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (ambiance seulement)
- Prompt : Gros plan photoréaliste d'une main gantée de nitrile qui soutient doucement une branche de piment chargée de fruits rouges, tandis qu'une autre main d'adulte coupe la queue d'un fruit avec un petit sécateur bien affûté, un peu au-dessus du fruit. Lumière naturelle douce, fond de feuillage flou. Aucun texte dans l'image.

### guide/faire-des-flocons/flocons-et-bocal.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (ambiance seulement)
- Prompt : Photo photoréaliste d'un bocal en verre propre à couvercle fermé, à moitié rempli de flocons de piment rouge, posé sur un plan de travail en bois clair, avec quelques piments secs entiers à côté et une étiquette vierge sur le bocal. Lumière douce de fenêtre. Aucun texte dans l'image.

### guide/faire-un-moulin-a-piment/moulin-de-table.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (ambiance seulement)
- Prompt : Photo photoréaliste d'un moulin de table en bois sans marque, rempli de petits piments rouges secs, avec le réservoir transparent visible, posé sur une table de cuisine à côté d'un bol blanc. Lumière naturelle. Aucun logo, aucun texte dans l'image.

### guide/manipuler-de-la-poudre-de-piment/protections.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (ambiance seulement)
- Prompt : Photo photoréaliste d'un adulte près d'une fenêtre grande ouverte, portant des gants en nitrile, des lunettes de protection fermées et un masque N95, qui verse doucement de la poudre de piment rouge dans un bol. Cuisine claire. Aucun texte dans l'image.

## Pages Sol vivant, lot solvivant (2026-12-08)

Aucune photo libre posée : les quatre pages sont publiées avec des pictos. Deux images seraient utiles.

### guide/reconnaitre-un-sol-en-bonne-sante/terre-grumeleuse.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : reconnaitre-un-sol-en-bonne-sante / s-emiette (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie macro éditoriale réaliste, lumière naturelle douce. Une poignée de terre foncée et grumeleuse tenue au-dessus d'un bac, avec un ver de terre visible dans les grumeaux et de fines racines blanches. Fond calme et flou. Aucun texte, aucun chiffre, aucune lettre, aucune marque.

### guide/passer-du-terreau-au-sol-vivant/melange-compost.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : passer-du-terreau-au-sol-vivant / s-retirer (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Un grand pot de piment à moitié vidé sur une bâche, à côté un tas de compost mûr foncé et un sac de terreau neuf ouvert, une petite pelle. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

## Pages pH et EC, sondes et rinçage (2026-12-08)

Aucune photo libre posée. Deux images seraient utiles, pages publiées avec des pictos.

### guide/calibrer-un-ph-metre/stylo-dans-le-tampon.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : calibrer-un-ph-metre / gestes (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière claire sur un plan de travail. Un stylo pH-mètre dont le bout est plongé dans un petit gobelet transparent de liquide, à côté de deux flacons fermés sans étiquette lisible et d'un chiffon propre. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

### guide/quand-rincer/pot-dans-l-evier.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : quand-rincer / grand (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Un pot de piment posé sans soucoupe dans un évier, de l'eau claire qui coule par les trous du fond, une fine croûte blanche visible sur le bord du terreau. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

## Pages Taille : formation, hauteur, rendement, défoliation (2026-12-08)

Aucune photo libre posée. Trois images seraient utiles.

### guide/taille-de-formation/ou-couper.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : taille-de-formation / ou-couper (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Gros plan sur la tige d'un jeune plant de piment d'une vingtaine de centimètres, trois ou quatre nœuds bien visibles, avec une paire de petits ciseaux propres posée juste au-dessus d'un nœud, prête à couper. Fond calme et uni. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

### guide/taille-pour-limiter-la-hauteur/etagere-basse.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : taille-pour-limiter-la-hauteur / le-constat (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière d'une lampe de culture blanche. Une étagère de culture à un seul niveau avec trois petits piments en pot, bas et touffus, tout juste sous la lampe, avec un peu d'espace libre entre les feuilles et la lampe. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

### guide/defoliation/feuilles-du-bas.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : defoliation / feuilles-du-bas (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Un plant de piment adulte en pot : le bas de la tige est nu sur quelques centimètres au-dessus de la terre, les branches et les feuilles du haut sont intactes, quelques fruits verts visibles. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

## Pages Diagnostic, feuilles de piment (2026-12-08)

La photo de chlorose entre les nervures reste sur « Jaunissement entre les nervures » et « Lire les feuilles d'un piment ». Une image serait utile pour « Feuilles pâles ».

### guide/plant-doctor/feuilles-pales/feuille-vert-clair.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : feuilles-pales / pale (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce, fond de feuillage flou. Deux feuilles de piment Capsicum annuum côte à côte : à gauche, une feuille uniformément vert clair, sans marbrure ni nervures plus foncées, à droite une feuille saine d'un vert franc. Aucun texte dans l'image.

## Pages Environnements, lot espaces2 (2026-12-08)

Aucune photo libre pour ces quatre pages : pictos, deux images seraient utiles.

### guide/cultiver-sur-un-toit/pots-bas-et-ecran-a-lattes.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : cultiver-sur-un-toit / le-vent (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Sur un toit-terrasse, deux longs bacs bas avec des piments en pot, derrière un écran en lattes de bois espacées qui laisse passer la lumière, un garde-corps solide au fond. Aucun texte, aucun chiffre, aucune personne.

### guide/jardiniere-suspendue-et-mur-vegetal/panier-suspendu-piment.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : jardiniere-suspendue-et-mur-vegetal / peu-de-terre (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Un panier suspendu en plastique accroché à un support solide, avec un petit piment compact en fruits, sur un balcon ensoleillé. Aucun texte, aucun chiffre, aucune personne.

# Images à faire, lot fruits (2026-12-08)

Pages : nouaison, charge-en-fruits, accelerer-la-maturation-en-fin-de-saison, liege-et-stries-sur-les-fruits-corking. Toutes n'ont que des pictos ; aucune photo libre trouvée pour le liège (recherche Commons sans résultat).

### guide/liege-et-stries-sur-les-fruits-corking/fines-lignes.webp
- Statut : done — 2026-12-09, réemploi de `guide/plant-doctor/fruits-fendus/fruit-liege.webp`
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (ambiance seulement)
- Prompt : Macro photoréaliste d'un jalapeño vert foncé mûrissant, sur la plante, avec de fines lignes brun clair sèches et bouchonnées, longues et fines comme des vergetures, surtout autour de l'épaule près de la queue. La peau reste intacte et lisse entre les lignes, aucune fente ouverte, aucune moisissure. Lumière naturelle douce, fond de feuillage flou. Aucun texte dans l'image.

### guide/nouaison/fleur-et-ovaire.webp
- Statut : done — 2026-12-09, réemploi de `guide/les-stades-de-developpement-en-images/le-petit-fruit.webp`
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (ambiance seulement)
- Prompt : Macro photoréaliste d'une fleur de piment blanche dont les pétales commencent à tomber, avec au centre un petit renflement vert, l'ovaire, qui grossit. À côté, sur la même branche, un jeune fruit vert de quelques millimètres dont les restes de pétales sont fanés. Lumière naturelle douce, fond de feuillage flou. Aucun texte dans l'image.

### guide/charge-en-fruits/charge-legere-et-lourde.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (ambiance seulement)
- Prompt : Deux plants de piment en pot côte à côte sur un rebord lumineux, de même taille : celui de gauche porte quelques fruits verts et rouges bien espacés, celui de droite est chargé de très nombreux fruits serrés qui font plier les branches. Même variété, mêmes pots. Lumière naturelle douce. Aucun texte dans l'image.

## Pages Germination : humidité, supports, algues (2026-12-08)

### guide/humidite-et-germination/trois-niveaux.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : humidite-et-germination / trop-ou-pas-assez (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Trois godets carrés de 7 cm côte à côte sur une table claire, remplis de terreau de semis fin : à gauche un terreau pâle, sec et craquelé en surface, au milieu un terreau sombre, humide et grumeleux, à droite un terreau luisant avec une petite flaque d'eau au pied du godet. Aucune graine, aucune plante. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

### guide/algues-dans-un-germoir/couche-verte.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : algues-dans-un-germoir / ce-que-tu-vois (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie macro réaliste, lumière naturelle douce. La surface d'un godet de semis rempli de terreau sombre et humide, avec une fine couche verte, un peu poudreuse, par plaques sur le dessus. Le bord d'un plateau transparent est visible derrière. Aucune plantule, aucun duvet blanc. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

## Pages Oligoéléments : manganèse, zinc, bore, cuivre (2026-12-08)

Les quatre pages sont publiées avec des pictos. Une image serait utile pour « Bore » seulement ; la chlorose entre les nervures reste sur « Jaunissement entre les nervures ».

### guide/bore/bout-de-pousse-tordu.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : bore / quand-il-manque (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce, fond de feuillage flou. Gros plan sur le sommet d'un plant de piment : à gauche, un bout de pousse sain avec de jeunes feuilles bien dépliées, à droite un bout de pousse court, tordu et un peu sombre avec de petites feuilles froissées. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

## Pages Sol vivant, lot solvivant2 (2026-12-08)

Aucune photo libre posée : les quatre pages sont publiées avec des pictos. Trois images seraient utiles.

### guide/vie-biologique-du-sol/ver-et-cloporte-dans-la-terre.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : vie-biologique-du-sol / s-vers (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie macro éditoriale réaliste, lumière naturelle douce. Une motte de terre foncée et grumeleuse ouverte en deux, avec un ver de terre, un petit cloporte gris et de fines racines blanches bien visibles. Fond calme et flou. Aucun texte, aucun chiffre, aucune lettre, aucune marque.

### guide/construire-un-living-soil/trois-matieres-melange.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : construire-un-living-soil / s-parts (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce, vue de dessus. Trois seaux identiques posés côte à côte sur une bâche : du compost mûr brun foncé, de la fibre de coco brune, de la perlite blanche. Aucune main, aucun texte, aucun chiffre, aucune lettre, aucune marque.

### guide/arroser-un-living-soil/arrosage-doux.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : arroser-un-living-soil / s-lent (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Un arrosoir à pomme fine qui verse une pluie douce sur la terre couverte de paille d'un grand pot où pousse un piment. Aucune main, aucun texte, aucun chiffre, aucune lettre, aucune marque.

## Pages Terreau et coco, lot terreau2 (2026-12-08)

Aucune photo libre posée. Les quatre pages sont publiées avec des pictos. Une image serait utile pour deux écrans.

### guide/cultiver-en-terreau/terreau-dans-un-pot.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : cultiver-en-terreau / c-est-quoi (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Un pot de culture en plastique sombre posé sur un plan clair, rempli d'un terreau brun clair, aéré, avec quelques grains blancs de perlite visibles en surface, sans plante. Un trou de drainage visible au bord du fond du pot. Fond calme. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

### guide/culture-en-coco-par-meches/schema-pot-et-reservoir.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : culture-en-coco-par-meches / le-principe (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : illustration éditoriale sobre en coupe, dans l'esprit de la charte § 2 (jamais enfantine)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Coupe verticale d'un pot bas posé au-dessus d'un réservoir d'eau couvert. Deux mèches souples plongent dans l'eau et remontent dans la coco mêlée de grains blancs de perlite. Un petit trou de trop-plein fixe le niveau de l'eau. Le pot est plus bas que large. Fond neutre, traits nets. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune prise ni lampe.

## Pages Mesurer l'humidité du sol, Tensiomètre, Cônes d'arrosage en céramique, Olla (2026-12-08)

Aucune photo libre posée. Une image serait utile pour trois pages (pictos en attendant).

### guide/tensiometre/pointe-ceramique.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : tensiometre / le-principe (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Un tensiomètre de jardin posé à plat sur un plan clair : un long tube transparent rempli d'eau, un petit cadran à aiguille au sommet, une pointe en céramique poreuse beige au bout. Fond calme. Aucun texte, aucun chiffre lisible, aucune lettre, aucune marque, aucune main.

### guide/cones-d-arrosage-en-ceramique/cone-en-terre.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : cones-d-arrosage-en-ceramique / le-principe
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Un cône en céramique beige enterré dans le terreau d'un pot de piment, relié à un fin tuyau noir qui sort du cône et se termine près du pied de la plante. Un seul gros plan, fond calme. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

### guide/olla/olla-enterree.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : olla / le-principe (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce, plante vue de côté. Un pot en terre cuite sans émail enterré jusqu'au col dans un bac de terre sombre, son ouverture couverte d'une tuile plate, entouré de jeunes plants de piment. La terre autour du pot est visiblement plus foncée, humide. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

## Pages Nutrition, lot biostim (2026-12-08)

Aucune photo libre posée. Les quatre pages sont publiées avec des pictos. Une image serait utile pour deux écrans.

### guide/frass-d-insectes/frass-de-larves.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : frass-d-insectes / ce-que-c-est (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie macro éditoriale réaliste, lumière naturelle douce, vue de dessus. Un petit tas de frass d'insectes, de fins granulés bruns foncés, posé sur un plan clair, avec quelques larves de ténébrion sur le côté. Fond neutre et calme. Aucune main, aucun texte, aucun chiffre, aucune lettre, aucune marque.

### guide/preparations-maison-knf-jadam/couvercle-respirant.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : preparations-maison-knf-jadam / gaz-et-odeurs (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Un bocal en verre posé sur une table claire, fermé par un tissu clair attaché avec un élastique, sans couvercle serré. À côté, un deuxième bocal avec un couvercle vissé barré d'une croix rouge simple. Aucune main, aucun texte, aucun chiffre, aucune lettre, aucune marque.

## Pages Cuisiner, lot doux (2026-12-08)

Aucune photo libre posée (aucune licence lue). Les quatre pages sont publiées avec des pictos. Une image serait utile pour trois écrans.

### guide/piments-doux-a-rotir-et-a-farcir-corno-di-toro-marconi-jimmy-nardello-piquillo-poblano/cornes-italiennes.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : piments-doux-a-rotir-et-a-farcir-corno-di-toro-marconi-jimmy-nardello-piquillo-poblano / cornes (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce, vue de dessus sur un plan clair. Trois piments doux longs et effilés posés côte à côte, un rouge, un jaune, un vert virant au rouge, avec une règle en bois pour l'échelle. Aucune main, aucun texte, aucun chiffre, aucune lettre, aucune marque.

### guide/chinense-et-baccatum-sans-piquant-habanada-trinidad-perfume-aji-dulce-biquinho-aji-delight/habanada-biquinho.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : chinense-et-baccatum-sans-piquant-habanada-trinidad-perfume-aji-dulce-biquinho-aji-delight / habanada (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Sur un plan clair, des piments orange vif effilés et en zigzag, et à côté de petits piments rouges à bout pointu en forme de bec. Aucune main, aucun texte, aucun chiffre, aucune lettre, aucune marque.

### guide/piments-doux-a-secher-et-a-moudre-paprika-nora-ancho-senise-espelette/piments-secs.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : piments-doux-a-secher-et-a-moudre-paprika-nora-ancho-senise-espelette / pourquoi (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Une corde de piments rouges séchés suspendue devant un mur clair, et sur une table en bois un petit bol de poudre rouge et quelques piments secs sombres. Aucune main, aucun texte, aucun chiffre, aucune lettre, aucune marque.

# Entrées TODO-IMAGES à reporter (lot gel, 2026-12-08)

Aucune photo libre posée. Une image serait utile pour les écrans ci-dessous (pictos en attendant).

### guide/proteger-un-piment-d-un-gel-leger-voile-paillage-mur-pot-rentre-une-nuit/voile-sur-arceaux.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste (style commun de la charte § 2)
- Prompt : Un jeune plant de piment en pleine terre couvert le soir par un voile blanc léger posé sur trois arceaux de fil de fer, les bords retenus au sol par des pierres, herbe givrée au petit matin, lumière douce bleutée, le voile ne touche pas les feuilles, aucun texte.

### guide/proteger-un-piment-d-un-gel-leger-voile-paillage-mur-pot-rentre-une-nuit/pot-contre-un-mur.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste
- Prompt : Un pot de piment posé tout contre un mur de pierre éclairé par le soleil du soir, un second pot rentré dans l'entrée d'une maison au second plan, lumière chaude, aucun texte.

### guide/altitude-et-saison/versant-et-creux.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste
- Prompt : Un petit vallon de montagne à l'aube, une brume froide qui s'amasse au fond du creux et une pente ensoleillée au-dessus avec un potager en pots, aucun texte.

### guide/miser-sur-l-automne-rocotos-et-varietes-tardives-mais-resistantes/rocoto-automne.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste
- Prompt : Un plant de rocoto en pot dehors contre le mur d'une maison en automne, fruits épais rouges et verts, feuilles velues, lumière basse de fin de journée, aucun texte.

## Pages Sol vivant, lot solvivant3 (2026-12-08)

Aucune photo libre posée : les quatre pages sont publiées avec des pictos. Deux images seraient utiles.

### guide/top-dressing/amendement-sous-paillis.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : top-dressing / s-geste (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Une main gantée écarte un paillis de paille sur la terre sombre d'un grand pot où pousse un piment, et dépose une fine couche de compost mûr loin de la tige. Aucun texte, aucun chiffre, aucune lettre, aucune marque.

### guide/amendement-equilibre/trois-matieres-amendement.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : amendement-equilibre / s-chiffres (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce, vue de dessus. Trois petits bols identiques sur une table en bois : du compost mûr brun foncé, du lombricompost en grumeaux fins, de la farine de luzerne verte. Aucune main, aucun texte, aucun chiffre, aucune lettre, aucune marque.

## Pages Maladies et ravageurs, lot betes3 (2026-12-08)

Les quatre pages sont publiées avec un picto. Une image serait utile aux écrans suivants.

### guide/pourriture-racinaire/racines-saines-et-pourries.webp
- Statut : done — 2026-12-09, réemploi de `guide/plant-doctor/racines-brunes/racines-saines-et-pourries.webp`
- Écran : pourriture-racinaire / regarde-les-racines (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce, fond neutre clair. Deux mottes de terreau sorties de pots de piment posées côte à côte : à gauche des racines claires, fermes, avec beaucoup de fines racines ; à droite des racines brunes, molles, dont la peau se détache en laissant un cœur blanc. Aucun texte dans l'image.

### guide/fusariose-et-verticilliose/tige-coupee-en-long.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : fusariose-et-verticilliose / regarde-la-coupe (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Le bas d'une tige de plant de piment coupée en long, posée sur une planche claire : l'intérieur montre des vaisseaux bruns, l'écorce extérieure reste verte et saine. Aucun texte dans l'image.

### guide/aleurodes-mouches-blanches/dessous-de-feuille.webp
- Statut : done — 2026-12-09, réemploi de `guide/plant-doctor/petites-betes-sous-les-feuilles/aleurodes.webp`
- Écran : aleurodes-mouches-blanches / dessous (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Macrophotographie réaliste, lumière naturelle douce. Le dessous d'une feuille de piment Capsicum annuum avec quelques aleurodes adultes blancs, des œufs minuscules et de petites larves plates, ovales et pâles, immobiles. Aucun texte dans l'image.

### guide/bacillus-thuringiensis/petite-chenille-sur-feuille.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : bacillus-thuringiensis / il-faut-le-manger (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Macrophotographie réaliste, lumière naturelle douce. Une petite chenille verte qui mange le bord d'une feuille de piment, avec quelques crottes foncées sur la feuille. Aucun texte dans l'image.

## Pages Bêtes, lot conv-betes (2026-12-08)

Les quatre pages utilisent des photos déjà au manifeste (fiches Puceron, Thrips, Sciaride adulte et larve, Steinernema). Deux écrans gagneraient une image dédiée.

### guide/thrips/traces-sur-feuille.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : thrips / ce-que-tu-vois (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie macro réaliste, lumière naturelle douce. Une feuille verte de piment avec des plages argentées et de petits points noirs luisants, vue de près. Aucune main, aucun insecte visible, aucun texte, aucun chiffre, aucune lettre, aucune marque.

### guide/pucerons/pucerons-et-fourmis.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : pucerons / miellat (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie macro réaliste, lumière naturelle douce. Une jeune pousse de piment avec un groupe de pucerons verts, une feuille brillante de miellat et une fourmi qui passe à côté. Aucune main, aucun texte, aucun chiffre, aucune lettre, aucune marque.

# Entrées TODO-IMAGES à reporter (lot conv-culture, 2026-12-09)

### guide/eviter-les-plantules-qui-filent/deux-plantules.webp
- Statut : done — 2026-12-09, réemploi de `guide/les-premieres-semaines/le-plant-file.webp`
- Taille : 1600 px de large, horizontal 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Prompt : Deux godets côte à côte sur fond ivoire. À gauche une plantule de piment courte, trapue, tige droite et épaisse. À droite une plantule longue, fine et penchée, grands écarts entre ses feuilles. Même âge, même terreau, lumière douce, aucun texte.

### guide/secher-des-piments/chapelet.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste
- Prompt : Un chapelet de petits piments rouges enfilés sur un gros fil, suspendu dans une pièce claire et aérée près d'une fenêtre, piments fendus d'un trait, fond ivoire, aucun texte.

### guide/secher-des-piments/sec-ou-mou.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, horizontal 4:3
- Style : photoréaliste
- Prompt : Deux mains gantées cassent un piment rouge séché en deux avec un petit bruit sec, un autre piment souple et plié posé à côté, fond ivoire, lumière douce, aucun texte.

### guide/que-faire-apres-avoir-mange-trop-fort/du-lait.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste
- Prompt : Un petit verre de lait posé sur une table de bois clair à côté d'une assiette, fond ivoire, lumière douce, aucun texte, aucune marque, pas d'enfant.

# Entrées TODO-IMAGES à reporter (lot conv-hydro, 2026-12-09)

### guide/kratky/la-poche-d-air.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste (style commun de la charte § 2)
- Prompt : Coupe d'une cuve sombre fermée par un couvercle : un petit pot-filet posé dans le couvercle, des racines blanches dont le haut pend dans un espace d'air humide et dont le bas trempe dans la solution, niveau d'eau bien en dessous du pot, fond neutre ivoire, lumière douce, aucun texte.

### guide/dwc/le-principe.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste
- Prompt : Un seau opaque fermé avec un plant de piment dans un panier au couvercle, les racines blanches plongées dans l'eau, un tuyau d'air relié à une pierre poreuse qui fait des bulles, la pompe à air posée au sec bien plus haut que l'eau, fond neutre ivoire, aucun texte.

### guide/nft/le-principe.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste
- Prompt : Un canal blanc légèrement incliné où coule une fine lame d'eau sur les racines blanches de jeunes plants de salade, un réservoir en bas avec un tuyau de retour, une pompe reliée à un tuyau, fond neutre ivoire, lumière douce, aucun texte.

### guide/aquaponie-cultiver-avec-des-poissons/le-cycle.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste
- Prompt : Un bac à poissons clair relié par un tuyau à un lit de billes d'argile où poussent des plants de piment, un petit biofilter entre les deux, l'eau qui revient vers le bac, fond neutre ivoire, lumière douce, aucun texte.

# Images conv-piquant (2026-12-08)

### guide/echelle-de-scoville/des-reperes.webp
- Statut : done — 2026-12-09, réemploi de `guide/couleurs-des-fruits/trois-poivrons.webp`
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Prompt : Photographie éditoriale réaliste, sur fond neutre clair, de cinq piments alignés du plus doux au plus fort : un poivron, un habanero orange, un Bhut Jolokia, un Trinidad Moruga Scorpion, un Carolina Reaper. Même éclairage doux, pas de texte, pas de main, proportions réalistes.

### guide/ou-se-trouve-la-capsaicine/coupe-du-fruit.webp
- Statut : done — 2026-12-09, réemploi de `guide/retirer-graines-et-placenta/piment-ouvert.webp`
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Prompt : Macro photographie réaliste d'un piment rouge coupé en deux dans la longueur sur une planche claire, le placenta blanc qui porte les graines nettement visible, quelques graines jaunes, la chair rouge autour. Lumière naturelle douce, pas de texte, pas de main.

# Entrées TODO-IMAGES à reporter (lot conv-plante, 2026-12-08)

### guide/la-seve/deux-circuits.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : schéma pédagogique sobre, fond ivoire (charte § 2)
- Prompt : Un plant de piment en coupe schématique : une flèche bleue monte des racines vers les feuilles (eau et minéraux), une flèche orange va des feuilles vers les racines et vers un fruit (sucre), aucun texte.

### guide/stomates/petites-portes.webp
- Statut : done — 2026-12-09, photo libre au manifeste, convertie en WebP
- Taille : 1600 px de large, carré
- Style : photo libre au microscope ou schéma, fond neutre
- Prompt : Surface d'une feuille vue au microscope avec un stomate ouvert entouré de deux cellules de garde, deuxième vue du même stomate fermé, aucun texte.

### guide/xyleme-et-phloeme/coupe-de-tige.webp
- Statut : done — 2026-12-09, photo libre au manifeste, convertie en WebP
- Taille : 1600 px de large, vertical 4:5
- Style : schéma pédagogique sobre
- Prompt : Coupe transversale d'une tige herbacée avec des faisceaux : gros vaisseaux de xylème vers l'intérieur, petites cellules de phloème vers l'extérieur, couleurs distinctes, aucun texte.

# Entrées TODO-IMAGES à reporter (lot conv-sol, 2026-12-08)

### guide/compost/eponge.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste (style commun de la charte § 2)
- Prompt : Une main gantée serre une poignée de compost sombre et humide au-dessus d'un seau, une seule goutte d'eau tombe, fond ivoire, lumière douce, aucun texte.

### guide/choisir-son-paillage/matieres.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste
- Prompt : Quatre petits tas côte à côte sur fond ivoire : paille dorée, feuilles mortes déchiquetées, copeaux de bois, gravier gris, chacun vu de près, aucune étiquette, aucun texte.

### guide/connaitre-son-sol-le-test-du-trou-d-eau/trou.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste
- Prompt : Un trou rond d'environ 30 cm de profondeur dans une terre brune, de l'eau claire au fond, une règle graduée plantée droite dans l'eau, paroi du trou visible avec quelques taches rouille, lumière du jour, aucun texte.

## Pages Eau et arrosage, lot eau3 (2026-12-08)

Aucune photo libre posée : les quatre pages sont publiées avec des pictos. Deux images seraient utiles.

### guide/comment-la-plante-utilise-l-eau/voyage-de-l-eau.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : comment-la-plante-utilise-l-eau / de-la-racine-aux-feuilles (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Un jeune piment en pot devant une vitre ensoleillée, les racines visibles à travers un pot transparent, de fines gouttes d'eau qui perlent sur le dessous des feuilles. Aucun texte, aucun chiffre, aucune lettre, aucune marque.

### guide/drybacks-laisser-secher-entre-deux-arrosages/pot-leger-pot-lourd.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : drybacks-laisser-secher-entre-deux-arrosages / chez-toi (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Deux pots de piment identiques côte à côte sur une table, l'un à la terre foncée et humide juste après l'arrosage, l'autre à la terre plus claire et sèche en surface, une main d'adulte soupèse le second. Aucun texte, aucun chiffre, aucune lettre, aucune marque.

## Pages Substrat trop sec, Eau douce eau dure, Sub-irrigation avec réservoir et vanne, Arroser en pleine terre (2026-12-09)

Aucune photo libre posée. Trois images seraient utiles (pictos en attendant).

### guide/substrat-trop-sec/terreau-decolle-du-bord.webp
- Statut : done — 2026-12-09, réemploi de `guide/arroser-en-terreau/terreau-decolle-du-bord.webp`
- Écran : substrat-trop-sec / ce-que-tu-vois (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Un pot en plastique noir vu de dessus et légèrement de côté, avec un terreau brun très sec, rétréci, qui s'est décollé du bord en laissant un petit vide net tout autour. Une plante de piment aux feuilles un peu molles dans le pot. Fond calme. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

### guide/sub-irrigation-a-vanne/reservoir-vanne-plateau.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : sub-irrigation-a-vanne / le-principe (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Un grand pot de piment posé dans un plateau en plastique, un petit tuyau noir qui arrive au plateau depuis un réservoir blanc placé plus haut, sur une étagère, avec une petite vanne ronde fixée au bord du plateau. Un seul plan d'ensemble, fond calme. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main, aucune prise électrique.

### guide/arroser-en-pleine-terre/tuyau-poreux-sous-paillis.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : arroser-en-pleine-terre / paillis (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Un plant de piment en pleine terre, au pied duquel une couche de paille claire forme un paillis, et un tuyau poreux noir qui passe sous la paille et dont un bout apparaît. Sol brun légèrement humide autour. Fond calme. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.

## Pages Germination : oxygène, hydropriming, KNO₃ et GA₃ (lot germ4, 2026-12-09)

Aucune photo libre posée : les quatre pages sont publiées avec des pictos. Deux images seraient utiles.

### guide/oxygene-et-germination/terreau-tasse-ou-aere.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : oxygene-et-germination / elle-respire
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Deux godets carrés de 7 cm côte à côte sur une table claire, coupés en deux pour montrer l'intérieur : à gauche un terreau de semis tassé, compact et lisse, à droite un terreau de semis aéré, grumeleux, avec de petits vides visibles. Aucun texte, aucun chiffre, aucune lettre, aucune marque.

### guide/hydropriming/graines-qui-sechent.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : hydropriming / le-sechage (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie macro réaliste, lumière naturelle douce. Une dizaine de graines de piment couleur paille qui sèchent à plat sur une feuille de papier buvard blanc, quelques-unes encore légèrement humides et plus foncées. Aucune main, aucun texte, aucun chiffre, aucune lettre, aucune marque.

# Entrées TODO-IMAGES à reporter (lot hydro5, 2026-12-08)

### guide/preparer-une-solution-nutritive/le-bac.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste (style commun de la charte § 2)
- Prompt : Un bac d'eau claire avec un EC-mètre et un pH-mètre posés dessus, des flacons fermés rangés à côté sur un plateau, deux mains gantées d'adulte, fond neutre ivoire, lumière douce, aucun texte.

### guide/nettoyer-un-systeme/rincage.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste
- Prompt : Un bac et des tuyaux d'hydroponie vides posés à sécher sur une table, des mains gantées qui frottent la paroi avec une brosse, eau claire, fond neutre ivoire, aucun texte.

# Entrées TODO-IMAGES à reporter (lot hydro6, 2026-12-09)

### guide/algues-en-hydroponie/reservoir-couvert.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste (style commun de la charte § 2)
- Prompt : Deux réservoirs d'hydroponie côte à côte près d'une fenêtre : à gauche un bac transparent dont l'eau est verte, à droite un bac opaque fermé par un couvercle avec un tuyau enveloppé de plastique noir, fond neutre ivoire, lumière douce, aucun texte.

### guide/panne-de-pompe/main-adulte-debranche.webp
- Statut : done — 2026-12-09, réemploi de `guide/oxygenation-de-la-solution/pompe-a-air.webp`
- Écran : panne-de-pompe / si-elle-s-arrete
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste
- Prompt : Une main d'adulte qui débranche une prise murale protégée, à distance d'un seau d'hydroponie posé au sol avec un tuyau, aucune goutte d'eau près de la prise, fond neutre ivoire, aucun texte.

### guide/quel-systeme-pour-un-piment/seau-hollandais.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste
- Prompt : Un seau hollandais rempli de perlite avec un jeune plant de piment et un fin tube goutte-à-goutte, un tuyau de retour vers une cuve, fond neutre ivoire, lumière douce, aucun texte.

### guide/hydroponie-ou-coco/deux-cultures.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, horizontal 3:2
- Style : photoréaliste
- Prompt : Deux jeunes plants de piment côte à côte : l'un dans un seau d'eau avec un panier, l'autre dans un pot de fibre de coco brune, même lumière, fond neutre ivoire, aucun texte.

## Pages Lumière : photosynthèse, intensité lumineuse, PPFD, lumière en croissance (2026-12-08)

Aucune photo libre posée : les quatre pages sont publiées avec des pictos. Trois images seraient utiles.

### guide/photosynthese/spectre-de-la-chlorophylle.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : photosynthese / quelles-couleurs (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : schéma éditorial propre (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Schéma pédagogique propre : une feuille verte de piment au centre, et un arc-en-ciel étroit de la lumière du soleil qui y arrive, avec le bleu et le rouge qui entrent dans la feuille et le vert qui rebondit. Aucun texte, aucun chiffre, aucune lettre.
- Note : une photo libre ou un graphique CC BY-SA de l'absorption de la chlorophylle (Wikimedia Commons, « Chlorophyll Absorption Spectrum », CC BY-SA 4.0) pourrait servir aussi, après lecture de la licence sur la page du fichier.

### guide/intensite-lumineuse/faible-et-forte-lumiere.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : intensite-lumineuse / c-est-quoi (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, deux plants de piment identiques côte à côte près d'une fenêtre : à gauche un plant dans un coin sombre de la pièce, tige longue et fine, feuilles pâles ; à droite un plant près de la vitre ensoleillée, tige courte et feuilles vertes. Aucun texte, aucun chiffre, aucune lettre, aucune marque.

### guide/ppfd/pluie-de-grains-de-lumiere.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : ppfd / c-est-quoi (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : schéma éditorial propre (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Schéma pédagogique propre : une lampe plate au-dessus d'un plant de piment en pot, des petits points lumineux qui tombent sur les feuilles du haut, et un carré d'un mètre de côté dessiné sous la lampe où on voit les points arriver. Aucun texte, aucun chiffre, aucune lettre, aucune marque.

## Pages Matériel, lot materiel (2026-12-08)

Aucune photo libre posée : les quatre pages sont publiées avec des pictos. Deux images seraient utiles.

### guide/germoir-et-mini-serre-d-interieur/boite-maison.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : germoir-et-mini-serre-d-interieur / la-boite-maison (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Une boîte alimentaire transparente à couvercle clair contenant six petits godets percés de terreau de semis, chacun avec une minuscule pousse de piment, posée sur une table en bois près d'une fenêtre. Aucun texte, aucun chiffre, aucune lettre, aucune marque.

### guide/pulverisateur/pluie-fine-sur-semis.webp
- Statut : done — 2026-12-09, réemploi de `guide/arroser-une-plantule/brumiser.webp`
- Écran : pulverisateur / semis (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce. Un flacon pulvérisateur transparent sans étiquette envoie une pluie fine sur un plateau de godets de semis de piment, de petites gouttes visibles sur le terreau sombre, sans éclaboussure. Aucun texte, aucun chiffre, aucune lettre, aucune marque.

## Pages Les cotylédons, Les premières vraies feuilles, Passer de l'intérieur à l'extérieur, Comment les racines absorbent les nutriments (2026-12-08)

Aucune photo libre posée. Une image serait utile pour deux pages (pictos en attendant).

### guide/les-cotyledons/deux-feuilles.webp
- Statut : done — 2026-12-09, réemploi de `guide/les-stades-de-developpement-en-images/deux-feuilles.webp`
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste (style commun de la charte § 2)
- Prompt : Une jeune plantule de piment sortie de terre, tige fine, deux cotylédons verts bien ouverts et, au centre, une toute petite paire de vraies feuilles qui commence à pousser, godet de terreau, fond neutre ivoire, lumière douce, aucun texte.

### guide/les-premieres-vraies-feuilles/au-dessus.webp
- Statut : done — 2026-12-09, réemploi de `guide/les-stades-de-developpement-en-images/vraies-feuilles.webp`
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste
- Prompt : Plantule de piment vue de trois quarts, deux cotylédons en bas et deux premières vraies feuilles plus grandes au-dessus, godet de terreau, fond neutre ivoire, lumière douce, aucun texte.

# Entrées d'images du lot pleineterre (à fusionner dans TODO-IMAGES.md par le coordinateur)

### guide/butte-et-hugelkultur/coupe-hugelkultur.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : schéma en coupe, propre et sobre, sur papier ivoire #F8F3E8 (référence de forme : Wikimedia Commons, Sketch of Hugelkulture bed in cross section, CC BY-SA 2.5 — pour l'idée seulement, jamais copiée)
- Prompt : Coupe verticale d'une butte hügelkultur : un fossé peu profond, de gros rondins au fond, puis des branches, une couche de feuilles et de compost mûr, de la terre, et un paillis de paille sur le dessus. Cinq couches nettes et reconnaissables, hauteur totale environ 1 m, largeur environ 1,5 m. Aucun texte, aucune lettre, aucun chiffre, aucune main.

### guide/culture-sur-botte-de-paille/botte-plantee.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Prompt : Une botte de paille rectangulaire (environ 90 × 45 × 40 cm) posée sur la terre d'un jardin au soleil, ficelles sur les côtés, avec deux jeunes plants de piment plantés dans des trous remplis de terreau sur le dessus. Un tuyau de goutte-à-goutte court sur le dessus. Aucune main, aucun texte.

## Pages Fleurs et pollinisation, lot pollen (2026-12-08)

Aucune photo libre posée : les quatre pages sont publiées avec des pictos. Deux images seraient utiles.

### guide/autopollinisation/fleur-parfaite-etamines-pistil.webp
- Statut : done — 2026-12-09, réemploi de `guide/anatomie-d-une-fleur-de-piment/la-fleur-vue-de-pres.webp`
- Écran : autopollinisation / une-fleur-deux-sexes (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie macro éditoriale réaliste, lumière naturelle douce. Une fleur blanche de piment ouverte vue de face, cinq pétales, les anthères bleu pâle autour du pistil vert pâle qui les dépasse un peu, fond vert flou. Aucun texte, aucun chiffre, aucune lettre, aucune marque.

### guide/polliniser-sous-led/fleur-sous-lampe-led.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : polliniser-sous-led / les-gestes (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste. Dans une petite tente de culture éclairée par une barre LED blanche, une main nue frappe très doucement du bout du doigt une fleur blanche de piment ouverte, plants en pots autour, un thermomètre posé à hauteur des fleurs. Aucun texte, aucun chiffre, aucune lettre, aucune marque.

## Pages Contenants, lot pots2 (2026-12-08)

### guide/calculer-le-volume-d-un-pot/mesurer-un-pot.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : calculer-le-volume-d-un-pot / mesurer (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie éditoriale réaliste, lumière naturelle douce, vue de dessus légèrement inclinée. Une règle en bois posée en travers de l'ouverture d'un pot rond en plastique noir vide, sur une table en bois clair, pour en mesurer la largeur intérieure. Une règle graduée, sans chiffre lisible. Aucune main, aucun texte, aucune lettre, aucune marque.

## Lot repro, chapitre Graines (2026-12-08)

### guide/comment-se-forme-une-graine/ovule-au-microscope.webp
- Statut : done — 2026-12-09, photo libre au manifeste, convertie en WebP
- Écran : comment-se-forme-une-graine / de-la-fleur
- Taille : 1600 px de large, vertical 4:5
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Coupe très agrandie, vue de côté, du pistil d'une fleur de piment blanche : un stigmate au sommet, un grain de pollen jaune posé dessus, un tube très fin qui descend dans le style vers un ovule rond dans l'ovaire vert. Fond clair neutre, lumière douce de studio, aspect de planche botanique photographique. Aucun texte, aucune flèche, aucune étiquette.

### guide/segregation-genetique/carre-f2.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, carré
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Quatre petites cases côte à côte, en carré 2 par 2, chacune montrant un piment posé sur un plan de bois clair : trois piments rouges et un piment jaune, tous de forme identique, éclairage doux de studio. Les trois rouges sont disposés en L autour du jaune. Aucun texte, aucune lettre, aucun chiffre.

### guide/stabiliser-une-variete/rangees.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1600 px de large, bandeau 3:1
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Une serre propre vue de face, avec quatre rangées de pots de piments alignées du plus jeune au plus âgé, chaque rangée avec des plants de plus en plus semblables entre eux, des fruits rouges uniformes dans la dernière rangée. Étiquettes blanches vierges plantées dans chaque pot, lumière du jour douce. Aucun texte lisible, aucune lettre.

## Taille et conduite, lot taille2 (2026-12-08)

### guide/palissage/deux-systemes.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : palissage / écran deux-systemes
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce, matières vraies, un seul sujet net. Aucun texte, aucune flèche. Sujet : dans une petite serre lumineuse, un rang de plants de poivron rouge non taillés, feuillus, chargés de fruits, tenus de chaque côté par des ficelles blanches tendues à l'horizontale entre deux piquets en bois, qui forment une paroi verticale ; au second plan, flou, un rang de plants à deux tiges chacune attachée à une ficelle verticale. Paysage 4:3, cible 1200 × 900.

### guide/filet-de-support/filet-horizontal.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Écran : filet-de-support / écran c-est-quoi
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Use case: photorealistic-natural Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, lumière naturelle douce, matières vraies, un seul sujet net. Aucun texte, aucune flèche. Sujet : un plant de piment en bac avec ses branches chargées de piments rouges qui passent à travers un filet horizontal à larges mailles blanches, tendu entre quatre piquets en bois ; la branche chargée s'appuie sur le filet ; feuillage sain. Paysage 4:3, cible 1200 × 900.

## Point sur les images — 2026-12-09

Ce relevé précède la livraison du 2026-12-09. Les statuts des entrées font foi, et les 26 vignettes du diagnostic sont illustrées.

- Le manifeste compte **662 images présentes et suivies par Git** (478 générées et 184 libres). Le guide en compte 188, dont 103 générées et 85 libres. Depuis le lot des douze écrans du 6 décembre, 22 photos libres se sont ajoutées au guide.
- Les **183 demandes ouvertes** concernent le guide. La fiche « Limaces et escargots » affiche déjà une photo de limace. Dix autres demandes ont un visuel de réemploi repéré ci-dessous. Les 172 autres demandes restent à instruire, en commençant par une recherche de photo libre pour les signes et avec un seul visuel mutualisé par sujet quand il convient aux deux pages.
- Aucun portrait de variété courante ne figure dans les demandes ouvertes. Les publications et les fichiers du dépôt servent de périmètre à ce point.

### Réemplois repérés

| Demande | Visuel disponible |
| --- | --- |
| Carence ou excès d’eau | `guide/la-routine-que-regarder-chaque-jour-chaque-semaine/feuilles-molles.webp` |
| Fonte des semis | `guide/plant-doctor/tige-noire-ou-molle/fonte-des-semis.webp` |
| Pourriture du collet | `guide/plant-doctor/tige-noire-ou-molle/lesion-au-pied.webp` |
| Éviter les plantules qui filent | `guide/les-premieres-semaines/le-plant-file.webp` |
| Les cotylédons | `guide/les-stades-de-developpement-en-images/deux-feuilles.webp` |
| Les premières vraies feuilles | `guide/les-stades-de-developpement-en-images/vraies-feuilles.webp` |
| Pulvérisateur | `guide/arroser-une-plantule/brumiser.webp` |
| Le premier rempotage | `guide/rempoter-sans-stresser-la-plante/sortir.webp` |
| Substrat trop sec | `guide/arroser-en-terreau/terreau-decolle-du-bord.webp` |
| Liège et stries sur les fruits | `guide/plant-doctor/fruits-fendus/fruit-liege.webp` |

### Ordre proposé

1. **Mon plant a un problème.** 24 vignettes sur 26 sont illustrées. Compléter « Cloques sous les feuilles » et « Fruits déformés ». Puis illustrer la chute des jeunes fruits, le choc après rempotage et les feuilles pâles, et brancher le comparatif sec et détrempé existant.
2. **Gestes du quotidien.** Brancher les réemplois ci-dessus, puis produire le casque de graine, les repères de taille et de tuteurage, les gestes d’arrosage et les gros plans où le lecteur doit distinguer deux états.
3. **Installations.** L’hydroponie concentre 24 demandes. Mutualiser les vues de Kratky et de DWC entre le panorama et les fiches détaillées. Traiter ensuite les coupes, les vues de circulation d’eau et les autres installations.
4. **Notions et histoire.** Les sujets où une carte, une mesure ou un repère de position apporte une information passent avant les scènes d’ambiance.

Avant d’intégrer le reste, préciser l’écran pour les 57 demandes qui n’en nomment pas. L’entrée « Blumat » vise la page « Cônes d’arrosage en céramique » (`le-principe`). L’identifiant `l-air-du-terreau` a disparu de la page « Oxygène et germination » : revoir l’emplacement au moment d’y ajouter la comparaison.

## Reprise des guides — 2026-12-09

### guide/priming-commercial/tambour.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : priming-commercial / le-tambour
- Taille : 960 × 1200, vertical 4:5
- Prompt : Un tambour rotatif de laboratoire en acier avec des graines claires de piment à l’intérieur, photographié en lumière douce sur fond ivoire.

### guide/arrosage-pilote-par-capteurs/sonde-en-pot.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : arrosage-pilote-par-capteurs / le-principe
- Taille : 960 × 1200, vertical 4:5
- Prompt : Un piment en pot avec une sonde d’humidité enfoncée près des racines, reliée à un boîtier posé à distance de l’eau, avec un tuyau de goutte-à-goutte.

## Derniers guides du plan — 2026-12-09

### guide/retour-d-experience-de-la-tente-dans-le-dressing-au-bac-sol-vivant/bac-partage.webp
- Statut : done — 2026-12-09, reconstitution générée, prompt au manifeste
- Écran : retour-d-experience-de-la-tente-dans-le-dressing-au-bac-sol-vivant / le-changement
- Taille : 1200 × 900
- Prompt : Une tente de culture ouverte dans un dressing avec un bac de sol vivant partagé.

### guide/retour-d-experience-quatre-piments-sur-l-etagere-du-salon/quatre-pots.webp
- Statut : done — 2026-12-09, reconstitution générée, prompt au manifeste
- Écran : retour-d-experience-quatre-piments-sur-l-etagere-du-salon / la-place
- Taille : 1200 × 900
- Prompt : Quatre piments en petits pots sous une même lampe dans une étagère basse de salon.

### guide/choisir-une-tente/place-sous-la-lampe.webp
- Statut : done — 2026-12-09, ImageGen intégré, prompt au manifeste
- Écran : choisir-une-tente / en-hauteur
- Taille : 1200 × 900
- Prompt : Une tente ouverte avec une lampe suspendue, une gaine d’extraction et un piment en pot.

## Illustrations des cours · 2026-12-13

65 écrans enrichis dans 45 cours, dont 37 sans illustration auparavant. [Inventaire et prochaines priorités](docs/content/illustrations-guide-2026-12-13.md). Les crédits, licences et prompts complets figurent dans le manifeste.

### guide/goutte-a-goutte/goutteur.webp
- Statut : done — public-domain · Alan.ca
- Écran : cultiver-dans-des-billes-d-argile / ou-les-mettre, goutte-a-goutte / le-principe
- Taille : 1200 × 800
- Sujet : Une goutte se forme au bout d’un goutteur au-dessus de billes d’argile.

### guide/goutte-a-goutte/comparer-les-debits.webp
- Statut : done — generated · Brindilo
- Écran : goutte-a-goutte / mesurer
- Taille : 960 × 1200
- Sujet : Sous trois goutteurs, le verre de droite a reçu beaucoup moins d’eau que les deux autres.

### guide/aerer-une-serre/porte-et-toit.webp
- Statut : done — generated · Brindilo
- Écran : aerer-une-serre / porte-et-toit, cultiver-sous-serre / aerer, serre-ouverte-en-ete / ouvre-largement
- Taille : 960 × 1200
- Sujet : La porte de la serre et deux fenêtres sur le toit sont ouvertes.

### guide/connaitre-son-sol-le-test-du-bocal/trois-couches.webp
- Statut : done — generated · Brindilo
- Écran : connaitre-son-sol-le-test-du-bocal / ce-que-c-est
- Taille : 960 × 1200
- Sujet : Sous l’eau du bocal, trois couches se distinguent. Les grains les plus gros sont au fond.

### guide/pickles-de-piments/mise-en-bocal.webp
- Statut : done — CC0 · Nutrition, Food Safety & Health
- Écran : pickles-de-piments / deux-facons
- Taille : 943 × 1200
- Sujet : Un entonnoir à large ouverture repose sur un bocal rempli de morceaux de piments verts et orange.

### guide/fertiliser-en-terreau/engrais-dans-arrosoir.webp
- Statut : done — generated · Brindilo
- Écran : fertiliser-en-terreau / ensuite
- Taille : 960 × 1200
- Sujet : Une jardinière gantée verse de l’engrais liquide dans l’eau d’un arrosoir.

### guide/temperature-du-sol/sonde-en-terre.webp
- Statut : done — generated · Brindilo
- Écran : temperature-du-sol / mesure
- Taille : 960 × 1200
- Sujet : La sonde du thermomètre est enfoncée dans la terre près du jeune piment.

## Gestes, comparaisons et stades · 2026-12-14

88 écrans enrichis dans 57 cours, dont 54 sans illustration auparavant. Prompts et crédits au manifeste. [Inventaire et prochaines priorités](docs/content/illustrations-guide-2026-12-14.md).

### guide/connaitre-son-sol-le-test-du-boudin/terre-friable.webp
- Statut : done — generated · Brindilo
- Écran : connaitre-son-sol-le-test-du-boudin / la-boule, sol-sableux / c-est-quoi
- Taille : 960 × 1200
- Sujet : Une petite boule de terre sableuse s’effrite dans la paume.

### guide/connaitre-son-sol-le-test-du-boudin/ruban.webp
- Statut : done — generated · Brindilo
- Écran : connaitre-son-sol-le-test-du-boudin / le-ruban, sol-argileux / c-est-quoi
- Taille : 960 × 1200
- Sujet : La terre humide pressée entre le pouce et l’index forme un ruban plat.

### guide/arroser-en-pleine-terre/recipients.webp
- Statut : done — generated · Brindilo
- Écran : arroser-en-pleine-terre / verifier-les-jets
- Taille : 960 × 1200
- Sujet : Des récipients identiques sont répartis entre les plants sous le jet de l’arroseur.

### guide/arroser-en-pleine-terre/niveaux.webp
- Statut : done — generated · Brindilo
- Écran : arroser-en-pleine-terre / verifier-les-jets
- Taille : 960 × 1200
- Sujet : Le verre du milieu a recueilli plus d’eau que les deux autres.

### guide/un-lombricomposteur-a-la-maison/deposer.webp
- Statut : done — generated · Brindilo
- Écran : un-lombricomposteur-a-la-maison / s-donner
- Taille : 960 × 1200
- Sujet : Des épluchures de carotte et des feuilles de salade reposent dans un creux de la litière.

### guide/sauce-pimentee-simple/epepiner.webp
- Statut : done — generated · Brindilo
- Écran : sauce-pimentee-simple / adulte, utiliser-des-gants / quand
- Taille : 960 × 1200
- Sujet : Une main gantée tient le piment vert ouvert pendant que l’autre retire les graines à la cuillère.

### guide/un-lombricomposteur-a-la-maison/recouvrir.webp
- Statut : done — generated · Brindilo
- Écran : un-lombricomposteur-a-la-maison / s-donner
- Taille : 960 × 1200
- Sujet : Les morceaux de carton recouvrent entièrement les épluchures dans le même bac.

### guide/condiments/harissa.webp
- Statut : done — CC-BY-SA-4.0 · User: (WT-shared) Shoestring at wts wikivoyage
- Écran : condiments / harissa-tunisienne
- Taille : 640 × 480
- Sujet : De la harissa rouge servie avec des olives.

### guide/condiments/sambal.webp
- Statut : done — CC-BY-3.0 · Sakurai Midori
- Écran : condiments / sambal-shito-et-muhammara
- Taille : 1200 × 900
- Sujet : Des piments rouges sont écrasés au pilon dans un mortier en pierre.

### guide/condiments/shito.webp
- Statut : done — CC-BY-SA-4.0 · Kwameghana
- Écran : condiments / sambal-shito-et-muhammara
- Taille : 1200 × 900
- Sujet : Une cuillère dans un bol de shito brun foncé.

### guide/condiments/muhammara.webp
- Statut : done — CC-BY-2.0 · T.Tseng
- Écran : condiments / sambal-shito-et-muhammara
- Taille : 1200 × 900
- Sujet : Un bol de muhammara à la texture granuleuse.

## Semis, mesures et observation · 2026-12-14

80 écrans enrichis dans 51 cours, dont 50 sans illustration auparavant. Prompts et crédits au manifeste.

### guide/choisir-son-support-de-germination/pastilles.webp
- Statut : done — generated · Brindilo
- Écran : choisir-son-support-de-germination / pastilles-et-cubes
- Taille : 960 × 1200
- Sujet : À gauche, une pastille sèche et plate. À droite, une pastille gonflée d’eau dans son filet.

### guide/laine-de-roche-et-cubes/deux-cubes.webp
- Statut : done — generated · Brindilo
- Écran : choisir-son-support-de-germination / laine-de-roche, laine-de-roche-et-cubes / ce-que-c-est
- Taille : 960 × 1200
- Sujet : Deux cubes de laine de roche. Une plantule sort du trou central du cube de droite.

### guide/mesurer-le-ppfd-avec-son-telephone/telephone-a-hauteur.webp
- Statut : done — generated · Brindilo
- Écran : mesurer-le-ppfd-avec-son-telephone / si-tu-mesures
- Taille : 960 × 1200
- Sujet : Le téléphone est tenu à plat au niveau des feuilles, écran tourné vers la lampe.

### guide/calibrer-un-ec-metre/etalon.webp
- Statut : done — generated · Brindilo
- Écran : calibrer-un-ec-metre / gestes, ec-metre-choisir / regler, comprendre-l-ec / ce-que-c-est
- Taille : 960 × 1200
- Sujet : Une main gantée plonge le bout du conductimètre dans un verre de solution étalon.

### guide/calibrer-un-ec-metre/rincer.webp
- Statut : done — generated · Brindilo
- Écran : calibrer-un-ec-metre / gestes, entretenir-ses-sondes / apres-mesure, ec-metre-choisir / entretien
- Taille : 960 × 1200
- Sujet : Un filet d’eau rince la sonde au-dessus d’une coupelle.

### guide/photographier-ses-plantes/plant-entier.webp
- Statut : done — generated · Brindilo
- Écran : photographier-ses-plantes / plusieurs-vues, tenir-un-journal-de-culture / photos
- Taille : 1200 × 1200
- Sujet : On voit le pot, les trois piments rouges à gauche et une feuille échancrée à droite.

### guide/le-kit-de-depart/godets.webp
- Statut : done — generated · Brindilo
- Écran : choisir-son-support-de-germination / terreau-de-semis, le-kit-de-depart / godets-terreau-eau, graines-qui-pourrissent / prochains-semis, moisissure-sur-les-graines / prochains-semis
- Taille : 960 × 1200
- Sujet : Des graines, du terreau, un brumisateur et trois godets, dont un couché pour montrer les trous du fond.

### guide/photographier-ses-plantes/detail-feuille.webp
- Statut : done — generated · Brindilo
- Écran : photographier-ses-plantes / plusieurs-vues
- Taille : 1200 × 1200
- Sujet : Le gros plan montre une encoche en V sur le bord droit de la feuille.

### guide/balance-de-precision/recipient.webp
- Statut : done — generated · Brindilo
- Écran : balance-de-precision / peser-proprement
- Taille : 960 × 1200
- Sujet : Une main gantée verse des granulés dans un récipient posé sur la balance.

### guide/thermo-hygrometre/air.webp
- Statut : done — generated · Brindilo
- Écran : thermo-hygrometre / l-air-et-le-terreau
- Taille : 960 × 1200
- Sujet : Un thermo-hygromètre fixé sur un piquet est placé à hauteur du feuillage.

### guide/temperature-de-germination/sonde-godet.webp
- Statut : done — generated · Brindilo
- Écran : thermo-hygrometre / l-air-et-le-terreau, tapis-chauffant / quelle-chaleur, germination-trop-lente / terreau-frais, temperature-de-germination / mesurer
- Taille : 960 × 1200
- Sujet : La sonde du thermomètre est enfoncée dans le terreau du godet de semis.

### guide/ventilateur-oscillant/pres-des-plants.webp
- Statut : done — generated · Brindilo
- Écran : ventilateur-oscillant / a-quoi-il-sert
- Taille : 960 × 1200
- Sujet : Un petit ventilateur est installé sur une étagère à côté des jeunes plants.

### guide/etiqueter-ses-plants/godets-etiquetes.webp
- Statut : done — generated · Brindilo
- Écran : etiqueter-ses-plants / pourquoi
- Taille : 960 × 1200
- Sujet : Chaque godet a son étiquette. Un crayon et une étiquette de rechange sont posés près du plateau.

### guide/aleurodes-mouches-blanches/adulte.webp
- Statut : done — CC-BY-SA-4.0 · Tashkoskim
- Écran : aleurodes-mouches-blanches / ce-que-tu-vois
- Taille : 1200 × 800
- Sujet : Un aleurode adulte vu de près sur une feuille verte, avec deux ailes blanches.

### guide/aleurodes-mouches-blanches/larve.webp
- Statut : done — CC-BY-SA-4.0 · Tashkoskip
- Écran : aleurodes-mouches-blanches / ce-que-tu-vois
- Taille : 1200 × 900
- Sujet : Une larve d’aleurode repérée sur la feuille, puis observée au microscope à plusieurs grossissements.

### guide/choisir-son-support-de-germination/plaque-coco.webp
- Statut : done — CC-BY-SA-4.0 · Suyash Dwivedi
- Écran : choisir-son-support-de-germination / fibre-de-coco
- Taille : 900 × 1200
- Sujet : Les alvéoles d’une plaque de semis sont remplies de fibre de coco brune.

## Ravageurs, auxiliaires et pollinisation · 2026-12-14

33 écrans enrichis dans 23 cours, dont 15 sans illustration auparavant. Crédits et licences au manifeste.

### guide/chenilles/dejection-fraiche.webp
- Statut : done — CC-BY-2.0 · Katja Schulz
- Écran : chenilles / chercher
- Taille : 1200 × 900
- Sujet : Une déjection de chenille vert sombre et brillante, vue de très près sur un fond brun.

### guide/chenilles/dejection-seche.webp
- Statut : done — CC-BY-2.0 · Katja Schulz
- Écran : chenilles / chercher
- Taille : 1200 × 900
- Sujet : Gros plan d’une déjection sèche de chenille, brune et striée, sur une feuille verte.

### guide/mineuses/asclepiade.webp
- Statut : done — CC-BY-SA-4.0 · Beatriz Moisset
- Écran : mineuses / la-bete
- Taille : 1200 × 900
- Sujet : Plusieurs galeries pâles et sinueuses de Liriomyza asclepiadis sur une feuille d’asclépiade.

### guide/mineuses/larve.webp
- Statut : done — CC-BY-SA-4.0 · Beatriz Moisset
- Écran : mineuses / la-bete
- Taille : 1107 × 1001
- Sujet : Larve jaune translucide de Liriomyza asclepiadis sur une feuille d’asclépiade, en très gros plan.

### guide/sphinx-et-grosses-chenilles/repas.webp
- Statut : done — CC-BY-SA-4.0 · Adam Bishop
- Écran : sphinx-et-grosses-chenilles / ce-qu-elle-mange
- Taille : 900 × 1200
- Sujet : Une grande chenille verte de sphinx du tabac mange le feuillage d’un piment. Une tige dénudée passe devant elle.

### guide/biodiversite-et-auxiliaires-au-jardin/fourmis.webp
- Statut : done — CC-BY-SA-3.0 · Mlogic
- Écran : biodiversite-et-auxiliaires-au-jardin / fourmis-et-miellat, auxiliaires-coccinelles-chrysopes / les-garder
- Taille : 800 × 1200
- Sujet : Des fourmis noires circulent parmi les pucerons serrés le long d’une tige.

### guide/biodiversite-et-auxiliaires-au-jardin/larve-syrphe.webp
- Statut : done — CC-BY-SA-4.0 · Beatriz Moisset
- Écran : biodiversite-et-auxiliaires-au-jardin / syrphes-sur-fleurs-et-pucerons, pucerons / allies
- Taille : 1200 × 900
- Sujet : Gros plan d’une larve de syrphe américain, Eupeodes americanus, qui mange un puceron jaune sur une feuille.

### guide/biodiversite-et-auxiliaires-au-jardin/syrphe.webp
- Statut : done — CC-BY-SA-3.0 · ArtMechanic
- Écran : biodiversite-et-auxiliaires-au-jardin / syrphes-sur-fleurs-et-pucerons
- Taille : 750 × 575
- Sujet : Un syrphe ceinturé adulte, Episyrphus balteatus, posé sur une fleur orange, ailes écartées.

### guide/auxiliaires-coccinelles-chrysopes/oeufs-coccinelle.webp
- Statut : done — CC-BY-SA-2.0 · Gilles San Martin
- Écran : auxiliaires-coccinelles-chrysopes / oeufs-et-cocons
- Taille : 1200 × 803
- Sujet : Gros plan d’un groupe d’œufs jaune orangé de coccinelle à sept points, dressés côte à côte.

### guide/auxiliaires-coccinelles-chrysopes/oeufs-chrysope.webp
- Statut : done — CC-BY-SA-4.0 · Antonios Tsolis
- Écran : auxiliaires-coccinelles-chrysopes / oeufs-et-cocons
- Taille : 1200 × 900
- Sujet : De petits œufs blancs de chrysope pendent sous une feuille étroite, chacun au bout d’un fil fin.

### guide/limaces-et-escargots/escargot.webp
- Statut : done — CC-BY-4.0 · Holger Krisp
- Écran : limaces-et-escargots / la-bete
- Taille : 960 × 640
- Sujet : Un escargot petit-gris de profil, avec une coquille brune en spirale et des tentacules déployés.

## Récolte, conservation et cuisine · 2026-12-15

67 écrans enrichis dans 38 cours, dont 33 sans illustration auparavant. Crédits et licences au manifeste.

### guide/deshydrateur/anneaux.webp
- Statut : done — generated · Brindilo
- Écran : deshydrateur / plateaux, que-faire-de-ma-recolte-vue-d-ensemble / du-temps-seche
- Taille : 960 × 1200
- Sujet : Des anneaux de piment rouge espacés en une seule couche sur le plateau grillagé du déshydrateur.

### guide/congeler-des-piments/chasser-l-air.webp
- Statut : done — generated · Brindilo
- Écran : congeler-des-piments / sans-air, conserver-des-piments-frais / plus-longtemps, pate-et-puree-de-piment / congeler
- Taille : 960 × 1200
- Sujet : Une main gantée presse le sachet autour des piments rouges équeutés pour en chasser l’air.

### guide/stocker-les-piments-seches/bocal.webp
- Statut : done — generated · Brindilo
- Écran : stocker-les-piments-seches / bocal, conserver-des-piments-frais / plus-longtemps, que-faire-de-ma-recolte-vue-d-ensemble / du-temps-seche
- Taille : 960 × 1200
- Sujet : Des piments secs entiers dans un bocal en verre fermé. Trois fruits ridés reposent devant.

### guide/conserver-des-piments-frais/sac-perfore.webp
- Statut : done — generated · Brindilo
- Écran : conserver-des-piments-frais / frigo, apres-la-recolte-refroidir-et-stocker / sac, que-faire-de-ma-recolte-vue-d-ensemble / quelques-fruits-frais
- Taille : 960 × 1200
- Sujet : Des piments frais dans un sac transparent percé de petits trous, dans le bac du réfrigérateur.

### guide/fumer-des-piments-chipotle/chipotle.webp
- Statut : done — CC-BY-SA-3.0 · Diógenes el Filósofo
- Écran : fumer-des-piments-chipotle / quoi
- Taille : 960 × 720
- Sujet : Piments chipotles brun foncé, plissés après le fumage et le séchage.

### guide/fumer-des-piments-chipotle/jalapenos.webp
- Statut : done — CC-BY-2.0 · jeffreyw
- Écran : fumer-des-piments-chipotle / quoi
- Taille : 1200 × 795
- Sujet : Des jalapeños mûrs à la peau rouge et brillante dans une assiette.

### guide/piments-doux-a-secher-et-a-moudre-paprika-nora-ancho-senise-espelette/poblano.webp
- Statut : done — CC-BY-2.0 · stef yau
- Écran : piments-doux-a-secher-et-a-moudre-paprika-nora-ancho-senise-espelette / mexique
- Taille : 960 × 720
- Sujet : Un piment poblano vert, large aux épaules, encore sur le plant.

### guide/piments-doux-a-secher-et-a-moudre-paprika-nora-ancho-senise-espelette/ancho.webp
- Statut : done — CC-BY-SA-3.0 · Diógenes el Filósofo
- Écran : piments-doux-a-secher-et-a-moudre-paprika-nora-ancho-senise-espelette / mexique
- Taille : 1200 × 900
- Sujet : Des piments ancho séchés aux larges fruits fripés, presque noirs.

### guide/sauce-sweet-chili/coupelle.webp
- Statut : done — CC-BY-SA-4.0 · Susan Slater
- Écran : sauce-sweet-chili / quoi
- Taille : 1200 × 658
- Sujet : Sauce thaïlandaise sweet chili orangée et translucide dans une coupelle avec une cuillère.

### guide/sauce-vinaigree/pikliz.webp
- Statut : done — CC-BY-SA-4.0 · LittleT889
- Écran : sauce-vinaigree / pikliz-a-table
- Taille : 1200 × 1172
- Sujet : Gros plan d’un bol de pikliz haïtien, avec de fines lanières de légumes.

### guide/piments-a-frire-padron-shishito-friggitello-fushimi/padron.webp
- Statut : done — CC-BY-2.0 · Furya
- Écran : piments-a-frire-padron-shishito-friggitello-fushimi / cuisson, que-faire-des-fruits-verts-en-fin-de-saison / manger-verts
- Taille : 1200 × 747
- Sujet : Piments de Padrón verts frits, avec des cloques sur la peau et quelques grains de sel.

### guide/faire-des-flocons/mouture.webp
- Statut : done — CC-BY-SA-4.0 · Takeaway
- Écran : faire-des-flocons / quoi, cuisson-et-piquant / piquant-apres-sechage-ou-fermentation
- Taille : 1200 × 901
- Sujet : Un bol de flocons de piment rouge où l’on distingue des fragments de peau et des graines.

### guide/faire-de-la-poudre/mouture.webp
- Statut : done — CC-BY-SA-3.0 · Badagnani at English Wikipedia
- Écran : faire-des-flocons / quoi, faire-de-la-poudre / poussiere, sel-pimente / quoi, manipuler-de-la-poudre-de-piment / irrite
- Taille : 1200 × 900
- Sujet : Petit tas de poudre fine obtenue en broyant des piments rouges séchés.

### guide/sel-pimente/cristaux.webp
- Statut : done — CC-BY-SA-3.0 · Edal Anton Lefterov
- Écran : sel-pimente / quoi
- Taille : 960 × 640
- Sujet : Cristaux blancs de sel de table vus à la loupe sur un fond sombre.

### guide/capsaicine/gants.webp
- Statut : done — generated · Brindilo
- Écran : capsaicine / gants, piments-forts-et-enfants / gants, que-faire-en-cas-de-contact-avec-les-yeux / eviter, une-graine-de-superhot-pique-deja / les-gants
- Taille : 960 × 1200
- Sujet : Deux mains gantées tiennent un petit piment orange devant un évier et un distributeur de savon.

### guide/deguster-et-noter-un-piment/couleurs.webp
- Statut : done — generated · Brindilo
- Écran : deguster-et-noter-un-piment / regarder-sentir, le-piquant-n-est-pas-tout / couleur, selectionner-un-caractere / voir-ou-mesurer
- Taille : 960 × 1200
- Sujet : Cinq piments de formes différentes, rouges, jaune, orange et brun, vus du dessus.

### guide/conserver-des-piments-frais/intact.webp
- Statut : done — generated · Brindilo
- Écran : conserver-des-piments-frais / trier
- Taille : 960 × 1200
- Sujet : Un poivron rouge à la peau lisse et intacte sur le plant.

### guide/pate-et-puree-de-piment/pate.webp
- Statut : done — generated · Brindilo
- Écran : pate-et-puree-de-piment / peu-acide
- Taille : 960 × 1200
- Sujet : Une pâte rouge épaisse avec des fragments de peau et des graines de piment dans un bol.

## Installations, greffe et observation · 2026-12-15

### guide/chassis-froid/ferme.webp
- Statut : done — generated · Brindilo
- Écran : chassis-froid / aerer
- Taille : 1200 × 900
- Sujet : Le couvercle vitré du châssis vert repose sur le bord de la caisse.

### guide/chassis-froid/entrouvert.webp
- Statut : done — public-domain · Moormand
- Écran : chassis-froid / c-est-quoi, chassis-froid / aerer, reussir-le-piment-en-climat-frais-les-regles-d-or / un-abri, cultiver-en-moyenne-montagne-massif-central-vosges-jura-prealpes / un-abri
- Taille : 640 × 480
- Sujet : Une cale maintient le couvercle vitré entrouvert au-dessus des jeunes plants.

### guide/minuterie-et-programmateur/prise-minuterie.webp
- Statut : done — CC-BY-SA-4.0 · VSchagow · photo recadrée
- Écran : minuterie-et-programmateur / le-premier-soir, duree-d-eclairage / la-minuterie
- Taille : 1123 × 1200
- Sujet : Une minuterie mécanique avec une prise et, en dessous, un cadran à segments jaunes.

### guide/minuterie-et-programmateur/segments.webp
- Statut : done — CC-BY-SA-4.0 · VSchagow · photo recadrée
- Écran : minuterie-et-programmateur / le-premier-soir
- Taille : 1152 × 1200
- Sujet : Gros plan du cadran gradué et de la couronne de segments jaunes.

### guide/greffe-par-epissure-le-protocole-et-la-chambre-de-cicatrisation/deux-biseaux.webp
- Statut : done — generated · Brindilo
- Écran : greffe-par-epissure-le-protocole-et-la-chambre-de-cicatrisation / la-coupe
- Taille : 960 × 1200
- Sujet : Deux tiges de piment de même diamètre présentent des coupes obliques qui se rejoignent bout à bout.

### guide/greffe-par-epissure-le-protocole-et-la-chambre-de-cicatrisation/jonction.webp
- Statut : done — generated · Brindilo
- Écran : greffe-par-epissure-le-protocole-et-la-chambre-de-cicatrisation / joindre
- Taille : 960 × 1200
- Sujet : Une petite pince transparente maintient les deux tiges de piment bout à bout. La jonction oblique est visible.

### guide/greffe-par-epissure-le-protocole-et-la-chambre-de-cicatrisation/poser-le-clip.webp
- Statut : done — CC-BY-SA-3.0 · Caryrivard · photo recadrée
- Écran : greffe-par-epissure-le-protocole-et-la-chambre-de-cicatrisation / joindre
- Taille : 500 × 737
- Sujet : Des mains gantées placent le greffon de tomate dans le clip transparent déjà monté sur le porte-greffe.

### guide/conserver-des-piments-frais/peau-tendue.webp
- Statut : done — generated · Brindilo
- Écran : conserver-des-piments-frais / chaleur
- Taille : 960 × 1200
- Sujet : Un poivron rouge à la peau tendue et brillante.

### guide/conserver-des-piments-frais/fruit-fletri.webp
- Statut : done — generated · Brindilo
- Écran : conserver-des-piments-frais / chaleur
- Taille : 960 × 1200
- Sujet : Le même poivron devenu mat et ridé après avoir perdu de l’eau.

### guide/nettoyer-un-systeme/coude-avec-depot.webp
- Statut : done — generated · Brindilo
- Écran : nettoyer-un-systeme / rincer
- Taille : 960 × 1200
- Sujet : Un dépôt blanc et poudreux adhère à la paroi interne d’un raccord coudé.

### guide/nettoyer-un-systeme/coude-rince.webp
- Statut : done — generated · Brindilo
- Écran : nettoyer-un-systeme / rincer
- Taille : 960 × 1200
- Sujet : La paroi du même raccord après le nettoyage est lisse et grise.

### guide/photographier-ses-plantes/feuille-et-piece.webp
- Statut : done — generated · Brindilo
- Écran : photographier-ses-plantes / echelle
- Taille : 1200 × 1200
- Sujet : Une pièce de monnaie placée à côté d’une feuille de piment donne l’échelle de l’encoche.

### guide/hydroponie-dans-une-bouteille-recyclee/bouteille-a-meche.webp
- Statut : done — generated · Brindilo
- Écran : hydroponie-dans-une-bouteille-recyclee / le-principe
- Taille : 960 × 1200
- Sujet : Le haut retourné de la bouteille contient le plant et la fibre de coco. La mèche descend dans la réserve, sous le goulot.

### guide/sacs-de-coco-et-laine-de-roche-en-serre-la-fertigation-a-grande-echelle/rang-et-goutteurs.webp
- Statut : done — generated · Brindilo
- Écran : sacs-de-coco-et-laine-de-roche-en-serre-la-fertigation-a-grande-echelle / un-sac-par-plante, comment-on-cultive-le-piment-en-serre-industrielle / sur-une-plaque
- Taille : 960 × 1200
- Sujet : En serre, des plants de poivron poussent sur des sacs de culture blancs. Au premier plan, un goutteur noir rejoint le pied du plant.

### guide/mineuses/larve-dans-galerie.webp
- Statut : done — CC-BY-4.0 · giantcicada
- Écran : mineuses / regarder
- Taille : 1200 × 1199
- Sujet : Vue très agrandie de la larve d’Aulagromyza cornigera dans une galerie claire de feuille de chèvrefeuille.

### guide/limaces-et-escargots/traces-argentees.webp
- Statut : done — CC0 · Jidanni
- Écran : limaces-et-escargots / verifier
- Taille : 1200 × 900
- Sujet : Des traînées argentées de limaces et d’escargots se détachent sur un mur gris en lumière rasante.

## Derniers cours sans visuel · 2026-12-15

181 écrans illustrés dans les 156 cours qui n’avaient encore aucun visuel. Le lot ajoute 36 visuels, dont 13 sous licence libre et 23 générés.

### guide/lasagne-de-jardin/couches-sur-carton.webp
- Statut : done — generated · Brindilo
- Écran : lasagne-de-jardin / s-couches
- Taille : 960 × 1200
- Sujet : En coupe, des couches de matières vertes et de feuilles mortes se superposent au-dessus du carton brun.

### guide/fiches-produit-et-dosages-plagron-cocos-a-b/deux-flacons.webp
- Statut : done — generated · Brindilo
- Écran : fiches-produit-et-dosages-plagron-cocos-a-b / deux-flacons
- Taille : 960 × 1200
- Sujet : Deux flacons génériques fermés représentent les deux parties de l’engrais, à côté d’un pot de coco.

### guide/chop-and-drop/trefle-en-paillis.webp
- Statut : done — generated · Brindilo
- Écran : couverts-vegetaux / s-couper, le-calendrier-d-un-sol-vivant-top-dressing-chop-and-drop-reamendement-analyse / s-couvert, rapport-carbone-azote / n-surface, chop-and-drop / s-geste
- Taille : 960 × 1200
- Sujet : Une main gantée laisse tomber du trèfle coupé sur la terre, près du couvert encore en place.

### guide/lst-plier-plutot-que-couper/tige-penchee.webp
- Statut : done — generated · Brindilo
- Écran : conduire-un-piment-sous-led / plier, lst-plier-plutot-que-couper / c-est-quoi, supercropping / si-tu-veux-essayer
- Taille : 960 × 1200
- Sujet : Un lien souple maintient la tige courbée d’un piment près du bord de son pot.

### guide/ec-en-hydroponie/mesurer-la-solution.webp
- Statut : done — generated · Brindilo
- Écran : ms-cm-ppm-500-ppm-700-les-unites-de-l-ec / meme-liquide, ec-en-hydroponie / un-repere
- Taille : 960 × 1200
- Sujet : Une main gantée plonge la sonde d’un conductimètre dans un verre de solution prélevée près du bac.

### guide/concevoir-une-alimentation-par-meches-sous-une-etagere-basse/reservoir-plat.webp
- Statut : done — generated · Brindilo
- Écran : concevoir-une-alimentation-par-meches-sous-une-etagere-basse / reservoir-plat
- Taille : 960 × 1200
- Sujet : Un piment sous une réglette repose sur un réservoir plat, en coupe au niveau de la mèche et du trop-plein.

### guide/temperature-de-l-eau/sonde-dans-le-pichet.webp
- Statut : done — generated · Brindilo
- Écran : temperature-de-l-eau / la-question
- Taille : 960 × 1200
- Sujet : Une sonde de thermomètre trempe dans l’eau du pichet d’arrosage.

### guide/consommation-electrique-d-une-culture/wattmetre.webp
- Statut : done — generated · Brindilo
- Écran : combien-ca-coute-de-cultiver-un-piment / watts-et-lumiere, consommation-electrique-d-une-culture / la-formule, lire-la-fiche-technique-d-une-lampe / watts-du-mur
- Taille : 960 × 1200
- Sujet : Le cordon d’une lampe se branche sur un wattmètre placé entre la fiche et la prise murale.

### guide/cultiver-directement-dans-le-sac-de-terreau/sac-couche.webp
- Statut : done — generated · Brindilo
- Écran : cultiver-directement-dans-le-sac-de-terreau / l-idee
- Taille : 960 × 1200
- Sujet : Un jeune piment pousse dans une ouverture sur le dessus d’un sac de terreau couché.

### guide/serre-non-chauffee/thermometre-au-matin.webp
- Statut : done — generated · Brindilo
- Écran : serre-non-chauffee / la-nuit
- Taille : 960 × 1200
- Sujet : Un thermomètre pend près d’un piment en pot, derrière la vitre embuée d’une serre.

### guide/coco-trop-seche/fibres-seches.webp
- Statut : done — generated · Brindilo
- Écran : coco-trop-seche / ce-que-tu-vois, frequence-d-arrosage-en-coco / pour-ton-pot
- Taille : 960 × 1200
- Sujet : Gros plan sur la fibre de coco sèche et claire autour d’un piment.

### guide/feuilles-qui-tombent/feuilles-detachees.webp
- Statut : done — generated · Brindilo
- Écran : feuilles-qui-tombent / ce-que-tu-vois
- Taille : 960 × 1200
- Sujet : Une feuille verte et deux feuilles jaunes détachées reposent sur le terreau, au pied du piment.

### guide/balcon-peu-ensoleille/coin-lumineux.webp
- Statut : done — generated · Brindilo
- Écran : balcon-peu-ensoleille / le-bon-coin
- Taille : 960 × 1200
- Sujet : Un piment en pot profite de la zone éclairée au bord d’un balcon couvert.

### guide/fertilite-du-sol/prelever-un-echantillon.webp
- Statut : done — generated · Brindilo
- Écran : fertilite-du-sol / prelever
- Taille : 960 × 1200
- Sujet : Une personne gantée recueille une pelletée de terre du potager dans un seau.

### guide/rouge-lointain-et-etirement/sous-le-feuillage.webp
- Statut : done — generated · Brindilo
- Écran : rouge-lointain-et-etirement / l-ombre
- Taille : 960 × 1200
- Sujet : Sous le feuillage d’un voisin, un piment présente des étages de feuilles plus espacés que le plant éclairé.

### guide/chlore-et-chloramine/eau-du-robinet.webp
- Statut : done — generated · Brindilo
- Écran : chlore-et-chloramine / sur-les-plantes
- Taille : 960 × 1200
- Sujet : Un robinet remplit une carafe de verre d’eau claire.

### guide/ppf-et-efficacite-d-une-lampe-mol-j/diodes-et-reglette.webp
- Statut : done — generated · Brindilo
- Écran : led-blanche-led-horticole-hps-les-differences / led-blanche-ou-horticole, ppf-et-efficacite-d-une-lampe-mol-j / la-puce
- Taille : 960 × 1200
- Sujet : De petites diodes jaunes sont alignées sur le circuit d’une réglette à LED éteinte.

### guide/cultiver-avec-un-enfant/deposer-une-graine.webp
- Statut : done — generated · Brindilo
- Écran : cultiver-avec-un-enfant / un-role
- Taille : 960 × 1200
- Sujet : Des mains d’adulte déposent une graine de piment dans un godet.

### guide/cultiver-avec-un-enfant/laver-les-mains.webp
- Statut : done — generated · Brindilo
- Écran : cultiver-avec-un-enfant / les-mains
- Taille : 960 × 1200
- Sujet : Des mains sont savonnées au-dessus d’un évier.

### guide/ramasser-ses-amendements-dehors-sans-ramener-de-parasites/gants-et-feuilles.webp
- Statut : done — generated · Brindilo
- Écran : ramasser-ses-amendements-dehors-sans-ramener-de-parasites / s-adulte
- Taille : 960 × 1200
- Sujet : Des gants de jardin protègent les mains qui ramassent des feuilles mortes.

### guide/le-defi-du-piment-pourquoi-on-dit-non/un-adulte-appelle.webp
- Statut : done — generated · Brindilo
- Écran : le-defi-du-piment-pourquoi-on-dit-non / si-ca-va-mal
- Taille : 960 × 1200
- Sujet : Une personne adulte tient un téléphone contre son oreille.

### guide/sol-vivant-premium-kits-melanges-et-ce-qu-ils-apportent-vraiment/melange-en-sac.webp
- Statut : done — generated · Brindilo
- Écran : acheter-ses-amendements-terralba-jardinerie-grow-shop-tout-fait / s-kit, sol-vivant-premium-kits-melanges-et-ce-qu-ils-apportent-vraiment / s-contenu
- Taille : 960 × 1200
- Sujet : Un petit sac ouvert contient un mélange générique d’amendements, en poudre et en granulés.

### guide/desinfecter-les-graines/mesurer-l-eau.webp
- Statut : done — generated · Brindilo
- Écran : desinfecter-les-graines / eau-chaude
- Taille : 960 × 1200
- Sujet : Une sonde mesure la température de l’eau. Les graines sont encore à part dans une coupelle.

### guide/les-zones-de-culture-du-piment-dans-le-monde-quatorze-climats/carte-climatique-mondiale.webp
- Statut : done — CC-BY-4.0 · H. E. Beck, T. R. McVicar, N. Vergopolan, B. Alexis, N. J. Lutsko, A. Dufour, Z. Zeng, X. Jian, A. I. J. M. van Dijk, D. G. Miralles
- Écran : les-zones-de-culture-du-piment-dans-le-monde-quatorze-climats / hemisphere-sud
- Taille : 1200 × 795
- Sujet : Carte mondiale des climats de Köppen-Geiger sur la période 1991–2020. Elle montre les deux hémisphères.

### guide/eau-douce-eau-dure/tartre-au-fond.webp
- Statut : done — public-domain · Julo
- Écran : alcalinite / effet-chaux, eau-douce-eau-dure / le-calcaire, eau-du-robinet / calcaire
- Taille : 1200 × 900
- Sujet : Des plaques claires de tartre se détachent sur le fond sombre d’une bouilloire.

### guide/keyhole-garden/allee-et-panier.webp
- Statut : done — CC-BY-SA-4.0 · Popolon
- Écran : keyhole-garden / s-forme
- Taille : 1200 × 675
- Sujet : Au jardin du parc de Bercy, une ouverture dans le lit surélevé mène à la tour centrale de compostage.

### guide/comment-mesure-t-on-le-piquant/chromatographe.webp
- Statut : done — public-domain · Kjaergaard
- Écran : comment-mesure-t-on-le-piquant / un-appareil, pourquoi-le-chiffre-shu-d-un-superhot-est-toujours-flou / l-hplc
- Taille : 960 × 720
- Sujet : Un appareil de chromatographie liquide à haute performance avec ses pompes, ses tuyaux et ses flacons.

### guide/trichoderma-et-bacteries-utiles/spores-au-microscope.webp
- Statut : done — CC0 · Arpitoon · recadrage signalé
- Écran : trichoderma-et-bacteries-utiles / qui-sont-ils
- Taille : 392 × 391
- Sujet : Vue très agrandie de spores verdâtres regroupées dans le champ du microscope.

### guide/comment-les-racines-absorbent-les-nutriments/poils-de-tomate.webp
- Statut : done — CC-BY-4.0 · G Lens Microscopist, Megan Gerber
- Écran : comment-les-racines-absorbent-les-nutriments / les-poils
- Taille : 1200 × 963
- Sujet : Vue très agrandie d’une jeune racine de tomate, en fluorescence, avec les poils visibles sur le bord.

### guide/led-blanche-led-horticole-hps-les-differences/lampe-sodium.webp
- Statut : done — CC-BY-SA-4.0 · Plantlady223
- Écran : led-blanche-led-horticole-hps-les-differences / hps-chaud
- Taille : 960 × 720
- Sujet : Une lampe horticole au sodium haute pression allumée dans son réflecteur émet une lumière jaune orangé.

### guide/les-bacteries-du-sol/bacille-au-microscope.webp
- Statut : done — CC0 · Peter Highton
- Écran : les-bacteries-du-sol / petites-cellules
- Taille : 900 × 1200
- Sujet : Vue très agrandie d’une coupe d’une cellule de Bacillus subtilis en forme de bâtonnet.

### guide/plantes-amendantes/touffe-d-orties.webp
- Statut : done — CC-BY-SA-2.0 · Andrew Dunn
- Écran : plantes-amendantes / s-ortie, sol-vivant-a-petit-budget-luzerne-ortie-vers-et-paillage / s-ortie
- Taille : 1024 × 768
- Sujet : Une touffe d’orties aux feuilles vertes nettement dentées.

### guide/plantes-compagnes/rameaux-de-romarin.webp
- Statut : done — CC-BY-SA-2.0 · Ole Husby
- Écran : plantes-compagnes / le-romarin
- Taille : 960 × 720
- Sujet : Les rameaux verts d’un romarin portent des feuilles étroites en forme d’aiguilles.

### guide/sol-calcaire/profil-sur-craie.webp
- Statut : done — CC-BY-SA-2.0 · Nigel Chadwick
- Écran : sol-calcaire / c-est-quoi
- Taille : 330 × 222
- Sujet : Une coupe de terrain montre la couche sombre du sol au-dessus de la craie claire.

### guide/sauce-fermentee/sauce-en-bouteille.webp
- Statut : done — CC-BY-SA-2.0 · Veganbaking.net
- Écran : sauce-fermentee / quoi
- Taille : 800 × 1200
- Sujet : Une bouteille de sauce pimentée fermentée, à côté d’une soucoupe où l’on voit la sauce rouge.

### guide/lire-une-etiquette-d-engrais/trois-nombres-npk.webp
- Statut : done — CC-BY-SA-4.0 · Suyash Dwivedi · recadrage signalé
- Écran : comprendre-npk / trois-nombres, lire-une-etiquette-d-engrais / trois-chiffres
- Taille : 544 × 289
- Sujet : Le détail d’un emballage montre N, P et K, suivis du même nombre pour les trois.

## Comparatifs et seconds repères des cours longs · 2026-12-16

### guide/mineuses/feuille-vue-du-dessus.webp
- Statut : done — CC-BY-4.0 · giantcicada
- Écran : mineuses / regarder
- Taille : 1024 × 1024
- Sujet : La face supérieure d’une feuille de chèvrefeuille montre une galerie claire qui longe son bord puis s’élargit.

### guide/mineuses/feuille-vue-du-dessous.webp
- Statut : done — CC-BY-4.0 · giantcicada
- Écran : mineuses / regarder
- Taille : 1024 × 1024
- Sujet : La même feuille de chèvrefeuille vue du dessous. La galerie se devine sur le bord gauche.

### guide/limaces-et-escargots/mur-sans-trace.webp
- Statut : done — CC0 · Jidanni · recadrage signalé
- Écran : limaces-et-escargots / verifier
- Taille : 707 × 708
- Sujet : Un cadrage du même mur gris, sans traînée visible.

### guide/limaces-et-escargots/mur-avec-trainees.webp
- Statut : done — CC0 · Jidanni · recadrage signalé
- Écran : limaces-et-escargots / verifier
- Taille : 707 × 707
- Sujet : Des traînées argentées de limaces et d’escargots se croisent sur le mur gris.

### guide/reconnaitre-une-maladie/plant-atteint.webp
- Statut : done — CC-BY-SA-4.0 · Dr. Gerhard Bedlan
- Écran : reconnaitre-une-maladie / pas-sur
- Taille : 900 × 1200
- Sujet : Un cadrage large du poivron montre des fruits jaunes et plusieurs feuilles à taches brunes.

### guide/reconnaitre-une-maladie/dessus-tache.webp
- Statut : done — CC-BY-SA-4.0 · Dr. Gerhard Bedlan
- Écran : reconnaitre-une-maladie / pas-sur
- Taille : 1200 × 900
- Sujet : Le dessus d’une feuille de poivron présente des taches vert clair, parfois légèrement brunes.

### guide/reconnaitre-une-maladie/duvet-sous-la-feuille.webp
- Statut : done — CC-BY-SA-4.0 · Dr. Gerhard Bedlan
- Écran : reconnaitre-une-maladie / pas-sur, maladies-bacteriennes / regarde-les-taches
- Taille : 1200 × 900
- Sujet : Sous une feuille de poivron, des taches couvertes d’un duvet brun longent les nervures.

### guide/sauce-pimentee-simple/bocal-ouvert.webp
- Statut : done — generated · Brindilo
- Écran : sauce-pimentee-simple / remplir
- Taille : 960 × 1200
- Sujet : Un bocal de conserve ouvert, rempli de sauce rouge jusqu’un peu sous son bord supérieur.

### guide/sauce-pimentee-simple/mesurer-le-vide.webp
- Statut : done — generated · Brindilo
- Écran : sauce-pimentee-simple / remplir
- Taille : 960 × 960
- Sujet : Coupe du haut d’un bocal. Une double flèche va du bord supérieur à la surface de la sauce, soit 6,35 mm dans la recette testée.

### guide/qui-vit-dans-le-sol/reseau-alimentaire.webp
- Statut : done — generated · Brindilo
- Écran : qui-vit-dans-le-sol / qui-mange-qui
- Taille : 960 × 840
- Sujet : Les flèches vont de la feuille morte aux bactéries et champignons, des bactéries aux protozoaires et nématodes, des champignons à certains nématodes puis des protozoaires et nématodes à de petits prédateurs.

### guide/piments-forts-et-animaux/bocaux-en-hauteur.webp
- Statut : done — generated · Brindilo
- Écran : piments-forts-et-animaux / hors-de-portee
- Taille : 960 × 1200
- Sujet : Un bocal de piments séchés fermé est rangé dans un placard mural, au-dessus du plan de travail.

### guide/vpd/thermometre-infrarouge.webp
- Statut : done — generated · Brindilo
- Écran : vpd / deux-mesures-pres-des-feuilles
- Taille : 960 × 1200
- Sujet : Un adulte vise une feuille de piment avec un thermomètre infrarouge, sans la toucher.

## Portraits relus dans le catalogue · 2026-12-16

### 7-pot-nebru/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un fruit jaune vif de 7 Pot Nebru sur le plant, en tonneau et bosselé.

### ace-f1/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un poivron Ace F1 rouge et lobé, près d’un fruit vert.

### aci-kil/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un piment Aci Kil rouge, très long et étroit, encore attaché au plant.

### aci-sivri/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Deux longs piments rouges Aci Sivri, effilés et ondulés, pendent d’un rameau.

### aji-jobita/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : De petits fruits ronds et orange d’Aji Jobita encore sur le plant.

### aji-rainforest/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Des fruits rouges et trapus d’Aji Rainforest pendent du plant, en forme de cloche.

### aji-white-wax/hero.webp
- Statut : done — CC-BY-2.0 · Maja Dumat from Deutschland (Germany)
- Taille : 800 × 1200
- Sujet : Un fruit crème et allongé d’Aji White Wax pend sur son plant.

### ajvarski/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un fruit rouge foncé d’Ajvarski, long et large à l’épaule, sur le plant.

### alegria-riojana/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un piment Alegría riojana rouge vif et allongé, sur la plante.

### ancho-san-luis/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un fruit rouge d’Ancho San Luis, large à l’épaule et effilé vers la pointe.

### bbg-black-jess/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un fruit BBG Black Jess rouge sombre à zones noir violacé, en petit tonnelet.

### brown-berber/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : De petits fruits bruns et coniques de Brown Berber se dressent sur la plante.

### butterscotch-gs/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un fruit allongé de Butterscotch GS, couleur moutarde et à pointe aiguë.

### caatingae/hero.webp
- Statut : done — CC-BY-4.0 · C. dal Zovo (Associazione PepperFriends) · recadrage de la figure
- Taille : 716 × 568
- Sujet : Une branche de Capsicum caatingae porte des baies vertes encore jeunes.

### cabacinha-laranja/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : De petits piments orange Cabacinha Laranja à silhouette de calebasse.

### cabai-tree/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Des fruits rouges et étroits de Cabai Chilli Tree portés à la verticale.

### cajun-belle/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un mini-poivron Cajun Belle rouge et lobé dans le feuillage.

### capezzoli-di-scimmia/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Grappe de petits fruits orangés de Capezzoli di Scimmia, terminés par une courte pointe.

### capscium-rhomboideum/hero.webp
- Statut : done — CC-BY-4.0 · Gloria E. Barboza · recadrage de la figure
- Taille : 303 × 365
- Sujet : Des baies rondes de Capsicum rhomboideum, rouges à bordeaux, sur de longs pédicelles.

### capsicum-cardenasii/hero.webp
- Statut : done — CC-BY-4.0 · Gloria E. Barboza · recadrage de la figure
- Taille : 605 × 679
- Sujet : Une baie rouge et ronde de Capsicum cardenasii mûrit sur un pédicelle pendant.

### capsicum-flexuosum/hero.webp
- Statut : done — CC-BY-4.0 · Carolina Carrizo García · recadrage de la figure
- Taille : 842 × 431
- Sujet : Un rameau de Capsicum flexuosum porte de petites baies rouges et vertes pendantes.

### capsicum-tovarii/hero.webp
- Statut : done — CC-BY-4.0 · Gloria E. Barboza · recadrage de la figure
- Taille : 414 × 419
- Sujet : Une baie mûre et rouge de Capsicum tovarii, presque ronde, près d’un rameau.

### charleston-hot/hero.webp
- Statut : done — public-domain · Scott Bauer (USDA Agricultural Research Service)
- Taille : 1177 × 1200
- Sujet : Piments Charleston Hot allongés et légèrement courbes, disposés du vert pâle au rouge mûr.

### cornaletto-da-appendere/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Deux piments Cornaletto da Appendere rouges et légèrement courbés, en petite corne.

### cubanelle/hero.webp
- Statut : done — CC-BY-SA-3.0 · Downtowngal
- Taille : 1200 × 938
- Sujet : Une fleur blanche et de jeunes fruits verts de Cubanelle, encore en formation, sur le plant.

### de-agua/hero.webp
- Statut : done — CC-BY-4.0 · Jair Sanjuan-Martínez
- Taille : 353 × 96
- Sujet : Un fruit rouge de chile de Agua, aux épaules larges et à la pointe effilée, sous un fruit vert partiellement visible.

### demon-red/hero.webp
- Statut : done — CC-BY-2.0 · Maja Dumat from Deutschland (Germany)
- Taille : 1200 × 800
- Sujet : Sur le plant de Demon Red, des petits fruits rouges et verts, fins et dressés, entourent des fleurs blanches.

### draky/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un fruit Draky rouge foncé, large près du pédoncule et pointu au bout.

### dundicut/hero.webp
- Statut : done — CC-BY-SA-4.0 · Persium
- Taille : 901 × 1200
- Sujet : Deux fruits rouges en goutte, légendés Dundicut par le photographe, sur un plant cultivé en Iran.

### el-incendio/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : De petits piments El Incendio rouges et allongés se dressent sur la plante.

### eshbaughii/hero.webp
- Statut : done — CC-BY-4.0 · Gloria E. Barboza et Carolina Carrizo García · recadrage de la figure
- Taille : 427 × 467
- Sujet : Des baies mûres rouges de Capsicum eshbaughii portées par des pédicelles dressés.

### faddas-poison-tail/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un fruit rouge ridé de Faddas Poison Tail à la queue longue et recourbée.

### geminifolium/hero.webp
- Statut : done — CC-BY-4.0 · A. Orejuela · recadrage de la figure
- Taille : 245 × 503
- Sujet : Une baie mûre de Capsicum geminifolium au bout d’un long pédicelle.

### giant-marconi-f1/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un long poivron rouge Giant Marconi F1, à la pointe émoussée, encore sur le plant.

### green-trinidad/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un piment Green Trinidad vert olive, à silhouette ovale et légèrement plissée.

### grenada-seasoning/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un fruit de Grenada Seasoning jaune vif et plissé sur le plant.

### guindilla-de-ibarra/hero.webp
- Statut : done — CC-BY-SA-4.0 · Crazypepperfan1
- Taille : 900 × 1200
- Sujet : Un fruit vert, allongé et effilé de Guindilla d’Ibarra encore sur le plant.

### himo-togarashi/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Deux fruits verts très fins de Himo Togarashi pendent entre les feuilles.

### holy-mole/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : De longs fruits bruns de Holy Mole pendent sur la plante.

### king-of-bishops/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un fruit rouge de King of Bishops à pointes arrondies en forme de mitre.

### mad-hatter-f1/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un fruit rouge de Mad Hatter F1 porte un rebord aplati qui évoque un chapeau.

### madre-de-rios/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : De petits fruits rouges de Madre de Rios, en forme de goutte, se dressent sur le plant.

### mako-akokosrade/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Fruits étroits et côtelés de Mako Akokosrade, jaune doré à maturité, sur le plant.

### manganji/hero.webp
- Statut : done — CC-BY-4.0 · RuinDig/Yuki Uchida
- Taille : 1200 × 900
- Sujet : Un piment Manganji vert et brillant, avec son pédoncule.

### mini-chocolate-bell/hero.webp
- Statut : done — CC-BY-3.0 · Léna
- Taille : 1200 × 936
- Sujet : Un Miniature Chocolate Bell vert avant maturité, à lobes arrondis, encore sur le plant.

### mountaineer/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un poivron Mountaineer rouge, large à l’épaule puis effilé, sur son pédoncule.

### numex-halloween/hero.webp
- Statut : done — CC-BY-SA-4.0 · Fiachna
- Taille : 451 × 322
- Sujet : Un plant de NuMex Halloween avec des fruits noirs et orange et des fleurs violettes.

### numex-suave-red/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : piment rouge plissé NuMex Suave Red sur le plant.

### numex-sunrise/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un piment NuMex Sunrise long et jaune vif, à la pointe courbée.

### numex-sunset/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un piment NuMex Sunset orange vif, lisse et effilé.

### orange-blaze-f1/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un poivron Orange Blaze F1 orange vif à lobes arrondis.

### pimienta-palmera/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Deux piments Pimienta Palmera rouges, minces et pendants.

### pockmark/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un fruit de Pockmark de la forme orange, robuste et légèrement arrondi.

### purple-beauty/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un poivron Purple Beauty violet foncé et lobé sur le plant, avec un fruit rouge à l’arrière.

### recurvatum/hero.webp
- Statut : done — CC-BY-4.0 · Gloria E. Barboza · recadrage de la figure
- Taille : 388 × 558
- Sujet : Une baie mûre jaune verdâtre de Capsicum recurvatum pend au bout d’un long pédicelle courbé.

### rocotillo/hero.webp
- Statut : done — CC-BY-2.0 · orchidgalore
- Taille : 1200 × 900
- Sujet : Fruits Rocotillo rouges et orangés, aplatis et à lobes arrondis.

### santa-lucia-yellow-seasoning/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un fruit jaune doré de Santa Lucia Yellow Seasoning, en lanterne à pointe fine.

### sarit-gat/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Des piments Sarit Gat longs, fins et jaune vif, sur la branche.

### schottianum/hero.webp
- Statut : done — CC-BY-4.0 · Gloria E. Barboza et R. Deanna · recadrage de la figure
- Taille : 292 × 411
- Sujet : Une baie mûre de Capsicum schottianum, jaune verdâtre, se détache devant une feuille.

### siling-labuyo/hero.webp
- Statut : done — CC0 · Obsidian Soul
- Taille : 675 × 1200
- Sujet : Des fruits fins de Siling Labuyo sont dressés sur le plant, dont un en train de rougir.

### sugar-rush-stripey/hero.webp
- Statut : done — CC-BY-SA-4.0 · LlewellynTheLast
- Taille : 604 × 1093
- Sujet : Un fruit orange de Sugar Rush Stripey avec des stries rouges.

### sweet-chocolate/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un poivron Sweet Chocolate brun et allongé, encore sur le plant.

### vallero/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Des piments Vallero bruns, longs et effilés, pendent ensemble.

### westlandse-lange-rode/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : De longues gousses rouges et brillantes de Westlandse Lange Rode pendent du plant.

## Deuxième lot de portraits du catalogue · 2026-12-16

### 7-pot-congo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un piment 7 Pot Congo de la forme Chocolate, brun et bosselé, sur pied.

### bellaforma/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un piment Bellaforma rouge, trapu et charnu, encore sur la plante.

### cheongyang/hero.webp
- Statut : done — CC-BY-SA-4.0 · Herbeater
- Taille : 1065 × 1200
- Sujet : Des piments Cheongyang verts, allongés et légèrement courbés, tenus dans une main.

### demre/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un piment rouge Demre, fin et légèrement sinueux, attaché au plant.

### florida-wild-bird/hero.webp
- Statut : done — CC-BY-4.0 · Ben Machado
- Taille : 652 × 472
- Sujet : Petits fruits rouges, orange et verts d’un piment sauvage observé à Coral Gables, en Floride.

### gernika/hero.webp
- Statut : done — CC-BY-SA-4.0 · Gaztarrotz
- Taille : 388 × 410
- Sujet : Des piments de Gernika verts et brillants, récoltés et présentés dans une caisse.

### ghost-yaki/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un fruit fripé de Ghost Yaki orange à maturité, près d’un fruit encore violet.

### hangijaio-yellow-space/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Des fruits jaunes d’Hangijaio Yellow Space, allongés, tortueux et dressés sur la plante.

### hidalgo/hero.webp
- Statut : done — CC-BY-SA-3.0 · H. Zell
- Taille : 901 × 1200
- Sujet : Des piments Hidalgo rouges et charnus, photographiés sur le plant au jardin botanique de Karlsruhe.

### hurt-berry/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un fruit rouge de Hurt Berry, à peau très ridée et à pointe courte.

### king-arthur/hero.webp
- Statut : done — CC-BY-SA-3.0 · Rob Duval
- Taille : 800 × 600
- Sujet : Deux poivrons King Arthur carrés et lobés, l’un vert et l’autre en train de rougir.

### kopay-cubai/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Des fruits rouges étroits et dressés de Kopay Cubai, sur le feuillage du plant.

### korean-kimchi/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Des piments Korean Kimchi rouges, étroits et allongés, sur le plant.

### lemon-dream/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Des piments Lemon Dream coniques et jaune clair se dressent au-dessus des feuilles.

### moab-mustard-ghost/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un fruit allongé et bosselé de MOAB Mustard Ghost, de couleur moutarde.

### nora/hero.webp
- Statut : done — CC-BY-SA-3.0 · Philmarin
- Taille : 768 × 1024
- Sujet : Une ñora verte et ronde encore sur son plant, avant la maturation rouge.

### ora-long/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un long poivron jaune Ora Long, effilé et encore attaché au plant.

### panachel/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : De petits fruits coniques de Panachel, verts, orange et rouges, dressés sur le plant.

### peach-tiger/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un fruit allongé de Peach Tiger, pêche et taché de violet, sur son pédoncule.

### peruvian-pointer/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Deux fruits Peruvian Pointer orange-rouge, allongés et pointus, pendent du plant.

### pimenta-de-cheiro/hero.webp
- Statut : done — CC-BY-SA-3.0 · CostaPPPR
- Taille : 1200 × 628
- Sujet : Quatre fruits frais de Pimenta de Cheiro de formes et de couleurs légèrement différentes.

### pinguita-de-mono/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : De petits fruits rouges et pointus de Pinguita de Mono se dressent sur la plante.

### ramiro-bell/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un poivron Ramiro Bell Red long, rouge et pointu, sur le plant.

### sea-buckthorn/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Une grappe dressée de petits fruits ronds et orange de Sea Buckthorn.

### tap-de-corti/hero.webp
- Statut : done — CC-BY-SA-3.0 · Marcosgarrido88
- Taille : 1200 × 603
- Sujet : Un fruit mûr de Tap de Cortí, rouge, conique et légèrement recourbé.

### tasmanian-black/hero.webp
- Statut : done — generated · Brindilo
- Taille : 960 × 1200
- Sujet : Un piment Tasmanian Black violet-noir sur le plant, près d’un fruit rouge sombre.

## Troisième lot de portraits du catalogue · 2026-12-16

### aji-rico-f1/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Des fruits coniques et allongés d’Aji Rico, rouges à maturité et verts plus jeunes.

### c-galapagoense/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Des petits fruits presque ronds, rouges et verts, sur le piment sauvage des Galápagos.

### ks-misery-sweet/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux fruits dressés de KS Misery Sweet, rouge à maturité et noir avant maturité.

### lemon-stripe/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Des piments Lemon Stripe jaune citron, coniques et fins, dressés sur leur pédoncule.

### lipstick/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux poivrons Lipstick mûrs, pointus et rouge vif.

### parvifolium/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : De petites baies vert olive et jaune doré d’un Capsicum parvifolium d’Araripe.

### primo-butch-t/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 800
- Sujet : Deux fruits mûrs et rouges de Primo × Butch T, à peau très ridée et à pointe effilée.

### scarlett/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux petits fruits dressés de Scarlett, rouge et violet, au-dessus du feuillage panaché.

### shabu-shabu/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Des fruits pendants de Shabu Shabu, pointus, rouge et orange, à peau rugueuse et brillante.

### yellow-fever/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux fruits jaunes de Yellow Fever, à peau marquée de rides et de bosses.

### akabare-khursani/hero.webp
- Statut : done — CC-BY-SA-4.0 · Gaurav Dhwaj Khadka
- Taille : 1092 × 1200
- Sujet : Des fruits ronds verts, orange et rouges vendus comme Dalle Khursani au Népal.

### pimiento-choricero/hero.webp
- Statut : done — CC-BY-2.0 · María Jesús Tomé
- Taille : 683 × 1024
- Sujet : Des guirlandes de piments choriceros rouges mises à sécher sur une façade en Rioja Alavesa.

### byadgi/hero.webp
- Statut : done — CC-BY-SA-4.0 · Rajaramraok
- Taille : 1200 × 900
- Sujet : Des piments Byadgi séchés du Karnataka, longs, ridés et rouge foncé.

## Quatrième lot de portraits du catalogue · 16 décembre 2026

### 7-pot-madballz/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments 7 Pot Madballz Chocolate brun foncé, plissés et effilés.

### adorno/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Trois petits piments Adorno dressés sur un rameau, vert sombre, violet et rouge.

### aji-chicotillo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux longs piments Ají Chicotillo rouges et effilés.

### aji-lemon-horn/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Des piments Ají Lemon Horn jaunes, fins et courbés, suspendus à leur rameau.

### albertos-locoto/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux fruits ronds d’Alberto’s Locoto parmi des feuilles duveteuses.

### amish-finger/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Un groupe de piments Amish Finger longs et minces, suspendus au rameau.

### caviar-calabrais/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux petits poivrons Caviar Calabrais coniques, rouges et brillants.

### clavo-chocolate-reaper/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Clavo × Chocolate Reaper brun chocolat, effilés et recourbés.

### comstock/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Des piments Comstock Purple dressés à la peau rouge et violette.

### dame-blanche/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux longs piments Dame Blanche à la peau lisse et blanc ivoire.

### diomar/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux petits piments Diomar rouges et dressés, larges et aplatis avec une pointe.

### dulce-estrella/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Dulce Estrella jaune pâle, en clochette et pincés à l’extrémité.

### elefant/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux longs piments Elefant rouges, à la peau parcourue de fines marques claires.

### kala-morich/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Kala Morich petits et coniques, un violet presque noir et un rouge.

### kapia/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux poivrons Kapia rouges, charnus et allongés en corne.

### kilian/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Kilian orange, fins et pointus.

### king-of-the-north/hero.webp
- Statut : done — CC-BY-SA-3.0 · Mattwj2002
- Taille : 1200 × 1002
- Sujet : Cinq poivrons King of the North lobés, verts ou en train de rougir.

### leutschauer/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Leutschauer rouges, longs et effilés.

### maules-red-mols-stribet/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux longs piments Maule’s Red Mols Stribet rouges, torsadés et effilés.

### moruga-blackjack/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Moruga Blackjack arrondis, brun très foncé et fortement bosselés.

### numex-cinco-de-mayo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : De petits piments NuMex Cinco de Mayo jaunes, orange et rouges, dressés sur leur rameau.

### numex-easter/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Un groupe de petits piments NuMex Easter dressés, violet pastel, jaune pâle et orange.

### numex-garnet/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux longs piments paprika NuMex Garnet rouge profond.

### numex-jalmundo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux gros jalapeños NuMex Jalmundo, un vert et un rouge mûr.

### numex-nobasco/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : De fins piments NuMex NoBasco dressés, crème, orange et rouges.

### numex-sweet/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments paprika NuMex Sweet rouges, longs et lisses.

### numex-trick-or-treat/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments NuMex Trick-or-Treat orange, en forme de petite lanterne.

### numex-xmas/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : De petits piments NuMex Christmas verts et rouges, courts et dressés.

### peach-lisa/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Peach Lisa ronds et ridés, de couleur pêche, suspendus à leur rameau.

### perola-laranja/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : De minuscules fruits orange et verts de Pérola Laranja, dressés comme des perles sur leur pédoncule.

## Cinquième lot de portraits du catalogue · 17 décembre 2026

### kandy-sri-lanka/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : De fins piments Kandy Sri Lanka rouges et verts, dressés sur le plant.

### knights-arch-angel/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Knights Arch Angel allongés et dressés.

### ks-starrracha-hornet/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : De petits piments KS StarrRacha Hornet dressés, aux pointes rouges effilées.

### large-ship-of-the-desert/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Un très long piment Large Ship of the Desert mûr, rouge foncé et pendant.

### madre-vieja/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Madre Vieja allongés et sinueux, dont un jaune mûr.

### marta-polka/hero.webp
- Statut : done — CC-BY-4.0 · Piotr Salachna et al.
- Taille : 431 × 290
- Sujet : Cinq poivrons Marta Polka jaune doré, photographiés après récolte dans un essai.

### mira/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux gros poivrons Mira coniques, jaunes et rouges, dressés en bouquet.

### nadapeno/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux jalapeños Nadapeño à peau lisse, l’un vert et l’autre mûr et rouge.

### navajo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux longs piments Navajo coniques, verts et rouges.

### odinosaur/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Des piments Odinosaur brun chocolat, arrondis et dressés sur le plant.

### orange-locoto/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux rocotos Orange Locoto mûrs, orange vif et arrondis.

### orange-sun/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux poivrons Orange Sun gros et lobés, l’un orange et l’autre vert.

### orozco/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : De petits piments Orozco pointus, dont des fruits violets et rouges.

### peperone-di-senise/hero.webp
- Statut : done — CC-BY-2.0 · Francesco Cirigliano
- Taille : 1024 × 679
- Sujet : Des piments de Senise frais et allongés, allant de l’orangé au rouge vif.

### pikito/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Une grappe de piments Pikito fins, dressés et pointus.

### portuguese-goat-heart/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Des piments Portuguese Goat Heart rouges et pendants en forme de cœur allongé.

### purple-bell/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux petits poivrons Purple Bell violet foncé, dressés au-dessus des feuilles.

### purple-haze/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Purple Haze étroits et pointus, violet lilas et rouge violacé.

### roxi/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : De petits piments Roxi coniques à plusieurs stades de maturation.

### scotch-brains-xcp/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Scotchbrains XCP Yellow jaune vif, à épaules larges et bout effilé.

### sili-a-top/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux longs piments Sili-A-Top orange et légèrement courbés.

### sipka-zitronen/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Sipka Zitronen jaune citron, minces et pointus.

### spetspaprika/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux longs piments Spetspaprika rouges, pointus et dressés.

### spinning-tops/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : De petits piments Spinning Tops rouges en forme de toupie.

### starrscream/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux petits piments KS StarrScream chocolat, coniques et effilés.

### stromboli/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : De petits piments Stromboli coniques, verts et orange, dressés sur le plant.

### sweet-pickle/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Des piments Sweet Pickle courts et dressés, jaunes, violets, orange et rouges.

### tollis-sweet/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux poivrons Tolli’s Sweet Italian rouges et charnus, légèrement courbés.

### trinidad-purple-coffee/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Des piments Trinidad Purple Coffee courts et dressés à différents stades de maturité.

### turtle-claw/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Turtle Claw jaune pastel, minces et noueux.

### ukranian-sweet/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Ukranian Sweet Red rouges, charnus et en forme de cœur.

### xxl-longhorn/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments XXL Longhorn très longs, rouges, charnus et recourbés.

## Sixième lot de portraits du catalogue · 17 décembre 2026

### bonita-ipb/hero.webp
- Statut : done — CC-BY-SA-4.0 · Abdul Hakim, Indra Permana et Anita Dwy Fitria
- Taille : 184 × 154
- Sujet : Trois piments Bonita IPB, jaune clair et rouge, après récolte.

### bulgarian-fish/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Bulgarian Fish allongés, un rouge et un vert.

### calico/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Calico violets et rouges, suspendus sous le feuillage panaché.

### cardiff-queen/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Cardiff Queen coniques, un vert clair et un rouge orangé.

### cardinal/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux poivrons Cardinal lobés, un violet foncé et un rouge.

### cheeky/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Trois petits piments Cheeky aplatis, rouges, orange et verts, sur le plant.

### chimayo/hero.webp
- Statut : done — public-domain · USDA NRCS New Mexico
- Taille : 800 × 1200
- Sujet : Une guirlande de piments Chimayó rouges et séchés.

### chorbadhijski/hero.webp
- Statut : done — public-domain · Vassia Atanassova (Spiritia)
- Taille : 777 × 588
- Sujet : Piments Chorbadhijski frais, longs et sinueux, verts et jaune orangé.

### coffee-bean/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Coffee Bean rouges et verts, presque ronds et très petits, sur le plant.

### crispy/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux poivrons Crispy allongés et lobés, verts et rouges.

### damian/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Damian minces et pointus, un rouge et un vert.

### dawn/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Dawn fins et dressés, jaune clair, orange et rouge, au-dessus des feuilles.

### dorset-zinger/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Dorset Zinger allongés, rouges et vert clair, à la peau légèrement granuleuse.

### dusk/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Dusk pointus, violet sombre et rouges, dressés au-dessus des feuilles.

### fairy-lights/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Fairy Lights coniques et dressés, violets, jaunes, orange et rouges.

### fruity-volcano/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux longs piments Fruity Volcano à la peau ridée, un rouge et un orange.

### heat-n-neat/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Heat & Neat ovales, vert pâle, jaune crème et blanc ivoire.

### holy-peak/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux longs piments Holy Peak effilés, un rouge et un vert.

### hot-juan/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Bouquet de longs piments Hot Juan jaunes et rouges, dressés au-dessus des feuilles.

### hot-juanita/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Longs piments Hot Juanita dressés en bouquet, verts et rouges.

### hot-scotch/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Hot Scotch aplatis et profondément lobés, rouge et vert.

### jamaican-jerk/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Jamaican Jerk jaune orangé, aux sillons profonds.

### kristian/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Kristian longs et minces, un jaune citron et un vert.

### kumasi/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux petits piments Kumasi de forme trapue, un rouge et un vert.

### lemonella/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Lemonella coniques et allongés, jaune et vert.

### magic-mick/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux petits piments Magic Mick dorés, trapus et profondément sillonnés.

### midas/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux poivrons Midas coniques aux épaules larges, jaune doré et vert.

### minirocoto-pi-387838/hero.webp
- Statut : done — public-domain · Robert L. Jarret, USDA Agricultural Research Service
- Taille : 600 × 296
- Sujet : Petits rocotos PI 387838 récoltés, dont des fruits jaunes ouverts aux graines noires.

### motley-crew/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux poivrons Motley Crew miniatures et lobés, un rouge et un vert.

### rabenii-pi-441654/hero.webp
- Statut : done — public-domain · Robert L. Jarret, USDA Agricultural Research Service
- Taille : 404 × 450
- Sujet : Petits fruits de l’accession PI 441654 conservée par l’USDA, sur le plant, dont deux rouges.

## Septième lot de portraits du catalogue · 17 décembre 2026

### 7-pot-cinder/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments 7 Pot Cinder brun caramel à la peau très bosselée.

### 7-pot-elizabeth/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments 7 Pot Elizabeth pêche rosé, en petits tonnelets côtelés.

### a7nx/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments A7NX rouges, robustes et terminés par une pointe nette.

### aji-boliviano/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Un grand piment Aji Boliviano rouge sombre aux plages vertes.

### aji-chinchi/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Trois piments Aji Chinchi étroits et fins, blanc verdâtre, orange et rouge.

### aji-limonero/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Aji Limonero Blanco longs et légèrement tordus, crème et vert pâle.

### aji-verdion/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Aji Verdion allongés et irréguliers, aux longs pédoncules.

### andys-unreaper/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Andy’s UnReaper Chocolate, longs, bruns et très ridés.

### atarado/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Atarado étroits et allongés, un rouge sombre et un vert.

### barzakh/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Barzakh ovales et panachés, rouge orangé et violet, puis vert et crème.

### bbg7-jobito/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments BBG7 Jobito Chocolate, allongés et brun très foncé.

### bbg7-moruga/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments BBG7 x Moruga Peach, bosselés, couleur pêche jusque sur le calice.

### bbg7-red-ghost-jami/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments BBG7 Red Ghost Jami, allongés, rouge soutenu jusque sur le calice.

### big-bang-caramel-naga/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Big Bang Caramel Naga, ronds, très ridés et couleur caramel.

### bih-jolokia-sugar-rush/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux longs piments Bih Jolokia x Sugar Rush Peach, orange pâle et pointus.

### black-tiger/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Black Tiger longs et bosselés, l’un violet, l’autre violet, vert et jaune.

### bode-roxa/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Bode Roxa arrondis, violets et brun rouge, sur le plant.

### boia/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Boia Chocolate en tonnelet, bruns et très ridés.

### bradleys-bahamian/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Trois piments Bradley’s Bahamian fins et lisses, vert clair, orange et rouge.

### brazil-2/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Brazil 2 coniques, rouges et sombres, sur le plant.

### c0-0948/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments C0 0948 ovales sur le plant, blanc rosé et rouge.

## Huitième lot de portraits du catalogue · 17 décembre 2026

### ontara/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux poivrons Ontara ronds, un blanc crème et un rouge profond.

### pettie-belle/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Pettie Belle en bloc, un vert et un rouge, sur le plant.

### pixie-lights/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Fins piments Pixie Lights violets, jaunes, orange et rouges, au-dessus des feuilles.

### raindrop/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux petits piments Raindrop en forme de goutte, vert et rouge, suspendus au rameau.

### rocky-road/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Rocotos Rocky Road rouges, un fruit entier et une coupe laissant voir les graines noires.

### semorah/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux poivrons Semorah longs et recourbés, un rouge et un vert clair.

### sparkler/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Sparkler pointus, jaune pastel, orange et rouges, au-dessus des feuilles.

### spike/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Spike très fins et pointus, rouges et vert.

### stryama/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux poivrons Stryama coniques, un rouge et un vert jaune.

### stumpy/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Stumpy coniques, dressés en bouquet, crème, orange et rouges.

### thai-green-curry/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Thai Green Curry longs et pointus, un vert foncé et un rouge.

### thai-pumpkin/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Thai Pumpkin aplatis et très côtelés, un vert et un rouge.

### turkish-dolma/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux petits poivrons Turkish Dolma en bloc, un vert clair et un rouge.

### umbrella/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Umbrella allongés, verts et rouges, suspendus à un rameau.

### wraith/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Trois piments Wraith coniques et sillonnés, vert clair, jaune pâle et ivoire.

## Neuvième lot de portraits du catalogue · 17 décembre 2026

### ballito/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Ballito sphériques, rouges et vert, sur le plant.

### chinesischer-runzelhaut/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Chinesischer Runzelhaut rouges, fins et très plissés.

### chocolate-moruglah/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Chocolate Moruglah brun foncé, très ridés.

### cumari-pollux/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Minuscules piments Cumari Pollux dressés, verts et rouge orangé.

### ethiopian-peppertree/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Ethiopian Peppertree arrondis et un peu aplatis, rouge et vert.

### favignana-hot/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Favignana Hot allongés, un rouge vif et un vert.

### garbanzo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Trois petits piments Garbanzo en goutte, jaune pâle, orange et rouge.

### gelbe-kirsche/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Gelbe Kirsche sphériques et jaune vif, sur la plante.

### guampinho-de-veado/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Guampinho de Veado fins et courbés, rouge et orange.

### hijo-puta-madre/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Hijo Puta Madre pointus et dressés, verts, orange et rouges.

### hungarian-sweet-wax/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux poivrons Hungarian Sweet Wax longs et arqués, jaune pâle et rouge.

### macapa/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Macapa Red arrondis, rouge brillant.

### maor-asar/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux grands poivrons Maor Asar à quatre lobes, rouge et vert foncé.

### martin-oiseau/hero.webp
- Statut : done — CC-BY-SA-4.0 · Ex Machina 007
- Taille : 1200 × 1165
- Sujet : Petits piments Martin verts de La Réunion après récolte.

### mini-bonnet/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux petits piments Mini Bonnet rouge vif, aplatis et plissés.

### minirocoto/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits rocotos bruns, dont un fruit ouvert aux graines noires.

### moa-scotch-bonnet-yellow/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Scotch Bonnet Yellow MOA à larges lobes, jaune doré.

### ojos-de-pescado/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Ojos de Pescado brillants, rouge et orange, sur la plante.

### orange-drop/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Orange Drop fins, orange vif et pointus.

### pico-de-pajaro/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Pico de Pájaro allongés, verts et rouges, au bout pointu.

### pimenta-chris-fat/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Pimenta Chris Fat rouges, charnus et légèrement ridés.

### pis-bas-harari/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Pis Bas Harari dressés, verts, orange et rouges.

### purrira/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Quatre petits piments Purrira dressés, violets, jaunes, orange et rouges.

### quindilla-blanca/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Quindilla Blanca minces et arqués, vert clair et rouge.

### roter-augsburger/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Roter Augsburger charnus et pointus, rouge et vert jaune, sur le plant.

### santa-domingo-pueblo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Santo Domingo Pueblo allongés et légèrement courbés, rouge et vert.

### santaka/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Santaka pointus et légèrement courbés, rouges et vert, sur le plant.

### scotch-tfm/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Scotch Bonnet TFM orange, aplatis et plissés.

### shata-baladi/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Shata Baladi lisses en forme de poire, rouge et vert.

### sheepnose/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux poivrons Sheepnose Pimento arrondis et aplatis, rouge et vert sombre.

### sigaretta-di-bergamo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Sigaretta di Bergamo pendants, longs et minces, verts et rouge orangé.

### sunrise-scorpion/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Sunrise Scorpion jaunes, orange et rouges, à pointe de scorpion.

### taeyang-medium/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Taeyang Medium fins et arqués, vert et rouge.

### targu-mures/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Târgu Mureș allongés et effilés, vert et rouge.

### teufelskuss/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Teufelskuss rouges et verts, ronds comme des cerises.

### thai-burapa/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Thai Burapa fins et dressés, verts et rouges.

### volcan-de-teneguia/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Volcán de Teneguía étroits et pointus, rouge et vert.

### wiener-wachs/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivrons Wiener Wachs longs et charnus, rouge, orange et vert clair.

### yesil-tatli/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux longs piments doux Yeşil Tatlı légèrement arqués, vert clair et rouge.

## Dixième lot de portraits du catalogue · 17 décembre 2026

### aji-chirel/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Aji Chirel fins et lisses, vert clair, orange et rouge vif.

### aji-lucento/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux rocotos Aji Lucento rouges et allongés, légèrement coudés.

### carrot-bomb/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Carrot Bomb orange soutenu, presque sphériques.

### chernobyl-reaper/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Chernobyl Reaper robustes et bosselés, brun caramel.

### crazy-boy-pink-peach-cream-f8/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Crazy Boy Pink Peach Cream F8 rose crème, plissés et pointus.

### cuencano/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Rocoto Cuencano rouge et allongé, entier et en coupe avec ses graines noires.

### faddas-white-f7/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux longs piments Fadda’s White F7, ondulés et blanc ivoire.

### fairy-light-hot-pallet/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Fairy Light x Hot Pallet allongés, violets, orange et rouges.

### farmers-long-cross/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Farmer’s Long Cross en corne, rouge et vert, peau striée.

### fox-dark-naga/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux longs piments Fox Dark Naga Red ridés et rouge profond.

### giallo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Giallo Arancio longs et jaune orangé.

### giant-red-peruvian-rocoto/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Un grand rocoto Giant Red Peruvian rouge foncé, entier et en coupe.

### gorol-gnarly/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Des piments Gorol Gnarly Peach allongés à la peau bosselée, couleur pêche.

### hells-bent/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Hells Bent Chocolate robustes et tordus, brun foncé.

### hj10-after-glow-space/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Hangjiao 10 After Glow longs et effilés, rouge vif et vert vif.

### hot-fajita/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Hot Fajita effilés, un vert clair et un rouge vif.

### hrabe-dracula-joes-long-f2-hrabenka/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Hraběnka très longs et fins, violet profond et rouge sombre.

### invidia/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Invidia Red rouges, allongés et très bosselés.

### magma-pimenta-tiger-aispes-smooth/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Magma Smooth allongés, un jeune noir violacé et un mûr pêche et violet clair.

### messe-noire-f7/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Messe Noire F7 fins et plissés, noirs, verts, orange et rouge violacé.

### minirocoto-olive/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux petits rocotos Minirocoto Olive ovales, vert foncé et vert clair.

### mirabile-serra-da-cantareira/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Minuscules baies pendantes de Capsicum mirabile, vert olive et jaune translucide.

### moranguinho-brazil/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Moranguinho dodus et pointus, blanc violacé, orange et rouge.

### morangum-xlp/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Morangum XLP en grappe, rouge vif et vert, aux calices rougis.

### purple-bleeder/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux petits piments Purple Bleeder allongés, d’un violet intense.

### pusa-jwala/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Pusa Jwala fins et courbés à la peau un peu plissée, vert et rouge.

### violet-sparkle/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Violet Sparkle pendants et pointus, crème, striés de violet et orange, et rouges.

## Onzième lot de portraits du catalogue · 17 décembre 2026

### acapulco-multicolor/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Acapulco Multicolor dressés, violets, crème, jaunes, orange et rouges.

### aji-ethiopian-fire/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Aji Ethiopian Fire pendants, vert clair, orange et rouge vif, à peau lisse.

### aji-orchid/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Aji Orchid rouges et vert clair, aplatis et lobés.

### aji-tangerine/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Aji Tangerine lisses et allongés, jaune orangé.

### anaconda-pandora/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Anaconda Pandora allongés et légèrement torsadés, vert et rouge.

### bell-of-lebanon/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux poivrons Bell of Lebanon rouge profond, ronds en cloche.

### brazilian-ghost/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Brazilian Ghost Red à la peau ridée, rouge profond.

### bubba/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Bubba lisses et allongés, l’un vert et l’autre rouge.

### butch-jonah/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Butch x Jonah bosselés, rouge feu, aux pointes effilées.

### cheyenne/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Cheyenne F1 coniques et pendants, orange et vert.

### devils-lambs-heart/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Devil’s Lamb’s Heart en forme de cœur, rouge sang.

### dolce-di-bergamo-chilliseeds/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux poivrons Dolce di Bergamo minces et légèrement arqués, vert et rouge.

### hinkelhatz-chickenheart/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Hinkelhatz rouges en forme de cœur, à pointe émoussée.

### hot-apple/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Hot Apple ronds et lisses, vert et rouge vif.

### inca-surprise/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Inca Surprise pointus, crème, orange et rouge.

### intergalactic/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Intergalactic effilés, vert strié de crème et orange, sur un rameau panaché.

### m-a-m-p-purple-berrygum/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments M.A.M.P. Purple BerryGum ronds, crème à plages violettes.

### malawi-birds-eye/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Malawi Bird’s Eye dressés, vert et rouge.

### mariachi/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Mariachi coniques et pendants, crème, rose et rouge.

### mexibell/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux poivrons MexiBell F1 à trois ou quatre lobes, vert et rouge.

### mojo-blackie/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Mojo Blackie à la peau un peu ridée, brun chocolat.

### patio-fire/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Grappe de piments Patio Fire allongés et dressés, du vert au rouge.

### peber-dracula-pg2/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux longs piments Dracula PG2, jaune-vert et rouge.

### peber-iancu-f1-pg3/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Iancu F1 PG3 allongés et coniques, jaune et rouge.

### pellegrino/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux longs piments Pellegrino minces et arqués, rouge vif.

### purple-bhut-br/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Purple Bhut BR noueux, violet et rouge sombre.

### red-onyx/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Red Onyx ronds, noirs et rouges, sur un feuillage pourpre sombre.

### rocoto-costa-rican/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Rocoto Costa Rican Red rond et rouge sombre, entier et ouvert.

### rocoto-guatemalan/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Rocoto Guatemalan Orange allongé, entier et en coupe avec ses graines noires.

### sweet-cherry/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux petits poivrons Red Cherry Sweet ronds, rouge vif.

### thor-f1/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux poivrons Thor F1 très longs et rouges.

### white-lightning-bolt/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments White Lightning Bolt minces et légèrement torsadés, blanc crème.

## Douzième lot de portraits du catalogue · 17 décembre 2026

### azores-wild/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Azores Wild effilés, vert et rouge vif.

### baccato-de-orto/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Baccato de Orto dressés, coniques et allongés, vert et rouge.

### bell-boy/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux gros poivrons Bell Boy de forme cubique, vert et rouge.

### btr-scorpion/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments BTR Scorpion rouge profond, très ridés avec une pointe fine.

### cabe-besar/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Cabe Besar charnus et allongés, vert et rouge vif.

### dulce-de-espana/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux longs poivrons Dulce de España, vert et rouge profond.

### hegyes-eros/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux poivrons Hegyes Erős longs, lisses et pointus, vert clair et rouge.

### hontaka/hero.webp
- Statut : done — CC-BY-SA-4.0 · LT sfm
- Taille : 1152 × 864
- Sujet : Fruits rouges et dressés du Kagawa Hontaka, photographiés sur leurs plants à Teshima.

### ingrid/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux poivrons Ingrid brun foncé, l’un trapu et l’autre conique.

### ostry/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivrons Ostry coniques et larges, jaune et rouge.

### rocoto-cristobal-colon/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Rocoto Cristóbal Colón orange, en forme de cœur, entier et en coupe.

### rocoto-gelbe-riesen/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Grand rocoto Gelbe Riesen jaune, arrondi, entier et en coupe à graines noires.

### rocoto-san-isidro/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Gros rocoto San Isidro rouge, entier et en coupe avec ses graines noires.

### serpent-noir/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Serpent Noir longs et étroits, du violet noir au rouge.

### submarine/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Submarine allongés et bosselés, vert brillant et jaune vif.

### tinkerbell/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Tinkerbell en cloche, aux ailes évasées, rouge vif et vert.

### trinidad-scorpion-long-sr/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Trois piments Trinidad Scorpion Long SR rouges, longs et ridés, à pointe fine.

### trinidad-scorpion-yellow-cardi/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Trinidad Scorpion Yellow CARDI jaunes et bosselés, à petite queue.

### trinity/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Trinity rouges et vert citron, profondément cannelés.

### turkish-delight/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux longs poivrons Turkish Delight très fins, jaune et rouge.

### zorza/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivrons Zorza coniques à bout émoussé, crème, orange et rouge.

### zulu/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux poivrons Zulu en bloc, violet presque noir et rouge foncé.

## Treizième lot de portraits du catalogue · 17 décembre 2026

### 7-pot-orange-sr-gigantic/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux très gros piments 7 Pot Orange SR Gigantic orange et profondément plissés.

### aji-mojo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Aji Mojo minces et arqués, rouge vif.

### aji-rocoto-pi-355812/hero.webp
- Statut : done — public-domain · Robert L. Jarret, USDA Agricultural Research Service
- Taille : 444 × 415
- Sujet : Fruits verts et rouges du rocoto PI 355812, avec une moitié ouverte aux graines noires.

### barak/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Barak pointus et dressés, verts et rouges.

### black-pepper-f1/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Black Pepper F1 noirs, allongés et coniques.

### chaing-rai/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Chiang Rai longs et fins, vert et rouge.

### demirbilek-f1/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux longs piments Demirbilek F1, vert clair et rouge, tordus près du pédoncule.

### fenir/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Fenir allongés et pendants, vert noirâtre et rouge vin.

### foradjido/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Foradjido F1 coniques et dressés, vert foncé et rouge profond.

### giuzeppi/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux longs piments Giuzeppi aplatis, vert et rouge.

### hot-dagger/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Hot Dagger longs et fins, vert et rouge.

### jaydees-reaper/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Jaydee’s Reaper rouges et bosselés, pendants.

### lemon-ball/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Lemon Ball ronds et jaune citron.

### mauritz/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Mauritz allongés, verts, violet foncé et rouges.

### nosferatu/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Nosferatu noir et rouge sang autour de feuilles sombres.

### orange-ghost/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Orange Ghost pendants, allongés et ridés, orange vif.

### pinocchios-nose/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Pinocchio’s Nose très longs, rouge foncé, aux pointes recourbées.

### purple-serpent/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Purple Serpent minces et courbés, violet foncé.

### red-missile/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Red Missile dressés, ivoire et rouge vif.

### starfire-purple/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Starfire Purple effilés et dressés, verts, violets, orange et rouges.

### syrian-haskorea/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Syrian Haskorea fins et allongés, vert et rouge vif.

### trinidad-cherry/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Minuscules piments Trinidad Cherry rouge vif, presque sphériques.

### white-ufo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments White UFO blancs, en petits disques dressés.

### wild-growe/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Wild Growe vert pâle, jaunes et rouges en grappes dressées.

## Quatorzième lot de portraits du catalogue · 17 décembre 2026

### 7-pot-prigo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments 7 Pot Prigo F3 rouge soutenu, légèrement bosselés, à longue pointe.

### aji-de-boton/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Aji de Boton de l’accession PI 593933, pendants, jaunes et orange.

### c-chacoense-cgn-22084/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Minuscules piments CGN 22084 effilés, tachetés de violet puis rouges.

### camelot/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Camelot ovales, violet noir et jaune orangé, sur un rameau panaché.

### diamante-branco/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Diamante Branco coniques et dressés, vert foncé et rouge.

### locopica-group-a-pheno-d3/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Fruits ronds du Locopica D3-2, rouges, aux pédoncules longs et aux calices dentés.

### midwest-midnight/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Midwest Midnight violets, roses et pêche, sur un rameau sombre.

### mr-hankey-cgn-23209/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Long piment Mr. Hankey brun chocolat, courbé et pendant sous la tige.

### mythical-places/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Mythical Places courts et anguleux, noir violacé et orange foncé.

### nazgul-off-pheno/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Nazgul Off Pheno rouges, allongés et très plissés.

### peach-bhut-golden-bhut/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Peach Bhut × Golden Bhut, violet noir puis doré à plages violettes.

### rabenii-cgn-22795/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux petites baies rouges du piment sauvage CGN 22795, dressées sur de fins pédoncules.

## Quinzième lot de portraits du catalogue · 17 décembre 2026

### pimenta-del-oro/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Pimenta del Oro robustes, dorés et violets, à bout émoussé.

### pimenta-project-no5-3/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Pimenta Project No. 5-3 effilés et bosselés, pêche orangé et violet.

### pineapple-ghost/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Pineapple Ghost allongés et ridés, jaune vif.

### rabenii-joao-city-araguari/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Minuscules baies de Capsicum rabenii d’Araguari, jaunes, orange et rouge clair.

### raja-mirchi/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Raja Mirchi rouges et trapus, aux flancs côtelés.

### reaper-naga/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Reaper Naga rouges, trapus et plissés, à longue pointe.

### reaper-purple-peach-pheno-2/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Reaper Purple Peach Pheno 2, plissés, pêche pâle et violet.

## Seizième lot de portraits du catalogue · 17 décembre 2026

### reaper-srtsl/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Reaper × SRTSL rouges, fripés, à très longue queue fine.

### reaper-srtsl-purple-reaper/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Reaper × SRTSL × Purple Reaper, carmin, à longues pointes.

### red-bullet-bbg/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Red Bullet BBG dressés, aux calices rouges.

### rhino-dd/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Rhino DD trapus et jaune orangé pâle, à pointe fine.

### rocoto-ambato-longo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Rocoto Ambato Longo rouge, ovoïde, entier et fendu à graines noires.

### rocoto-grande/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Grand rocoto Grande Rojo F2 rouge clair, entier et en coupe à graines noires.

## Dix-septième lot de portraits du catalogue · 17 décembre 2026

### 7-pot-guty/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments 7 Pot Guty F2 allongés et bosselés, rouge et vert foncé, sur le plant.

### rocoto-puno-pica/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Rocoto Puno Pica rond et orange foncé, entier et en coupe à graines noires.

### rocoto-san-pedro/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Rocoto San Pedro Orange rond et charnu, entier et en coupe à graines noires.

### san-miguel-de-tucuman/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Rocoto San Miguel de Tucumán lisse, rouge et conique, entier et en coupe.

### slp-improved-naga/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments SLP Improved Naga F3 rouges, très fripés, à longue queue.

### sugar-drop/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Sugar Drop Orange longs et aplatis, orange soutenu.

### sweet-neyde-gc/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Sweet Neyde GC allongés, violet foncé et noir.

### testanera-green-sensation/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Testanera Green Sensation lisses, violet sombre et moutarde rougeoyante.

### testanera-magma/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Testanera Magma très bosselés, noir violacé et bordeaux.

### vietnamese-tears/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Trois petits piments Vietnamese Tears dressés sur le plant, deux rouges et un vert.

### white-naga/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments White Naga allongés et lisses, jaune très pâle à ivoire.

### xl-long-brown-sweet/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux très longs poivrons XL Long Brown Sweet, brun et vert foncé.

## Dix-huitième lot de portraits du catalogue · 17 décembre 2026

### chocolate-bell/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Un gros poivron Chocolate Bell brun et lobé, entier et en coupe à chair épaisse.

### doe-hill-golden-bell/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux poivrons Doe Hill Golden Bell jaune orangé, aplatis et lobés.

### espanola/hero.webp
- Statut : done — public-domain · NASA/Megan McArthur
- Taille : 1200 × 800
- Sujet : Un piment vert allongé NuMex Española Improved pousse parmi les feuilles et les fleurs blanches à bord de l’ISS.

### mini-belle/hero.webp
- Statut : done — CC-BY-3.0 · Léna
- Taille : 1200 × 900
- Sujet : Un Mini Belle Chocolate brun rouge, petit et lobé, photographié sur le plant.

### peach-reaper-ds/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux Peach Reaper DS fripés à longue pointe, l’un pêche et violet, l’autre violet sombre.

### salvatico/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Trois petits piments Salvatico ovoïdes et dressés sur le plant, un vert, un orange et un rouge.

## Dix-neuvième lot de portraits du catalogue · 17 décembre 2026

### cayenne-gold/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Cayenne Gold jaune vif, longs et fins, sur le plant.

### de-arbor-velvet/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Chile de Arbor Velvet minces et pendants sur le plant, un rouge et un vert.

### python-poivron/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux poivrons Python très longs et sinueux pendent du plant, un rouge brillant et un vert.

### reaper-of-death/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux Reaper of Death Orange pâles et allongés, à peau bosselée et longue pointe.

### rocoto-picante-san-camilo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Rocoto Picante San Camilo jaune, allongé et charnu, entier et en coupe à graines noires.

## Vingtième lot de portraits du catalogue · 17 décembre 2026

### bangalore-torpedo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux Bangalore Torpedo longs, minces et légèrement courbés, un rouge et un vert.

### fiorentino/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Trois petits piments Fiorentino allongés, deux rouges et un vert.

### inferno/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux longs piments banane Inferno, un jaune pâle et un rouge mûr.

### peppacream/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Peppacream crème, trapus et coniques, à pointe arrondie.

### rocoto-mini-red/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit rocoto Mini-Red rouge en forme de cœur, entier et en coupe à graines noires.

## Vingt et unième lot de portraits du catalogue · 17 décembre 2026

### banjarmasin/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux longs piments Banjarmasin étroits et légèrement courbés, un rouge carmin et un vert foncé.

### besslers-cherry/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Trois petits piments Bessler’s Cherry ronds et rouge brillant, à côté d’une feuille.

### pequante/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux petits piments Pequante rouges et ronds, avec une moitié en coupe.

### red-ghost-jami/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Red Ghost Jami rouge vif, allongés, ridés et pointus.

### sumher-f1/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Sumher F1 très longs et fins, légèrement tortueux, un rouge et un vert.

## Vingt-deuxième lot de portraits du catalogue · 17 décembre 2026

### sweet-jemison/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivron Sweet Jemison jaune, allongé et côtelé.

### t-e-trixter-polychrome/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit piment T-E Trixter Polychrome orange strié de violet, sur le plant.

### tendre-de-chateaurenard/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivron Tendre de Châteaurenard rouge vif, semi-long et carré.

### trippaul-thread-bhuter/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Trippaul Thread Bhuter jaune crème, en forme de tonnelet allongé.

### yellow-reaper/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Yellow Reaper jaune vif, trapu et plissé, avec une petite pointe.

## Vingt-troisième lot de portraits du catalogue · 18 décembre 2026

### 7-pot-shardana-bbg7/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment 7 Pot Shardana BBG7 rouge vif, rond et profondément plissé.

### 7-pot-slimer/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment 7 Pot Slimer vert moutarde à la peau très ridée.

### 7pot-brainstrain/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment 7 Pot Brainstrain rouge à la peau profondément sillonnée.

### aji-calabaza/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit piment Aji Calabaza orange, côtelé comme une citrouille.

### aji-mandarin/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Aji Mandarin orange vif, allongé et légèrement conique.

### aji-monika/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Aji Monika crème rayé de jaune doré, au fruit allongé.

### aji-peach/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Aji Peach allongé, orange pêche aux nuances rosées.

### aji-unicorn/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Aji Unicorn blanc crème, allongé et torsadé.

### ampuis/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit poivron d’Ampuis rouge, en lanterne très côtelée.

### ancient-sweet/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Grand poivron Ancient Sweet rouge foncé, très allongé.

### andromeda/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit piment Andromeda rouge presque noir, rond et dressé sur son pédoncule.

### antep-aci-dolma/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Antep Aci Dolma rouge profond, large et carré.

### ashe-county-pimento/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit poivron Ashe County Pimento rouge vif, en cœur aplati.

### b9bpo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment B9BPO rouge vif, allongé et très ridé, terminé en pointe.

### baklouti/hero.webp
- Statut : done — CC-BY-4.0 · Chouikhi, Ilahy, Tlili et R’him
- Taille : 545 × 342
- Sujet : Quatre piments Baklouti de l’étude de Teboulba, compacts et irréguliers, du vert mêlé de rouge au rouge foncé.

### bido-tacana-pi543181/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Bido Tacana rouge, irrégulier, côtelé et terminé par une petite pointe.

### black-beauty/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivron Black Beauty carré, violet presque noir.

### guindilla-amarilla/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Guindilla Amarilla jaune-vert, fin et légèrement courbé, au stade de récolte.

### harvey/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Harvey orange, long et triangulaire, du type corne de chèvre.

### indien-de-navdanya/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Indien de Navdanya rouge et allongé.

### jaune-du-burkina/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Jaune du Burkina jaune vif, arrondi, lobé et légèrement fripé.

### naga-salmon/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Naga Salmon saumon, effilé et irrégulier.

### purple-sunset/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Purple Sunset rond, crème strié de violet, dressé sur le plant.

### rocoto-giant/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Rocoto Giant rouge foncé, rond comme une pomme.

### sex-bomb/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Sex Bomb rouge, long, lisse et charnu.

### shakira/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Shakira F1 rouge profond, long et pointu.

### sombral/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Sombral rouge à marques noires, allongé et légèrement bosselé.

### sugar-rush-amarillo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Sugar Rush Amarillo jaune, trapu et charnu.

### sweet-apple-kambe/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivron Sweet Apple Kambe rouge, large et aplati comme une tomate.

### sweet-heat-f1/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Sweet Heat F1 rouge, allongé et légèrement effilé.

### sweet-spiralus/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment doux Sweet Spiralus rouge vif, enroulé en spirale.

### teja-s17/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Teja S17 rouge vif, fin, allongé et pointu.

### tekne-dolmasi/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Gros poivron Tekne Dolmasi rouge, carré et à larges épaules.

### thors-hammer/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Thor’s Hammer Peach couleur pêche, allongé et très ridé.

### trinidad-bean/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit piment Trinidad Bean rouge, pendant et en forme de haricot.

### trinidad-big-bite/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Trinidad Big Bite rouge feu, bosselé et terminé par une petite queue.

### white-ghost/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment White Ghost blanc crème, ridé et pointu.

### white-nipple/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment White Nipple mûr, rouge, petit et rond avec une pointe.

### wild-olive/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit piment Wild Olive rouge vif, rond et dressé sur le plant.

### yala-rela/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivrons Yala et Rela à maturité, le premier rouge et le second jaune.

### zazu/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivron Zazu jaune soleil, conique et dressé sur le plant.

## Vingt-quatrième lot de portraits du catalogue · 18 décembre 2026

### aji-panameno/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Ají Panameño Negro brun très foncé, trapu et luisant.

### bbg7-reaper/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment BBG7 x Reaper rouge, noueux et terminé par une pointe.

### big-bomb/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Gros piment cerise Big Bomb rouge vif, au fruit rond.

### bird-eye-italico/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit piment Bird Eye Italico rouge, allongé et pointu.

### bismarck/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Bismarck rouge, gros et bosselé, à pointe de scorpion.

### blot/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivron Blot au stade crème, marbré de violet.

### boia-quatrefoil/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Boia Quatrefoil Chocolate brun clair, trapu et très fripé.

### boldog/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Boldog rouge, allongé et effilé, légèrement fripé.

### bolivian-wild/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Bolivian Wild rouge, rond et de la taille d’une groseille.

### bombay-morich/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Bombay Morich rouge vif, long et terminé en pointe.

### brasileiro-tres-lobos/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Brasileiro Tres Lobos jaune, à trois lobes, dressé sur son pédoncule.

### capperino/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Capperino F1 rouge vif et rond, de la taille d’une balle de golf.

### cheiro-do-laranja/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit piment Cheiro do Laranja orange vif, en forme de lanterne.

### cherio-roxa/hero.webp
- Statut : done — CC-BY-SA-4.0 · Mptu22
- Taille : 1200 × 900
- Sujet : Petits piments Cheiro Roxa rouge pourpre, légèrement lobés, sur leurs tiges.

### chocolate-banana/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivron Chocolate Banana brun chocolat, long et courbé.

### cubo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivron Cubo Orange orange profond, de forme carrée.

### dong-xuan-market/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Dong Xuan Market rouge, en tonnelet terminé par une petite pointe.

### dragon-claw/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Dragon Claw rouge foncé, long, lisse et courbé.

### dragons-toe/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Dragon’s Toe rouge vif, long, ridé et tordu en griffe.

### ear-bob/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit piment Ear Bob rouge, rond et aplati, terminé par une pointe marquée.

### ecuadorian-devil/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit piment Ecuadorian Devil rouge orangé, en forme de tonnelet.

### fluorescent-scarlet/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit piment Fluorescent Scarlet rouge vif, long et mince.

### giant-chocolate-rocoto/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Gros Giant Chocolate Rocoto brun chocolat, trapu et anguleux.

### heart-thromb/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Heart Thromb rouge, en forme de cœur.

### heavyweight-hybrid/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Grand poivron Heavyweight Hybrid Yellow, jaune doré, carré et charnu.

### jamaican-red-mushroom/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Jamaican Red Mushroom rouge foncé, trapu et évasé comme un chapeau.

### jigsaw-moruga/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Jigsaw x Moruga rouge profond, bosselé et terminé par une petite queue.

### jwala-finger-hot-indian/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Jwala rouge, fin et légèrement ridé.

### kardoula/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Kardoula rouge vif, en forme de cœur.

## Vingt-cinquième lot de portraits du catalogue · 18 décembre 2026

### komtesa/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit poivron Komtesa rouge et rond, dressé sur le plant.

### ks-starrgazer/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit piment KS Starrgazer rouge profond, fin et dressé sur son pédoncule.

### kusburnu/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit piment Kuşburnu rouge vif, fin et dressé sur le plant.

### lamuyo-f1/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Grand poivron Lamuyo F1 rouge, allongé et large.

### lazzaretto/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Lazzaretto Chocolate brun chocolat, allongé et légèrement bosselé.

### little-bastard/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit piment Little Bastard rouge, ridé et en forme de tonnelet.

### loran/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivron Loran mûr rouge, grand et de forme carrée.

### lucifers-lemons/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit piment Lucifer’s Lemons jaune vif et rond, à calice jaune.

### macarena/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Macarena rouge sombre, effilé comme une pointe de lance.

### marbles/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Grappes de petits piments Marbles ronds et dressés, crème, jaunes, violets, orange et rouges.

### mayan/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Mayan Brown brun brillant et allongé.

### mechico/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit piment Mechico rouge mûr, à la forme conique.

### milder-spiral/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Milder Spiral rouge, très long et recourbé en spirale.

### multicolour-acorn/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit piment Multicolour Acorn rouge à maturité, en forme de gland.

### mustard-ghost-scorpion/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Mustard Ghost Scorpion jaune moutarde, à la peau profondément ridée.

### mystic-nebula/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Mystic Nebula crème pêche marbré de violet foncé, à la peau légèrement ridée.

### ninfadora/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Ninfadora rouges et ronds sur un plant au feuillage panaché.

### north-star-f1/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit poivron North Star F1 rouge, cubique et à quatre lobes.

### numex-6-4-heritage/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment NuMex Heritage 6-4 vert, long et lisse, au stade de récolte.

## Vingt-sixième lot de portraits du catalogue · 18 décembre 2026

### okrasny-zvonek/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Okrasny Zvonek rouge vif, en forme de lampion.

### orange-blob/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Orange Blob orange vif, trapu et couvert de plis profonds.

### orange-dream/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Orange Dream orange vif, très rugueux, à pointe saillante.

### peron/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Rocoto Peron rouge et rond.

### pickles-blood/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Pickle’s Blood conique, cramoisi marbré de violet.

### pimenta-de-cheiro-do-para/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit piment Pimenta de Cheiro do Pará jaune vif, en forme de lanterne et pendant sur le plant.

### pimenta-la-macarena/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Pimenta La Macarena jaune orangé, en forme de goutte.

### pink-habanero/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Pink Habanero allongé, rose orangé doux.

### pink-spiral-reaper/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Pink Spiral Reaper rouge carmin, allongé et bosselé.

### pinot-noir-f1/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivron Pinot Noir F1 rouge violacé profond et de forme carrée.

### piriz/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit piment Piriz orange chaud, dodu et presque en cœur.

### psypepper/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit piment PsyPepper allongé, blanc nuancé de violet et de jaune, avec une petite pointe.

### purple-smudge/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Gros poivron Purple Smudge Gold jaune doré, carré et marqué de violet foncé.

### red-dd/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Red x DD rouge intense, allongé et dressé sur son pédoncule.

### rocoto-mini-olive/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit piment Rocoto Mini Olive rouge bordeaux et ovoïde comme une olive.

### rocoto-orange-cap-867/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Rocoto Orange CAP 867 orange vif, rond comme une petite pomme.

## Vingt-septième lot de portraits du catalogue · 18 décembre 2026

### rocoto-quantash/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Rocoto Quantash rouge, à quatre pans et aux bords arrondis.

### rocoto-rio-huallaga/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Rocoto Rio Huallaga jaune orangé, rond et de la taille d’une clémentine.

### rocoto-sukanya-white-flower/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Rocoto Sukanya White Flower jaune orangé, rond comme une pomme.

### romanian-tomato/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivron Romanian Tomato Pepper rouge bordeaux, arrondi et aplati comme une tomate.

### rrc-420-moruga-scorpion/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : RRC‑420 Moruga Scorpion rouge vif, compact et profondément ridé.

### salatiga-orange-block/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivron Salatiga Orange Block orange mandarine, charnu et carré.

### salmon/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Salmon rouges, minces, à bout arrondi, dressés en grappe.

### sativa-rosso/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivron Rosso rouge vif, long et se terminant en pointe douce.

### tears-of-fire/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Tears of Fire rouge, charnu et en forme de goutte.

### telica/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Jalapeño Telica rouge profond, allongé et à bout arrondi.

### the-endorphinator/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment The Endorphinator rouge intense, noueux et fortement ridé.

### tiger-thunder/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Tiger Thunder rouge, mince et légèrement bosselé, sur un plant au feuillage panaché.

### umorok-red-ghost/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Umorok Red Ghost rouge vif, ridé et terminé par une petite pointe en crochet.

### why-not/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Why Not blanc crème, à peau texturée, terminé par une petite queue.

### wild-purple-guatemala/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit piment Wild Purple Guatemala rouge vif et pointu, sur un plant au feuillage sombre.

### wrinkled-old-man/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Wrinkled Old Man rouge, fripé et allongé.

## Vingt-huitième lot de portraits du catalogue · 18 décembre 2026

### 7-pot-lobotomy/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment 7 Pot Lobotomy jaune vif, allongé et étroit

### africansk/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Africansk rouge, conique et légèrement pointu

### aji-huanuco/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Aji Huánuco rouge vif, allongé et lisse

### antalya-dan/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Antalya Dan rouge et brillant, long et effilé

### bella-pianta/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Bella Pianta rouge, effilé et ridé

### belrubi/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Belrubi rouge, allongé et pointu

### big-red-mojo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Gros piment Big Red Mojo rouge profond à la peau bosselée

### bonnet-bell-hot/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit piment Bonnet Bell Hot jaune orangé en forme de poivron

### borg-9-chocolat-pheno-b/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Borg 9 Chocolat Pheno B brun, rugueux et prolongé d’une petite pointe

### btr-the-end/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment BTR × The End rouge, allongé, tordu et très ridé

### burundi-pheno-3/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Burundi Pheno 3 rouge sombre, étroit et arrondi au bout

### catarina/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit piment Catarina rouge vif, ovale et légèrement pointu

### cha-cha/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Cha Cha ronds, orange, dressés sur leur branche

### cheiro-recife/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Cheiro Recife ronds et rouges, dressés sur leur branche

### chicanna/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Chicanna mûr, rouge, fin et allongé

## Vingt-neuvième lot de portraits du catalogue · 18 décembre 2026

- Campanilla : réutilise la [photo de Retama](https://commons.wikimedia.org/wiki/File:Pimiento_campanilla.jpg) déjà enregistrée sous `bishops-crown/fruit.webp` (CC BY-SA 3.0).

### cornel/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivron Cornel rouge, arrondi et légèrement aplati

### cream-fantasy/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Cream Fantasy blanc ivoire en forme de lanterne

### devils-naga-brain/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Devil’s Naga Brain rouge profond, couvert de bosses et de replis

### devon-flame/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Devon Flame mûr, rouge, long et mince

### dumas/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Dumas rouge brillant, rond et aplati comme une petite tomate

### early-perfect-italian/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivron Early Perfect Italian rouge mûr et pointu

### elephants-trunk/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Elephant’s Trunk rouge, très long, mince et courbé

### f6-variegated-mutant-brw-yellow-bouquet/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Grappe de piments blancs, jaunes, orange et rouges sur un rameau à feuilles panachées

### faddas-ac-101-b/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments ronds Faddas AC 101 B, marbrés de sombre

### florida-predator/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Florida Predator jaune vif, à la peau irrégulière et bosselée

### fox-purple-ghost-gnarly-ruby/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Fox Purple Ghost Gnarly Ruby rouge rubis et violet, allongé et noueux

### fujiwhara/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Fujiwhara couleur pêche, à la peau très ridée

### giant-orange-scorpion/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Gros piment Giant Orange Scorpion orange vif, ridé, à pointe recourbée

### giant-yellow-cardi/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Gros piment Giant Yellow Cardi Scorpion jaune vif, bosselé et contorsionné

### giant-yellow-scorpion/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Giant Yellow Scorpion jaune doré, froissé, en forme de lanterne

## Trentième lot de portraits du catalogue · 19 décembre 2026

### hj4-comets-tail-space/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment HJ4 Comets Tail Space rouge profond, long et torsadé

### hj5-helix-nebula-space/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment HJ5 Helix Nebula Space rouge, très long et légèrement torsadé

### hot-pops/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits fruits ronds du Hot Pops Purple, violets, jaunes et orange

### hua-ruea/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Hua Ruea rouge vif, long, fin et arqué

### hungarian-round/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Hungarian Round mûr, rouge et rond comme une petite pomme

### icicle-istapp/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Icicle/Istapp blancs et effilés, dressés sur leur branche

### iko-iko/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivron Iko Iko mûr, rouge orangé et lobé

### jalape-ntilde-o-fooled-you/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Jalapeño Fooled You vert, allongé et charnu

### jb-variegrande/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment JB Variegrande mûr, jaune orangé, rond comme une petite pomme

### jinda-thai/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Jinda Thai rouge vif, mince et pointu

### joes-round/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Joe’s Round mûrs, rouges et ronds

### kali-mirch/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Kali Mirch longs et minces, l’un noir brillant et l’autre rouge mûr

### keystone-resistant/hero.webp
- Statut : done — public-domain · Robert L. Jarret (USDA, ARS)
- Taille : 401 × 355
- Sujet : Quatre poivrons Keystone Resistant Giant récoltés, rouges ou en cours de maturation

### krakatoa/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Krakatoa rouge feu, coniques et pointus

### large-orange-thai/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Large Orange Thai orange vif et allongé

### lazzaretto-abruzzese/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Lazzaretto Abruzzese rouge mûr et allongé

## Trente et unième lot de portraits du catalogue · 19 décembre 2026

### lord-voldemort-moruga/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Lord Voldemort × Moruga Brown brun foncé, bosselé et ridé

### ma-warthog/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment MA Warthog rouge vif, tordu et très ridé

### macska-sarga/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Macska Sarga mûr, allongé et jaune brillant

### magma-rotondo-variegata/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments ronds sur un rameau panaché, de violet sombre à rouge rayé de vert

### menderes-aci-kil/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Menderes Aci Kil vert, long et mince

### meringue-ghost-scorpion/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Meringue Ghost Scorpion blanc crème, bosselé et contorsionné

### mini-choc-bell/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivron miniature Mini Choc Bell brun chocolat

### naga-khorika/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Naga Khorika rouge foncé, ridé et effilé

### nagabon/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Nagabon rouge mûr, trapu et plissé

### nha-tang-market/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Nha Tang Market rouge mûr, fin et allongé

### peruvian-creole/hero.webp
- Statut : done — public-domain · Robert L. Jarret (USDA, ARS)
- Taille : 413 × 405
- Sujet : Piments Peruvian Creole récoltés, allongés, orange et verts

### pimenta-leopard/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Pimenta Leopard rouge bordeaux, aux renflements symétriques

### poblano-vsrp/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Poblano × VSRP violet rayé, large aux épaules et effilé

### poseidon/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Poseidon rouge, allongé et pointu comme une corne

### red-squash/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Red Squash rouge vif, aplati aux contours lobés

### red-wine-ufo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petit piment Red Wine UFO rouge vin, rond et aplati

## Trente-deuxième lot de portraits du catalogue · 19 décembre 2026

### orozoco/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Orozoco rouge brun, long, mince et légèrement courbé

### pimenta-black-bhut/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Pimenta Black Bhut violet presque noir, allongé et ridé

### prik-chi-faa/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Prik Chi FAA mûr, rouge vif, fin et allongé

### purple-ghost-scorpion/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Purple Ghost Scorpion rouge à nuances violettes et à pointe recourbée

### purple-naga-jolokia/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Purple Naga Jolokia violet profond, allongé et pointu

### purple-reaper/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Purple Reaper violet foncé, bosselé et prolongé d’une petite pointe

### reaper-boc/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Reaper × BOC orange, irrégulier et bosselé, à petite pointe

### reaper-sbagliato/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Reaper Sbagliato Orange orange vif, à la peau ridée

### rocoto-pineapple/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Rocoto Pineapple ovale et orange doré

### st-lucia-island/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment St. Lucia Island rouge mûr, rond et profondément côtelé

### trinidad-scorpion-chocolate/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Trinidad Scorpion Chocolate brun chocolat, ridé, à pointe recourbée

### xion-mutant/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Xion Mutant mûr, rouge, aux replis noueux

## Trente-troisième lot de portraits du catalogue · 19 décembre 2026

### aji-francos/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Aji Francos orange mûr, allongés et légèrement plissés.

### canoncito-new-mexico/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Trois fruits mûrs du piment Cañoncito, allongés, rouges et de formes variées.

### habanero-mild-orange/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Habanero Mild Orange orange vif, en forme de lanterne.

### jess-moranga/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Jes’s Moranga Purple Peach pendants, couleur pêche à plages pourpres.

### ma-daisy-cutter-flat/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments MA Daisy Cutter Flat jaune orangé, aplatis et lobés.

### pimenta-bela/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Pimenta Bela Purple allongés, violet foncé puis rouge vif.

### pimenta-cougar/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Pimenta Cougar ridés, rouge sombre et brun rougeâtre.

### rocoto-chocolate-ps/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Rocoto Chocolate PS brun, long et conique, entier et en coupe à graines noires.

### teapot/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments allongés de la sélection Teapot Red, rouge vif.

### tuono/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Tuono F1 fins et légèrement plissés, verts puis rouges.

## Trente-quatrième lot de portraits du catalogue · 19 décembre 2026

### 7-pot-burgundy/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments 7 Pot Burgundy ronds, bordeaux, à peau légèrement plissée.

### abchazskij-ostruyi/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Abchazskij Ostruyi rouges et verts, longs et pointus.

### aji-tapachula/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Aji Tapachula rouge vif et verts, ronds comme des cerises.

### albaregia/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivrons Albaregia à épaules larges, du jaune pâle à l’orange-rouge.

### alma-picante/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Alma Picante rouges, ronds comme des cerises, avec un fruit vert.

### black-horse/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux poivrons Black Horse, l’un violet presque noir et l’autre rouge sombre.

### boule-de-feu/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Boule de Feu ronds et rouge vif.

## Trente-cinquième lot de portraits du catalogue · 19 décembre 2026

### big-daddy/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivrons doux Big Daddy Purple, lilas pâle et rouge chocolat.

### black-ghost/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Black Ghost allongés, noirs, verts et rouges selon la maturité.

### black-phantom/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Black Phantom Orange, orange pâle moucheté de violet et de noir.

### coffee/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Coffee brun café, arrondis à allongés, avec des nuances vertes.

### cozumel/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Cozumel allongés, jaunes, orange et rouges, avec des côtes fines.

### golden-nuggets/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Golden Nuggets dorés au milieu du feuillage panaché.

## Trente-sixième lot de portraits du catalogue · 19 décembre 2026

### bird-aji/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Bird Aji arrondis, rouge vif et verts.

### carboruga/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Carboruga Red allongés, rouges et très ridés.

### cartel-karen/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Cartel Karen crème, irréguliers et parfois marbrés de violet.

### gabi-hot-wax/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Gabi Hot Wax allongés, jaune citron, orange et rouge sombre.

## Trente-septième lot de portraits du catalogue · 19 décembre 2026

### ata-ijosi/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Ata Ijosi rouges, dressés en grappe

### bonzi/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Minuscules piments Bonzi rouges, dressés sur leur rameau

### hj6-pulsar-space/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment HJ6 Pulsar Space mûr, rouge et très allongé

### kroo-town-street-market/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Kroo Town Street Market rouge mûr en forme de lanterne

### la-fournaise/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment La Fournaise rouge vif, à la peau profondément plissée

### lanterna-de-foc/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Lanterna de Foc orange vif, étroits et dressés

### mirch-masala/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Mirch Masala rouge, mince et allongé

### razzamatazz/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Razzamatazz dressés, violets, jaunes, orange et rouges

## Trente-huitième lot de portraits du catalogue · 19 décembre 2026

### burundi-pheno-1/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Burundi Phénotype 1 rouges, de forme conique.

### cobachina/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Cobachina Orange ronds, de couleur orange vif.

### faddas-moruga/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Faddas Moruga White crème, bosselés, à courte queue de scorpion.

### fatboy/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Fatboy Yellow longs, charnus et jaune vif.

### hanoi/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Hanoi Red allongés et lisses, verts et rouge foncé.

### holly-anne/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Holly-Anne dressés, verts, jaunes et rouges.

## Trente-neuvième lot de portraits du catalogue · 19 décembre 2026

### 7jpn/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments 7JPN Black noirs à côtes marquées, avec des plages orange.

### artiglio-di-drago/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Artiglio di Drago rouge vif, recourbés et pointus.

### japanese-lantern/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Japanese Lantern ronds, violets, jaunes, orange et rouges.

### joes-long-purple-haze/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Joe’s Long Purple Haze étroits, violets presque noirs et rouges.

### ljubo-palm/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Gros poivrons Ljubo’s Palm rouges, allongés et lobés.

### purple-peach-reaper-ds/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Purple Peach Reaper DS violets, très bosselés, à pointe fine.

## Quarantième lot de portraits du catalogue · 19 décembre 2026

### improved-naga/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Improved Naga rouges, charnus et allongés, à peau légèrement ridée.

### madame-paraplu/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Madame Paraplü coniques et striés, du vert crème au rouge brun.

### mocha-swirl/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivrons Mocha Swirl striés de crème avant maturité, puis de brun et de rouge.

### mustard-tiger/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Mustard Tiger ronds, crème et violets avant maturité puis brun foncé.

## Quarante et unième lot de portraits du catalogue · 19 décembre 2026

### bagc-carliston/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Longs piments Bağcı Çarliston, d’un vert tirant sur le jaune.

### mem-jolokia/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Mem Jolokia dressés, verts clairs et rouge vif.

### purple-flowered-chacoense/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Purple Flowered Chacoense minuscules, dressés, verts et rouges.

## Quarante-deuxième lot de portraits du catalogue · 19 décembre 2026

### hydra/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Fruits Hydra rouges et verts, bosselés et terminés par une petite queue.

### rocoto-onore/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Rocotos rouges ovales, dont un ouvert sur ses graines noires.

## Quarante-troisième lot de portraits du catalogue · 19 décembre 2026

### alotenango/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Deux piments Alotenango rouges et un vert, ronds et légèrement aplatis.

### baumchili-rocoto/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Rocotos Baumchili rouges et charnus, dont un ouvert sur ses graines noires.

### pueblo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Grappe de piments Pueblo cylindriques et dressés, rouges et verts.

## Quarante-quatrième lot de portraits du catalogue · 19 décembre 2026

### barbaros-antipodes/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Barbaros Antipodes rouges et vert, aux épaules larges et à pointe courte.

### cumari-colorado-red-f7/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Fruits Cumari Colorado Red F7 rouges, allongés et légèrement ridés.

### lavender/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Lavender Peach lisses, nuancés de pêche et de violet lavande.

### piment-sauvage-enrage/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments enragés dressés, rouges et verts, au bout de fins pédoncules.

### purple-princess/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Purple Princess dressés, verts ou rouge violacé, sur un feuillage sombre.

## Quarante-cinquième lot de portraits du catalogue · 19 décembre 2026

### martinique/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Martinique courts et trapus, du rouge orangé au rouge franc.

### moruglah/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Fruits Moruglah très bosselés, rouges et rouge orangé, dont un à petite queue.

### pdn-douglah-1-1/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments PDN x Douglah 1.1 bosselés, brun chocolat à presque noirs.

### rocoto-p-360/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Rocotos P 360 jaunes et ronds, dont un ouvert sur ses graines noires.

## Quarante-sixième lot de portraits du catalogue · 19 décembre 2026

### aji-bodysnatcher/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Aji Bodysnatcher jaunes et verts, longs et bosselés, pendants sur le plant.

### aji-lily-teolinda/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Fruits Aji Lily Teolinda allongés et pendants, crème à orange, rayés de rouge orangé.

### aji-monagre/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Fruits rouges Ají Monagre, coniques et allongés comme des cornes.

### bulgarian-apple/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Bulgarian Apple ronds, pendants, du vert pâle au rouge en passant par l’orange.

### chilito-de-simojovel/hero.webp
- Statut : done — public-domain · Robert L. Jarret, USDA Agricultural Research Service
- Taille : 480 × 328
- Sujet : Fruits coniques dressés, verts, orange et rouges, sur le plant de Chilito de Simojovel conservé par l’USDA.

## Quarante-septième lot de portraits du catalogue · 19 décembre 2026

### 7-pot-congo-sr-gigantic/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Grands piments rouges 7 Pot Congo SR Gigantic, en lanterne et très ridés.

### aquiel/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Aquiel F4 orange vif, aux silhouettes trapues et bosselées.

### bbg-hellwalker/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Fruits BBG Hellwalker Peach, bosselés et marbrés de violet et de pêche.

### beni-highland/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Beni Highland jaunes et verts, allongés et pointus, sur le plant.

### billy-goat/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Billy Goat rouge vif et rouge orangé, courts et à larges épaules.

### black-dracharys/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Black Dracharys fins, violets presque noirs avec une joue pêche.

## Quarante-huitième lot de portraits du catalogue · 19 décembre 2026

### aji-brazilian-bonanza/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Aji Brazilian Bonanza rouges, pendants et allongés, sur deux pédoncules verts.

### alien-reaper-drops-lemon/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Alien Reaper Drops Lemon jaunes, allongés et terminés par une pointe.

### black-shark/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Fruits Black Shark coniques et rugueux, rouges bordeaux avec des plages sombres.

### black-thai/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Fruits Black Thai TQ longs et pointus, du noir violacé au rouge profond.

### blue-sky/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Blue Sky coniques et dressés, violets et rouges.

## Quarante-neuvième lot de portraits du catalogue · 19 décembre 2026

### archibo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Trois piments Archibo orange, lisses et légèrement lobés, sur le plant.

### bad-brains/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Bad Brains jaunes et orange, volumineux et légèrement plissés.

### black-kathumby/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Black Kathumby allongés, noir violacé ou marqués de bordeaux.

### bolivian-rainbow-sweet-giant/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Bolivian Rainbow Sweet Giant pendants, violet strié, jaune orangé et rouge.

### carbon-bhut-7-pot/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Fruits rouges Carbon Bhut x 7 Pot, pendants, bosselés et pointus.

### cp115/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments CP115 Chocolate bruns et fortement ridés, sur le plant.

### devils-rib/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Trois piments Devil’s Rib rouges, allongés et rainurés, à la pointe courbée.

## Cinquantième lot de portraits du catalogue · 19 décembre 2026

### deadpool/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Deadpool rouges, allongés et bosselés, à la pointe courte.

### ecuador-purple/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Ecuador Purple dressés, du violet au rouge en passant par le jaune et l’orange.

### faddas-reaper-perfume/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Faddas Reaper Perfume courts, rouges et irrégulièrement lobés.

### fat-bird/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Fat Bird rouge foncé, pendants, élargis aux épaules et pointus.

### fatahaba/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Fatahaba F3 dorés, courts et fuselés, sur un fond clair.

### frankenstein-bbg/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Frankenstein BBG rouges et bosselés sur le plant, avec un calice orangé.

### halloween-black-and-orange-thai/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Halloween Black and Orange Thai longs et fins, presque noirs ou orange vif.

### hawaiian-sweet-hot/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Hawaiian Sweet Hot coniques et dressés, rouges et vert clair.

## Cinquante et unième lot de portraits du catalogue · 19 décembre 2026

### daybreaker/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Daybreaker ronds, pourpres et rouges, aux stries orangées.

### indonesian-vareigated-sweet-sunshine/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Fruits longs et pointus, jaune orangé, du croisement Indonesian Variegated × Sweet Sunshine.

### jalahot/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Fruits Jalahot F1 cylindriques, rouges et vert foncé, à légères craquelures.

### jalapearl/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Jalapearl lisses à bout arrondi, rouge, vert sombre et violet presque noir.

### kobold-f1/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits poivrons Kobold F1 cubiques et lobés, verts et rouges sur le plant.

### little-blue/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petites gousses Little Blue violet pourpre, coniques et dressées.

### melrose/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivrons Melrose rouges et allongés, légèrement courbés.

### murasaki/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivrons Murasaki fins et allongés, violet foncé et rouge sombre.

## Cinquante-deuxième lot de portraits du catalogue · 19 décembre 2026

### jubilandska/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivrons Jubilandska allongés, à épaules larges, rouges et orange.

### lang-nepal/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Lang Nepal très longs et fins, rouges et verts, pendants sur le plant.

### major-pain-yaki-blue/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Major Pain x Yaki Blue coniques et bosselés, rouge sombre, orangés et violets.

### maui-purple-multicolor/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Maui Purple Multicolor dressés, violets, saumon et rouges.

### maya-black-blood/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Maya Black Blood fins, dressés et recourbés, noirs ou rouge orangé.

### medrano-f1/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Longs poivrons Medrano F1 à épaules larges, rouges et vert.

### mini-meanie/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Mini Meanie jaune soleil, fuselés et pointus.

### moruga-brain/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Moruga Brain Mustard trapus et très ridés, vert olive et moutarde.

## Cinquante-troisième lot de portraits du catalogue · 19 décembre 2026

### japones/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Japonés allongés et pointus, rouges et vert tendre.

### peperoncino-ciliegia/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments cerises Ciliegia Giallo ronds et lisses, jaune vif.

### petenero/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Petenero jaune orangé, ronds et lobés.

### picante-a-cuore/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Picante a Cuore en forme de cœur, rouges et vert, sur le plant.

### ramiro/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Longs poivrons Ramiro Orange fuselés, à pédoncules verts.

### redskin-f1/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivrons Redskin F1 rouges et vert, lobés, sur un plant compact.

### rocopica/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Gros fruits Rocopica Cross Large rouges, renflés et irréguliers.

## Cinquante-quatrième lot de portraits du catalogue · 19 décembre 2026

### sangria/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Sangria dressés, étroits et pointus, du violet au rouge avec des fruits orange.

### szegedi-paprika/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments De Boia Szegedi rouges, longs et légèrement courbes.

### thai-hot-compact/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Thai Compact courts et coniques, rouges et vert clair, dressés en bouquet.

### trinidad-pimento/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Trinidad Pimento rouges et rouge orangé, oblongs et lobés.

### turkish-snake/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Turkish Snake rouges, très longs, étroits et sinueux.

### wenks-yellow-hot/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Wenk’s Yellow Hot aux stades jaune, orange et rouge.

### zavory/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Zavory rouge vif, légèrement allongés et lobés.

## Cinquante-cinquième lot de portraits du catalogue · 19 décembre 2026

### st-lucia-seasoning/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments St Lucia Seasoning jaunes, oblongs et irréguliers.

### st-thomas-usvi/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments St Thomas USVI rouges et oblongs, à longs pédoncules.

### stalagtite/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Stalagtite White blanc crème, lisses et pointus, pendants sur la plante.

### turco-lungo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Trois piments Turco Lungo rouges, longs et recourbés.

### ungarische-kirschpeperoni/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments cerises hongrois rouges, dont un ouvert sur sa chair et ses graines.

### variegated-white-thai/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Variegated White Thai étroits et pointus, crème, orange et rouges.

### westlandia/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Westlandia de type cayenne, rouges, longs et pointus.

### yellow-siam/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Yellow Siam jaunes et orange, allongés et légèrement courbés.

## Cinquante-sixième lot de portraits du catalogue · 19 décembre 2026

### aji-pacay/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Longs piments Ají Pacay orange, étroits et pointus.

### aji-russian-yellow/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Ají Russian Yellow jaunes et verts, longs et pointus.

### ancho-l-pinky/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Gros piments Ancho L Pinky rouge sombre à brun chocolat.

### boyanska-kapiya/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivrons Boyanska Kapiya rouges en cônes larges.

### chervena-chuska-irish-grown/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivrons Chervena Chuska rouges en cônes aplatis.

### guindilla-larga/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Guindilla Larga Roja rouges, longs et pointus.

### royal-black/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Royal Black violets presque noirs et rouges, près d’une fleur blanche et violette.

### szechuan-girl-f1/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Szechuan Girl F1 rouges et verts, très longs et fins.

### thai-ladyfinger/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Thai Ladyfinger rouges, étroits, longs et aigus.

### tianjin/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Tianjin rouges en bouquets dressés.

### tricorno/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivrons Tricorno rouges, longs et recourbés.

### volcano/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Volcano longs et pointus, jaunes, rouges et verts.

## Cinquante-septième lot de portraits du catalogue · 19 décembre 2026

### aji-orange/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Aji Orange orange vif, longs et pointus.

### aji-red/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Aji Red translucides, rouges et orange, suspendus sous le feuillage.

### balls-of-fire/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Balls of Fire ronds, rouges et jaune pâle.

### berbere-hot/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Berbere Hot brun café, allongés et légèrement courbés.

### burke-backyard/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Burke Backyard coniques, rouges, orange et violets.

### cabai-burung-ungu/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Cabai Burung Ungu violets et rouges, fins et dressés.

### cancun/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Cancun ovoïdes, violet sombre, orange et rouges.

### cayembe/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Cayambe F1 rouges, étroits et recourbés.

### cheiro-goias/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Cheiro Goias rouges, oblongs et pendants.

### chilly-heatless/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Chilly Chilli dressés, orange et rouges.

### confetti/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Confetti violets, orange et rouges.

### earliest/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivrons Earliest Red rouges, courts et légèrement côtelés.

### esplendor/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Esplendor fins et dressés, violets et rouges.

### fuoco-della-prateria/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Fuoco della Prateria rouges et violets, à pointe arrondie.

### green-pearl/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Green Pearl vert olive et rouges, ovales et lisses.

### happy-birds/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Happy Birds F1 rouges en bouquets dressés.

### hungarian-death/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Hungarian Death rouges marqués de noir.

### indian-bullet/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Indian Bullet rouges, dressés en bouquets.

### korean-hot/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Très petits piments Korean Hot rouges, courts et coniques.

### ljuti/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Ljuti jaunes et verts, longs et pointus.

### nebru/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Nebru jaunes, trapus et irréguliers.

### nosegay/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Nosegay ronds, rouges, orange et jaune clair.

### orange-glow/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Orange Glow orange, allongés et pointus.

### pyramid/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Pyramid coniques, orange, rouges et violets.

### red-glow/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Red Glow rouges, longs et effilés.

### snacking-red/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Mini-poivrons Snacking Red rouges, longs et pointus.

### tomato/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Tomato Pepper rouges, aplatis et côtelés.

## Cinquante-huitième lot de portraits du catalogue · 19 décembre 2026

### 7-pot-ivory/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments 7 Pot Ivory crème, bosselés et terminés par une petite pointe.

### african-naga/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments African Naga rouges et jaunes aux formes irrégulières.

### aji-corita/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Aji Corita rouges et verts, lisses et pointus.

### aji-de-jardin/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Aji de Jardin rouges et violets, courts et pointus.

### aji-strawberry-drop/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Aji Strawberry Drop rouges et effilés.

### bahamian-beast/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Bahamian Beast Peach couleur pêche, trapus et bosselés.

### bbg-alchemy/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments BBG Alchemy jaune crème, bosselés, à calice foncé.

### bbg-pumpkin/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments BBG Pumpkin orange, aplatis et profondément lobés.

### big-riot/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Big Riot Chocolate bruns et très bosselés, à pointe recourbée.

### bih-jolokia-light/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Bih Jolokia Light Green vert clair, plissés et pointus.

### biker-billy-knight/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Jalapeños Biker Billy Knight rouges et violet sombre sur feuillage panaché.

### billy-boy-douglah/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Billy Boy Douglah rouges, trapus et largement plissés.

### black-fangs/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Black Fangs violet sombre et rouges, longs et pointus.

### black-fournaise/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Black Fournaise rouge marqué de noir, long et bosselé.

### black-hole-horizon/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Black Hole Horizon violet noir, courts et irréguliers.

### black-knight/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Black Knight violet presque noir et rouge sombre.

### black-peach-chupertinho-ninfadora/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Black Peach Chupertinho × Ninfadora F6, ronds et couleur pêche.

### blackbird-sr-71/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Blackbird SR-71 Chocolate brun chocolat, trapus et très bosselés.

### blood-ghost/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Blood Ghost rouges avec des zones violet sombre, bosselés et pointus.

### brasiliera-marimbondo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Brasiliera Marimbondo rouges, allongés et légèrement lobés.

### cabai-kopay/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Cabai Kopay rouges, très longs, fins et sinueux.

### carolina-snake/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Carolina Snake rouges, bosselés et recourbés en S.

### cc-jigsaw-brain-chillichump-exclusive/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments CC Jigsaw Brain rouge vif, longs et très plissés.

### cc-sahara-blaze/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments CC Sahara Blaze rouges, très pointus et dressés.

### choco-ghost-jami/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Choco Ghost Jami brun chocolat, allongés et très bosselés.

### diavoletto/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Diavoletto violets, longs, minces et torsadés.

### drax-in-fire/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Drax in Fire rouge orangé, épais et profondément plissés.

### dueling-horizon/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Dueling Horizon orange et bruns, bosselés et de formes variables.

### elicendio/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Elicendio rouge orangé, très fins et recourbés.

### embassy-naga/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Embassy Naga rouges, allongés et très ridés.

## Cinquante-neuvième lot de portraits du catalogue · 19 décembre 2026

### fantomas-multicolor/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Fantomas Multicolor violets, foncés et pointus.

### flourescent/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Flourescent Purple orange et rouges sur des tiges violettes.

### fruitgum-orange-multicoloured/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments FruitGum Orange Multicoloured orange, bosselés et allongés.

### fuszer/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Fuszer rouge foncé, lisses, longs et pointus.

### galabert/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Minuscules piments Galabert rouges, ovales, à longs pédoncules.

### ghorpion/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Ghorpion Peach orange, trapus et profondément lobés.

### godzilla-reaper/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Godzilla Reaper Peach couleur pêche, très bosselés et à pointe crochue.

### habareaper/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments HabaReaper rouges, trapus et lobés.

### harold-st-bart/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Harold St. Bart orange, charnus et lobés.

### hj2-meteor-space/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments HJ2 Meteor Space rouges, longs et sinueux.

### hj3-solar-flare-space/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments HJ3 Solar Flare Space orange, très fins et recourbés.

### hj9-big-bang-space/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments HJ9 Big Bang Space rouges, effilés et légèrement ondulés.

### indian-ghost/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Indian Ghost Chocolate brun foncé, plissés et pointus.

### iscream-scorpion/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Iscream Scorpion jaunes, courts et à petite pointe.

### jabba-da-hut/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Jabba Da Hut jaunes, à larges épaules et à pointe courte.

### joker/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments doux Joker rouges et verts, minces, recourbés et dressés.

### js-reaper-brains/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments JS Reaper Brains rouges, trapus et très plissés.

### juma/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Juma Yellow jaunes, oblongs et à pointe arrondie.

### kaleidoscope/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Kaleidoscope rouges et verts, oblongs et pendants.

### kaos/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Kaos rouges, allongés et plissés.

### kogi/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Kogi rouges et verts, longs et très fins.

### kraken/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Kraken brun chocolat, trapus et bosselés.

### le-diable/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Le Diable ambre et brun olive, courts et lisses.

### lingua-di-drago/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Lingua di Drago rouges, étroits et plissés.

### lord-ruthvendo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Lord Ruthvendo brun très sombre, longs et très bosselés.

### ma-daisy-cutter/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments MA Daisy Cutter jaunes, larges et lobés.

### madballz-chocolate-7-pot-burgundy/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Madballz Chocolate × 7 Pot Burgundy bruns, oblongs et côtelés.

### mahatara/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Mahatara Orange charnus et légèrement lobés.

### messicano-biker-billy/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Messicano Biker Billy Yellow jaune orangé, longs et courbés.

### mini-bonsai/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Mini-Chili Bonsai rouges, fins et dressés au-dessus du feuillage.

### minigum/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments MiniGum Orange très petits, oblongs et plissés.

### mojo-scoundrel/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Mojo Scoundrel ocre et rouge brun, allongés et plissés.

### monster-naga/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Monster Naga Brown bruns, longs et fortement plissés.

### naga-7-pod/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Naga × 7 Pod rouges, lobés et légèrement bosselés.

### naga-twister/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Naga Twister Black très sombres, plissés et terminés en pointe.

### naranja/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Naranja orange, oblongs et pendants.

### nasetto/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Nasetto rouges, ovales et lisses.

## Soixantième lot de portraits du catalogue · 19 décembre 2026

### nepalese-bell-b/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Nepalese Bell verts et rouges en forme de cloche aplatie.

### odin/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Odin Chocolate bruns et bosselés, à petite pointe.

### peach-drax/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Peach × Drax pêche, profondément plissés et à pointe crochue.

### peach-jes/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Peach Jes pêche et oblongs, dont un ouvert.

### peber-cserko/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Cserko ronds, rouges et verts.

### peber-green-curry-chabai/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Green Curry Chabai verts, étroits et pointus.

### peber-pintea-pg2/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Pintea rouges et verts, longs et sinueux.

### peperoncino-calabrese-big/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Peperoncino Calabrese Big rouge foncé, oblongs et à longs pédoncules.

### peperoncino-messicano-o-acrata-biker-billy/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Peperoncino Messicano o Acrata Biker Billy rouges et recourbés.

### peppa-purple-tangerine/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Peppa Purple Tangerine violets, orange et rouges.

### petit-cevenol/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivrons Petit Cevenol rouges, allongés et légèrement côtelés.

### phat-karen/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Phat Karen violets, courts et légèrement plissés.

### phiringi-jolokia/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Phiringi Jolokia rouges et oblongs à longs pédoncules.

### phr-v-1/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments PHR v1 rouges, lisses et pointus.

### pickersgills-orange/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Pickergill’s Orange oblongs et pointus.

### pimenta-jolokia-ice/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Pimenta Jolokia Ice violets et orangés, de formes irrégulières.

### pimenta-morango/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Pimenta Morango rouge sombre, courts et pointus.

### poivron-anaconda-geant/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivrons Anaconda Géant rouges, très longs et terminés en pointe.

### puma-bubblegum-yellow/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Puma Bubblegum Yellow jaunes, ovales et bosselés.

### purple-cacho-white-leaf/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Purple Cacho White Leaf marbrés de violet et de vert.

### purple-thai/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Purple Thai violets, courts et pointus.

### purple-uprising/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Purple Uprising Red rouges à épaules larges.

### putapario/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Ají Putapario orange et rouges, oblongs et dressés.

### rainforest/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Rainforest rouges, trapus et légèrement plissés.

### ramirobell/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivrons Ramirobell Choklad rouge brun, longs et courbés.

### reaper-jpgs/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Reaper × JPGS orange, très plissés et pointus.

### reaper-lava-volcano/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Reaper Lava Volcano bruns, trapus et très bosselés.

### reaper-moruga/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Reaper Moruga rouges et plissés à courte pointe.

### red-gum-tiger/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Red Gum Tiger rouges, plissés et légèrement pointus.

### red-torpedo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Red Torpedo rouges, longs et pendants.

### remmert/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Remmert ridés, rouges et bruns, rétrécis à la pointe.

### rh-lilac/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments RH Lilac violets et brun cuivré, à extrémités lobées.

### rimmerhus-big/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Rimmerhus Big Yellow jaunes, larges et lobés.

### rimmerhus-bloody-mary/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Rimmerhus Bloody Mary rouges, aplatis et plissés.

### rimmerhus-petite/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Rimmerhus Petite Rouge rouges, courts et ovoïdes.

### rimmerhus-purple-lemon/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Rimmerhus Purple Lemon jaune crème et violets, bosselés.

## Soixante et unième lot de portraits du catalogue · 19 décembre 2026

### roberto/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Roberto rouges, fins et recourbés.

### rocoto-guatemala/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Rocotos Guatemala Yellow jaunes, oblongs et à longs pédoncules.

### romanian-giallo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Romanian Giallo rouges, longs et effilés.

### romanian-sweet/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivrons Romanian Sweet jaune pâle et rouges, en cône large.

### rompedor/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Rompedor rouges, charnus et ovoïdes.

### saltillo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Saltillo rouges et verts, lisses et oblongs.

### salvatore-jones/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Salvatore Jones Yellow jaunes et légèrement plissés.

### secret-potion/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Secret Potion brun rouge, trapus et à petite pointe crochue.

### sepia-reaper/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Sepia Reaper brun chocolat, trapus et très bosselés.

### sigaretta-dolce/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Sigaretta Dolce verts, longs et recourbés, dont un ouvert.

### soul-squeeze/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Soul Squeeze orange aux lobes irréguliers.

### srtsl-sara-ragoonan-trinidad-scorpion/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments SRTSL rouges, longs, bosselés et pointus.

### star-scream/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Star Scream couleur pêche, courts et bosselés.

### testa-rossa-drax/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Testa Rossa Drax rouges, longs, effilés et plissés.

### testarossa/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Testarossa bosselés, orange et rouge brun.

### the-purple-dream/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments The Purple Dream violets, allongés et plissés.

### trinidad-hornet/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Trinidad Hornet rouges et fortement recourbés.

### trinidad-purple-viper/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Trinidad Purple Viper rouges à zones violettes, oblongs et bosselés.

### trinidad-scorpion-sunrise/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Trinidad Scorpion Sunrise rouges, trapus et plissés.

### uchu-creme-trinidad-purple-coffee/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Uchu Creme × Trinidad Purple Coffee F6 rouges et violet sombre, étroits et pointus.

### v-2/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Chile V. 2 jaune crème, charnus et pointus.

### variegated-calcutta/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Variegated Calcutta crème et verts sur la plante.

### variegated-cobra/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Variegated Cobra rouges et longs sur un feuillage panaché.

### variegated-mutant-dracula/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Variegated Mutant Dracula violet noir et rouges, étroits sur feuillage panaché.

### venezuelan-purple/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Venezuelan Purple ronds, violets et rouges.

### venus-von-willendorf/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Venus von Willendorf rouges à épaules larges.

### vette/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Vette rouges, oblongs et lisses.

### violet-sparkle-tmlh-ninfadora/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Violet Sparkle × TMLH × Ninfadora violets sur feuillage panaché.

## Soixante-deuxième lot de portraits du catalogue · 19 décembre 2026

### aji-de-belen/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Ají de Belén du lot Peperhof, rouges, lisses et allongés.

### argent-f1-c-annuuum-pg3/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Poivrons Argent F1 jaune doré, à quatre lobes.

### bbg-purple-ghost-scorpion/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments BBG Purple Ghost Scorpion orange, courts et à pointe arrondie.

### bbm-scorpion/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments BBM × Scorpion Red, rouges, charnus et pointus.

### boldog-whp/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Boldog WHP rouge orangé, oblongs et bosselés.

### bolivar-de-minas-gerais/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Bolivar de Minas Gerais orange et rouges, lisses et oblongs.

### carolina-tiger/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Carolina Tiger orange et violacés, aux formes irrégulières.

### cobra-india/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Cobra India rouges et verts, fins et recourbés.

### crazy-head-dd/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Crazy Head DD rouges et presque noirs, allongés et bosselés.

### dynamite-dundicut/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Dynamite Dundicut jaunes et orange, longs et recourbés.

### pandemonio/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Pandemonio violet sombre, recourbés et bosselés.

### pimenta-jolokia-peach-fire/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Pimenta Jolokia Peach Fire violets et pêche, aux épaules larges.

### podzilla/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Podzilla rouges, très plissés et souvent pointus.

### poison-tail/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Poison Tail rouges, bosselés et à pointe recourbée.

### purple-massacre/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Purple Massacre Brown bruns et bosselés, à pointe recourbée.

### roxa-lantern/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Roxa Lantern rose violet et orangés, pendants et lobés.

### sombrero/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Sombrero orange, fins et dressés au-dessus du feuillage.

### tenerife/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Tenerife rouges, charnus et à extrémités arrondies.

### tongues-of-fire/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Tongues of Fire rouges, minces et dressés en bouquets.

### turdcicle/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Turdcicle Peach couleur pêche, allongés et bosselés.

## Soixante-troisième lot de portraits du catalogue · 19 décembre 2026

### 7-pot-brown-gravedigger/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments 7 Pot Brown Gravedigger ocre et bosselés.

### chinese-pot-chilli/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Chinese Pot rouges et verts, au-dessus du feuillage.

### jays-gold-scorpion/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Jay’s Gold Scorpion brun doré, bosselés et de formes variables.

### maui/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Maui Purple violet noir et rouges, fins et dressés.

### moruga-blend/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Moruga Blend rouges, trapus et très bosselés.

### naga-raja-mirch/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Naga Raja Mirch rouges, allongés et très plissés.

### robertos-cuban-seasoning/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments Roberto’s Cuban Seasoning rouges et aplatis.

### schottianum-red-flower/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits fruits verts et ronds de Capsicum schottianum Red Flower.

## Soixante-quatrième lot de portraits du catalogue · 19 décembre 2026

### coracao-de-boi/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piments Coração de Boi Orange F2, orange pâle et en forme de tonnelet.

### venezuela-tiger/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Gros piments Venezuelan Tiger verts et rouge orangé, oblongs et lobés.

## Bilan du catalogue · 19 décembre 2026

1407 variétés illustrées sur 1417. Les 10 fiches encore sans portrait direct et les motifs figurent au [registre de relecture](docs/content/revue-catalogue-2026-12-16.md#bilan-des-portraits).

## Soixante-cinquième lot de portraits du catalogue · 19 décembre 2026

### pi-260560/hero.webp
- Statut : done — public-domain · Robert L. Jarret (USDA, ARS)
- Taille : 386 × 439
- Sujet : Fruit rouge allongé et pendant de PI 260560 sur le plant de la collection USDA

### pi-260567/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Petits piments rouges en forme de haricot du lot commercial Gorol nommé PI 260567

### pi-49793-sao-paulo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 960
- Sujet : Piment rouge et côtelé du lot commercial vendu sous le nom PI 49793 São Paulo

### tesuque-pueblo/hero.webp
- Statut : done — generated · Brindilo
- Taille : 1200 × 900
- Sujet : Piment Tesuque Pueblo mûr, rouge et allongé

## Portraits des fiches de référence · 20 décembre 2026

| Fiche | Image | Provenance |
| --- | --- | --- |
| Capsicum friburgense | `friburgense/hero.webp` (465 × 627) | Photo CC BY 4.0 de Gloria E. Barboza, détail du panneau B de la figure 65 de [PhytoKeys](https://phytokeys.pensoft.net/issue/3790/pdf/816508#page=193). |
| BRS Mari | `brs-mari/hero.webp` (1 200 × 800) | Générée à partir de la [description de la cultivar par Embrapa](https://www.alice.cnptia.embrapa.br/alice/bitstream/doc/783051/1/281.pdf#page=2). |
| San Felipe Pueblo | `san-felipe/hero.webp` (1 200 × 800) | Générée à partir de la figure 6 et du tableau 1 de la [circulaire CR-679](https://pubs.nmsu.edu/_circulars/CR679/). |
| Pepper X | `pepper-x/hero.webp` (1 200 × 800) | Générée à partir des descriptions de [Guinness World Records](https://www.guinnessworldrecords.com/news/2023/10/pepper-x-dethrones-carolina-reaper-as-worlds-hottest-chilli-pepper-759706) et de [l’Associated Press](https://apnews.com/article/9c28d8cace1db200e1f9339e783cfbf3). |

1 416 fiches sur 1 422 ont un portrait direct. Les six fiches restantes figurent au [registre de relecture](docs/content/revue-catalogue-2026-12-16.md#bilan-des-portraits).

## Portraits fondés sur les galeries de Gorol · 20 décembre 2026

| Fiche | Image | Référence |
| --- | --- | --- |
| Red Delight | `red-delight/hero.webp` (960 × 1 200), générée | [Fruits rouge orangé, trapus et légèrement lobés](https://www.gorolchilli.cz/eshop/red-delight-iso) |
| Recurvatum Red Flower | `recurvatum-red-flower/hero.webp` (960 × 1 200), générée | [Fleur crème tachée de pourpre du lot cultivé par Gorol](https://www.gorolchilli.cz/eshop/c_recurvatum_embu-guacu) |

1 418 fiches sur 1 422 ont un portrait direct. Les [quatre fiches restantes](docs/content/revue-catalogue-2026-12-16.md#galeries-de-gorol--20-décembre-2026) manquent encore de documentation visuelle propre à leur variété.

## Dessins indicatifs des quatre dernières fiches · 20 décembre 2026

| Fiche | Image |
| --- | --- |
| Goan Hot Sweet | `goan-hot-sweet/hero.webp` |
| Kerela Kerela | `kerela-kerela/hero.webp` |
| Rocoto Choco Grande | `rocoto-choco-grande/hero.webp` |
| Rocoto Puerto Rico Red | `rocoto-puerto-rico/hero.webp` |

Les quatre croquis ont été générés au format 1 200 × 800. Les consignes complètes figurent dans le
[manifeste](packages/content/images.json). Les quatre dessins sont signalés sur les fiches et les cartes.
Le catalogue compte 1 418 portraits et 4 dessins indicatifs, soit 1 422 fiches illustrées sur 1 422.

## Sélections Kultursaat · 21 décembre 2026

Recherche par nom et espèce sur Wikimedia Commons sans photo libre attribuable
à ces quatre variétés. Portraits d’après les notices des sélectionneurs.

### pantos/hero.webp
- Statut : done — 2026-12-21, photoréaliste relu
- Alt FR : Poivron Pantos rouge foncé, large aux épaules et pointu.
- Prompt : Use case: photorealistic-natural. Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Format paysage 3:2. Fruit entier seul, centré, pédoncule vert compris, sur papier ivoire, lumière de fenêtre venant de gauche. Ombre de contact délicate. Un gros poivron Pantos mûr de 20 cm, rouge foncé brillant, environ trois fois plus long que large, chair épaisse, épaules larges légèrement côtelées, forme triangulaire allongée qui se termine en pointe. Disposé en diagonale, tige à gauche.

### lady-lou/hero.webp
- Statut : done — 2026-12-21, photoréaliste relu
- Alt FR : Poivron Lady Lou orange, long et effilé.
- Prompt : Use case: photorealistic-natural. Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Format paysage 3:2. Fruit entier seul, centré, pédoncule vert compris, sur papier ivoire, lumière de fenêtre venant de gauche. Ombre de contact délicate. Un poivron Lady Lou de 20 cm, orange franc brillant à maturité. Forme longue et étroite de triangle effilé, section ronde, épaule douce sans gros lobes, longueur environ cinq fois la largeur. Légèrement courbe. Tige à droite, pointe vers la gauche.

### sweet-dreams/hero.webp
- Statut : done — 2026-12-21, photoréaliste relu
- Alt FR : Poivron Sweet Dreams jaune pâle, étroit et pointu.
- Prompt : Use case: photorealistic-natural. Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Format paysage 3:2. Fruit entier seul, centré, pédoncule vert compris, sur papier ivoire, lumière de fenêtre venant de gauche. Ombre de contact délicate. Un poivron Sweet Dreams avant maturité complète, jaune très pâle uniforme, étroit et pointu, longueur 15 cm sur 3 cm de large. Légère courbure naturelle, surface cireuse avec de fines ondulations. Tige à gauche, diagonale discrète.

### fritz/hero.webp
- Statut : done — 2026-12-21, photoréaliste relu
- Alt FR : Petit poivron Fritz rouge carmin, conique et court.
- Prompt : Use case: photorealistic-natural. Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Format paysage 3:2. Fruit entier seul, centré, pédoncule vert compris, sur papier ivoire, lumière de fenêtre venant de gauche. Ombre de contact délicate. Un seul petit poivron à croquer Fritz mûr. Fruit court rouge carmin, forme conique trapue, pointe émoussée, deux fois plus long que large. Petites irrégularités naturelles et calice vert, vue en trois quarts.

## Sélection ReinSaat · 21 décembre 2026

### jalapeno-ruben/hero.webp
- Statut : done — 2026-12-21, photoréaliste relu
- Alt FR : Jalapeño Ruben rouge à fines stries couleur liège.
- Prompt : Use case: photorealistic-natural. Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Format paysage 3:2. Fruit entier seul, centré, pédoncule vert compris, sur papier ivoire, lumière de fenêtre venant de gauche. Ombre de contact délicate. Un seul piment Jalapeño Ruben à pleine maturité, rouge vif, charnu, cylindrique légèrement effilé au bout arrondi, long de 7 cm et large de 2,5 cm environ, quelques fines stries liégeuses longitudinales beige clair discontinues typiques du jalapeño, tige verte à gauche. Aucun autre aliment.

## Croisement de Jes Christiansen · 21 décembre 2026

### thunder-cacho-brown/hero.webp
- Statut : done — 2026-12-21, photoréaliste relu
- Alt FR : Piment Thunder Cacho Brown très long, fin et brun chocolat.
- Prompt : Use case: photorealistic-natural. Photographie éditoriale réaliste de magazine d'horticulture haut de gamme, objectif macro, faible profondeur de champ, lumière naturelle douce et directionnelle, matières vraies (cire du fruit, nervures des feuilles, terreau granuleux), couleurs riches et naturelles, fond de feuillage flou ou papier ivoire uni #F8F3E8 selon l'entrée, un seul sujet net qui occupe l'image, grande zone calme pour le texte de la page. Aucun texte, aucun chiffre, aucune lettre, aucun logo, aucune marque. Pas d'illustration, pas de dessin, pas de rendu 3D, pas d'aspect plastique, pas d'enfant. Format paysage 3:2. Fruit entier seul, centré, pédoncule vert compris, sur papier ivoire, lumière de fenêtre venant de gauche. Ombre de contact délicate. Un seul piment Thunder Cacho Brown mûr et entier, extrêmement long et mince comme un lacet, longueur 30 cm, largeur moins de 1 cm. Peau fine un peu ondulée et cireuse, couleur brun chocolat foncé, de petits reflets acajou. Une courbe sinueuse naturelle en S étiré, non enroulée, du pédoncule vert à gauche à la pointe effilée en bas à droite. Grande marge de papier ivoire autour de la silhouette entière, format horizontal.
