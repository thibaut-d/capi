# Familles du catalogue · premier tri du 18 décembre 2026

## Ce que le lecteur doit distinguer

    Air de famille · 7 Pot
    Que dit le nom ?   Des piments très forts associés à Trinidad.
    Ce qui change      La couleur, la forme et les parents déclarés.
    Types de Trinidad  Barrackpore · Chaguanas · Douglah
    Croisements        7 Pot Primo · Madballz · Naga × 7 Pod
    Nom trompeur       Elizabeth provient d’un Habanero Giant White.
    [Comparer les variétés]     [D’où vient cette information ?]

Maquette de travail. Ne pas attribuer une note commune ni une parenté certaine
à tout le groupe. Une fiche de variété conserve ses formes et ses notes.
Pour le second pilote, **Rocoto**, vérifier l’espèce dans chaque fiche, y compris
les noms locaux sans le mot Rocoto. Un nom seul ne suffit pas.

## Inventaire

Reproduire depuis la racine avec
`node scripts/build-family-candidates.mjs > docs/content/variety-families.json`.
Le [résultat](variety-families.json) confronte 26 pistes et quatre témoins au
référentiel et au relevé des semenciers du 22 septembre. Compter une forme par
couple identifiant et libellé de forme, un vendeur une seule fois par piste.
Les chiffres commerciaux incluent les identifiants sans fiche publiée.
Ils décrivent le relevé, pas nécessairement les stocks actuels. Des regroupements
automatiques anciens, comme « 7 pot » attribué à Bubblegum, demandent une relecture.

Le premier tri distingue les types (Rocoto, Jalapeño), les séries (NuMex, Sugar Rush)
et les croisements modernes (7 Pot). Écarter comme critères autonomes les couleurs
Black et Red, le terme générique Ají et l’origine Trinidad. Garder les autres pistes
à examiner. Les statistiques se chevauchent.

## 7 Pot · 33 fiches examinées

Les preuves sont les notices `sources/guide/varietes/<identifiant>/sources.md`
et les fiches du catalogue. Ce tri porte sur les déclarations, souvent commerciales,
sans validation génétique. Les alias ne créent pas de nouvelles fiches.

| Traitement proposé | Fiches | Motif |
| --- | --- | --- |
| Types et sélections à présenter ensemble | 7-pot-barrackpore, 7-pot-chaguanas, 7-pot-douglah, 7-pot-jonah, 7-pot-rennie, 7-pot-yellow, 7pot-brainstrain | Les notices relient explicitement le type ou sa sélection à Trinidad. |
| Croisements à présenter séparément | 7-pot-primo, 7-pot-katie, 7-pot-lava, 7-pot-lucy, 7-pot-madballz, 7-pot-nebru, 7-pot-prigo, 7-pot-shardana-bbg7, carbon-bhut-7-pot, madballz-chocolate-7-pot-burgundy, naga-7-pod | Au moins un parent déclaré relève du groupe. Pour Katie, l’identité précise du parent est discutée. Pour Carbon Bhut, ne pas déduire une origine du qualificatif commercial. |
| Homonyme à écarter | 7-pot-elizabeth | L’obtenteur décrit une sélection de Habanero Giant White. |
| Parenté à préciser | 7-pot-cinder, 7-pot-guty, 7-pot-infinity, bbg7-mamp, defcon | Ascendance indirecte, semis surprise, croisement spontané ou récits divergents. Infinity n’apparaît ici que grâce aux données d’identification. |
| Formes et lignées à départager | 7-pot-brown-gravedigger, 7-pot-bubblegum, 7-pot-burgundy, 7-pot-congo, 7-pot-congo-sr-gigantic, 7-pot-ivory, 7-pot-lobotomy, 7-pot-orange-sr-gigantic, 7-pot-slimer | Vérifier les couleurs, synonymes et sélections avant de relier ces fiches. Ne créer aucune lignée à partir d’un suffixe de couleur. |

L’identifiant supplémentaire `7-pot-sr` reste hors des 33 fiches publiées.
Les deux ajouts par rapport au relevé des 31 noms et alias sont Infinity et Naga × 7 Pod.
La publication attend la vérification des groupes, des formes et des liens inverses.

## Rocoto · contrôle par espèce

    Air de famille · Rocoto
    Nom local          Locoto peut aussi désigner un rocoto.
    Exemples           Alberto’s Locoto · Ají Lucento · Cuencano
    Ce qui change      La forme du fruit et son nom d’une région à l’autre.
    À distinguer       Rocopica Cross, Large est un croisement.

