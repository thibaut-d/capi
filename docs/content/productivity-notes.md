# Productivité : une note dérivée des fruits comptés

Axe `PRODUCTIVITY` (score `scores.productivity`) — données dans
[productivity-evidence.json](productivity-evidence.json) + les comptages de fruits de l'axe fenêtre
([window-production-evidence.json](window-production-evidence.json), `fruitCount`) ; classe de taille de
fruit reprise de [pruning-evidence.json](pruning-evidence.json) › `estimates` ; scores dans
[productivity-scores.json](productivity-scores.json) (généré), script `scripts/build-productivity-scores.mjs`.
Cinquième axe.

## 1. Ce que la note mesure — décision d'agent du 2026-09-19, à valider

**Nombre de fruits par plant sur une saison, jugé selon la classe de taille du fruit.** Un charapita à
120 billes et un poblano à 12 fruits sont tous deux « très productifs ». On ne compte pas en kilos :
les kilos pénalisent les petits fruits, qui sont ceux que les jardiniers de Capi cultivent en pot.
Le kilo par plant reste dans la réserve quand la source le donne (INIA).

## 2. Le calcul

| Score | Libellé | Petits fruits | Moyens | Gros |
| --- | --- | --- | --- | --- |
| **5** | Très productif | ≥ 100 | ≥ 40 | ≥ 15 |
| **4** | Productif | ≥ 50 | ≥ 25 | ≥ 10 |
| **3** | Correct | ≥ 25 | ≥ 12 | ≥ 5 |
| **2** | Peu productif | ≥ 10 | ≥ 5 | ≥ 2 |
| **1** | Avare | moins | moins | moins |

- Valeur = médiane des comptages indépendants (cultivateur B, étude S, essai O) ; sinon chiffre de
  l'espèce (INIA rocoto) avec réserve ; sinon chiffres de vendeurs, « annoncé », plafonné à 4.
- Sans chiffre : tendance. Indépendante (« hoher Ertrag », jury AAS « plentiful », RHS « a lot of
  fruit ») → 4 ; « Ertrag ziemlich schlecht » → 2 ; vendeur seul (« prolific ») → 3 « annoncé ».
- Contexte gardé, pas converti : un chiffre de plein champ (INIA, Pucallpa) porte la réserve « un plant
  en pot fera moins ».
- Grade : A = étude ou essai chiffré · B = cultivateur chiffré · C = tendance indépendante ou chiffre
  d'espèce · D = vendeurs seuls · E = rien.

## 3. Ancres

Aji Charapita 5 (127 fruits/plant, INIA) · Ají amarillo 5 (27 gros fruits, 1 kg/plant, INIA — relevée
de 4 à 5 au premier calcul) · Carolina Reaper 2 (un seul avis, négatif).

## 4. Tableau généré

<!-- productivity-scores:start -->

_Généré par `scripts/build-productivity-scores.mjs` le 2026-11-21 — ne pas éditer._

