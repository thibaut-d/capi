# Précocité : une note dérivée des jours mesurés, jamais saisie

Axe `EARLINESS` — données dans [earliness-evidence.json](earliness-evidence.json), scores dérivés
dans [earliness-scores.json](earliness-scores.json) (généré), script `scripts/build-earliness-scores.mjs`
sur le moteur commun `scripts/lib/evidence-engine.mjs`. Deuxième axe traité après le goût
([taste-reputation-notes.md](taste-reputation-notes.md)), décisions du propriétaire du 2026-09-19.

## 1. Ce que la note mesure

**Précocité = nombre de jours entre la plantation (repiquage) et le premier fruit mûr.** Une seule
définition pour toutes les fiches. Les sources donnent des chiffres dans tous les sens (« 65 jours »
depuis le semis ou depuis la plantation, jusqu'au fruit vert ou mûr) : chaque source garde son chiffre
**tel quel avec sa base**, et le script le ramène à « plantation → mûr ».

## 2. Les sources et leur poids

| Signal | Définition | Indépendant ? |
| --- | --- | --- |
| **O** essai officiel | AAS (jury nord-américain, « days to harvest » depuis la plantation), RHS (essai, rarement chiffré) | oui |
| **S** étude | thèse, article (ex. Chapingo 2025 : chile manzano Reynolito, 230 j) | oui |
| **P** institution / encyclopédie / patrimoine | Wikipédia, Arche du goût, extension | oui |
| **E** site spécialisé | Pepper Geek, PepperScale | oui |
| **G** cultivateur | growlog ou forum avec date de semis / plantation et date de première récolte mûre | oui |
| **V** semencier | « 70 days » de la fiche produit | **non** — utile mais optimiste |

Différence avec le goût : les chiffres des vendeurs sont *utiles* (souvent tout ce qu'on a). Ils
comptent, mais une fiche qui n'a que des vendeurs affiche « **(annoncé)** » avec le grade D.

## 3. Conversions (décision 2026-09-19)

| La source dit | On fait | Marqué |
| --- | --- | --- |
| depuis le semis | −60 j | « semis→plantation −60 » |
| jusqu'au fruit vert | +20 j | « vert→mûr +20 » |
| « days to harvest » sans précision, ou base absente | +0 | « base non dite » |
| fourchette 70-90 | milieu (80) | — |

Un chiffre **douteux** (`doubtful: true`, avec la raison) ou tombant sous 40 j après conversion est
gardé au dossier mais écarté de la médiane, et la réserve le dit. Cas fondateurs : Wikipédia
« 200 days from seed » pour le poblano (≈ 140 j après plantation, aucun semencier n'est au-dessus de
85) ; Tozer « 50 jours après semis » pour QuickFire (l'AAS dit 65 semis / 50 plantation) ; Semailles
« 100-130 jours de culture » pour le piment de Bresse (55 j si c'est depuis le semis — incompatible avec
le « mi-saison » de Kokopelli). Un 5 obtenu seulement par conversion depuis le semis est plafonné à 4.

## 4. Le calcul

1. **Valeur retenue** : médiane des chiffres normalisés des sources indépendantes ; sinon médiane des
   vendeurs. Une source sans chiffre (« early », « late ») compte pour la présence et, à défaut de
   chiffre, donne un score par tendance (early 4 · mid 3 · late 2).
2. **Bandes** : ≤ 65 j → **5 Très précoce** · 66-80 → **4 Précoce** · 81-95 → **3 Mi-saison** ·
   96-110 → **2 Tardif** · > 110 → **1 Très tardif**.
3. **Grade** : A = essai officiel ou étude chiffrés · B = deux éditeurs indépendants chiffrés · C = un
   seul · D = vendeurs seuls (ou tendance sans chiffre) · E = rien.
4. **Réserve** : source unique · vendeurs seuls · écart > 15 j (« de 68 à 83 j selon les sources ») ·
   conversions appliquées · base non dite · chiffres écartés.
5. **Ancres** : QuickFire 5 (AAS, 50 j), Pot-a-Peño 5 (AAS, 63 j au rouge), rocoto Manzano 1
   (Chapingo, 230 j). Filiation : les autres rocotos héritent du Manzano, plafonné à 4 (ici 1).

## 5. Tableau généré

<!-- earliness-scores:start -->

_Généré par `scripts/build-earliness-scores.mjs` le 2026-11-21 — ne pas éditer._

| Fiche | Grade | Score | Label | Jours plantation→mûr | Écart | Sources indép. / chiffres | Réserve | Il manque |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| aji-amarillo | C | 4 | Précoce | — | — | 0 / 0 | aucun chiffre, seulement une tendance (« early ») | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) |
| aji-charapita | C | 3 | Mi-saison | 90 | 90-90 | 1 / 1 | une seule source indépendante (Slow Food Foundation (Ark of Taste)) ; base non dite | un essai officiel ou une étude chiffrée ; 1 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| aji-delight | D | 3 | Mi-saison (annoncé) | 83 | 83-83 | 0 / 1 | chiffre de vendeur seulement (Fatalii Seeds), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| aji-mango | D | 3 | Mi-saison (annoncé) | 85 | 85-85 | 0 / 1 | chiffre de vendeur seulement (Fatalii Seeds), souvent optimiste | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) |
| aji-rico-f1 | A | 4 | Précoce | 73 | 73-73 | 1 / 1 | — | — |
| aleppo-halaby | D | 3 | Mi-saison (annoncé) | 85 | 85-85 | 0 / 1 | chiffre de vendeur seulement (Truelove Seeds), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| alma-paprika | D | 4 | Précoce (annoncé) | 75 | 75-75 | 0 / 1 | chiffre de vendeur seulement (Pepper Joe's), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| bangalore-whippet-s-tail | D | 4 | Précoce (annoncé) | 80 | 80-80 | 0 / 1 | chiffre de vendeur seulement (Fatalii Seeds), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| bishops-crown | C | 3 | Mi-saison | 95 | 95-95 | 1 / 1 | une seule source indépendante (Wikipédia) ; base non dite | un essai officiel ou une étude chiffrée ; 1 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| black-pearl | C | 2 | Tardif | 100 | 100-100 | 1 / 1 | une seule source indépendante (Pepper Geek) ; base non dite | un essai officiel ou une étude chiffrée ; 1 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| buena-mulata | D | 4 | Précoce (annoncé) | 78 | 78-78 | 0 / 1 | chiffre de vendeur seulement (Fatalii Seeds), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| bulgarian-carrot | D | 4 | Précoce (annoncé) | 66 | 66-66 | 0 / 1 | chiffre de vendeur seulement (Renee's Garden), souvent optimiste | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) |
| cayennetta-f1 | A | 4 | Précoce | 69 | 69-69 | 1 / 1 | base non dite | une source qui dit sa base (semis ou plantation, vert ou mûr) |
| corbaci | D | 4 | Précoce (annoncé) | 75 | 75-75 | 0 / 1 | chiffre de vendeur seulement (Tummelsta Chili), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| corno-di-toro | D | 3 | Mi-saison (annoncé) | — | — | 0 / 0 | aucun chiffre, seulement une tendance (« mid ») | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) |
| de-bresse | E | — | non noté | — | — | 0 / 0 | seules des sources écartées comme douteuses : non noté ; écarté comme douteux : 55 j (Semailles) | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) |
| gabi-hot-wax | D | 4 | Précoce (annoncé) | 75 | 75-75 | 0 / 1 | chiffre de vendeur seulement (Pepperseeds.eu), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| habanada | D | 2 | Tardif (annoncé) | 100 | 100-100 | 0 / 1 | chiffre de vendeur seulement (Row 7 Seed Company), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| hot-portugal | D | 4 | Précoce (annoncé) | 72 | 70-73 | 0 / 2 | chiffre de vendeurs seulement (Harris Seeds, True Leaf Market), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| hungarian-hot-wax | D | 4 | Précoce (annoncé) | 76 | 68-83 | 0 / 2 | chiffre de vendeurs seulement (Johnny's Selected Seeds, Fedco Seeds), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| jalapeno | C | 4 | Précoce | 80 | 80-80 | 1 / 1 | une seule source indépendante (Texas A&M AgriLife Extension (Masabni)) ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| jalapeno-pot-a-peno | A | 5 | Très précoce | 63 | 63-63 | 1 / 1 | — | — |
| jimmy-nardello | C | 3 | Mi-saison | 85 | 85-85 | 1 / 1 | une seule source indépendante (Slow Food Foundation (Ark of Taste)) ; base non dite | un essai officiel ou une étude chiffrée ; 1 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| kashmiri | D | 1 | Très tardif (annoncé) | 150 | 150-150 | 0 / 1 | chiffre de vendeur seulement (ChilliChump Seeds), souvent optimiste | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) |
| koral | D | 5 | Très précoce (annoncé) | 60 | 60-60 | 0 / 1 | chiffre de vendeur seulement (Impecta Fröhandel), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| manganji | D | 4 | Précoce (annoncé) | 80 | 75-85 | 0 / 2 | chiffre de vendeurs seulement (Baker Creek Heirloom Seeds, Sow Diverse), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| marconi | A | 4 | Précoce | 72 | 72-72 | 1 / 1 | base non dite | une source qui dit sa base (semis ou plantation, vert ou mûr) |
| mariachi | A | 4 | Précoce | 66 | 66-66 | 1 / 2 | base non dite | une source qui dit sa base (semis ou plantation, vert ou mûr) |
| mexibell | A | 4 | Précoce | 80 | 60-80 | 1 / 3 | de 60 à 80 j selon les sources ; semis→plantation −60, vert→mûr +20, base non dite | une source qui dit sa base (semis ou plantation, vert ou mûr) |
| numex-halloween | D | 3 | Mi-saison (annoncé) | 90 | 90-90 | 0 / 1 | chiffre de vendeur seulement (Fatalii Seeds), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| numex-xmas | D | 4 | Précoce (annoncé) | 78 | 78-78 | 0 / 1 | chiffre de vendeur seulement (Red Dragon Seeds), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| peber-pintea-pg2 | D | 4 | Précoce (annoncé) | 78 | 78-78 | 0 / 1 | chiffre de vendeur seulement (Bjarne's frø og planter), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| peppapeach | D | 3 | Mi-saison (annoncé) | 83 | 83-83 | 0 / 1 | chiffre de vendeur seulement (Tummelsta Chili), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| petit-cevenol | D | 3 | Mi-saison (annoncé) | 95 | 95-95 | 0 / 1 | chiffre de vendeur seulement (Sow Diverse), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| piquillo | D | 3 | Mi-saison (annoncé) | 85 | 85-85 | 0 / 1 | chiffre de vendeur seulement (Tradewinds Fruit), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| poblano-ancho | D | 3 | Mi-saison (annoncé) | 85 | 85-85 | 0 / 1 | chiffre de vendeur seulement (Chile Pepper Institute (boutique)), souvent optimiste ; vert→mûr +20 ; écarté comme douteux : 140 j (Wikipédia) | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) |
| quickfire | A | 5 | Très précoce | 50 | 50-50 | 1 / 1 | base non dite ; écarté comme douteux : -10 j (Tozer Seeds (obtenteur)) | une source qui dit sa base (semis ou plantation, vert ou mûr) |
| ramirobell | D | 3 | Mi-saison (annoncé) | 83 | 83-83 | 0 / 1 | chiffre de vendeur seulement (Svenska Frön), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| rawit | D | 4 | Précoce (annoncé) | 75 | 75-75 | 0 / 1 | chiffre de vendeur seulement (Sow Diverse), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| rocoto-canario *(estimé)* | A | 1 | Estimé — Très tardif | 230 | 230-230 | 1 / 1 | aucune source propre à cette fiche, score hérité de rocoto-manzano | une observation propre à cette fiche |
| rocoto-cap-1492 *(estimé)* | A | 1 | Estimé — Très tardif | 230 | 230-230 | 1 / 1 | aucune source propre à cette fiche, score hérité de rocoto-manzano | une observation propre à cette fiche |
| rocoto-de-seda *(estimé)* | A | 1 | Estimé — Très tardif | 230 | 230-230 | 1 / 1 | aucune source propre à cette fiche, score hérité de rocoto-manzano | une observation propre à cette fiche |
| rocoto-m2 *(estimé)* | A | 1 | Estimé — Très tardif | 230 | 230-230 | 1 / 1 | aucune source propre à cette fiche, score hérité de rocoto-manzano | une observation propre à cette fiche |
| rocoto-manzano | A | 1 | Très tardif | 230 | 230-230 | 1 / 1 | — | — |
| rocoto-mini-red *(estimé)* | A | 1 | Estimé — Très tardif | 230 | 230-230 | 1 / 1 | aucune source propre à cette fiche, score hérité de rocoto-manzano | une observation propre à cette fiche |
| rocoto-montufar *(estimé)* | A | 1 | Estimé — Très tardif | 230 | 230-230 | 1 / 1 | aucune source propre à cette fiche, score hérité de rocoto-manzano | une observation propre à cette fiche |
| rocoto-orange-cap-867 *(estimé)* | A | 1 | Estimé — Très tardif | 230 | 230-230 | 1 / 1 | aucune source propre à cette fiche, score hérité de rocoto-manzano | une observation propre à cette fiche |
| rocoto-peru *(estimé)* | A | 1 | Estimé — Très tardif | 230 | 230-230 | 1 / 1 | aucune source propre à cette fiche, score hérité de rocoto-manzano | une observation propre à cette fiche |
| rocoto-san-isidro *(estimé)* | A | 1 | Estimé — Très tardif | 230 | 230-230 | 1 / 1 | aucune source propre à cette fiche, score hérité de rocoto-manzano | une observation propre à cette fiche |
| rocoto-turbo-pube *(estimé)* | A | 1 | Estimé — Très tardif | 230 | 230-230 | 1 / 1 | aucune source propre à cette fiche, score hérité de rocoto-manzano | une observation propre à cette fiche |
| rocoto-vasco-strain *(estimé)* | A | 1 | Estimé — Très tardif | 230 | 230-230 | 1 / 1 | aucune source propre à cette fiche, score hérité de rocoto-manzano | une observation propre à cette fiche |
| romanian-tomato | D | 3 | Mi-saison (annoncé) | 85 | 85-85 | 0 / 1 | chiffre de vendeur seulement (Sow Diverse), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| scotch-bonnet | C | 2 | Tardif | 104 | 104-104 | 1 / 2 | une seule source indépendante (Ministry of Agriculture (Jamaïque) / FAO) ; vert→mûr +20 | un essai officiel ou une étude chiffrée ; 1 source(s) indépendante(s) chiffrée(s) |
| st-lucia-island | D | 3 | Mi-saison (annoncé) | 95 | 95-95 | 0 / 1 | chiffre de vendeur seulement (Bjarne's frø og planter), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| szegedi-paprika | D | 4 | Précoce (annoncé) | 75 | 75-75 | 0 / 1 | chiffre de vendeur seulement (Sow Diverse), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| tam-mild-jalapeno | D | 3 | Mi-saison (annoncé) | 85 | 85-85 | 0 / 1 | chiffre de vendeur seulement (Bjarne's frø og planter), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| trepadeira-werner | D | 2 | Tardif (annoncé) | 100 | 100-100 | 0 / 1 | chiffre de vendeur seulement (Fatalii Seeds), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| tricorno | D | 4 | Précoce (annoncé) | 75 | 75-75 | 0 / 1 | chiffre de vendeur seulement (Svenska Frön), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |
| urfa-biber | D | 4 | Précoce (annoncé) | 80 | 80-80 | 0 / 1 | chiffre de vendeur seulement (Red Dragon Seeds), souvent optimiste ; base non dite | un essai officiel ou une étude chiffrée ; 2 source(s) indépendante(s) chiffrée(s) ; une source qui dit sa base (semis ou plantation, vert ou mûr) |

<!-- earliness-scores:end -->

## 6. Ouvert

- Presque tout est « (annoncé) » : la première passe a repris les chiffres déjà présents dans les
  `sources.md` (semenciers, AAS, Arche du goût). Il faut des sources indépendantes chiffrées : lauréats
  AAS (une trentaine de piments avec « days to harvest »), essais universitaires (NMSU, extension),
  growlogs datés (Hot-Pain « Erntethread », Spicemad).
- Le manuel MoA du Scotch Bonnet dit « harvesting usually starts about 12 weeks after transplanting »
  (fruits verts) — à entrer (P, 84 j vert → 104 mûr).
- Le livre INIA 2016 ne donne pas de jours à maturité (agronomie sans dates).
- Semis → plantation = 60 j est une convention ; les semenciers nord-américains comptent souvent
  8-10 semaines. À réviser si les écarts entre sources se concentrent sur les chiffres convertis.