Les 42 fiches repérées par le nom ou un alias portent toutes l’espèce
*C. pubescens*. Le filtre d’espèce en retrouve 11 autres. Le champ
`speciesCheck.pubescensOnly` indique les résultats supplémentaires du filtre,
sans préjuger de la pureté d’une lignée.

- Les [notes d’Ají Lucento](../../sources/guide/varietes/aji-lucento/sources.md)
  et [de Cuencano](../../sources/guide/varietes/cuencano/sources.md) décrivent des
  rocotos d’Équateur. Les garder avec les deux Locoto, JB Variegrande, Le Diable,
  les deux Minirocoto, Rocky Road et San Miguel de Tucuman comme dix pistes de plus.
- La [notice de Rocopica](../../sources/guide/varietes/rocopica/sources.md) décrit
  un hybride avec *C. cardenasii* recroisé avec un rocoto. Le présenter à part.
- Pour [Peron](../../sources/guide/varietes/peron/sources.md), la mise à jour du
  21 novembre apporte la fiche de semencier absente en septembre. Maintenir le
  niveau de preuve commercial.

Restent 52 candidats au type, à contrôler pour les synonymes et les formes avant
publication. Les huit identifiants sans fiche variété restent exclus de la liste.

## 19 décembre · essai des fourchettes et des formes

Question du lecteur — « Jusqu’où vont les différences dans cette famille ? »
Afficher le nombre de fiches renseignées avec chaque fourchette. Ne jamais
interpréter une mesure absente comme un zéro. Séparer les parents et descendants
signalés à part dans le tri du 18 décembre. Conserver les estimations visibles.

| Groupe de travail | Hauteur déclarée ou dérivée | Force annoncée ou estimée |
| --- | --- | --- |
| 52 candidats Rocoto | 50 à 400 cm sur 33 fiches | 15 000 à 200 000 SHU sur 38 fiches |
| 7 types et sélections 7 Pot | 80 à 120 cm sur 4 fiches | 400 000 à 1 853 986 SHU sur 7 fiches |

Relevé de contrôle à partir des intervalles des fiches, bornes extrêmes incluses.
Pour Rocoto, reprendre la liste du filtre par espèce en retirant Rocopica.
Pour 7 Pot, reprendre seulement la première ligne du tableau de tri. Ne pas
recopier ces résultats dans les données de publication. Les recalculer au rendu
sur la liste effective et permettre de retrouver les fiches qui portent les bornes.

- La hauteur basse vient de [Green Olive](../../packages/content/varieties/rocoto-green-olive.json).
  Pour [Marlene](../../packages/content/varieties/rocoto-marlene.json), un vendeur
  indique jusqu’à 4 m **avec l’âge**, un autre 1 à 1,5 m. Garder la nuance près
  du chiffre. La borne basse de force vient aussi de Marlene. Pour
  [San Miguel de Tucuman](../../packages/content/varieties/san-miguel-de-tucuman.json),
  un même vendeur annonce 200 000 SHU en tête et 120 000 au plus dans le texte.
- [Yellow](../../packages/content/varieties/7-pot-yellow.json) porte les deux extrêmes
  de hauteur 7 Pot. Les bornes de force viennent de [Rennie](../../packages/content/varieties/7-pot-rennie.json)
  et [Douglah](../../packages/content/varieties/7-pot-douglah.json). La borne haute est estimée.
- Conserver les neuf formes sur leurs cinq fiches. Baumchili Rocoto en porte une,
  Manzano trois, Chaguanas deux, Rennie une et Brain Strain deux. Aucune carte
  supplémentaire pour ces couleurs. Rocoto Chocolate PS est décrit comme un
  croisement de rocotos, alors que la notice de Rocoto Mini Olive parle seulement
  d’hybride. Garder cette incertitude avant de publier la liste définitive.

### Maquette de lecture

    Air de famille · Rocoto
    Hauteur     50 cm à 4 m avec l’âge     33 sur 52
    Force       15 000 à 200 000 SHU        38 sur 52
    [D’où viennent ces chiffres ?]
    [Filtrer]     [Trier]
    … cartes de variétés avec leurs propres notes …
    À distinguer · Rocopica Cross, Large

## 19 décembre · deux brouillons de lecture

À relire avec les fourchettes et les listes de travail ci-dessus. Les liens
pointent sur les dossiers de preuve. Les chiffres commerciaux restent attribués.

### Air de famille · Rocoto

Un rocoto peut porter un autre nom. En Équateur, les semenciers décrivent
[Ají Lucento](../../sources/guide/varietes/aji-lucento/sources.md) et
[Cuencano](../../sources/guide/varietes/cuencano/sources.md) comme des rocotos.
Les deux donnent des fruits allongés à graines noires. Chez Lucento, ils se
coudent. Chez Cuencano, ils peuvent atteindre 14 cm selon Gorol.

