# TODO — Images à produire (pour ChatGPT Codex)

Point d'entrée Codex : [TODO-CODEX.md](TODO-CODEX.md) (images + Reddit). Ce fichier reste la liste des images.

Liste des images à générer ou à trouver. Le pipeline, les formats et le manifeste sont décrits dans
[docs/content/images.md](docs/content/images.md) ; la charte visuelle dans
[docs/design/charte-graphique.md](docs/design/charte-graphique.md) ; les fiches de
référence dans [docs/design/reference/](docs/design/reference/).

Règles (chemins et commandes corrigés le 2026-09-23) : une entrée par image ; le prompt est complet
et se suffit ; **jamais de texte dans l'image** ; format WebP, déposé dans
`apps/web/public/images/varieties/<chemin>` ; ajouter l'entrée au manifeste
`packages/content/images.json` (tableau d'objets, `"license": "generated"` **avec** son `prompt`) ;
`pnpm validate:content` puis `pnpm --filter web build` doivent passer ; statut `todo` → `done`
(ou `rejected` avec le motif, puis nouveau prompt).

## Priorité du 2026-11-05 : tout passer en photoréaliste

Décision du propriétaire ([charte graphique](docs/design/charte-graphique.md) § 2,
[ADR 0009](docs/decisions/0009-charte-premium-photorealiste.md)) : **le dessin à plat et la planche peinte sont
abandonnés.** Les entrées `done` ci-dessous gardent la trace de ce qui a été fait, mais leur style et leurs
« mains d'enfant » sont **obsolètes** : on ne les réutilise pas. Un prompt repris d'ici garde son sujet et prend
le style commun de la charte.

132 images sont à remplacer, par lots, chacun validé sur capture avant le suivant. Avant de générer, chercher une
vraie photo libre.

1. **Pilote** : Quickfire, Carolina Reaper et une étape du guide, pour régler le prompt commun.
2. **Parcours Commencer** : les 46 dessins à plat et la vignette corrigée à la main (`guide/*`).
3. **Fiches du catalogue** : les 85 planches peintes (`*/hero-illustration.webp` et `guide/*` botaniques).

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
