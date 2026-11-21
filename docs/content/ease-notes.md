# Facilité : une note composée, jamais une opinion isolée

Axe `EASE` (score `scores.ease`) — témoignages dans [ease-evidence.json](ease-evidence.json), base par
espèce reprise de [pruning-evidence.json](pruning-evidence.json) › `estimates`, cycle repris de
[earliness-scores.json](earliness-scores.json) ; scores dans [ease-scores.json](ease-scores.json) (généré),
script `scripts/build-ease-scores.mjs`. Sixième et dernier axe du chantier 4.

## 1. Ce que la note mesure — décision d'agent du 2026-09-19, à valider

**À quel point la variété pardonne** : germination, longueur du cycle, tenue aux à-coups, maladies.
La facilité n'est pas observable en une fois ; c'est une note **composée** : l'espèce donne la base, un
cycle long retire, les témoignages indépendants ajoutent ou retirent. Rien ne vient d'une opinion
seule.

## 2. Le calcul

1. **Base par espèce** (~) : *annuum* 4 · *baccatum* 4 · *frutescens* 3 · *chinense* 3 · *pubescens* 2 ·
   sauvages 2.
2. **Cycle** : précocité 1 ou 2 dans `earliness-scores.json` (ni estimée, ni « annoncée » par des
   vendeurs seuls) → −1.
3. **Témoignages** avec polarité : + (« facile », « unkompliziert », prix de mérite AGM / AAS, qui
   jugent la fiabilité) ou − (« zickig », « dauert zu lange », « sensible aux à-coups », maladies
   récurrentes). Majorité d'éditeurs indépendants + → +1 ; − → −1 ; vendeurs seuls (« difficulté 1 »)
   → rien, mais « annoncé facile » dans la réserve. Un manuel de production commerciale (ravageurs,
   viroses) n'est pas un témoignage de difficulté pour un jardinier : non compté.
4. Borné [1, 5] ; un **5 exige deux éditeurs indépendants favorables**. Sans témoignage indépendant, la
   note est celle de l'espèce, marquée **~**.
5. Libellés : 5 Increvable · 4 Facile · 3 Demande de l'attention · 2 Délicat · 1 Pour experts. La
   réserve cite **ce qui peut mal tourner** (les phrases négatives lues).

## 3. Ancres

