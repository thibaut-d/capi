# Petit pot : une note dérivée des pots observés

Axe `SMALL_CONTAINER` (score `scores.smallContainer`) — observations réutilisées des axes
**fenêtre** ([window-production-evidence.json](window-production-evidence.json) : volume de pot + chaîne
F/N/G/M) et **taille compacte** ([compact-pruning-evidence.json](compact-pruning-evidence.json) : volume de
pot + hauteur) ; alias de slugs, observations propres et ancres dans
[small-container-evidence.json](small-container-evidence.json) ; estimations d'espèce reprises de
[pruning-evidence.json](pruning-evidence.json) ; scores dans [small-container-scores.json](small-container-scores.json)
(généré), script `scripts/build-small-container-scores.mjs`. Quatrième axe.

## 1. Ce que la note mesure

**Le plus petit pot dans lequel la variété a donné des fruits mûrs, observé chez un cultivateur.**
Le volume, rien d'autre : la hauteur est « taillé court », la lumière est « fenêtre ».

## 2. Le calcul

| Score | Libellé | Plus petit pot avec fruits mûrs (grade A/B) |
| --- | --- | --- |
| **5** | Minuscule pot | ≤ 2 L |
| **4** | Petit pot | ≤ 5 L |
| **3** | Pot moyen | ≤ 10 L |
| **2** | Gros pot | ≤ 20 L |
| **1** | Bac ou pleine terre | au-delà, ou rien |

