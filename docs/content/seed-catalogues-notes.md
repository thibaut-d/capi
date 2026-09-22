# Relevé des catalogues des semenciers-producteurs — ce que le commerce vend vraiment

Chantier 2, étapes 1 et 3 ([TODO.md](../../TODO.md)). Relevé du 2026-09-20 par
`scripts/survey-seed-catalogues.mjs` (flux produits publics des boutiques : API WooCommerce Store,
Shopify `products.json` — lecture seule, la voie « flux produits publics » décidée le 2026-09-19),
normalisé en lignées par `scripts/seed-catalogues-lineages.mjs`. Données :
[seed-catalogues.json](seed-catalogues.json) (relevé brut, 6604 produits piment, 23 semenciers) et
[seed-catalogues-lineages.json](seed-catalogues-lineages.json) (3199 lignées).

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
| victoriana | html | 85 | 85 |
| passionpiment | html | 94 | 94 |
| diavolo | html | 169 | 169 |
| dreschflegel | html | 26 | 0 |
| ruhlemanns | html | 35 | 35 |
| gorol | html | 650 | 627 |
| inferno | html | 48 | 48 |
| pali2razy | html | 19 | 16 |
| pepperworld | wayback | 127 | 127 |

Quinze producteurs exposent un flux public (`survey-seed-catalogues.mjs`). Sept autres ont été
relevés page par page depuis leur sitemap ou leur page de liste (`survey-seed-catalogues-html.mjs` :
Victoriana, Passion Piment, DiavoloPiccante, Rühlemann's, Gorol, Inferno, Pali2Razy) et Pepperworld,
qui bloque les agents, depuis les pages de liste archivées par la Wayback Machine
(`survey-seed-catalogues-wayback.mjs` : 127 produits, archive d'octobre 2025, 8 pages sur 13 —
**partiel**). Restent hors relevé : **Dreschflegel** (pages produit rendues en JavaScript, pas de
titre ni de prix dans le HTML servi), **Real Seeds** (16 piments forts déjà listés dans
seed-bestsellers.json), **Faddas** (boutique sans structure exploitable, ≈ 12 produits),
**Kokopelli** (page de liste rendue en JavaScript), **seminka-chilli.cz** (403 et application
JavaScript). Rühlemann's et Pali2Razy sont relevés sans prix (prix en JavaScript ; vente sur Allegro).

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

- **3199 lignées** vendues par les 23 semenciers relevés ; 176 correspondent à un identifiant du
  référentiel, 695 sont des formes d'une lignée fichée, 361 sont citées dans l'annexe A (dont
  les 194 du premier bloc ✪✪✪), et **1967 sont inconnues du projet**.
- Parmi les inconnues : **31 chez au moins trois producteurs** (après les 194 du premier passage) ;
  280 chez deux (spécialités) ; 1656 chez un seul (spécialités ou raretés, dont beaucoup de sélections
  maison de Tummelsta, Svenskafrön, Gorol et Bjarne's).
- Les gros catalogues nordiques (Tummelsta 618, Svenskafrön 657, ChiliLovers 451, Bjarne's 1 215)
  font la longue traîne ; Bjarne's est un revendeur danois à catalogue propre (Chili Klaus,
  producteurs danois) et compte comme tel.
- Les **superhots** dominent les inconnues à forte diffusion (Death Spiral, Pimenta da Neyde,
  7 Pot Chaguanas / Douglah / Infinity / Katie, Borg 9, Jay's Peach Ghost Scorpion, Bhut Orange
  Copenhagen) avec les **ornementales** (Golden Nugget, Royal Black, Purple UFO, Filius Blue,
  Little Elf, Explosive Ember, Vampire, Candlelight) et les **baccatum de collection** (Aji Benito,
  Aji Challuaruro, Aji Guyana, Aji White Fantasy, El Oro de Ecuador, Brazilian Pumpkin).

## 4. Ce qui a été fait dans le plan

- Annexe A : bloc « Relevé des catalogues ✪✪✪ » — les 194 + 31 lignées inconnues vendues par au moins
  trois producteurs, par espèce annoncée, avec le nombre de producteurs. Les 1461 autres
  inconnues sont au backlog **par le fichier** `seed-catalogues-lineages.json` (`known = none`),
  pas recopiées dans le plan : elles y entreront quand leur dossier de sources sera créé.
- Décision du 2026-09-20 : **une fiche pour toutes les lignées**, la rédaction suivant la priorité
  (1 courante ≥ 3 producteurs · 2 spécialité · 3 rare) écrite dans `variety-ids.json` — 343 / 266 / 1309,
  1962 identifiants au total, 2608 lignées dont 709 formes rattachées à une fiche existante
  (après le nettoyage du 2026-09-21, § 5 : 1802 identifiants, 2448 lignées).
- Dossiers de sources : **créés** le 2026-09-20 d'abord pour les 219 lignées à ≥ 3 producteurs, puis pour toutes
  (`scripts/build-catalogue-source-folders.mjs`) — un `sources.md` par lignée qui liste chaque fiche
  produit ouverte par le relevé (URL, date, prix, espèce, SHU, stabilité annoncés — niveau D) et dit
  qu'aucune source indépendante n'a encore été lue (fiche courte assumée) ; identifiants enregistrés
  dans `variety-ids.json` (466). La normalisation a été durcie avant génération : possessifs
  (Jay's, Bishop's, Devil's), graphies (chiluacle, bengle naga, Jami), mots seuls génériques
  écartés (« purple », « thai », « naga »…), formes courtes d'un identifiant reconnues (« padron »).

## 5. Limites et suites

- Dreschflegel, Kokopelli et seminka-chilli.cz restent hors relevé (rendu JavaScript) ; Pepperworld est partiel (archive).
- Espèce, SHU et stabilité extraits par règle : à valider fiche par fiche, jamais recopiés tels
  quels dans une fiche.
- La normalisation crée des faux regroupements ; la relecture des 194 lignées ≥ 3 est faite dans
  l'annexe A (noms corrigés à la main quand c'était évident), celle des 1461 autres attend la
  création des dossiers.
- Refaire le relevé à chaque campagne (février-mars) : le script est idempotent et date chaque
  passage.
- **Le niveau d'une lignée est provisoire tant que les passes par pays ne sont pas faites**
  (TODO chantier 2, étape 2 bis). La passe France du 2026-09-22 l'a montré : dix-sept boutiques
  ajoutées, 37 lignées changent de niveau, 34 lignées inconnues apparaissent. Un « rare » veut
  donc dire « rare **chez les quinze semenciers spécialisés relevés** », pas « rare dans le
  commerce » — à écrire ainsi dans les fiches jusqu'à la fin des passes (Allemagne, Royaume-Uni,
  Italie, Espagne, Benelux, Europe centrale, Scandinavie, Amérique du Nord, Australie).
- **Nettoyage du 2026-09-21** : l'heuristique `isChili` du relevé (nom ou catégorie contenant « chil »)
  avait laissé passer **160 produits qui ne sont pas des graines de Capsicum** — arbres et fleurs du
  Chili chez barney.dk (« Chil**ensk** » = chilien en danois : *Embothrium*, *Jubaea*, *Lapageria*,
  *Ugni*, *Nolana* 'Blue Bird'…), tomates, achillée, aubergine, daikon, quinoa, et chez tous les
  vendeurs mixtes sauces, confiseries, sels, moulins, séchoirs, laine de roche, livres, ateliers,
  assortiments, fruits frais au kilo. Chacun avait reçu un identifiant et un dossier `sources/`.
  Revue à la main des noms vendeurs ; liste dans
  [seed-catalogues-exclusions.json](seed-catalogues-exclusions.json) (lue par
  `seed-catalogues-lineages.mjs` avant tout regroupement — **compléter ce fichier, pas le script**),
  `chil(?!ensk)` dans le relevé ; 160 identifiants et dossiers retirés, lignées 2608 → 2448, aucune
  autre lignée touchée. Deux pièges à connaître pour la prochaine revue : « Tomato pepper »
  (Semi Tomato Pepper, Romanian Tomato pepper) et « Squash » (C. chinense) **sont** des piments.
- **Relevé France du 2026-09-22** ([seed-suppliers-france.md](seed-suppliers-france.md)) : décision du
  propriétaire — **on compte tous les vendeurs à catalogue propre**, producteurs comme revendeurs
  (« si on en a oublié qui n'étaient pas à 3, ça fait plus de cas où on est à 3 ; avant on avait
  faux »). Neuf boutiques françaises à flux public ont été ajoutées au relevé : Boutique Végétale (70
  piments), Willemse (28), Alsagarden (36), La Ferme de Sainte Marthe (32), Plants-Pro (25), La Boîte
  à Graines (23), Grelin (18), La Graine Libre (6), Mille Variétés Anciennes (5). Le relevé complet a
  été refait le même jour pour les 24 semenciers du script : **6 839 produits piment** (contre 6 604),
  2 294 lignées, **0 inconnue**. Deux corrections d'heuristique au passage : les entités HTML
  numériques sont décodées (`&#8216;` donnait des lignées « 8216 … ») et `isChili` ne prend plus
  « Achillée », « Cocotier du Chili », « Peppermint », « Dajiao » ni « Peperomia ». Huit lignées
  changent de niveau (Black Namaqualand, Cabri, Guindilla Amarilla passent courantes ; Jamaican Bell,
  Naso di Cane, Macarena Penis, Westlandse Lange Rode passent spécialités ; Chocolate Reaper retombe
  rare, South Devon l'a retiré de son catalogue). Quinze lignées nouvelles, toutes françaises ou
  vendues seulement en France : Ampuis, Boyanska Kapiya, Boule de Turquie, Bonbon, Chocolate Bell,
  Fiorentino, Indien de Navdanya, Jubilandska, Kobold F1, Lamuyo F1, Medrano F1, Milder Spiral,
  Piment sauvage enragé, Piquant d'Algérie, Python — fiches créées et sourcées le jour même.
- **Relevé France, deuxième lot (2026-09-22)** : les boutiques sans flux public sont passées par
  `survey-seed-catalogues-html.mjs` — **Baumaux 110 piments**, Graines de Folie 105, Ferme du Bois
  Taillis 61, Graines et Bio 44, enGraineToi 32, La Bonne Graine 25, Graines-Semences 19, Graines de
  Style 4. Deux corrections au passage : la fenêtre de texte lue passe de 6 000 à 14 000 caractères
  (certaines boutiques mettent le prix après le menu), et **la meta description du produit sert
  désormais de source quand elle existe** — chez Baumaux le corps de page contient les résumés des
  « autres produits de la même catégorie », et le SHU d'un voisin était attribué à la variété lue
  (Baklouti héritait des 2,2 M SHU du Demirbilek). Le bruit vendeur français est retiré des clés de
  lignée (« Ferme du Bois Taillis », « livraison gratuite », « piment fort », « nos graines potagères
  de »…), ce qui replie 92 fausses lignées. Bilan : 2 393 lignées, **0 inconnue**, 29 lignées de plus
  changent de niveau (Ají Delight, Feher Ozon, Macarena Penis, Sucette de Provence à 4 vendeurs ;
  Chinese 5 Colour, Clavo, piment doux des Landes, Komodo Dragon, Koral, Lila Luzi, Peach X, Piquant
  d'Algérie, Rokita, Turuncu Spiral, UFO Fluorescent, Wiri Wiri deviennent courantes). Dix-neuf
  lignées nouvelles, sourcées le jour même : Baklouti (harissa tunisienne), Tap de Cortí (Majorque),
  Zoupi (Zhou Pi La Jiao, Chine), Belrubi (Espagne), Okrasný Zvonek (Tchéquie/Pologne), Demirbilek F1
  et Black Pepper F1, Diavoletto, Giuzeppi, Mauritz, Harvey, Boule de Feu, Little Blue, Jaune du
  Burkina, Sumher F1, Sweet Jemison, Tendre de Châteaurenard, piment antillais « Capri ».
- **Nettoyage du 2026-09-22** (fin de l'enrichissement des 1 093 rares) : **60 produits de plus**
  repérés en ouvrant chaque page — sauces et condiments Bistruck / Chilli World de Gorol
  (« omáčka », moutardes, ketchup de betterave, confiture de lard, caponata, pâte de tomate), sels,
  engrais et lampes (Bionova, Atami, Plagron, Shogun, SUPERthrive, ViparSpectra), étiquettes PVC,
  casquettes et T-shirts « Be Chilli Head », packs et mélanges (Best of…, balíček, Rocotopaketet,
  Rainbow Blend, Mini Bell Multi Colour, Peber ornamentale in miscuglio), vrac (White Ghost 500),
  promotion (Green Chile Exclusive Special 2017), page d'avertissement Pepper X de Red Dragon,
  racine « eshop » de Gorol, chou kale, « Pynte Peber » sans cultivar. Même liste, même script ;
  lignées 2447 → 2387, 1801 → 1741 identifiants. Non traités ici, à décider : les poivrons
  génériques sans nom de cultivar (poivron chocolat / anaconda géant de Passion Piment, Sativa
  Rosso / Bell Pepper / Corno di Bue, Snacking Red, Spaanse peper, Sweet Spanish, Tomaatpaprika) —
  ce sont bien des graines. Le sel « Spaanse peper » de Peperhof porte le même nom que son sachet
  de graines : exclusion impossible par nom, à traiter par URL si le relevé le reprend.
