# Meilleures ventes des semenciers-producteurs — ce que le marché européen sème vraiment

Établi le 2026-09-19. Données brutes dans [seed-bestsellers.json](seed-bestsellers.json), croisement
avec le backlog par `node scripts/seed-bestsellers-gap.mjs [--top N]`. Sert à une chose : vérifier
que **chaque variété qu'un producteur européen ou britannique vend le plus a une fiche prévue** dans
l'[annexe A du plan](guide-plan.md#annexe-a--backlog-des-fiches-variétés). Les semenciers sont ceux
recensés dans `sources/guide/varietes/sources.md` (section « Semenciers-producteurs », niveau D de la
hiérarchie des sources) : un classement de ventes est un signal de **demande**, jamais une preuve
sur la variété.

## Méthode

- Pour chaque boutique, ouverture du catalogue de graines de piment avec le tri « popularité » ou
  « meilleures ventes » (`?orderby=popularity` sur WooCommerce, `?sort_by=best-selling` sur
  Shopify), et lecture de la première page, parfois de la deuxième (24 à 60 produits). Le tri n'est
  retenu que si la page **affiche** qu'il est actif ; sinon la boutique va dans `notSortable` et sa
  liste ne compte pas.
- Onze producteurs avec tri confirmé : Fatalii (FI), Tummelsta (SE), Sea Spring (UK), South Devon
  (UK), Red Dragon (UK), CoqHot (FR), ChilliChump (UK), Sow Diverse (IE), Peperhof (BE), Chilibaron
  (CH), ChiliLovers (SE). Trois catalogues complets sans tri, gardés pour information : Semillas.de
  (15 piments), Kwekerij KWEEK (10), Real Seeds (16).
- Treize boutiques sans tri exploitable (liste alphabétique, paramètre ignoré, 403) : Victoriana,
  Simpson's, Passion Piment, DiavoloPiccante, Gorol Chilli, Svenskafrön, Bjarne's, Chili Food,
  Kokopelli, Pepperworld, Dreschflegel, The Chilli Pepper Co., Peperzaden.nl.
- Les noms vendeurs sont ramenés à la **lignée** (Jalapeño Early, Purple, TAM, Mucho Nacho → Jalapeño ;
  Reaper Chocolate, Mustard, White → Carolina Reaper), comme dans l'annexe A. Packs, kits, mélanges
  et poivrons doux sont retirés.
- « Populaire » chez WooCommerce = nombre de ventes cumulées ; chez Shopify = ventes récentes. Les
  deux favorisent les vieux produits et les boutiques qui ont peu de références. C'est un instantané
  de septembre, en fin de saison, où beaucoup de références sont en rupture.

## Ce que ça dit

**Le socle est le même partout.** En tête de tri chez au moins deux producteurs sur onze (top 24) :