| Fiche | Grade | Score | Label | Fruits / plant | Taille | Pourquoi | Réserve |
| --- | --- | --- | --- | --- | --- | --- | --- |
| aji-amarillo | A | 5 | Très productif | 27 | large | 5 — Très productif · ≈ 27 fruits par plant (INIA / Universidad Peruana Cayetano Heredia), fruits large | plein champ (INIA) : un plant en pot fera moins |
| aji-charapita | A | 5 | Très productif | 127 | small | 5 — Très productif · ≈ 127 fruits par plant (INIA / Universidad Peruana Cayetano Heredia), fruits small | plein champ (INIA) : un plant en pot fera moins |
| aji-fantasy-stripey | C | 4 | Productif | — | medium | 4 — Productif · tendance « productif » (Chili-Pepper.de (forum)) | aucun comptage, seulement une tendance |
| aji-finlandia | C | 4 | Productif | — | medium | 4 — Productif · tendance « productif » (Hot-Pain.de (forum)) | aucun comptage, seulement une tendance |
| aji-guaguao | B | 3 | Correct | 15 | unknown | 3 — Correct · ≈ 15 fruits par plant (Spicemad), fruits unknown | — |
| aji-limo | A | 4 | Productif | 81 | small | 4 — Productif · ≈ 81 fruits par plant (INIA / Universidad Peruana Cayetano Heredia), fruits small | plein champ (INIA) : un plant en pot fera moins |
| aleppo-halaby | D | 3 | Correct (annoncé) | — | medium | 3 — Correct · « productif » de vendeur seulement (Truelove Seeds) | aucun comptage, seulement une tendance ; chiffre ou avis de vendeur, souvent optimiste |
| anaheim | B | 5 | Très productif | 15 | large | 5 — Très productif · ≈ 15 fruits par plant (Hot-Pain.de (forum)), fruits large | — |
| apache-f1 | B | 4 | Productif | 71 | small | 4 — Productif · ≈ 71 fruits par plant (Werner (HatchChileFestival)), fruits small | — |
| bahamian-goat | C | 4 | Productif | — | small | 4 — Productif · tendance « productif » (Pepper Geek) | aucun comptage, seulement une tendance |
| bishops-crown | B | 5 | Très productif | 40 | medium | 5 — Très productif · ≈ 40 fruits par plant (Wikipédia), fruits medium | — |
| black-pearl | B | 2 | Peu productif | 20 | small | 2 — Peu productif · ≈ 20 fruits par plant (mph, HatchChileFestival, Lauser, Chris12345, Dropselmops), fruits small | — |
| carolina-reaper | C | 2 | Peu productif | — | medium | 2 — Peu productif · tendance « peu productif » (Chili-Pepper.de (forum), Hot-Pain.de (forum)) | aucun comptage, seulement une tendance |
| cayenne | C | 4 | Productif | — | medium | 4 — Productif · tendance « productif » (Chili-Pepper.de (forum)) | aucun comptage, seulement une tendance |
| corbaci | D | 4 | Productif (annoncé) | 100 | large | 4 — Productif · ≈ 100 fruits par plant (vendeur), fruits large | chiffre ou avis de vendeur, souvent optimiste |
| cumari-do-para | D | 3 | Correct (annoncé) | — | small | 3 — Correct · « productif » de vendeur seulement (Fatalii Seeds) | aucun comptage, seulement une tendance ; chiffre ou avis de vendeur, souvent optimiste |
| dedo-de-mocha | C | 4 | Productif | — | unknown | 4 — Productif · tendance « productif » (Hot-Pain.de (forum)) | aucun comptage, seulement une tendance |
| diavolicchio-calabrese | C | 4 | Productif | — | small | 4 — Productif · tendance « productif » (My Chilli Garden) | aucun comptage, seulement une tendance |
| dorset-naga | B | 4 | Productif | 35 | medium | 4 — Productif · ≈ 35 fruits par plant (Spicemad), fruits medium | — |
| early-jalapeno | B | 1 | Avare | 3 | medium | 1 — Avare · ≈ 3 fruits par plant (chilifoorumi-7929-p2), fruits medium | — |
| fatalii | B | 3 | Correct | 25 | small | 3 — Correct · ≈ 25 fruits par plant (Spicemad), fruits small | — |
| habanero-chocolate | B | 1 | Avare | 5 | small | 1 — Avare · ≈ 5 fruits par plant (Chili-Pepper.de (forum)), fruits small | — |
| habanero-orange | B | 3 | Correct | 30 | small | 3 — Correct · ≈ 30 fruits par plant (Spicemad), fruits small | — |
| hungarian-hot-wax | C | 4 | Productif | — | medium | 4 — Productif · tendance « productif » (RHS (essai variétal 2023)) | aucun comptage, seulement une tendance |
| jalapeno | C | 2 | Peu productif | — | medium | 2 — Peu productif · tendance « peu productif » (Chili-Pepper.de (forum)) | aucun comptage, seulement une tendance |
| jalapeno-pot-a-peno | C | 4 | Productif | — | medium | 4 — Productif · tendance « productif » (All-America Selections (jury d'essais indépendants)) | aucun comptage, seulement une tendance |
| kashmiri | C | 4 | Productif | — | unknown | 4 — Productif · tendance « productif » (Hot-Pain.de (forum)) | aucun comptage, seulement une tendance |
| lemon-drop-aji-limon | B | 5 | Très productif | 550 | small | 5 — Très productif · ≈ 550 fruits par plant (Wikipédia, Chili-Pepper.de (forum)), fruits small | — |
| mako-akokosrade | B | 2 | Peu productif | 20 | small | 2 — Peu productif · ≈ 20 fruits par plant (Spicemad), fruits small | — |
| pink-tiger | B | 1 | Avare | 4 | unknown | 1 — Avare · ≈ 4 fruits par plant (Chili-Pepper.de (forum)), fruits unknown | — |
| quickfire | C | 4 | Productif | — | small | 4 — Productif · tendance « productif » (All-America Selections (jury d'essais indépendants)) | aucun comptage, seulement une tendance |
| riot | B | 5 | Très productif | 40 | unknown | 5 — Très productif · ≈ 40 fruits par plant (green24-7336), fruits unknown | — |
| rocoto-canario | C | 5 | Très productif | 30 | large | 5 — Très productif · ≈ 30 fruits par plant (INIA / Universidad Peruana Cayetano Heredia), fruits large | plein champ (INIA) : un plant en pot fera moins ; chiffre de l'espèce, pas du cultivar |
| rocoto-peru | B | 5 | Très productif | 50 | large | 5 — Très productif · ≈ 50 fruits par plant (Chilivaari), fruits large | — |
| santa-fe-grande | C | 4 | Productif | — | unknown | 4 — Productif · tendance « productif » (Hot-Pain.de (forum)) | aucun comptage, seulement une tendance |
| scotch-bonnet | C | 4 | Productif | — | small | 4 — Productif · tendance « productif » (Ministry of Agriculture (Jamaïque) / FAO, Hot-Pain.de (forum)) | aucun comptage, seulement une tendance |
| serrano | B | 3 | Correct | 20 | medium | 3 — Correct · ≈ 20 fruits par plant (Chili-Pepper.de (forum)), fruits medium | — |
| siberian-indoor-pepper | B | 4 | Productif | 80 | small | 4 — Productif · ≈ 80 fruits par plant (enibas), fruits small | — |
| sugar-rush-peach | B | 5 | Très productif | 40 | medium | 5 — Très productif · ≈ 40 fruits par plant (Pepper Geek), fruits medium | — |
| sugar-rush-stripey | B | 2 | Peu productif | 6 | medium | 2 — Peu productif · ≈ 6 fruits par plant (Chili-Pepper.de (forum)), fruits medium | — |
| sweet-banana | B | 1 | Avare | 2 | unknown | 1 — Avare · ≈ 2 fruits par plant (Inca), fruits unknown | — |

<!-- productivity-scores:end -->

## 5. Ouvert

- 32 fiches, dont 16 comptages réels (INIA et les growlogs de l'axe fenêtre). Beaucoup de « productif »
  sans chiffre : les Erntethreads allemands donnent des comptages datés — collecte à faire.
- Le comptage par plant dépend du pot et de la lumière ; on ne normalise pas, on dit le contexte. Une
  fiche avec un comptage en 5 L sur fenêtre (Habanero orange, 30 fruits → 3) est notée plus bas qu'en
  plein champ : c'est voulu, la réserve le dit, et c'est la situation du lecteur.
