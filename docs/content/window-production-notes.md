# Produire des fruits derrière une fenêtre, sans LED : ce qu'on sait, ce qu'on ne sait pas

Note de synthèse du 2026-09-19. Axe documentaire **transversal** : il alimente le catalogue des
variétés (bloc `evidence.windowProduction`, [structure v2 § 4.5](variety-card-structure.md)), le
moteur de recommandation (mode `WINDOW_NATURAL_LIGHT_PRODUCTION`), le comparateur, les fiches
longues, les futures fiches de setups et les pages pédagogiques du parcours « Baie vitrée ». Les
observations structurées sont dans [window-production-evidence.json](window-production-evidence.json) ;
les fiches source, une par URL, dans
[`sources/guide/16-environnements/produire-des-fruits-derriere-une-baie-vitree/sources.md`](../../sources/guide/16-environnements/produire-des-fruits-derriere-une-baie-vitree/sources.md).

## 0. Statut : recherche exploratoire, pas vérité établie

La littérature scientifique consacrée à la fructification de cultivars précis de *Capsicum*
derrière une fenêtre domestique sans éclairage artificiel est **presque vide**. Ce qu'on a vient de
journaux de culture détaillés, de cultivateurs amateurs expérimentés, de forums spécialisés, de
producteurs, de recommandations institutionnelles (RHS) et de quelques travaux indirects sur
lumière et ombrage. Ces sources **n'ont pas la même valeur** (§ 4) et on conserve pour chacune
l'observation originale et son niveau de preuve.

Règles de rédaction qui en découlent, pour toute page ou fiche qui s'appuie sur cet axe :

- On n'écrit jamais « X produit en hiver derrière une fenêtre » parce qu'un vendeur indique
  *suitable for windowsill*. Une recommandation est une recommandation (grade C), pas une preuve.
- On ne convertit jamais « fruits mûrs en décembre » en « nouaison hivernale » (§ 3).
- La shortlist de douze variétés (§ 6) est une **shortlist documentaire**, pas un classement
  scientifique ni une note absolue. Elle évoluera avec de nouvelles données.
- Les réserves attachées à chaque dossier font partie du dossier : on les recopie avec lui.

Sur les 97 URL de la recherche, **83 ont été relues** le 2026-09-19 (deux passes), et une troisième
passe a ajouté **14 sources hors liste** (fiches § 8) pour fermer des questions ouvertes ; les 14 autres
sont inaccessibles à l'agent (403, 404, domaines bloqués : Gartenforum, Overclockers, Guardian,
Puutarha.net, Chefkoch, Reddit, Plants4Presents, GrowFruitAndVeg, Rooster Spur, bulletin RHS,
Spicemad avril 2025) et consignées avec le résumé du brief et le statut *non relue*. La relecture a
**confirmé** l'essentiel, **retrouvé** quatre sources que le brief citait sans URL précise (Apache
fenêtre nord, Super Chinense Yellow, Paprika Oro, fenêtre est sans fruits d'hiver) et **corrigé**
cinq points (§ 6 : Rocoto Peru, Apache Munich, Spicemad 2025, et une réserve d'éclairage sur le
cellier de Tampere) — raison de plus pour garder le statut de chaque source visible.

## 1. Le scénario : `WINDOW_NATURAL_LIGHT_PRODUCTION`

Nom français : **« Baie vitrée / fenêtre – production sans LED »**.

La question étudiée est une seule : *une variété de Capsicum peut-elle réellement fleurir, nouer,
faire grossir et mûrir des fruits derrière une fenêtre ou une baie vitrée ordinaire, avec
uniquement la lumière naturelle ?*

Ce mode se distingue **impérativement** de sept situations voisines, qui ont leurs propres pages
et ne comptent pas comme preuve ici :

| Ce que ce n'est pas | Pourquoi c'est autre chose | Page du guide |
| --- | --- | --- |
| Démarrage de semis sur fenêtre | croissance végétative, pas de reproduction | Démarrer des plants derrière une baie vitrée |
| Hivernage / survie | la plante vit, elle ne produit pas | Hiverner un piment |
| Maturation de fruits noués dehors | G et M seulement, N acquis ailleurs (§ 3) | Prolonger la saison |
| Véranda, porche vitré, balcon vitré | vitrage sur plusieurs faces, souvent toit vitré : budget lumineux sans comparaison avec une fenêtre | Cultiver sous serre |
| Serre | idem, plus climat propre | Cultiver sous serre |
| Fenêtre + éclairage artificiel | la LED change la question | Cultiver sous LED |
| Tente LED | idem | Cultiver en tente |
| Plante décorative | on ne demande rien à la lumière | — |

Dans le modèle de setup ([spec § 6, cas 3](../superpowers/specs/2026-09-17-growing-setup-model-design.md)),
la distinction survivre / produire reste une **dérivation** du bloc `light` par saison. Ce mode
ajoute un **preset nommé** (`light [window]`, aucune source `led`, `objectives [fruitProduction 1]`)
dont le verdict s'appuie d'abord sur la preuve directe de cet axe, puis sur les traits (§ 12).

## 2. Décomposer la fructification : F, N, G, M

Quatre événements, jamais équivalents, observés **dans les conditions étudiées** (fenêtre, lumière
naturelle seule) :

| Code | Événement | Ce qu'il prouve seul |
| --- | --- | --- |
| **F** | `FLOWERING` — floraison | preuve faible : beaucoup de piments fleurissent puis laissent tomber leurs fleurs |
| **N** | `NEW_FRUIT_SET` — nouvelle nouaison | preuve importante : la reproduction fonctionne sous cette lumière |
| **G** | `FRUIT_GROWTH` — le fruit continue réellement à grossir | la lumière suffit à alimenter un puits |
| **M** | `MATURE_FRUIT` — fruit arrivé à maturité | la lumière permet de terminer |

Lecture des combinaisons :

- **F seul** : faible.
- **F + N** : preuve importante de reproduction sous cette lumière.
- **G + M** (fruits noués avant) : excellente preuve que cette lumière permet de *terminer* une
  récolte, **pas** de provoquer une nouvelle nouaison.