- Fruits vus **sans maturité documentée** (G sans M, ou « 17 fruits » sans dire s'ils sont mûrs) :
  la bande du pot, plafonnée à 3, réserve « maturité non vue dans ce pot ».
- Recommandation de producteur ou hauteur d'essai (C) : au plus 3, « annoncé ».
- Sans observation : estimation par espèce et taille de fruit, marquée **~** (annuum petits fruits 4,
  moyens 3, gros 2 ; chinense 3 ; baccatum 2 ; frutescens petits fruits 4 ; pubescens 1).
- Une observation hors scénario fenêtre (balcon vitré, serre, porche) compte ici : le pot est le pot.
- Réserve supplémentaire quand un pot plus petit a été vu sans fruits mûrs documentés.

## 3. Ancres

*C. annuum* var. *minimum* 5 (1 L pendant des années, Hot-Pain) · Habanero orange 4 (30 fruits en
5 L, Spicemad) · Rocoto Peru 3 (50 fruits en 6,5 L à Tampere : un rocoto *peut* produire en pot moyen)
· Ají amarillo 2~.

## 4. Tableau généré

<!-- small-container-scores:start -->

_Généré par `scripts/build-small-container-scores.mjs` le 2026-11-21 — ne pas éditer._

| Fiche | Grade | Score | Label | Plus petit pot (fruits mûrs) | Pourquoi | Réserve |
| --- | --- | --- | --- | --- | --- | --- |
| 7-pot-yellow | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (chinense, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| aji-amarillo | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (baccatum, fruits large) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| aji-charapita | D | 4 ~ | Petit pot ~ | — | 4~ — Petit pot · estimé d'après l'espèce et la taille du fruit (frutescens, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| aji-crystal | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| aji-delight | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| aji-dulce | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| aji-fantasy-stripey | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| aji-finlandia | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| aji-golden | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| aji-jobita | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| aji-largo | B | 3 | Pot moyen | 7 L | 3 — Pot moyen · fruits en croissance en 7 L (Spicemad) | maturité non vue dans ce pot |
| aji-limo | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| aji-mango | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| aji-mochero | B | 4 | Petit pot | 5 L | 4 — Petit pot · fruits mûrs en 5 L (Spicemad) | plus petit pot vu (4 L) sans fruits mûrs documentés |
| aji-norteno | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| aji-pineapple | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| aji-rico-f1 | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| aleppo-halaby | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| anaheim | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (annuum, fruits large) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| apache-f1 | B | 4 | Petit pot | 4 L | 4 — Petit pot · fruits mûrs en 4 L (Werner (HatchChileFestival), 71 fruits) | — |
| aribibi-gusano | B | 4 | Petit pot | 5 L | 4 — Petit pot · fruits mûrs en 5 L (Spicemad) | — |
| bahamian-goat | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| basket-of-fire | D | 4 ~ | Petit pot ~ | — | 4~ — Petit pot · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| bhut-jolokia | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (chinense, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| biquinho | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| bishops-crown | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| black-pearl | D | 4 ~ | Petit pot ~ | — | 4~ — Petit pot · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| bulgarian-carrot | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| capsicum-annuum-var-minimum | B | 5 | Minuscule pot | 1 L | 5 — Minuscule pot · fruits mûrs en 1 L (Tobias, Amkebo, Jolokiachello) | — |
| carolina-reaper | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (chinense, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| cayenne | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| cayennetta-f1 | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| chiltepin | D | 4 ~ | Petit pot ~ | — | 4~ — Petit pot · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| corbaci | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (annuum, fruits large) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| corno-di-toro | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (annuum, fruits large) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| criolla-sella | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (baccatum, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| cumari-do-para | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| datil | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| de-bresse | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| demon-red | C | 3 | Pot moyen (annoncé) | 2 L | 3 — Pot moyen · recommandé en 2 L (The Chilli King) | recommandation, pas une observation : « annoncé » |
| diavolicchio-calabrese | D | 4 ~ | Petit pot ~ | — | 4~ — Petit pot · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| dorset-naga | B | 4 | Petit pot | 5 L | 4 — Petit pot · fruits mûrs en 5 L (Spicemad, 35 fruits) | — |
| early-jalapeno | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| espelette-gorria | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| fatalii | B | 4 | Petit pot | 5 L | 4 — Petit pot · fruits mûrs en 5 L (Spicemad, 25 fruits) | — |
| fish-pepper | D | 4 ~ | Petit pot ~ | — | 4~ — Petit pot · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| golden-limon | B | 3 | Pot moyen | 10 L | 3 — Pot moyen · fruits mûrs en 10 L (mph) | — |
| habanada | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| habanero-chocolate | B | 3 | Pot moyen | 5 L | 3 — Pot moyen · fruits en croissance en 5 L (Spicemad) | maturité non vue dans ce pot |
| habanero-mellow | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (chinense, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| habanero-orange | B | 4 | Petit pot | 5 L | 4 — Petit pot · fruits mûrs en 5 L (Spicemad, 30 fruits) | — |
| hot-portugal | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| hungarian-hot-wax | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| inca-red-drop | B | 3 | Pot moyen | 1 L | 3 — Pot moyen · fruits en croissance en 1 L (Chilivaari) | maturité non vue dans ce pot |
| jalapeno | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| jalapeno-m | B | 3 | Pot moyen | 5 L | 3 — Pot moyen · fruits en croissance en 5 L (Spicemad) | maturité non vue dans ce pot |
| jalapeno-pot-a-peno | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| jimmy-nardello | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (annuum, fruits large) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| koral | D | 4 ~ | Petit pot ~ | — | 4~ — Petit pot · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| lemon-drop-aji-limon | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (baccatum, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| madame-jeanette | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (chinense, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| mako-akokosrade | B | 4 | Petit pot | 5 L | 4 — Petit pot · fruits mûrs en 5 L (Spicemad, 20 fruits) | — |
| malagueta | D | 4 ~ | Petit pot ~ | — | 4~ — Petit pot · estimé d'après l'espèce et la taille du fruit (frutescens, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| malawi-birds-eye | B | 4 | Petit pot | 3 L | 4 — Petit pot · fruits mûrs en 3 L (Spicemad) | — |
| marconi | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (annuum, fruits large) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| naga-morich | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (chinense, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| numex-twilight | C | 3 | Pot moyen (annoncé) | 0.35 L | 3 — Pot moyen · recommandé en 0.35 L (Bosland, Iglesias & Gonzalez) | recommandation, pas une observation : « annoncé » |
| papa-joes-scotch-bonnet | B | 3 | Pot moyen | 7 L | 3 — Pot moyen · fruits mûrs en 7 L (Spicemad) | — |
| peperone-di-senise | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (annuum, fruits large) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| peruvian-white-habanero | B | 3 | Pot moyen | 7 L | 3 — Pot moyen · fruits mûrs en 7 L (Spicemad) | — |
| pimiento-de-padron | D | 4 ~ | Petit pot ~ | — | 4~ — Petit pot · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| piquillo | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| piri-piri | D | 4 ~ | Petit pot ~ | — | 4~ — Petit pot · estimé d'après l'espèce et la taille du fruit (frutescens, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| poblano-ancho | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (annuum, fruits large) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| prairie-fire | D | 4 ~ | Petit pot ~ | — | 4~ — Petit pot · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| psychedelic-black-pearl | D | 4 ~ | Petit pot ~ | — | 4~ — Petit pot · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| quickfire | D | 4 ~ | Petit pot ~ | — | 4~ — Petit pot · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| rawit | D | 4 ~ | Petit pot ~ | — | 4~ — Petit pot · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| ring-of-fire | B | 4 | Petit pot | 5 L | 4 — Petit pot · fruits mûrs en 5 L (Spicemad) | — |
| rocoto-canario | D | 1 ~ | Bac ou pleine terre ~ | — | 1~ — Bac ou pleine terre · estimé d'après l'espèce et la taille du fruit (pubescens, fruits large) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| rocoto-manzano | D | 1 ~ | Bac ou pleine terre ~ | — | 1~ — Bac ou pleine terre · estimé d'après l'espèce et la taille du fruit (pubescens, fruits large) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| rocoto-mini-red | D | 1 ~ | Bac ou pleine terre ~ | — | 1~ — Bac ou pleine terre · estimé d'après l'espèce et la taille du fruit (pubescens, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| rocoto-montufar | D | 1 ~ | Bac ou pleine terre ~ | — | 1~ — Bac ou pleine terre · estimé d'après l'espèce et la taille du fruit (pubescens, fruits large) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| rocoto-peru | B | 3 | Pot moyen | 6.5 L | 3 — Pot moyen · fruits mûrs en 6.5 L (Chilivaari, 50 fruits) | — |
| scotch-bonnet | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| serrano | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (annuum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| shishito | D | 4 ~ | Petit pot ~ | — | 4~ — Petit pot · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| siberian-indoor-pepper | B | 5 | Minuscule pot | 2 L | 5 — Minuscule pot · fruits mûrs en 2 L (Abramis (Heiko), Südhanggriller) | — |
| starfish | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (baccatum, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| sugar-rush-amarillo | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| sugar-rush-peach | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| sugar-rush-stripey | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (baccatum, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| tabasco | B | 3 | Pot moyen | 0.2 L | 3 — Pot moyen · fruits en croissance en 0.2 L (Hot-Pain.de) | maturité non vue dans ce pot |
| thai-hot | D | 4 ~ | Petit pot ~ | — | 4~ — Petit pot · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| thai-hot-compact | D | 4 ~ | Petit pot ~ | — | 4~ — Petit pot · estimé d'après l'espèce et la taille du fruit (annuum, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| trepadeira-werner | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (baccatum, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| trinidad-moruga-scorpion | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (chinense, fruits medium) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| trinidad-perfume | D | 3 ~ | Pot moyen ~ | — | 3~ — Pot moyen · estimé d'après l'espèce et la taille du fruit (chinense, fruits small) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |
| urfa-biber | D | 2 ~ | Gros pot ~ | — | 2~ — Gros pot · estimé d'après l'espèce et la taille du fruit (annuum, fruits large) | note dérivée de l'espèce (~), aucune observation en pot sur cette variété |

<!-- small-container-scores:end -->

## 5. Ouvert

- 22 fiches ont une observation réelle, toutes venues de l'axe fenêtre (Spicemad surtout) ; les
  autres sont des estimations ~. La collecte utile : growlogs avec volume de pot **et** fruits mûrs
  (Hot-Pain « Balkon », « Fensterbank », Spicemad, Chilivaari).
- Les estimations utilisent la taille de fruit de `pruning-evidence.json`, posée à la main ; à
  remplacer par `fruit.sizeCm` et `plant.heightCm` des fiches.
- Les alias de slugs (`orange-habanero` → `habanero-orange`, `chocolate-habanero` →
  `habanero-chocolate`, `aji-limon` → `lemon-drop-aji-limon`, `apache` fusionné dans `apache-f1`)
  révèlent qu'il manque un référentiel unique des identifiants de fiches ; à poser avec le schéma.
