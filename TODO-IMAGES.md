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