- **F + N + G + M** derrière vitre sans LED : preuve idéale.

Chaque observation du fichier de données porte les quatre drapeaux, `true` seulement quand la source
le dit, `null` quand elle ne dit rien. On ne déduit pas N de M.

## 3. La dimension hiver / faible lumière

`winterEvidence` — le meilleur événement démontré **en période sombre** (novembre à février dans
l'hémisphère Nord, ou l'équivalent local) :

`none` · `flowering` · `newFruitSet` · `fruitGrowth` · `fruitMaturation` · `fullCycle`

Une observation « fruits mûrs en décembre » sur une plante qui avait noué en été donne
`fruitMaturation`, jamais `newFruitSet`. Contexte à conserver avec chaque observation (les champs
du JSON) : mois, latitude / ville, orientation, soleil direct (heures), pays, LED
(`no` / `yes` / `unknown`), plante semée cette année ou hivernée (ou bouture), fruits déjà noués
auparavant, volume de pot, nombre de fruits, poids de récolte.

## 4. Hiérarchie des preuves

| Grade | Nature | Exemple |
| --- | --- | --- |
| **A** | preuve directe forte : production réelle derrière fenêtre, lumière naturelle, événements reproductifs clairement documentés, idéalement répétée ou indépendante | *aucun dossier n'atteint A au sens strict aujourd'hui* ; Apache (quatre témoignages indépendants, dont un hiver complet), Aji Mochero (cinq saisons, deux cultivateurs) et Peruvian White Habanero (trois saisons) s'en approchent |
| **B** | preuve directe mais limitée : un cultivateur, une saison, chaîne F/N/G/M incomplète ou conditions inconnues | Sweet Banana en Finlande, F → N → G en février-mars 2008 |
| **C** | recommandation institutionnelle ou professionnelle explicite | RHS : Prairie Fire et Apache « best grown inside on a sunny windowsill » |
| **D** | plausibilité horticole : compacte, précoce, productive, petits fruits, sans preuve de production derrière vitre | la plupart des candidats secondaires |
| **E** | preuve indirecte expérimentale : tolérance à 25-50 % d'ombrage en conditions tropicales, physiologie de la nouaison | Ávila Silva 2019 (Biquinho, Habanero, ombrage) |

**E ne dépasse jamais A ou B.** Un essai d'ombrage ne remplace pas une fenêtre observée. Dans le
JSON, chaque observation porte son grade ; la fiche variété reçoit le **meilleur grade disponible**,
étiqueté « état de la documentation », jamais « note ».

## 5. Attention à « faible lumière »

50 % d'ombrage tropical **n'est pas** une fenêtre française en hiver. L'exemple étudié sous
palmiers à huile (brief de recherche, source IPB) mesurait ≈ 40 500 lux sous couvert contre ≈
90 000 lux à découvert : le « faible » y reste énorme. Une fenêtre sombre en hiver sous nos
latitudes peut être plusieurs dizaines de fois moins lumineuse. Le lux est de plus un mauvais
indicateur pour les plantes ; quand des mesures existent, on préfère le **PPFD** puis surtout le
**DLI** ([lux ou PPFD](../../sources/guide/06-lumiere/lux-ou-ppfd/readme.md),
[DLI](../../sources/guide/06-lumiere/dli/readme.md)). **On n'invente jamais un PPFD ou un DLI** à
partir d'une simple mention « fenêtre » : le champ reste `null`, et la dérivation du moteur
([spec § 3.4](../superpowers/specs/2026-09-17-setup-input-and-derivation-design.md)) est marquée
`estimated`.

Deux ordres de grandeur pour situer : le poivron commercial vise un DLI de 20-30 mol·m⁻²·j⁻¹
([catalogue de sources](sources-catalogue.md), Bugbee) ; une fenêtre sud à 45-50° N en décembre
donne quelques mol·m⁻²·j⁻¹ au mieux (dérivation de la spec, à mesurer).

## 6. Ce que disent les sources relues, par variété

Les dossiers ci-dessous reprennent la shortlist de recherche. Pour chaque variété : ce que la
recherche avançait, ce que la relecture confirme ou corrige, la chaîne F/N/G/M, le grade et la
réserve. Identifiants d'observations : `obs-*` dans le JSON.

### 6.A Faible lumière / hiver

**Apache F1** — *C. annuum* (hybride compact)

- Recherche : culture sans éclairage documentée ; fenêtre nord à Munich ; floraison puis nouaison
  malgré lumière très faible ; autres observations de production et d'hivernage sur fenêtre.
- Relu : RHS, fiche variété, AGM — « Best grown inside on a sunny windowsill or in a greenhouse »,
  plein sud ou ouest (grade C ; la page « grow your own » ajoute que la fenêtre est un second choix
  derrière serre, tunnel et véranda). **Forum Charles Dowding (GB, 2013-2014)** : Apache hivernées
  sur rebord, taillées aux deux tiers en septembre, « carried on fruiting and produced a fair crop
  of small but strong fruit over winter, which even ripened! », récolte de novembre à mai, sans
  lampe — la preuve hivernale la plus complète du corpus (B, un cultivateur, orientation non dite).
  Hot-pain 16466, Clef : Apache, Cayenne Gold et Purple Tiger, « Auch im Winter blühen sie und
  bekommen Früchte » (B). **Chili-pepper 1283 p. 3, HatchChileFestival (Munich, 2020) — la
  « fenêtre nord » retrouvée** : trois Apache sur rebord nord avec lumière réfléchie par l'immeuble
  d'en face, « überhaupt kein Kunstlicht mehr », plantes **hivernées**, floraison depuis début
  février et, page 4 (7 mars 2020), **« fruchteln auch schon » : la nouaison hivernale en fenêtre
  nord est confirmée** (G et M non suivis dans les pages 5-6 non plus). Hot-pain 20197, imacari : un ami la cultive
  toute l'année sur fenêtre depuis octobre, production continue (seconde main). Chili-pepper 1639 :
  Apache 4 L, 27 cm, « peu exigeante » ; Dropselmops : trop large pour sa fenêtre. Chili-pepper
  1295 (Werner, 71 baies, 95,5 g) : **balcon vitré**, hors scénario.