**Comment reconnaître un fruit mûr ?** [Marlene](../../sources/guide/varietes/rocoto-marlene/sources.md)
rougit et sa chair est épaisse. [Green Olive](../../sources/guide/varietes/rocoto-green-olive/sources.md)
reste vert. Vérifie la couleur sur la fiche avant de cueillir.

**À distinguer.** [Rocopica Cross, Large](../../sources/guide/varietes/rocopica/sources.md)
descend d’un croisement avec une autre espèce. Le garder à part dans la comparaison.

Contrôle éditorial du 19 décembre — Olive Green Rocoto a déjà été fusionné avec
Green Olive. En revanche, les deux [Mini Olive](../../sources/guide/varietes/minirocoto-olive/sources.md)
restent séparés. Les catalogues diffèrent sur la maturité et l’un prévient
que les descendants peuvent varier. L’identité de la lignée reste incertaine.

### Air de famille · 7 Pot

Le nom 7 Pot renvoie ici à des piments très forts de Trinidad et à leurs
sélections. [Chaguanas](../../sources/guide/varietes/7-pot-chaguanas/sources.md)
porte le nom d’une ville de l’île. Sur le même plant, la forme des fruits peut
varier. [Douglah](../../sources/guide/varietes/7-pot-douglah/sources.md) brunit
en mûrissant. [Brain Strain](../../sources/guide/varietes/7pot-brainstrain/sources.md)
se reconnaît à ses nombreux plis.

**Lequel pique le plus ?** Pour [Rennie](../../sources/guide/varietes/7-pot-rennie/sources.md)
seul, les annonces vont de 400 000 à 1 100 000 SHU. Les notices ne donnent
aucune mesure comparable qui permettrait de départager tous les membres.

**À distinguer.** Malgré son nom, [7 Pot Elizabeth](../../sources/guide/varietes/7-pot-elizabeth/sources.md)
vient d’une sélection de Habanero Giant White d’après son obtenteur Gorol Chilli.

Contrôle éditorial — l’attribution de Brain Strain à un sélectionneur précis
reste à confirmer. Ne pas la présenter comme acquise.

## Passage du premier groupe 7 Pot en pilote · 19 décembre

La [fiche 7 Pot](../../packages/content/families/7-pot.json) reprend uniquement
les sept types et sélections de la première ligne du tri. La localisation de
Chaguanas et la diversité des fruits viennent de sa notice, la couleur de Douglah
et les plis de Brain Strain des leurs. Voir les liens du brouillon ci-dessus.
Pour Rennie, le texte du brouillon donnait des annonces partielles. La fiche
actuelle retient une borne haute plus large, à 1 400 000 SHU. Les fourchettes
publiées se recalculent à partir des fiches, sans ressaisir les annonces.
La liste n’établit ni une généalogie ni un seuil automatique de publication.
## Pilote Rocoto du 19 décembre 2026

La [fiche Rocoto](../../packages/content/families/rocoto.json) regroupe 47 fiches.
Le décompte exploratoire de 52 candidats inclut cinq cas laissés en attente.
Le recoupement par espèce sert à retrouver les noms sans « rocoto », pas à
attribuer automatiquement une famille.

- [Rocopica](../../sources/guide/varietes/rocopica/sources.md) reste à part,
  comme hybride interspécifique. [Rocoto Chocolate PS](../../sources/guide/varietes/rocoto-chocolate-ps/sources.md)
  est décrit comme un croisement entre deux rocotos.
- [Grande](../../sources/guide/varietes/rocoto-grande/sources.md) est en F2, encore instable.
- [Guatemala](../../sources/guide/varietes/rocoto-guatemala/sources.md) et
  [Guatemalan](../../sources/guide/varietes/rocoto-guatemalan/sources.md) restent à départager,
  tout comme [Mini Olive](../../sources/guide/varietes/rocoto-mini-olive/sources.md)
  et [Minirocoto Olive](../../sources/guide/varietes/minirocoto-olive/sources.md).
  Les noms commerciaux seuls ne justifient ni deux membres ni une fusion.
- Les synonymes déjà réunis sur Cristobal Colon, Manzano, Ecuadorian Red from Hell
  et Green Olive comptent une seule fois par fiche. Les couleurs décrites dans
  une fiche ne créent pas de membres supplémentaires.

### Noms voisins du 20 décembre

