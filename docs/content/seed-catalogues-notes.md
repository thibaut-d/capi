# Relevé des catalogues des semenciers-producteurs — ce que le commerce vend vraiment

Chantier 2, étapes 1 et 3 ([TODO.md](../../TODO.md)). Relevé du 2026-09-20 par
`scripts/survey-seed-catalogues.mjs` (flux produits publics des boutiques : API WooCommerce Store,
Shopify `products.json` — lecture seule, la voie « flux produits publics » décidée le 2026-09-19),
normalisé en lignées par `scripts/seed-catalogues-lineages.mjs`. Données :
[seed-catalogues.json](seed-catalogues.json) (relevé brut, 5403 produits piment) et
[seed-catalogues-lineages.json](seed-catalogues-lineages.json) (2466 lignées).

## 1. Ce qui a été relevé

| Semencier | Flux | Produits | dont piment |
| --- | --- | --- | --- |
| fatalii | woo | 312 | 284 |
| tummelsta | woo | 906 | 618 |
| seaspring | woo | 397 | 152 |
| chillichump | woo | 53 | 52 |
| coqhot | woo | 210 | 210 |
| chilibaron | woo | 579 | 463 |
| peperhof | woo | 241 | 239 |
| chililovers | woo | 754 | 451 |
| svenskafron | woo | 985 | 657 |
| reddragon | woo | 1023 | 655 |
| southdevon | shopify | 421 | 325 |
| semillas | shopify | 55 | 15 |
| sowdiverse | shopify | 481 | 40 |
| bjarnes | shopify | 7864 | 1215 |
| kweek | shopify | 676 | 27 |

Quinze producteurs sur vingt-cinq exposent un flux public. Les dix autres (Victoriana, Real Seeds,
Passion Piment, Inferno Peppers, Dreschflegel, Rühlemann's, DiavoloPiccante, Faddas, Gorol,
Pali2Razy) et les revendeurs bloqués (Pepperworld, Kokopelli, seminka-chilli.cz) restent à relever
par sitemap ou pages HTML — étape suivante.

Le relevé est **brut** : nom vendeur, URL, catégories, prix, disponibilité, et trois extractions par
expression régulière sur le texte du vendeur — espèce annoncée, SHU annoncé, indice de stabilité
(F1, F2-F6, « unstable », « heirloom / landrace », « stable / samenfest / open-pollinated »). Ce
sont les mots du vendeur, pas des faits.

## 2. La normalisation en lignées

Un nom vendeur est replié (accents, casse), débarrassé des suffixes commerciaux (« chilli seeds »,
« chilisamen », « zaden », « frø », « bio », « C. annuum »…), puis les mots de **forme** en fin de
nom (couleurs en dix langues, taille, F1…) sont détachés : « Carolina Reaper Chocolate » →
lignée `carolina reaper`, forme `chocolate`. Les produits qui ne sont pas un sachet d'une variété
(kits, mélanges, sauces, plants, poudres : 607) sont ignorés. Chaque lignée est
ensuite cherchée dans [variety-ids.json](variety-ids.json) (identifiant ou alias exact → `id` ;
tous les mots d'un identifiant présents → `form`, ex. « de cayenne », « TAM jalapeno »,
« Brazilian Starfish ») puis dans l'annexe A du plan (`annex`).

Les règles sont grossières et **la sortie doit être relue** : un nom mal coupé crée une fausse
lignée (« Thai » regroupe Thai Orange / Red / Yellow qui sont des formes de Thai Hot ; « Royal »
mélange Royal Black et Royal Gold ; « Mushroom » = Jamaican Mushroom ; « Curry F1 » n'est pas une
lignée). Le fichier garde pour chaque lignée les noms d'origine, les URL et les semenciers.

## 3. Ce que ça dit

- **2466 lignées** vendues par les quinze producteurs ; 174 correspondent à un identifiant du
  référentiel, 488 sont des formes d'une lignée fichée, 149 sont citées dans l'annexe A
  sans dossier, et **1655 sont inconnues du projet**.
- Parmi les inconnues : **194 chez au moins trois producteurs** — par la règle du niveau
  (structure § 0.2) ce sont des variétés *courantes*, et elles n'avaient pas de fiche ; 263 chez
  deux (spécialités) ; 1198 chez un seul (spécialités ou raretés, dont beaucoup de sélections
  maison de Tummelsta, Svenskafrön et Bjarne's).
- Les gros catalogues nordiques (Tummelsta 618, Svenskafrön 657, ChiliLovers 451, Bjarne's 1 215)
  font la longue traîne ; Bjarne's est un revendeur danois à catalogue propre (Chili Klaus,
  producteurs danois) et compte comme tel.
- Les **superhots** dominent les inconnues à forte diffusion (Death Spiral, Pimenta da Neyde,
  7 Pot Chaguanas / Douglah / Infinity / Katie, Borg 9, Jay's Peach Ghost Scorpion, Bhut Orange
  Copenhagen) avec les **ornementales** (Golden Nugget, Royal Black, Purple UFO, Filius Blue,
  Little Elf, Explosive Ember, Vampire, Candlelight) et les **baccatum de collection** (Aji Benito,
  Aji Challuaruro, Aji Guyana, Aji White Fantasy, El Oro de Ecuador, Brazilian Pumpkin).

## 4. Ce qui a été fait dans le plan

- Annexe A : bloc « Relevé des catalogues ✪✪✪ » — les 194 lignées inconnues vendues par au moins
  trois producteurs, par espèce annoncée, avec le nombre de producteurs. Les 1461 autres
  inconnues sont au backlog **par le fichier** `seed-catalogues-lineages.json` (`known = none`),
  pas recopiées dans le plan : elles y entreront quand leur dossier de sources sera créé.
- Dossiers de sources : **à créer** (étape 5 du chantier) — les URL produit du relevé sont déjà des
  URL ouvertes et datées, un `sources.md` minimal par lignée peut être généré puis relu.

## 5. Limites et suites

- Dix producteurs et trois revendeurs sans flux public restent à relever (sitemap, HTML).
- Espèce, SHU et stabilité extraits par règle : à valider fiche par fiche, jamais recopiés tels
  quels dans une fiche.
- La normalisation crée des faux regroupements ; la relecture des 194 lignées ≥ 3 est faite dans
  l'annexe A (noms corrigés à la main quand c'était évident), celle des 1461 autres attend la
  création des dossiers.
- Refaire le relevé à chaque campagne (février-mars) : le script est idempotent et date chaque
  passage.