Hungarian Hot Wax 4 (annuum + AGM ; 4 tant qu'un second éditeur indépendant manque) · Ají amarillo 3
(baccatum, « dauert zu lange ») · Rocoto Canario 1 (pubescens, cycle très long, « zickige Mimose » sur
l'espèce).

## 4. Tableau généré

<!-- ease-scores:start -->

_Généré par `scripts/build-ease-scores.mjs` le 2026-11-21 — ne pas éditer._

| Fiche | Grade | Score | Label | Pourquoi | Réserve |
| --- | --- | --- | --- | --- | --- |
| 7-pot-yellow | E | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce chinense (3) | note d'espèce (~) |
| aji-amarillo | B | 4 | Facile | 4 — Facile · espèce baccatum (4) · témoignages partagés (±0) | avis partagés (1 pour, 1 contre) ; ce qui peut mal tourner : OnkelBob (flop 2020) : Aji Amarillo Yellow — Dauert zu lange bis sie reif werden |
| aji-charapita | C | 2 | Délicat | 2 — Délicat · espèce frutescens (3) · témoignages indépendants défavorables (Pepper Geek) −1 | un seul témoignage indépendant (Pepper Geek) ; ce qui peut mal tourner : tiny pod size and labor-intensive cultivation |
| aji-crystal | E | 4 ~ | Facile ~ | 4~ — Facile · espèce baccatum (4) | note d'espèce (~) |
| aji-delight | B | 4 | Facile | 4 — Facile · espèce baccatum (4) · témoignages partagés (±0) | avis partagés (1 pour, 1 contre) ; ce qui peut mal tourner : Patrick83 : eine Süße entwickelt … bei längerer Reife (il faut attendre) |
| aji-dulce | C | 2 | Délicat | 2 — Délicat · espèce chinense (3) · témoignages indépendants défavorables (Hot-Pain.de (forum)) −1 | un seul témoignage indépendant (Hot-Pain.de (forum)) ; ce qui peut mal tourner : napoli (flop 2020) : Aji Dulce Rojo — super langsames Wachstum |
| aji-fantasy-stripey | E | 4 ~ | Facile ~ | 4~ — Facile · espèce baccatum (4) | note d'espèce (~) |
| aji-finlandia | E | 4 ~ | Facile ~ | 4~ — Facile · espèce baccatum (4) | note d'espèce (~) |
| aji-golden | E | 4 ~ | Facile ~ | 4~ — Facile · espèce baccatum (4) | note d'espèce (~) |
| aji-jobita | E | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce chinense (3) | note d'espèce (~) |
| aji-largo | E | 2 ~ | Délicat ~ | 2~ — Délicat · espèce pubescens (2) | note d'espèce (~) |
| aji-limo | E | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce chinense (3) | note d'espèce (~) |
| aji-mango | E | 4 ~ | Facile ~ | 4~ — Facile · espèce baccatum (4) | note d'espèce (~) |
| aji-mochero | E | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce chinense (3) | note d'espèce (~) |
| aji-norteno | E | 4 ~ | Facile ~ | 4~ — Facile · espèce baccatum (4) | note d'espèce (~) |
| aji-pineapple | E | 4 ~ | Facile ~ | 4~ — Facile · espèce baccatum (4) | note d'espèce (~) |
| aji-rico-f1 | C | 4 | Facile | 4 — Facile · espèce baccatum (4) · témoignages indépendants favorables (All-America Selections (jury d'essais indépendants)) +1 | un seul témoignage indépendant (All-America Selections (jury d'essais indépendants)) |
| aleppo-halaby | D | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~), « facile » annoncé par le vendeur |
| anaheim | C | 3 | Demande de l'attention | 3 — Demande de l'attention · espèce annuum (4) · témoignages indépendants défavorables (Chili-Pepper.de (forum)) −1 | un seul témoignage indépendant (Chili-Pepper.de (forum)) ; ce qui peut mal tourner : Lauser (flop) : total anfällig für Blütenendfäule |
| apache-f1 | B | 4 | Facile | 4 — Facile · espèce annuum (4) · témoignages partagés (±0) | avis partagés (1 pour, 1 contre) ; ce qui peut mal tourner : BeefTikkaMasala (flop) : zu unpraktisch (épépinage) |
| aribibi-gusano | E | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce chinense (3) | note d'espèce (~) |
| bahamian-goat | C | 2 | Délicat | 2 — Délicat · espèce chinense (3) · témoignages indépendants défavorables (Pepper Geek) −1 | un seul témoignage indépendant (Pepper Geek) ; ce qui peut mal tourner : may face fungal disease challenges due to tight leaf clustering and poor airflow |
| basket-of-fire | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| bhut-jolokia | E | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce chinense (3) | note d'espèce (~) |
| biquinho | E | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce chinense (3) | note d'espèce (~) |
| bishops-crown | D | 4 ~ | Facile ~ | 4~ — Facile · espèce baccatum (4) | note d'espèce (~), « facile » annoncé par le vendeur |
| black-pearl | E | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce annuum (4) · cycle long (précocité 2) −1 | note d'espèce (~) |
| bulgarian-carrot | D | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~), réserve du vendeur |
| capsicum-annuum-var-minimum | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| carolina-reaper | B | 2 | Délicat | 2 — Délicat · espèce chinense (3) · témoignages indépendants défavorables (Chili-Pepper.de (forum), Hot-Pain.de (forum)) −1 | ce qui peut mal tourner : Mark (flop 2019) : Ertrag dieses Jahr ziemlich schlecht / torky (flop) : mieser Ertrag … sehr viel Platzbedarf |
| cayenne | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| cayennetta-f1 | C | 4 | Facile | 4 — Facile · espèce annuum (4) · témoignages indépendants favorables (All-America Selections (jury d'essais indépendants)) +1 | un seul témoignage indépendant (All-America Selections (jury d'essais indépendants)) |
| chiltepin | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| corbaci | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| corno-di-toro | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| criolla-sella | E | 4 ~ | Facile ~ | 4~ — Facile · espèce baccatum (4) | note d'espèce (~) |
| cumari-do-para | E | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce chinense (3) | note d'espèce (~) |
| datil | E | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce chinense (3) | note d'espèce (~) |
| de-bresse | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| demon-red | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| diavolicchio-calabrese | C | 4 | Facile | 4 — Facile · espèce annuum (4) · témoignages indépendants favorables (My Chilli Garden) +1 | un seul témoignage indépendant (My Chilli Garden) |
| dorset-naga | E | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce chinense (3) | note d'espèce (~) |
| early-jalapeno | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| espelette-gorria | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| fatalii | C | 2 | Délicat | 2 — Délicat · espèce chinense (3) · témoignages indépendants défavorables (Hot-Pain.de (forum)) −1 | un seul témoignage indépendant (Hot-Pain.de (forum)) ; ce qui peut mal tourner : Patrick83 (flop) : Fatalii Gourmet Jigsaw, Fatalii White — schwierige Keimung |
| fish-pepper | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| golden-limon | E | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce chinense (3) | note d'espèce (~) |
| habanada | C | 2 | Délicat | 2 — Délicat · espèce chinense (3) · témoignages indépendants défavorables (Chili-Pepper.de (forum)) −1 | un seul témoignage indépendant (Chili-Pepper.de (forum)) ; ce qui peut mal tourner : reteP (flop) : kommt … nicht so richtig voran, die mickert so vor sich hin |
| habanero-chocolate | E | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce chinense (3) | note d'espèce (~) |
| habanero-mellow | D | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce chinense (3) | note d'espèce (~), « facile » annoncé par le vendeur |
| habanero-orange | D | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce chinense (3) | note d'espèce (~), « facile » annoncé par le vendeur |
| hot-portugal | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| hungarian-hot-wax | C | 4 | Facile | 4 — Facile · espèce annuum (4) · témoignages indépendants favorables (RHS (essai variétal 2023)) +1 | un seul témoignage indépendant (RHS (essai variétal 2023)) |
| inca-red-drop | E | 4 ~ | Facile ~ | 4~ — Facile · espèce baccatum (4) | note d'espèce (~) |
| jalapeno | C | 3 | Demande de l'attention | 3 — Demande de l'attention · espèce annuum (4) · témoignages indépendants défavorables (Chili-Pepper.de (forum)) −1 | un seul témoignage indépendant (Chili-Pepper.de (forum)) ; ce qui peut mal tourner : Lauser (flop) : schlechter Ertrag von einer Gärtnerei-Pflanze |
| jalapeno-m | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| jalapeno-pot-a-peno | C | 4 | Facile | 4 — Facile · espèce annuum (4) · témoignages indépendants favorables (All-America Selections (jury d'essais indépendants)) +1 | un seul témoignage indépendant (All-America Selections (jury d'essais indépendants)) |
| jimmy-nardello | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| koral | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| lemon-drop-aji-limon | D | 4 ~ | Facile ~ | 4~ — Facile · espèce baccatum (4) | note d'espèce (~), « facile » annoncé par le vendeur |
| madame-jeanette | E | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce chinense (3) | note d'espèce (~) |
| mako-akokosrade | E | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce chinense (3) | note d'espèce (~) |
| malagueta | E | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce frutescens (3) | note d'espèce (~) |
| malawi-birds-eye | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| marconi | C | 4 | Facile | 4 — Facile · espèce annuum (4) · témoignages indépendants favorables (All-America Selections (jury d'essais indépendants)) +1 | un seul témoignage indépendant (All-America Selections (jury d'essais indépendants)) |
| naga-morich | E | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce chinense (3) | note d'espèce (~) |
| numex-twilight | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| papa-joes-scotch-bonnet | E | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce chinense (3) | note d'espèce (~) |
| peperone-di-senise | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| peruvian-white-habanero | E | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce chinense (3) | note d'espèce (~) |
| pimiento-de-padron | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| piquillo | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| piri-piri | E | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce frutescens (3) | note d'espèce (~) |
| poblano-ancho | C | 3 | Demande de l'attention | 3 — Demande de l'attention · espèce annuum (4) · témoignages indépendants défavorables (Chili-Pepper.de (forum)) −1 | un seul témoignage indépendant (Chili-Pepper.de (forum)) ; ce qui peut mal tourner : Lauser (flop) : Früchte platzen (résumé) |
| prairie-fire | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| psychedelic-black-pearl | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| quickfire | C | 4 | Facile | 4 — Facile · espèce annuum (4) · témoignages indépendants favorables (All-America Selections (jury d'essais indépendants)) +1 | un seul témoignage indépendant (All-America Selections (jury d'essais indépendants)) |
| rawit | D | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~), réserve du vendeur |
| ring-of-fire | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| rocoto-canario | C | 1 | Pour experts | 1 — Pour experts · espèce pubescens (2) · témoignages indépendants défavorables (Hot-Pain.de (forum)) −1 | un seul témoignage indépendant (Hot-Pain.de (forum)) ; ce qui peut mal tourner : 60N (flop 2014) : Rocoto Brown — super zickige Mimose / KlausP (flop) : Rocoto (4 Sorten) — waren alle sehr spät dran / Patrick83 (flop) : Alle 4 Rocotos haben erst sehr spät angefangen Früchte anzuse |
| rocoto-manzano | E | 1 ~ | Pour experts ~ | 1~ — Pour experts · espèce pubescens (2) · cycle long (précocité 1) −1 | note d'espèce (~) |
| rocoto-mini-red | E | 2 ~ | Délicat ~ | 2~ — Délicat · espèce pubescens (2) | note d'espèce (~) |
| rocoto-montufar | E | 2 ~ | Délicat ~ | 2~ — Délicat · espèce pubescens (2) | note d'espèce (~) |
| rocoto-peru | E | 2 ~ | Délicat ~ | 2~ — Délicat · espèce pubescens (2) | note d'espèce (~) |
| scotch-bonnet | E | 2 ~ | Délicat ~ | 2~ — Délicat · espèce chinense (3) · cycle long (précocité 2) −1 | note d'espèce (~) |
| serrano | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| shishito | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| siberian-indoor-pepper | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| starfish | E | 4 ~ | Facile ~ | 4~ — Facile · espèce baccatum (4) | note d'espèce (~) |
| sugar-rush-amarillo | E | 4 ~ | Facile ~ | 4~ — Facile · espèce baccatum (4) | note d'espèce (~) |
| sugar-rush-peach | C | 4 | Facile | 4 — Facile · espèce baccatum (4) · témoignages indépendants favorables (Pepper Geek) +1 | un seul témoignage indépendant (Pepper Geek) |
| sugar-rush-stripey | E | 4 ~ | Facile ~ | 4~ — Facile · espèce baccatum (4) | note d'espèce (~) |
| tabasco | E | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce frutescens (3) | note d'espèce (~) |
| thai-hot | C | 4 | Facile | 4 — Facile · espèce annuum (4) · témoignages indépendants favorables (RHS (essai variétal 2023)) +1 | un seul témoignage indépendant (RHS (essai variétal 2023)) |
| thai-hot-compact | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |
| trepadeira-werner | C | 3 | Demande de l'attention | 3 — Demande de l'attention · espèce baccatum (4) · témoignages indépendants défavorables (Hot-Pain.de (forum)) −1 | un seul témoignage indépendant (Hot-Pain.de (forum)) ; ce qui peut mal tourner : Kanoni, Feuerkopf (flop 2014) : ewig benötigt, winzige Beeren (résumé) |
| trinidad-moruga-scorpion | E | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce chinense (3) | note d'espèce (~) |
| trinidad-perfume | E | 3 ~ | Demande de l'attention ~ | 3~ — Demande de l'attention · espèce chinense (3) | note d'espèce (~) |
| urfa-biber | E | 4 ~ | Facile ~ | 4~ — Facile · espèce annuum (4) | note d'espèce (~) |

<!-- ease-scores:end -->

## 5. Ouvert

- 99 fiches, dont 18 avec au moins un témoignage indépendant ; le reste est la note d'espèce ~. Les
  fils « tops et flops » des forums allemands sont la bonne source (« total unkompliziert », « zickig »,
  « ewig benötigt ») — à dépouiller systématiquement.
- La base par espèce est une décision d'agent ; les jardiniers du Nord diraient peut-être *baccatum* 5
  et *chinense* 2. À recalibrer sur les retours.
- Ce que la note ne dit pas encore : le froid (`coldTolerance`, `frostTolerance`) et la lumière
  (`lightNeed`) sont des traits universels du moteur, pas des composantes de la facilité — la note
  reste « facile pour qui a les conditions », et c'est le verdict par setup qui dit si on les a.