- Chaîne : F + N + G + M sur l'hiver (Dowding) ; F + N en février-mars en fenêtre **nord** (Munich) ;
  F + N en hiver (Clef).
- État : **B répété, quatre témoignages indépendants — candidat A**. Réserve : aucune orientation
  connue pour les deux cas complets ; à Munich, G et M après la nouaison de mars ne sont pas suivis.

**Siberian Indoor Pepper** = Sibirische Hauspaprika, SHP — *C. annuum*

- Recherche : très nombreuses observations comme piment de fenêtre ; floraison et nouaison
  hivernales ; > 80 fruits verts en février sans éclairage.
- Relu : Hot-pain 1940, enibas, 9 août 2009 — « Braucht keine zusätzliche Beleuchtung, nicht mal
  einen direkten Fensterplatz », floraison en hiver, plus de 80 fruits verts en février (B : F, N,
  G en hiver ; M non documenté). **Grillsportverein, Abramis** : « Die Pflanze ist für die
  Fensterbankhaltung optimiert », 4-5 plantes par mètre de rebord en pots XL à basilic, récolte de
  juillet à décembre, floraison continue jusqu'en novembre, cinq saisons — LED non mentionnée mais
  non exclue (B répété). Chili-pepper 127 (mph) et 1839, ORF (Autriche) : recommandations « pour la
  fenêtre, même en hiver » (C). Hot-pain 37007, imuvrini : en test, « Schärfe ist nicht der
  Brüller » ; Südhanggriller : « pflegeleicht und ergiebig » mais goût peu distinctif.
- Chaîne : F + N + G en hiver ; **M hivernal à vérifier séparément** — 80 fruits verts ≠ 80 fruits
  mûrs.
- État : **B répété** (+ C). Réserve : la maturation en plein hiver (janvier-février) n'est pas
  démontrée — décembre l'est chez Abramis ; goût et piquant modestes selon plusieurs avis.

**Sweet Banana** — *C. annuum*

- Relu : Chilifoorumi 4405, Inca, 30 mars 2008 — plante de l'été précédent gardée « ikkunan
  viereen » (à côté de la fenêtre) dans un coin d'appartement, ≈ 1 h de soleil direct par jour, pas
  d'éclairage ; floraison en février ; **nouveau fruit de 4 cm en mars** ; l'automne précédent, deux
  fruits s'étaient **desséchés à 5 cm** quand la lumière a baissé ; un seul fruit de 13 cm avait mis
  ≈ 2 mois à mûrir. Le poster demande si le fruit de printemps mûrira : **M non suivi**.
- Relu aussi : **Open Source Plant Breeding, Steph S (Terre-Neuve, zone 4, 2023)** — « Sweet
  Banana was one of the highest yields on my indoor windowsill pepper grow with no supplemental
  light » ; goût jugé décevant ; Jimmy Nardello et Petit Marseillais corrects dans les mêmes
  conditions (saison et orientation non dites).
- Chaîne : F → N → G (hiver-printemps, `winterEvidence: newFruitSet` pour février-mars) ; G négatif
  en automne ; M (rendement) chez le second cultivateur.
- État : **B, deux cultivateurs indépendants**. Réserve : la maturité du fruit d'hiver n'est pas
  suivie ; le témoignage finlandais contient un échec de G ; goût décevant deux fois.

**Rocoto Peru** — *C. pubescens*

- Recherche : Tampere, grande fenêtre, aucun éclairage, dizaines de fruits mûrs en décembre,
  récolte poursuivie pendant la période la plus sombre.
- Relu — **corrige le brief** : Chilivaari, juillet, novembre, décembre 2012 et février 2013. La
  plante (4-5 ans, 6,5 L sans rempotage) est dans un **cellier à hautes fenêtres sud** (« varasto »),
  ≈ 18 °C, 10 °C en période de gel ; **nouaison continue du 31 juillet à novembre**, ≈ 50 fruits
  rouges mi-novembre sur les branches exposées (« Melkeinpä olemattomalla ravinnolla, vedellä ja
  valolla tämä tekee satoa enemmän kuin tähän mennessä koskaan »), dizaines de fruits mûrs à Noël,
  **floraison arrêtée par des semaines sous 10 °C à Noël**, derniers fruits mûrs en février. Vieux
  terreau, sans engrais depuis août.