| Semenciers | Lignée | Meilleur rang | Fiche prévue avant |
| --- | --- | --- | --- |
| 7 | Carolina Reaper | 1 | oui |
| 7 | Jalapeño | 1 | oui |
| 7 | **Habanero** (Orange, Red, Chocolate, White, Big Sun, Paper Lantern…) | 3 | **non** — seuls Habanero Mellow et Habanada étaient listés |
| 6 | Cayenne (Joe's Long, Golden, Purple, Long Slim, Cayennetta) | 3 | oui |
| 5 | Aji Charapita | 1 | oui |
| 5 | Thai Hot (Thai Dragon, Hot Thai, Thai Culinary…) | 2 | oui |
| 5 | Aji Lemon Drop / Aji Limon | 3 | oui (Aji Lemon Horn) |
| 5 | Bhut Jolokia (Red, Chocolate, Yellow, Peach…) | 7 | oui |
| 4 | Padrón | 2 | oui |
| 4 | Poblano / Ancho / Mulato | 3 | oui ✿ |
| 4 | Scotch Bonnet (MOA, Ugandan, Chocolate…) | 5 | oui |
| 4 | Aji Pineapple | 6 | oui |
| 4 | **Aji Amarillo** (ají escabeche péruvien) | 7 | **non** |
| 3 | 7 Pot (Brainstrain, Primo, Chaguanas, Congo…) | 1 | oui ♨ |
| 3 | **Rawit** | 2 | **non** |
| 3 | Sugar Rush (Stripey, Peach, Cream) | 3 | oui |
| 3 | Bangalore Whippet's Tail | 5 | oui |
| 3 | **Kashmiri** | 8 | **non** |
| 3 | Guajillo | 9 | oui ✿ |
| 2 | Dorset Naga | 1 | oui ♨ |
| 2 | **Piri Piri** (African Bird's Eye) | 1 | **non** |
| 2 | **Bishop's Crown** (Bishop's Hat, Campanilla) | 3 | **non** |
| 2 | **Madame Jeanette** | 4 | **non** |
| 2 | **Ring of Fire** | 4 | **non** |
| 2 | **Peppapeach** (Peachadew) | 5 | **non** |
| 2 | **NuMex Twilight** | 5 | **non** |
| 2 | **Buena Mulata** | 6 | **non** |
| 2 | Rocoto (Turbo Pube, Montúfar, Canario, Red) | 6 | oui |
| 2 | **Bolivian Rainbow** | 6 | **non** |
| 2 | **Peter Pepper** | 8 | **non** |
| 2 | **Korean Gochu** (Kimchi, Gochugaru) | 10 | **non** |
| 2 | Biquinho | 11 | oui |
| 2 | Serrano | 11 | oui |
| 2 | Hungarian Hot Wax | 12 | oui |
| 2 | Fatalii | 12 | oui |
| 2 | **Spaghetti** | 13 | **non** |
| 2 | **Big Black Mama** | 14 | **non** |
| 2 | Trinidad Moruga Scorpion | 18 | oui ♨ |
| 2 | Anaheim (Big Jim) | 21 | oui ✿ |

**Le reste est local.** Sur 136 lignées en tête de tri, 97 n'apparaissent que chez un seul
producteur : ses propres sélections (Sea Spring : Dusk, Dawn, Fairy Lights, Lemonella, Trinity ;
Fatalii : Gasoline, Starfire Purple, Madre de Rios ; ChilliChump : CC Piri Piri, CC Jigsaw Brain ;
Tummelsta : Icicle/Istapp) ou le goût de sa clientèle (Sow Diverse vend surtout des doux et des
heirloom européens — Petit Marseillais, Zorza, Lesya, Kapya ; CoqHot des chinense brésiliens et
des créations récentes — Pimenta Lisa, Aji Orchid, Clavo Peach ; Peperhof des Madame Jeanette,
cuisine surinamaise oblige). Ces lignées sont ajoutées au backlog avec un seul ✪, espèce à
confirmer : le prompt de recherche tranchera.

**Trois surprises utiles pour le guide.**

1. Le **Habanero classique manquait au backlog** alors qu'il est le troisième piment le plus vendu
   d'Europe : on avait Habanero Mellow (doux) et Habanada (sans piquant), pas l'orange de base.
2. **Aji Amarillo** manquait aussi : quatre producteurs le vendent en tête, et c'est le piment
   péruvien de cuisine par excellence (à distinguer de Sugar Rush Amarillo dans la fiche).
3. Les **piments de cuisine asiatique** (Rawit, Kashmiri, Korean Gochu, Bird's Eye thaï) tirent
   les ventes chez les producteurs britanniques et nordiques — ce sont des demandes de cuisine, pas
   de collection ; la fiche doit partir de l'usage (sambal, curry, kimchi) avant du piquant.

## Top 12 par producteur (ordre du tri)

- **Fatalii (FI)** : Charapita · Tabasco · Bishop's Hat · Rawit · Starfire Purple · Buena Mulata ·
  Madame Jeanette · Gasoline · Tepin Amarela · Carolina Reaper Mustard · Aji Margariteño · Bangalore
  Whippet's Tail.
- **Tummelsta (SE)** : Kung Pao · Thai Dragon · Guindilla Amarilla · Chi-Chien · Bangalore Whippet's
  Tail · Rocoto Turbo Pube · Rocoto Montúfar · Icicle (Istapp) · Goat's Weed · Korean Kimchi · Thai
  Red · Ohnivec.
- **Sea Spring (UK)** : Dorset Naga · Padrón · Mulato Isleño · Lemon Drop · NuMex Twilight · Apricot ·
  Joe's Long Cayenne · Aci Kil · Fairy Lights · Early Jalapeño · Dusk · Raj's Wiri Wiri.
- **South Devon (UK)** : Jalapeño · Carolina Reaper · Aji Limon · Ring of Fire · Padrón · Orange
  Habanero · Bangalore Whippet's Tail · Scotch Bonnet · Guajillo · Cherry Bomb · Bhut Jolokia ·
  Hungarian Hot Wax.
- **Red Dragon (UK)** : Carolina Reaper · Dragon's Breath · Sugar Rush Peach Stripey · Candy Cane ·
  Poblano · Mammoth Jalapeño · Aji Amarillo · Aji Charapita · Jalapeño Tiger · Jalapeño · Zebrange ·
  KS Lemon Starrburst.
- **CoqHot (FR)** : Carolina Reaper Rouge · Aji Orchid · Clavo Peach · Dame Blanche · Peppapeach
  Stripey · Aji Pineapple · Aji Charapita XL · Fried Chicken · Hallows Eve × Thor's Thunderbolt ·
  Black Panther · Pimenta Lisa · Pimenta da Dog.
- **ChilliChump (UK)** : CC Piri Piri · CC Jalapeño · Malawian Piquante · Moz Piri Piri · Sugar Rush
  Stripey · CC Jigsaw Brain · MA Warthog · Kashmiri Mirch · Ring of Fire · Chinese 5 Colour · Serrano
  Tampiqueño · Fatalii.
- **Sow Diverse (IE)** : Jalapeño · Sweet Banana · Cayenne · Rawit · Ugandan Scotch Bonnet · Bulgarian
  Carrot · Red Habanero · Petit Marseillais · Jimmy Nardello · Doux des Landes · Aji Amarillo ·
  Comstock Purple.
- **Peperhof (BE)** : Carolina Reaper · Rawit · Aji Ahuachapan · Madame Jeanette · Madame Jeanette
  Red · Hot Thai Red · Madame Jeanette × Devil's Tongue White · Bhut Jolokia Giant Chocolate ·
  Habanero Yellow · 7 Pot Congo SR Gigantic Chocolate · Biquinho · Erotica.
- **Chilibaron (CH)** : 7 Pot Brainstrain Red · Aji Charapita · Carolina Reaper Red · Aji Charapita
  Red · 7 Pot Chaguanas Yellow · Bengal Naga Peach · 7 Pot Brown · Lemon Drop · Thai Chili ·
  Guajillo · Aji Amarillo · Yesil Tatli.
- **ChiliLovers (SE)** : Carolina Reaper · Basket of Fire · Habanero Lemon · Lemon Drop · Padrón ·
  Bolivian Rainbow · Bhut Jolokia Red · Peter Pepper · Hot Lemon · Jalapeño Mucho Nacho · Cayenne
  Purple · Jalapeño Purple.

## Ce qui a été fait dans le plan (v1.10)

- Annexe A : bloc « Meilleures ventes des semenciers-producteurs ✪ », par espèce ; ✪✪ pour les
  lignées présentes chez au moins deux producteurs (16 fiches prioritaires, Habanero en tête), ✪
  pour les autres (75 lignées, espèce à confirmer). `scripts/seed-bestsellers-gap.mjs --top 24`
  ne renvoie plus aucune lignée sans fiche.
- Dossiers de sources créés pour les 13 lignées ✪✪ qui n'en avaient pas (rawit, kashmiri, piri-piri,
  madame-jeanette, ring-of-fire, peppapeach, numex-twilight, buena-mulata, bolivian-rainbow,
  peter-pepper, korean-gochu, spaghetti, big-black-mama) : une à trois fiches produit lues chez les
  semenciers où la variété est en tête de tri, avec les chiffres vendeurs et leurs contradictions
  (Rawit 50 000–400 000 SHU, Bolivian Rainbow 20 000–62 000). Habanero, Aji Amarillo et Bishop's
  Crown avaient été créés le même jour par la campagne « réputation gustative » (plan v1.11).
  `sources/guide/varietes/readme.md` est à regénérer (`node scripts/build-guide-tree.mjs sources/guide`).
- Aucune page ni collection nouvelle : la collection « Les incontournables » (si elle est créée un
  jour) doit être **calculée** sur un champ de la fiche (ex. `market.euBestsellerCount`), jamais
  écrite à la main — règle du plan §1.

## Limites et suites

- Instantané de fin de saison ; à refaire en février-mars, au pic des ventes de graines, et à
  comparer.
- Les grands revendeurs (Pepperworld, Chili Food, Kokopelli) n'ont pas pu être triés ; leurs
  ventes pèsent pourtant plus que celles des micro-producteurs. Gorol Chilli et Chili Food ont
  l'option « meilleures ventes » dans leur menu mais le paramètre d'URL n'a pas été trouvé — à
  refaire à la main dans un navigateur.
- Le regroupement en lignées est fait par règles (`ALIASES` dans le script) : une nouvelle variété
  mal nommée peut créer une fausse lignée ; relire la sortie avant de s'y fier.