Les cinq fiches citées ci-dessus restent consultables séparément. Pour les deux
Guatemala, Bjarne’s dit Yellow dans le titre seul. Chilibaron indique orange
et CoqHot jaune orangé. La couleur seule ne permet pas de trancher la parenté.
Pour les deux Olive, South Devon Chilli Farm décrit un fruit qui finit bordeaux
et avertit d’une possible instabilité. Gorol décrit un vert clair et dit aussi
moutarde. Le lot vert de Bjarne’s est déjà traité dans Green Olive. Ne pas
fusionner ces noms ni attribuer un fruit à partir du seul mot Olive.
Gorol présente Grande Rojo F2 comme instable. Conserver cette mention sans
supposer une nouvelle lignée fixée. Les 47 membres ne changent pas.

## Sugar Rush · 21 décembre

Les quatre résultats du relevé donnent trois fiches de la série et un
croisement à distinguer. Les couleurs servent à reconnaître les fruits.
Elles ne démontrent pas à elles seules la filiation.

- [Peach](../../sources/guide/varietes/sugar-rush-peach/sources.md) est une
  sélection de Chris Fowler au pays de Galles.
- [Amarillo](../../sources/guide/varietes/sugar-rush-amarillo/sources.md)
  est la branche jaune selon la [fiche](../../packages/content/varieties/sugar-rush-amarillo.json).
  Son fruit trapu peut évoquer un habanero. Ne pas lui attribuer un parent direct.
- [Stripey](../../sources/guide/varietes/sugar-rush-stripey/sources.md)
  est décrite par Provenance Nursery comme issue de Peach. Cette parenté
  reste attribuée au vendeur.
- [Bih Jolokia × Sugar Rush Peach](../../sources/guide/varietes/bih-jolokia-sugar-rush/sources.md)
  est un croisement entre espèces selon Gorol. Son nom cite un parent.

## Ají Fantasy et Testanera · 21 décembre

- [White](../../sources/guide/varietes/aji-white-fantasy/sources.md) et
  [Stripey](../../sources/guide/varietes/aji-fantasy-stripey/sources.md)
  documentent la sélection finlandaise de Fatalii. Les variantes de nom
  Striped et Stripey V1 restent sur la seconde fiche. Pour
  [Cream Fantasy](../../sources/guide/varietes/cream-fantasy/sources.md),
  les descriptions ne prouvent pas le rattachement à cette sélection.
- La série commerciale Testanera rassemble trois descriptions de fruits
  initialement très foncés. La fiche de [Chocolate](../../sources/guide/varietes/testanera/sources.md)
  rapporte des attributions italienne et américaine contradictoires. Son
  identifiant est déjà pris, la famille utilise donc `serie-testanera`.
  [Magma](../../sources/guide/varietes/testanera-magma/sources.md) et
  [Green Sensation](../../sources/guide/varietes/testanera-green-sensation/sources.md)
  proviennent des descriptions de Gorol. L’hypothèse sur Pimenta da Neyde
  ne constitue pas un pedigree. Ne pas attribuer toute la série à un obtenteur.
- [Starfish](../../sources/guide/varietes/starfish/sources.md) reste une seule
  fiche avec ses formes. Le relevé ne justifie pas une famille supplémentaire.

## Jalapeño · 21 décembre

Les 17 membres sont nommés jalapeños ou décrits comme tels dans leurs fiches.
Le nom commercial ne garantit aucune ascendance commune. Le dossier de
[Pot-a-Peño](../../sources/guide/varietes/jalapeno-pot-a-peno/sources.md)
précise le port nain et celui de [TAM](../../sources/guide/varietes/tam-mild-jalapeno/sources.md)
documente le type doux. Les usages viennent des fiches, y compris pour
[Nadapeño](../../packages/content/varieties/nadapeno.json).
Le Fresno reste à part. Une comparaison de force, une ressemblance de forme
ou un parent jalapeño seul ne suffisent pas (Jalapearl, Scarlett, Jalahot).
Le slug de la fiche générique reste disponible à son adresse historique.

## Revue des 26 pistes · 21 décembre 2026

Les quinze nouvelles sélections couvrent 185 fiches distinctes. Les
[listes bilingues](../../packages/content/families/) donnent les membres et
le contre-exemple de chaque groupe. Les déclarations sont celles des
fiches, notamment du sous-titre, de l’origine et des points forts. Un groupe
peut présenter une sélection de fiches sans recenser tous les descendants.
Les 21 groupes réunis couvrent 260 fiches distinctes. Une même variété peut
être comparée par type ou par obtenteur, par exemple NuMex Piñata.

