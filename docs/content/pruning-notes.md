# Taillé court : une note dérivée des preuves de taille

Axe `PRUNING` (score `scores.pruning`, « taillé court ») — les observations vivent dans
[compact-pruning-evidence.json](compact-pruning-evidence.json) (axe `LOW_CANOPY_PRUNED_PRODUCTION`,
[compact-pruning-notes.md](compact-pruning-notes.md)) ; [pruning-evidence.json](pruning-evidence.json)
les **rattache aux fiches** (`observationMap`) et porte les **estimations par espèce et taille de fruit**
(`estimates`) ; scores dans [pruning-scores.json](pruning-scores.json) (généré), script
`scripts/build-pruning-scores.mjs` sur le moteur commun. Troisième axe après le goût et la précocité.

## 1. Ce que la note mesure

**Peut-on tenir ce piment bas par la taille, et noue-t-il encore des fruits sur la repousse ?**
C'est la réponse de la plante, pas du lieu (la lumière, le pot sont ailleurs). « Petit pot » (le
volume) est un autre axe.

## 2. Le barème (variety-data-design.md § 7, décision du 2026-09-19)

| Score | Libellé | Ce qu'il faut |
| --- | --- | --- |
| **5** | Taillé court, observé | plant tenu ≤ 35 cm **par la taille**, fruits noués sur la repousse, grade A ou B — *aucune fiche ne l'a aujourd'hui* |
| **4** | Tient bas | taille avec fruits sur la repousse (B, hauteur non tenue) · ou plante qui tient ≤ 35 cm **sans** taille (hauteur d'essai ou de prix, C : QuickFire 15 cm, NuMex Twilight 27, Pot-a-Peño 34) · ou *annuum* à petits fruits sans observation (~) |
| **3** | Tolère la coupe | taille avec fruits mais récolte réduite (B) · *chinense* à petits ou moyens fruits (~) · *frutescens* à petits fruits (~) |
| **2** | Difficile à tenir bas | *baccatum* (~, entre-nœuds longs) · *annuum* à fruits moyens (~) |
| **1** | Pas fait pour ça | gros fruits (~) · rocotos (~) |

- **~** = note dérivée de l'espèce et de la taille du fruit, faute d'observation sur la variété ; elle
  s'affiche avec le tilde et la réserve « aucune observation de taille sur cette variété ».
- Une hauteur obtenue **par le pot** (Apache 27 cm en 4 L, Charapita 50 cm en 5 L) ne prouve pas la
  tolérance à la taille : elle apparaît dans la réserve, pas dans la note.
- « Tient bas sans taille » donne 4 avec la réserve « aucune preuve de production après coupe ».
- Un 5 exige une observation B ; les essais de pincement en champ (grade E) confortent l'estimation
  d'espèce sans jamais la dépasser ; une récolte réduite en essai (Scotch Bonnet, tiges coupées)
  plafonne à 3.
- Grade affiché = meilleur grade parmi les observations **qui ont compté** ; D quand seule
  l'estimation parle.

## 3. Ancres

QuickFire 4 (tient à 15 cm sans taille, pas de 5 sans preuve de taille) · Aji Charapita 3~ · Lemon
Drop 2~ (entre-nœuds longs observés) · Poblano 1~.

## 4. Tableau généré

<!-- pruning-scores:start -->

_Généré par `scripts/build-pruning-scores.mjs` le 2026-11-19 — ne pas éditer._

| Fiche | Grade | Score | Label | Pourquoi | Réserve |
| --- | --- | --- | --- | --- | --- |
| 7-pot-yellow | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| aji-amarillo | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (baccatum, fruits large) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| aji-charapita | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (frutescens, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété ; hauteur observée obtenue par le pot (50 cm), pas par la taille |
| aji-crystal | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| aji-delight | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| aji-dulce | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| aji-fantasy-stripey | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| aji-finlandia | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| aji-golden | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| aji-jobito | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| aji-largo | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| aji-limo | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| aji-mango | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| aji-mochero | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| aji-norteno | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| aji-pineapple | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| aji-rico-f1 | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| aleppo-halaby | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| anaheim | D | 1 ~ | Pas fait pour ça ~ | 1~ — Pas fait pour ça · estimé d'après l'espèce et la taille du fruit (annuum, fruits large) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| apache-f1 | D | 4 ~ | Tient bas ~ | 4~ — Tient bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété ; hauteur observée obtenue par le pot (27 cm), pas par la taille |
| aribibi-gusano | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| bahamian-goat | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| basket-of-fire | D | 4 ~ | Tient bas ~ | 4~ — Tient bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| bhut-jolokia | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| biquinho-yellow | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| bishops-crown | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| black-pearl | D | 4 ~ | Tient bas ~ | 4~ — Tient bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| bulgarian-carrot | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| capsicum-annuum-var-minimum | D | 4 ~ | Tient bas ~ | 4~ — Tient bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| carolina-reaper | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| cayenne | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| cayennetta-f1 | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| chiltepin | D | 4 ~ | Tient bas ~ | 4~ — Tient bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| corbaci | D | 1 ~ | Pas fait pour ça ~ | 1~ — Pas fait pour ça · estimé d'après l'espèce et la taille du fruit (annuum, fruits large) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| corno-di-toro | D | 1 ~ | Pas fait pour ça ~ | 1~ — Pas fait pour ça · estimé d'après l'espèce et la taille du fruit (annuum, fruits large) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| criolla-sella | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (baccatum, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| cumari-do-para | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| datil | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| de-bresse | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| demon-red | D | 4 ~ | Tient bas ~ | 4~ — Tient bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| diavolicchio-calabrese | D | 4 ~ | Tient bas ~ | 4~ — Tient bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| dorset-naga | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| early-jalapeno | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| espelette-gorria | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| fatalii | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| fish-pepper | D | 4 ~ | Tient bas ~ | 4~ — Tient bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| golden-limon | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| habanada | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| habanero-chocolate | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| habanero-mellow | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| habanero-orange | B | 4 | Tient bas | 4 — Tient bas · taille avec fruits sur la repousse (Hot-Pain.de (forum)) | « Habbi » = habanero, forme non dite ; bonsaï de 2014 sur rebord de fenêtre, refructifie après taille ; hauteur non donnée |
| hot-portugal | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| hungarian-hot-wax | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| inca-red-drop | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (baccatum, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| jalapeno | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| jalapeno-m | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| jalapeno-pot-a-peno | C | 4 | Tient bas | 4 — Tient bas · tient 34 cm sans taille (All-America Selections) | tient bas sans taille : aucune preuve de production après coupe ; À la limite haute d'une étagère de 45 cm ; un pincement probablement suffisant (non documenté) |
| jimmy-nardello | D | 1 ~ | Pas fait pour ça ~ | 1~ — Pas fait pour ça · estimé d'après l'espèce et la taille du fruit (annuum, fruits large) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| koral | D | 4 ~ | Tient bas ~ | 4~ — Tient bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| lemon-drop-aji-limon | B | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (baccatum, fruits small) · entre-nœuds longs observés (Chili-Pepper.de) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| madame-jeanette | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| mako-akokosrade | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| malagueta | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (frutescens, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| malawi-birds-eye | D | 4 ~ | Tient bas ~ | 4~ — Tient bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| marconi | D | 1 ~ | Pas fait pour ça ~ | 1~ — Pas fait pour ça · estimé d'après l'espèce et la taille du fruit (annuum, fruits large) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| naga-morich | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| numex-twilight | C | 4 | Tient bas | 4 — Tient bas · tient 27 cm sans taille (Bosland, Iglesias & Gonzalez) | tient bas sans taille : aucune preuve de production après coupe ; Hauteur sans taille : génétique + pot. Ornementaux, piquant non évalué |
| papa-joes-scotch-bonnet | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| peperone-di-senise | D | 1 ~ | Pas fait pour ça ~ | 1~ — Pas fait pour ça · estimé d'après l'espèce et la taille du fruit (annuum, fruits large) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| peruvian-white-habanero | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| pimiento-de-padron | D | 4 ~ | Tient bas ~ | 4~ — Tient bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| piquillo-de-lodosa | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| piri-piri | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (frutescens, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| poblano-ancho | D | 1 ~ | Pas fait pour ça ~ | 1~ — Pas fait pour ça · estimé d'après l'espèce et la taille du fruit (annuum, fruits large) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| prairie-fire | D | 4 ~ | Tient bas ~ | 4~ — Tient bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| psychedelic-black-pearl | D | 4 ~ | Tient bas ~ | 4~ — Tient bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| quickfire | C | 4 | Tient bas | 4 — Tient bas · tient 15 cm sans taille (All-America Selections) | tient bas sans taille : aucune preuve de production après coupe ; Essais extérieurs AAS, pleine lumière ; sous LED faible la plante peut filer |
| rawit | D | 4 ~ | Tient bas ~ | 4~ — Tient bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| ring-of-fire | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| rocoto-canario | D | 1 ~ | Pas fait pour ça ~ | 1~ — Pas fait pour ça · estimé d'après l'espèce et la taille du fruit (pubescens, fruits large) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| rocoto-manzano | D | 1 ~ | Pas fait pour ça ~ | 1~ — Pas fait pour ça · estimé d'après l'espèce et la taille du fruit (pubescens, fruits large) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| rocoto-mini-red | D | 1 ~ | Pas fait pour ça ~ | 1~ — Pas fait pour ça · estimé d'après l'espèce et la taille du fruit (pubescens, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| rocoto-montufar | D | 1 ~ | Pas fait pour ça ~ | 1~ — Pas fait pour ça · estimé d'après l'espèce et la taille du fruit (pubescens, fruits large) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| rocoto-peru | D | 1 ~ | Pas fait pour ça ~ | 1~ — Pas fait pour ça · estimé d'après l'espèce et la taille du fruit (pubescens, fruits large) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| scotch-bonnet | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| serrano | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| shishito | D | 4 ~ | Tient bas ~ | 4~ — Tient bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| siberian-indoor-pepper | D | 4 ~ | Tient bas ~ | 4~ — Tient bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| starfish | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (baccatum, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| sugar-rush-amarillo | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| sugar-rush-peach | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| sugar-rush-stripey | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| tabasco | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (frutescens, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété ; hauteur observée obtenue par le pot (25 cm), pas par la taille |
| thai-hot | D | 4 ~ | Tient bas ~ | 4~ — Tient bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| thai-hot-compact | D | 4 ~ | Tient bas ~ | 4~ — Tient bas · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| trepadeira-werner | D | 2 ~ | Difficile à tenir bas ~ | 2~ — Difficile à tenir bas · estimé d'après l'espèce et la taille du fruit (baccatum, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| trinidad-moruga-scorpion | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits medium) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| trinidad-perfume | D | 3 ~ | Tolère la coupe ~ | 3~ — Tolère la coupe · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |
| urfa-biber | D | 1 ~ | Pas fait pour ça ~ | 1~ — Pas fait pour ça · estimé d'après l'espèce et la taille du fruit (annuum, fruits large) | note dérivée de l'espèce (~), aucune observation de taille sur cette variété |

<!-- pruning-scores:end -->

## 5. Ouvert

- Trois observations de l'axe source sont « verified: false » (extrait de recherche, thehotpepper
  403) et sont ignorées ; Scotch Bonnet 2018 (tiges coupées, récolte réduite) et Early Jalapeño
  (étêté, −40 %) reviendront dès relecture.
- 83 fiches notées, **80 par estimation** : la note est honnête mais presque tout est « ~ ». Ce qui
  ferait bouger : des growlogs de bonchi et d'étagère (Hot-Pain « Bonchi », Fatalii, Spicemad) avec
  hauteur tenue et fruits sur la repousse — le seul chemin vers un 5.
- Les tailles de fruit des `estimates` sont posées à la main (small / medium / large) ; à remplacer
  par `fruit.sizeCm` des fiches quand elles existeront.