- **Éclairage** : le 25 décembre 2012 le blog écrit « varastossa, jossa tosin on isot ikkunat,
  mutta ei minkäänlaista keinovaloa » (grandes fenêtres, **aucune lumière artificielle**), et en
  février 2013 « ilman minkäänlaista lisävaloa » (sans aucune lumière d'appoint) pour la récolte
  record du rocoto rouge pendant la période la plus sombre. Réserve résiduelle : en janvier 2013
  des lampes de chantier sont mentionnées dans ce cellier pour l'Aji Cristal, et des tubes y
  étaient installés en 2010-2011 — deux déclarations explicites contre une mention ambiguë.
- Chaîne : N jusqu'en novembre à ≈ 18 °C (`winterEvidence: newFruitSet`, début de période sombre),
  puis G + M sous jours extrêmement courts jusqu'à Noël ; **N en décembre-janvier : non**.
- État : **B** pour G → M en lumière naturelle jusqu'en février. Réserve : cellier frais, pas une
  pièce à vivre ; l'espèce (*pubescens*) mûrit lentement et au frais, ce qui est peut-être la
  vraie explication (§ 11).

### 6.B Production fenêtre éprouvée (Spicemad, pays de Galles du Nord, et Allemagne)

Contexte commun à ces quatre dossiers : le journal Spicemad (Royaume-Uni, North Wales, ≈ 53° N)
suit ses plantes de 2019 à 2025 avec pots, pièces et récoltes. Trois lieux y coexistent :
**fenêtres de chambre, de cuisine, de palier, de salon** (le scénario) ; le **porche** (petite
entrée vitrée : hors scénario, proche d'une véranda) ; la **serre**. Le journal précise à chaque
fois, et écrit en 2022 : « much better results growing chilli plants in a good quality greenhouse
than indoors ». On ne retient ici que les plantes explicitement sur fenêtre. Aucune LED mentionnée.

**Aji Mochero** — *C. chinense* (aussi appelé Limón chinense ; **homonymie** avec Aji Limón
baccatum)

- Relu : **2019 — rebord de cuisine « 3 PM–sunset sun », « has set a lot of fruit and is growing
  really well on a kitchen windowsill »**, arrosage rare. 2020 — rebord de palier et fenêtre de
  cuisine, 5 L ; premiers fruits mûrs début août (« the one on the right gets less sun and is ahead
  of its counterpart ») ; en septembre « a good-sized bag of ripe chillies ». 2021 — « like a small
  pod factory », fruits mûrs congelés (lieu non répété). **2023 — fenêtre de cuisine, pot de 4 L,
  « the kitchen doesn't get the sun until later in the afternoon »**, production quand même. 2025 —
  en serre (7 L, « lots of pods »).
  Indépendamment, en Allemagne, mph (hot-pain 24276, 2015) : Limón chinense sur fenêtre **sud**,
  14-18 L, troisième année, fruits avec la lumière du jour seule « même en hiver » ; et
  chili-pepper 1066 : noue bien en 5-6 L, fenêtre lumineuse (pas nord), s'acclimate à la baisse de
  lumière hivernale si elle a grandi sur place.
- Chaîne : F + N + G + M sur fenêtre, cinq saisons (2019-2023), **deux cultivateurs indépendants**
  (GB, DE). Hiver : `newFruitSet` selon mph (déclaration générale, pas d'observation datée).
- État : **B répété, candidat A**. Réserve : le témoignage allemand est une synthèse de mph, pas un
  journal daté ; en 2025 Spicemad la cultive en serre.

**Malawi Bird's Eye** — *C. annuum*

- Relu : **2019 — deux plants sur rebord de cuisine, « loaded with pods », premiers fruits mûrs avant
  le 25 juillet**, refleurit en août. 2021 — rebord de fenêtre de chambre, ≈ **5 h de soleil par
  jour**, 3 L, petites plantes.
  2022 — fenêtre de cuisine, « fantastic little producer », **deuxième vague**, fruits mûrs séchés.
  2024 — plante **hivernée**, mais dans le porche (hors scénario). **2025 — fenêtre de cuisine,
  5 L, plusieurs fruits mûrs le 8 juillet**, « several flushes of fruit per season ».
- Chaîne : F + N + G + M sur fenêtre, 4 saisons (2019, 2021, 2022, 2025), petits pots, plusieurs
  vagues, premiers mûrs dès juillet.
- État : **B répété** (un cultivateur). Réserve : la plante hivernée de 2024 (3 L, défeuillée puis
  repartie en février) a fini l'été dans le porche.

**Mako Akokosrade** — *C. chinense*

- Relu : **2019 — fenêtre de chambre, 7 L, « the flowers are producing a lot of pollen », fruits mûrs
  goûtés mi-août, « a definite keeper »**. 2020 — fenêtre d'étage, 5 L, premiers mûrs début août,
  démontée en septembre avec ≈ 20 fruits restants (pucerons).
  **2022 — fenêtre de chambre, 7 L, « done very well as usual »**, fruits mûrs congelés. 2024 —
  porche, 7 L. 2025 — serre ; « if I grow this variety again next year then I will do so in the
  greenhouse » (plante devenue plus haute que d'habitude).
- Chaîne : F + N + G + M sur fenêtre (2019, 2020, 2022). Répétition longitudinale **≠** cultivateurs
  indépendants.
- État : **B répété** (un cultivateur). Réserve : migration vers porche puis serre en 2024-2025.

**Peruvian White Habanero** — *C. chinense*

- Relu : **2020 — 7 L fenêtre de chambre et 5 L rebord de palier ; une plante entièrement mûrie
  et démontée en septembre, graines conservées**. **2022 — « always grows well in the bedroom window
  in a 7-litre pot »**, fruits mûrs ; une autre plante dans le porche. **2024 — fenêtre, pot de
  9 L, plante très grande, fruits sous-dimensionnés, « providing it with sufficient light has been
  quite challenging »**, été très peu lumineux (« light levels have been pretty low »). 2025 —
  serre.
- Chaîne : F + N + G + M sur fenêtre, ≥ 3 saisons ; 2024 = production correcte malgré faible
  lumière et pot trop grand — c'est aussi le contre-exemple « pot trop gros » du § 9.
- État : **B répété** (un cultivateur). Réserve : très bon rendement rapporté surtout en 7 L ; en
  2025 en serre.

### 6.C Compacts de fenêtre

**Prairie Fire** — *C. annuum*, ornemental comestible

- Relu : RHS, fiche variété, AGM — « bushy, compact, annual chilli pepper up to 30cm tall »,
  « Best grown inside on a sunny windowsill or in a greenhouse » (**C**). Hot-pain 37007,
  Lucero96 : la cultive sur fenêtre jusqu'à l'été, « scharf aber trotzdem mit Aroma und klein
  bleibend » (expérience, sans chaîne F/N/G/M datée). Plantes chargées sur fenêtre et hivernage :
  brief, non relu.
- État : **C** (+ B faible). Réserve : recommandation RHS ≠ démonstration F/N/M hivernale.

**Purple Tiger / Trifetti** — *C. annuum*

- Relu : Hot-pain 16466, Clef — floraison et fruits « même en hiver » sur sa fenêtre (avec Apache
  et Cayenne Gold). South Devon Chilli Farm : « A small (30cm), spreading plant… A stunning plant for
  a windowsill or patio », ≈ 100 j après rempotage (C).
- État : **B** ; la meilleure preuve hivernale repose sur **un** cultivateur.

### 6.D Saison longue / reprise précoce

**Aji Limón / Lemon Drop** — *C. baccatum* (**ne pas confondre** avec Aji Mochero « Limón »)

- Recherche : cultures pluriannuelles sur fenêtre (DE + GB) ; plante hivernée sur fenêtre à
  Birmingham, taillée et rempotée en février, ≈ 30 fruits mûrs récoltés fin mai.
- Relu : Spicemad 2021 — Aji Lemon en 3 L, fenêtre de chambre (une autre en serre, 7 L),
  fleurit et fructifie ; 2025 — petit pot, intérieur. Le fil Overclockers (Birmingham) : **accès
  refusé, non relu**.
- Chaîne : F + N + G + M sur fenêtre (Spicemad 2021, chaîne implicite) ; reprise précoce après
  hivernage : brief, non relu.
- État : **B**. Réserve : le cas de Birmingham est la pièce maîtresse et n'a pas été relu.

**Cayenne Gold / Cayenne Golden** — *C. annuum*

- Relu : Hot-pain 16466, Clef — floraison et fruits « même en hiver » sur fenêtre. Autre culture
  allemande démarrée sans éclairage : brief, non relu.
- État : **B**, un cultivateur ; dossier moins répliqué qu'Apache. Pas une certitude universelle.

## 7. Candidats secondaires (hors shortlist)

Conservés comme candidats, recommandations, observations partielles ou contre-exemples ; **pas
équivalents aux douze**. Ce qui est relu est marqué ✔.

| Cultivar | Espèce | Ce qu'on a | Grade |
| --- | --- | --- | --- |
| Demon Red | annuum | ✔ Spicemad 2021 : 3 L et 5 L, fructifie (lieu non précisé) ; ✔ Chilli King : « one of our most reliably recommended varieties… indoors without specialist equipment », fenêtre sud à partir d'avril, **fenêtre nord « unlikely to provide enough light for reliable fruiting »**, 50-100 fruits par saison ; ✔ South Devon : 35 cm, « bred specifically for container growing » ; ✔ Pelham : AGM mais « 6+ hours direct sun » ; ✔ **Rocket Gardens : « a good harvest of chillies throughout the autumn and winter months » — allégation de vendeur, exemple type de ce qu'on ne convertit pas en preuve** | C / B faible |
| Orange Habanero | chinense | ✔ Spicemad 2021 : 5 L fenêtre de chambre, ≈ 30 fruits, premiers mûrs, nouveaux boutons ; 2024 : fenêtre 5 L, « bit of a runt », fruits corrects ; 2025 : fenêtre de chambre 5 L, fruits verts et mûrs cueillis, en re-nouaison, puis déplacé en serre | B |
| Papa Joe's Scotch Bonnet | chinense | ✔ Spicemad 2022 : fenêtre de chambre 7 L, deux récoltes mûres ; 2024 : fenêtre 5 L « respectable fruit for size/location » ; 2025 : fenêtre, « lots ripe ones in the freezer » | B répété |
| Aribibi Gusano | chinense | ✔ Spicemad 2020 : fenêtre de chambre 5 L, plusieurs fruits mûrs mi-août, « very prolific » en septembre | B |
| Aji Largo | pubescens | ✔ Spicemad 2020 : 7 L fenêtre de chambre, fleurit très tôt, noue en petit pot ; 2021 : plante d'intérieur re-noue après récolte verte ; 2023 : 5 L intérieur, re-noue ; ailleurs dehors et en serre | B |
| Dorset Naga | chinense | ✔ Spicemad 2021 : 5 L fenêtre de chambre, ≈ 35 fruits, « has really surprised me » ; 2022 en serre | B |
| Fatalii | chinense | ✔ Spicemad 2024 : fenêtre 5 L, ≈ 25 fruits, 4 mûrs mi-août, « first successful window cultivation; previously required greenhouse » ; 2025 serre | B (une saison) |
| Jalapeño M | annuum | ✔ Spicemad 2019 : deux plants sur rebord de palier 5 L, « mini pod factories » ; 2022 : rebord, premiers fruits mûrs | B répété |
| Tabasco | frutescens | ✔ Spicemad 2022 : fenêtre de chambre 5 L, petite plante, fructifie | B |
| Ring of Fire | annuum | ✔ Spicemad 2022 : rebord de salon 5 L, « producing very well all season » ; 2025 : deux plantes sur rebord de palier 5 L, fruits mûrs séchés | B répété (non listé dans le brief, ajouté) |
| Chocolate Habanero | chinense | ✔ Spicemad 2019 : fenêtre de chambre 5 L, noue en juillet, brûlure de soleil derrière la vitre puis reprise ; 2024 : fenêtre 5 L, quelques fruits récoltés ; sinon porche et serre (ajouté hors brief) | B |
| Super Chilli | annuum | ✔ MoneySavingExpert 2008 : « gives me four pounds of chilli peppers a year, and I've had it for 3 years now », « inside on a window sill » — aucune condition | B |
| Rocoto San Isidro | pubescens | ✔ hot-pain 25361 : « waren die ersten 20 Früchte schon indoor dran » (20 premiers fruits noués sur la fenêtre) ; Rocoto de Seda, CAP 1492, Vasco-Strain nouent aussi en intérieur ; ✔ Spicemad 2024-2025 : dehors puis serre | B |
| Riot | annuum | ✔ green-24 : fenêtre **est** de cuisine, hivernée, ≈ 40 fruits sur deux plantes en une saison ; pollinisation au coton-tige (ajouté hors brief) | B |
| Rocoto Gelber Riese | pubescens | ✔ hot-pain 37996, test fenêtre sud vs lampe : démarrage sur fenêtre sud à 15 °C sans lampe, puis **dehors en plein soleil dès l'été** (page 1) — hors scénario pour la production | démarrage seulement |
| Ata small | annuum | ✔ chili-balkon.de : « Eine überwinterte Ata small hat bei mir im Folgejahr an einem Ostfenster im Zimmer, eine sehr große reichhaltige Ernte gebracht » ; le même auteur cultive en appartement Sibirischer Paprika, Jalapeño, Pequin, Tepin, Cayenne… et note que « manche Pflanzen [tragen] in der Wohnung besser als im Freien » | B |
| C. annuum var. minimum | annuum | ✔ Chili-pepper 1639, HatchChileFestival (Munich) : 4 L, 24,5 cm, « unzählige sehr kleine Früchte », production continue sur fenêtre ; ✔ hot-pain 28180, Jolokiachello : 1 L de terre, « trägt jedes Jahr unzählige Beeren… überall wo etwas Licht ist », plusieurs années ; ✔ mais chili-pepper 4954, Solaris : sa lignée des Pouilles fleurit d'avril à août seulement et meurt sous 12 °C ; ✔ chili-pepper 1283 : en fenêtre nord munichoise, seulement des boutons minuscules — **dépend fortement de la lignée** | B |
| Jasmina White | annuum | ✔ Chili-pepper 1639, Lauser : rendement exceptionnel en intérieur, photos mai 2020, goût décevant | B |
| Black Pearl | annuum | ✔ Chili-pepper 1639, Chris12345 : 20 fruits et fleurs en cours, mai 2021, sur fenêtre ; chili-pepper 1066 : réussit en petit pot, goût quelconque | B |
| Pequin de Ischia, Hontaka, Thai / Thai Dragon, Cayenne | annuum | ✔ recommandés par mph (chili-pepper 76, 1639) comme « klein und relativ problemlos… auf der Fensterbank » ; Thai Dragon aussi par Lucero96 (37007) | C |
| Inca Red Drop | baccatum | ✔ Chilifoorumi 4107, Chilivaari (Tampere, 2008) : rempoté sur fenêtre sud, « aloitti melkein heti kukinnan », fruits rapides ; des pots de 1 L produisent presque autant que de plus grands | B |
| Rocoto M2 | pubescens | ✔ Chilivaari août 2009 : « koko ajan eteläisellä ikkunalaudalla » (sur le rebord sud depuis le début) — le contraste avec un « Rocoto M1 qui fleurit sans nouer » n'a pas été retrouvé | B |
| Early Jalapeño | annuum | ✔ Chilifoorumi 7929 (Finlande, 2010) : fenêtre sud ≈ 4 h de soleil, semis de juillet : 3 fruits sur une plante, chute de fleurs sur les autres malgré pollinisation — marginal | B (négatif) |
| Jimmy Nardello, Petit Marseillais | annuum | ✔ OSPB, Steph S (Terre-Neuve) : « decent performance in low light/cool conditions », « early and productive » sur fenêtre sans lumière | B |
| NuMex Twilight, Stumpy | annuum | ✔ Sea Spring Seeds : « ideal… on a sunny windowsill », pots 1-5 L ; Stumpy 12-17 cm, pots 1-3 L | C |
| Cherry Bomb | annuum | ✔ Chilifoorumi 153 (Oulu) : avis négatif (fruits minuscules, sans piquant), lumière artificielle probable | hors scénario |
| Rooster Spur, Basket of Fire | annuum | pages produit inaccessibles (404, 403) | D |
| Heat n' Neat, Aji Cristal, Santa Fe, Black Hungarian, Bolivian Rainbow, Ecuador Purple, Champion, Cajamarca, Chinese Pot Chilli, Scotch Bonnet Brown, X-Strain | divers | brief et recommandations (Mayachili, hot-pain 7960 : Black Hungarian, Bolivian Rainbow, Ecuador Purple pour balcon et fenêtre) ; Heat n' Neat sur fenêtre d'étage 5 L chez Spicemad 2020, résultat non décrit ; Chinese Pot Chilli sur fenêtre d'entrée nord chez Chilivaari 2010 (sans détail) | D |

## 8. Cas conservé hors shortlist : Super Chinense Yellow

Observation **retrouvée et relue** (chili-pepper 1881 et 4002, Hero) : « Am Ost-Küchenfenster, bei
Zimmertemp, ohne Kunstlicht » — fenêtre de cuisine **est**, température ambiante, pas d'éclairage :
la plante hivernée « macht sogar einige Früchte, die jetzt reif sind » en plein hiver, et des
boutures enracinées dans l'eau puis empotées en janvier fructifient en quelques semaines
(`winterEvidence: fullCycle`). **Mais** « Super Chinense » est un **hybride accidentel personnel,
maintenu par bouturage depuis 2008** : la preuve concerne un clone précis, sélectionné de fait pour
ce comportement. On ne généralise pas à des graines vendues sous un nom voisin. Statut : **case
study / genotype-specific evidence** (`caseStudies` dans le JSON).

## 9. Contre-exemples et résultats négatifs

Une base qui ne contient que des réussites est fausse. À conserver, et à relier aux pages
« Pas assez de lumière » et « Chute des fleurs » :

- ✔ **Sweet Banana, Finlande, automne** : deux fruits noués desséchés à 5 cm quand la lumière a
  baissé (Chilifoorumi 4405) — G peut échouer même quand N a réussi.
- ✔ **Rocoto Peru, Tampere** : floraison stoppée par des semaines sous 10 °C (Chilivaari 2013/02)
  — la température, pas la lumière, a arrêté F.
- ✔ **Candlelight Mutant** : fleurit en intérieur, **ne noue pas** (chili-pepper 1639, Lauser).
- ✔ **Peruvian White Habanero 2024** : pot de 9 L, plante énorme, fruits sous-dimensionnés,
  lumière insuffisante — le pot trop gros fait une plante trop grande pour la lumière disponible.
- ✔ **Demon Red, fenêtre nord** : « unlikely to provide enough light for reliable fruiting »
  (Chilli King, avis de producteur).
- ✔ **Spicemad 2022** : « much better results… in a good quality greenhouse than indoors » (lumière,
  air, humidité).
- ✔ **Rocotos en intérieur** : jugés inadaptés faute d'écart jour-nuit (mph, chili-pepper 1639) ;
  **NuMex Suave, Aji Pineapple** : trop grands pour une fenêtre (chili-pepper 1066).
- ✔ **Air sec et acariens** : chute de fleurs et tétranyques récurrents derrière vitre
  (chili-pepper 76, 1066).
- ✔ **Fenêtre est seule, hiver** (hot-pain 13088, Patrick.vie, Autriche) : « wars mit Früchten im
  Wintern nix, dafür hat das Licht nicht gereicht » ; production abondante au printemps suivant.
- ✔ **Paprika Oro sans lampe** (hot-pain 43819) : semis de janvier sur fenêtre, au 30 avril première
  ramification à 41 cm contre 13-18 cm sous lampe, aucune fleur ouverte quand la plante éclairée
  porte déjà des fruits — retard net, pas impossibilité.
- ✔ **Aji Guaguao** (Spicemad 2019) : ≈ 15 fruits sur rebord de cuisine, « unsuitable for indoors ».
- ✔ **Lotha Bih** (Chilivaari, avril 2011) : un mois de fleurs sans nouer sur rebord.
- ✔ **Early Jalapeño à ≈ 4 h de soleil** (Chilifoorumi 7929) : chute de fleurs malgré pollinisation,
  trois fruits sur une plante.
- ✔ **Golden Limón sur fenêtre sud** (mph) : chute de fleurs par la **chaleur** estivale derrière la
  vitre — le sud n'est pas toujours mieux.
- ✔ **var. minimum en fenêtre nord** (chili-pepper 1283) : boutons minuscules quand Apache fleurit.
- ✔ **Kashmiri Mirch** (hot-pain 26355, retrouvé) : « Trotz perfekter Bestäubung vertrocknen viele
  Blüten und setzen nicht an » derrière des fenêtres sud ; même chute en serre au départ, fructifie
  dehors.
- ✔ **Rocotos qui fleurissent sans nouer en intérieur** (hot-pain 25361) : Rote Riesen #57, Marlene
  SLP, Manzano Rojo — quand San Isidro, de Seda et CAP 1492 nouent : le « M1 noue pas / M2 noue »
  du brief est documenté sur d'autres noms.
- ✔ **Alsace, appartement** (aujardin.org) : Trinidad chinense « plein soleil derrière la fenêtre »,
  > 30 °C, des centaines de fleurs toutes tombées — la chaleur derrière vitre, pas seulement la
  lumière.
- Brief, toujours non retrouvés : certains **Habanero** avec forte chute de fleurs (phénomène
  générique, aucun cas nommé) ; **Panamanian** chinense difficile en fenêtre est ; **Rocoto M1** sous
  ce nom ; grands fruits épais souvent moins adaptés à un faible budget photonique.

## 10. Variables confondantes

À documenter explicitement pour chaque observation, et à rappeler dans toute page : orientation ;
surface vitrée ; distance au vitrage ; latitude ; saison ; météo de l'année (Spicemad 2024 :
« light levels have been pretty low ») ; ombrage extérieur ; température ; température nocturne ;
VPD / air sec ; pollinisation (Spicemad isole ses fleurs à la colle PVA) ; volume de pot ; taille de
plante ; âge ; plante hivernée ou semis de l'année ; taille / pruning ; fruits déjà noués avant
l'entrée ; séjour temporaire dehors ; porche, véranda ou serre à un moment du cycle (fréquent chez
Spicemad) ; éclairage artificiel ; durée réelle de soleil direct.

Une variété ne « tolère » pas mieux la faible lumière parce qu'elle a produit davantage :
architecture, taille des fruits, température et pollinisation expliquent une partie du résultat.

## 11. Hypothèses biologiques (à ne pas confondre avec des preuves)

Conservées comme hypothèses, chacune avec ce qui la soutient et ce qui manque :

| Hypothèse | Ce qui va dans son sens | Ce qui manque |
| --- | --- | --- |
| petits fruits = coût énergétique individuel plus faible | la shortlist est presque entièrement à petits fruits ; BioJolokia (16466) conseille les petits fruits pour éviter la chute | aucune comparaison contrôlée derrière vitre |
| port compact = meilleure interception derrière une fenêtre | RHS, mph, Chilli King recommandent des compacts | idem |
| faible hauteur = moins d'auto-ombrage | idem | idem |
| précocité = meilleure exploitation de la saison lumineuse | Aji Largo noue en petit pot très tôt | idem |
| certaines génétiques gardent une meilleure nouaison à faible DLI | Ávila Silva 2019 : l'ombrage a un effet **modéré** sur la nouaison, le génotype et l'azote un effet **fort** (Biquinho vs Habanero) ; Darmawansyah 2025 : génotypes « shade-tolerant » chez *C. frutescens* ; Siahaan 2022 : *frutescens* plus tolérant que *annuum* à 50 % d'ombrage ; le fil hot-pain 25361 : des rocotos nouent en intérieur, d'autres jamais | essais tropicaux, pas de fenêtre ; pas les cultivars de la shortlist |
| l'avortement des fleurs est d'abord une question d'assimilats, donc de lumière × charge en fruits | Wubs, Heuvelink & Marcelis 2009 ([DOI 10.1080/14620316.2009.11512550](https://doi.org/10.1080/14620316.2009.11512550)) : « more light … decrease fruit abortion », nouaison cyclique par compétition avec les fruits en croissance rapide (≈ 3 semaines après anthèse), stades sensibles jusqu'à 14 j après anthèse ; Marcelis et al. 2004 ([DOI 10.1093/jxb/erh245](https://doi.org/10.1093/jxb/erh245)) : ombrage à 33 % (140 → **47 µmol·m⁻²·s⁻¹**, l'ordre de grandeur d'une fenêtre d'hiver) pendant 7 jours → l'avortement augmente **linéairement** avec la baisse d'assimilats ; Chen et al. 2024 (Wageningen, [DOI 10.1093/plphys/kiae088](https://doi.org/10.1093/plphys/kiae088)) : 70-80 % d'avortement chez le poivron ; moins de saccharose dans la fleur = plus d'avortement ; Gyalai et al. 2026 ([DOI 10.1007/s00425-026-05012-z](https://doi.org/10.1007/s00425-026-05012-z)) : les fruits en développement dominent hormonalement → nouaison cyclique ; ordre de grandeur (GPN, non relu) : avortement par manque de lumière sous ≈ 6 mol·m⁻²·j⁻¹ | serre et LED, pas de fenêtre ; le seuil de 6 mol vient d'un extrait de moteur de recherche |
| la lumière réfléchie par un mur ou filtrée par des feuillages (enrichie en rouge lointain) aggrave l'avortement | Chen 2024 : le rouge lointain renforce la dominance apicale et l'avortement ; l'Apache de Munich a pourtant noué en lumière réfléchie | aucune mesure de spectre derrière une fenêtre |
| *C. pubescens* intéressant pour croissance et maturation au frais | Rocoto Peru mûrit de juillet à février à ≈ 15 °C | la floraison s'arrête sous 10 °C ; mph juge les rocotos inadaptés en intérieur |
| certaines variétés supportent mieux l'air sec ou la chaleur derrière vitre | annuum jugés plus faciles que chinense par mph (24276) | aucune mesure |

## 12. Ce que le moteur et le catalogue en font

- La fiche variété porte un bloc optionnel **`evidence.windowProduction`** ([structure v2
  § 4.5](variety-card-structure.md)) : grade le plus élevé disponible, événements démontrés, `winterEvidence`,
  identifiants d'observations, réserve en une phrase. C'est de la **preuve**, pas un score, pas un
  verdict : la règle v2 « traits universels, verdict par le moteur » reste entière.
- Pour un setup en mode `WINDOW_NATURAL_LIGHT_PRODUCTION`, le verdict combine : (1) la preuve
  directe A-C si elle existe, affichée comme telle (« observée sur fenêtre, 3 saisons, pays de
  Galles ») ; (2) sinon la plausibilité D par les traits (`lightNeed`, `heightCm`, `fruit.sizeCm`,
  `earliness`, `potMinL`) ; (3) jamais E seul. L'écran dit toujours lequel des trois parle.
- La collection « Piments qui produisent derrière une fenêtre, sans LED » est une requête sur
  `evidence.windowProduction.grade ∈ {A, B, C}` ([plan § 4](guide-plan.md)), jamais une liste
  écrite à la main ; l'intro rappelle le statut documentaire.
- Le comparateur montre le grade et la chaîne F/N/G/M côte à côte ; deux B ne se départagent pas
  par un chiffre.
- Chaque variété observée a une section « Production derrière une fenêtre sans LED » dans son
  dossier `sources/guide/varietes/<slug>/sources.md`, générée depuis le JSON par
  `scripts/window-evidence-variety-sources.py` (à relancer après toute mise à jour des données) :
  grade, chaîne, réserve, observations et sources — c'est ce que l'agent qui rédige la fiche
  recopie dans `evidence.windowProduction`. **Toutes** les variétés de l'axe ont un dossier — les
  douze de la shortlist, les 46 candidats secondaires et le case study (champ `slugs` du JSON) —
  y compris celles sans observation, qui portent alors un paragraphe « candidate, pas documentée » :
  la fin du guide liste toutes les variétés disponibles.
- Les deux pages « baie vitrée » portent une section **« Les limites, dites franchement »** :
  une douzaine de variétés documentées seulement, presque toutes à petits fruits et souvent chez un
  seul cultivateur ; tout dépend de la fenêtre (orientation, heures de soleil direct, latitude,
  saison, année) ; en hiver la plupart ne font rien, quelques-unes nouent, peu mûrissent ; fruits
  plus petits et moins nombreux qu'en serre ; pot trop grand et chaleur derrière la vitre sont des
  causes d'échec aussi fréquentes que l'ombre.
- Les pages pédagogiques (« Survivre ou produire », « Produire des fruits derrière une baie
  vitrée ») s'appuient sur les cas relus (Sweet Banana, Rocoto Peru, Spicemad) pour montrer F, N,
  G, M comme quatre marches distinctes.

## 13. Ce qu'il manque

Rien ici n'attend un travail du propriétaire (AGENTS.md § 5) : les points ci-dessous sont des
pistes pour un agent, quand un chemin d'accès s'ouvre ; en attendant, les grades restent ce qu'ils
sont et l'app se conçoit avec.

- 14 sources inaccessibles à l'agent (403, connexion requise), à retenter par un autre chemin : Gartenforum 2013-2014
  (fenêtre sans lumière artificielle, 2013-2014), Overclockers p. 19 (Aji Limón Birmingham),
  Puutarha.net (deux pages), Alys Fowler (Guardian 2012 et 2015), Chefkoch (SHP pérenne), Reddit.
- Chilivaari : lire les billets de février-mars 2013 pour savoir si les lampes de chantier
  éclairaient le Rocoto Peru ; chili-pepper 1283 pages 5 et suivantes pour G et M des Apache de la
  fenêtre nord ; hot-pain 37996 page 1 pour savoir si le Rocoto Gelber Riese est resté à la fenêtre
  tout l'été.
- Contre-exemples encore orphelins : Panamanian (fenêtre est), « Rocoto M1 » sous ce nom, un cas
  nommé d'Habanero à chute de fleurs sur fenêtre.
- Un seuil de DLI sourcé pour la nouaison : Wubs 2009 et Marcelis 2004 donnent une relation
  linéaire, pas de seuil ; l'article GPN (« < 6 mol ») reste inaccessible.
- Témoignages francophones : deux seulement (Hérault, Alsace) ; Tomodori et aujardin.org ne
  rapportent que de l'hivernage de survie — le vide francophone est constaté, pas seulement
  supposé. Restent Piments & Cie et les groupes Facebook (inaccessibles à l'agent).
- Une seule mesure de DLI derrière une fenêtre domestique avec production observée : aucune dans le
  corpus ; le champ reste `null` et le moteur affiche « estimé ».
- Des observations **françaises** : Inferno Peppers (page intérieur, non relue) est la seule.
- Des cultivateurs indépendants pour Malawi Bird's Eye, Mako Akokosrade, Peruvian White Habanero,
  Purple Tiger, Cayenne Gold, SHP (maturation).