| Groupe | Fiches | Critère et limite |
| --- | ---: | --- |
| Habanero | 45 | Type déclaré ou sélection documentée, dont 7 Pot Elizabeth. Ni le goût seul d’Ají Habanero ni un alias seul ne suffisent. |
| Scotch Bonnet | 6 | Dont Mini Bonnet et Jamaican Hot. Scotch Brain est un croisement déclaré. |
| Cayenne | 26 | Type explicite dans les fiches. Black Fangs est comparé au cayenne pour son goût. |
| Pasilla | 2 | Pasilla Bajío et Holy Mole. Le poblano rouge séché est l’ancho. |
| Bode | 2 | Bode Roxa est décrit comme un Bode. La couleur violette seule ne suffit pas. |
| Cheiro | 7 | Terme commun. Cherio Roxa reste distinct malgré une possible inversion de lettres. |
| NuMex | 24 | Sélections de l’université du Nouveau-Mexique. [Barker’s Hot](../../packages/content/varieties/barkers-hot.json) n’a qu’une attribution de revendeur. |
| Fadda | 13 | Attribution à Fadda. La fiche de Poison Tail chez Peperhof ne nomme pas l’obtenteur. |
| Khang Starr | 8 | Y compris Lemon StarrBurst et Starrscream. MOA Scotch Bonnet reste un parent annoncé. |
| Drax | 16 | Attribution dans les fiches. Testanera Chocolate a deux attributions incompatibles. |
| Bhut Jolokia | 2 | Mutation orange de Copenhague. Ne pas confondre mutation et croisement Douglah. |
| Naga | 9 | Noms commerciaux et sélections. Naga 7 Pod est expliqué séparément. |
| Scorpion | 9 | Sélections de Trinidad et de Moruga. Une pointe ou un parent ne suffit pas. |
| Reaper | 16 | Base et croisements déclarés, explicitement distingués dans le texte. Gorol conteste Yellow Reaper. |
| BBG | 14 | Désignation commerciale Bubblegum. Ne pas en déduire une lignée 7 Pot commune. |

### Cinq pistes sans page de comparaison

- Piquillo et Starfish ont chacun une seule fiche publiée dans le relevé.
- [Friggitello](../../sources/guide/varietes/friggitello/sources.md) et
  [Pepperoncini](../../sources/guide/varietes/pepperoncini/sources.md)
  se recouvrent dans les synonymes Golden Greek et Tuscan Pepper. Comparer
  deux sélections distinctes demanderait une identification plus précise.
- MAMP ne donne qu’une fiche principale, BBG7 MAMP. Chez Peach Jes et BBG Black
  Jess il désigne un parent. Les deux formes commerciales restent sur leur fiche.
- Bhutlah a six formes dans le relevé. Gasoline est un croisement,
  Kraken lui ressemble et l’ascendance de Scotch Brains XCP reste incertaine.

Les quatre témoins Black, Red, Ají et Trinidad restent exclus. Une couleur,
un terme générique ou un lieu seuls ne définissent pas une famille.

### Nouvelle vérification des cinq rocotos · 21 décembre

- [AISPES, Rocoto Guatemalan Orange](https://www.aispes.org/gallerie-fotografiche.asp?id=7&l=1&n=736)
  — C, notice consultée, inspiration seule. Fruit jaune orangé, origine
  guatémaltèque. Aucun identifiant ne relie les deux lots commerciaux.
- [South Devon, Mini Olive](https://southdevonchillifarm.co.uk/products/rocoto-mini-olive-chilli-seeds)
  — D, notice relue, inspiration seule. Le vendeur décrit un fruit qui finit
  bordeaux et une possible instabilité.
  [Pepper Diaries](https://pepperdiaries.com/mini-olive-rocoto-pepper-review/)
  — E, témoignage consulté, inspiration seule. Fruit décrit comme olive
  à maturité, sans traçabilité commune avec le lot précédent.
- [Gorol, Grande Rojo F2](https://www.gorolchilli.cz/eshop/rocoto-grande-rojo-f2)
  — D, notice relue, inspiration seule. L’avertissement d’instabilité demeure.

Garder cinq liens séparés et 47 membres comptés. Ne réexaminer ce classement
que sur pièce nouvelle, par exemple une traçabilité des lots ou une génération fixée.

### Contrôle des formes du 21 décembre

Les 21 familles ont 278 liens vers 260 membres distincts. Sur 1 422 fiches,
comparer les 265 libellés de `forms[].name` aux noms français de ces membres
après décomposition Unicode, passage en minuscules et retrait de tout caractère
hors a–z et 0–9. Aucun libellé de forme ne désigne sous cette graphie un
membre d’une autre fiche. Ce contrôle complète le tri des 26 pistes.
Il ne détecte pas les synonymes sans ressemblance de nom.
