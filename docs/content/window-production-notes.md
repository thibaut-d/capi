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

Sur les 97 URL de la recherche, **34 ont été relues** le 2026-09-19 (RHS, Spicemad, fils allemands,
Chilivaari, Chilifoorumi, deux articles PubMed, Chilli King, un article indonésien) ; les 63 autres
sont consignées avec le résumé du brief de recherche et le statut *non relue*. Trois relectures ont
**corrigé** le brief (§ 6 : Rocoto Peru, Apache, Spicemad 2025) — raison de plus pour
garder le statut de chaque source visible.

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
| **A** | preuve directe forte : production réelle derrière fenêtre, lumière naturelle, événements reproductifs clairement documentés, idéalement répétée ou indépendante | *aucun dossier n'atteint A au sens strict aujourd'hui* ; Aji Mochero et Peruvian White Habanero s'en approchent (plusieurs saisons, et pour Mochero deux cultivateurs indépendants) |
| **B** | preuve directe mais limitée : un cultivateur, une saison, chaîne F/N/G/M incomplète ou conditions inconnues | Sweet Banana à Helsinki, F → N → G en février-mars 2008 |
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
  plein sud ou ouest (grade C). Hot-pain 16466, Clef : Apache, Cayenne Gold et Purple Tiger sur sa
  fenêtre, « Auch im Winter blühen sie und bekommen Früchte » — F + N en hiver, un cultivateur,
  orientation et LED non précisées (B). Chili-pepper 1639, HatchChileFestival (Munich) : Apache en
  4 L, 27 cm, « peu exigeante », sur fenêtre ; Dropselmops : trop large pour sa fenêtre, morte à
  la taille d'hivernage. Chili-pepper 1295 (Munich, Werner) : 71 baies, 95,5 g — **mais** le fil
  est un **balcon vitré** avec nuits à ≈ 5 °C, pas une fenêtre de pièce : hors scénario.
- **Non retrouvé** dans les pages relues : la « fenêtre nord à Munich » avec nouaison. Elle est
  peut-être dans le fil Gartenforum 2013-2014 (accès refusé) : *à vérifier* avant de l'écrire.
- Chaîne : F + N en hiver (Clef) ; M sur fenêtre : rapporté par le brief, non relu.
- État : **B** (+ C RHS). Réserve : un cultivateur pour la preuve hivernale ; orientation inconnue.

**Siberian Indoor Pepper** = Sibirische Hauspaprika, SHP — *C. annuum*

- Recherche : très nombreuses observations comme piment de fenêtre ; floraison et nouaison
  hivernales ; > 80 fruits verts en février sans éclairage.
- Relu : Hot-pain 1940, enibas, 9 août 2009 — « Braucht keine zusätzliche Beleuchtung, nicht mal
  einen direkten Fensterplatz », floraison en hiver, plus de 80 fruits verts en février (B : F, N,
  G en hiver ; M non documenté). Chili-pepper 127 (mph, expérimenté) : fiche descriptive « gut für
  den Anbau auf der Fensterbank », 50-60 cm, pot ≥ 5 L, 2 mois de maturation (C). Hot-pain 37007,
  imuvrini : en test, « Schärfe ist nicht der Brüller ».
- Chaîne : F + N + G en hiver ; **M hivernal à vérifier séparément** — 80 fruits verts ≠ 80 fruits
  mûrs.
- État : **B** (+ C). Réserve : la maturation hivernale n'est pas démontrée ; goût et piquant
  modestes selon plusieurs avis.

**Sweet Banana** — *C. annuum*

- Relu : Chilifoorumi 4405, Inca, 30 mars 2008 — plante de l'été précédent gardée « ikkunan
  viereen » (à côté de la fenêtre) dans un coin d'appartement, ≈ 1 h de soleil direct par jour, pas
  d'éclairage ; floraison en février ; **nouveau fruit de 4 cm en mars** ; l'automne précédent, deux
  fruits s'étaient **desséchés à 5 cm** quand la lumière a baissé ; un seul fruit de 13 cm avait mis
  ≈ 2 mois à mûrir. Le poster demande si le fruit de printemps mûrira : **M non suivi**.
- Chaîne : F → N → G (hiver-printemps, `winterEvidence: newFruitSet` pour février-mars) ; G négatif
  en automne.
- État : **B**. Réserve : un cultivateur, une saison, maturité non suivie ; le même témoignage
  contient un échec de G.

**Rocoto Peru** — *C. pubescens*

- Recherche : Tampere, grande fenêtre, aucun éclairage, dizaines de fruits mûrs en décembre,
  récolte poursuivie pendant la période la plus sombre.
- Relu — **corrige le brief** : Chilivaari, décembre 2012 et février 2013. La plante (5 ans) est
  dans un **cellier / local de stockage avec fenêtre** (« varasto »), ≈ 15 °C, et **la température
  est descendue sous 10 °C pendant des semaines à Noël : la floraison s'est arrêtée**. Les premiers
  fruits ont mûri fin juillet, récolte record en novembre, dizaines de fruits mûrs à Noël, **les
  derniers mûrissent en février**. Vieux terreau, arrosage minimal.
- Chaîne : G + M en hiver, sous jours extrêmement courts (`winterEvidence: fruitMaturation`) ; **N
  en décembre : non** — les fruits étaient noués avant, et la floraison s'est arrêtée au froid.
- État : **B** solide pour G → M. Réserve : local frais, pas une pièce à vivre ; l'espèce
  (*pubescens*) mûrit lentement et au frais, ce qui est peut-être la vraie explication (§ 11).

### 6.B Production fenêtre éprouvée (Spicemad, pays de Galles du Nord, et Allemagne)

Contexte commun à ces quatre dossiers : le journal Spicemad (Royaume-Uni, North Wales, ≈ 53° N)
suit ses plantes de 2019 à 2025 avec pots, pièces et récoltes. Trois lieux y coexistent :
**fenêtres de chambre, de cuisine, de palier, de salon** (le scénario) ; le **porche** (petite
entrée vitrée : hors scénario, proche d'une véranda) ; la **serre**. Le journal précise à chaque
fois, et écrit en 2022 : « much better results growing chilli plants in a good quality greenhouse
than indoors ». On ne retient ici que les plantes explicitement sur fenêtre. Aucune LED mentionnée.

**Aji Mochero** — *C. chinense* (aussi appelé Limón chinense ; **homonymie** avec Aji Limón
baccatum)

- Relu : 2020 — plants sur fenêtre d'étage et sur rebord de cuisine, 5 L ; en septembre « a
  good-sized bag of ripe chillies ». 2021 — « like a small pod factory », fruits mûrs congelés
  (lieu non répété). **2023 — fenêtre de cuisine, pot de 4 L, « the kitchen doesn't get the sun
  until later in the afternoon »**, production quand même. 2025 — en serre (7 L, « lots of pods »).
  Indépendamment, en Allemagne, mph (hot-pain 24276, 2015) : Limón chinense sur fenêtre **sud**,
  14-18 L, troisième année, fruits avec la lumière du jour seule « même en hiver » ; et
  chili-pepper 1066 : noue bien en 5-6 L, fenêtre lumineuse (pas nord), s'acclimate à la baisse de
  lumière hivernale si elle a grandi sur place.
- Chaîne : F + N + G + M sur fenêtre, plusieurs saisons, **deux cultivateurs indépendants** (GB, DE).
  Hiver : `flowering` / `newFruitSet` selon mph (déclaration générale, pas d'observation datée).
- État : **B répété, candidat A**. Réserve : le témoignage allemand est une synthèse de mph, pas un
  journal daté ; en 2025 Spicemad la cultive en serre.

**Malawi Bird's Eye** — *C. annuum*

- Relu : 2021 — rebord de fenêtre de chambre, ≈ **5 h de soleil par jour**, 3 L, petites plantes.
  2022 — fenêtre de cuisine, « fantastic little producer », **deuxième vague**, fruits mûrs séchés.
  2024 — plante **hivernée**, mais dans le porche (hors scénario). **2025 — fenêtre de cuisine,
  5 L, plusieurs fruits mûrs le 8 juillet**, « several flushes of fruit per season ».
- Chaîne : F + N + G + M sur fenêtre, ≥ 3 saisons, petits pots, plusieurs vagues.
- État : **B répété** (un cultivateur). Réserve : la plante hivernée de 2024 était dans le porche.

**Mako Akokosrade** — *C. chinense*

- Relu : 2020 — fenêtre d'étage, 5 L, démontée en septembre avec ≈ 20 fruits restants (pucerons).
  **2022 — fenêtre de chambre, 7 L, « done very well as usual »**, fruits mûrs congelés. 2024 —
  porche, 7 L. 2025 — serre ; « if I grow this variety again next year then I will do so in the
  greenhouse » (plante devenue plus haute que d'habitude).
- Chaîne : F + N + G + M sur fenêtre (2020, 2022). Répétition longitudinale **≠** cultivateurs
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
  et Cayenne Gold). South Devon Chilli Farm : page produit (non relue, D/C).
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
| Demon Red | annuum | ✔ Spicemad 2021 : 3 L et 5 L, fructifie (lieu non précisé) ; ✔ Chilli King : « one of our most reliably recommended varieties… indoors without specialist equipment », fenêtre sud à partir d'avril, **fenêtre nord « unlikely to provide enough light for reliable fruiting »**, 50-100 fruits par saison ; South Devon, Rocket Gardens : pages produit | C / B faible |
| Orange Habanero | chinense | ✔ Spicemad 2021 : 5 L fenêtre de chambre, ≈ 30 fruits, premiers mûrs, nouveaux boutons ; 2024 : fenêtre 5 L, « bit of a runt », fruits corrects ; 2025 : fenêtre de chambre 5 L, fruits verts et mûrs cueillis, en re-nouaison, puis déplacé en serre | B |
| Papa Joe's Scotch Bonnet | chinense | ✔ Spicemad 2022 : fenêtre de chambre 7 L, deux récoltes mûres ; 2024 : fenêtre 5 L « respectable fruit for size/location » ; 2025 : fenêtre, « lots ripe ones in the freezer » | B répété |
| Aribibi Gusano | chinense | ✔ Spicemad 2020 : fenêtre d'étage 5 L, « very prolific » (lieu de fin de saison non répété) | B |
| Aji Largo | pubescens | ✔ Spicemad 2020 : 7 L fenêtre de chambre, fleurit très tôt, noue en petit pot ; 2021 : plante d'intérieur re-noue après récolte verte ; 2023 : 5 L intérieur, re-noue ; ailleurs dehors et en serre | B |
| Dorset Naga | chinense | ✔ Spicemad 2021 : 5 L fenêtre de chambre, ≈ 35 fruits, « has really surprised me » ; 2022 en serre | B |
| Fatalii | chinense | ✔ Spicemad 2024 : fenêtre 5 L, ≈ 25 fruits, 4 mûrs mi-août, « first successful window cultivation; previously required greenhouse » ; 2025 serre | B (une saison) |
| Jalapeño M | annuum | ✔ Spicemad 2022 : rebord de fenêtre, premiers fruits mûrs | B |
| Tabasco | frutescens | ✔ Spicemad 2022 : fenêtre de chambre 5 L, petite plante, fructifie | B |
| Ring of Fire | annuum | ✔ Spicemad 2022 : rebord de salon 5 L, « producing very well all season » ; 2025 : deux plantes sur rebord de palier 5 L, fruits mûrs séchés | B répété (non listé dans le brief, ajouté) |
| Rocoto San Isidro | pubescens | ✔ Spicemad 2024-2025 : dehors puis serre, jamais sur fenêtre dans les pages relues | D |
| C. annuum var. minimum | annuum | ✔ Chili-pepper 1639, HatchChileFestival (Munich) : 4 L, 24,5 cm, « unzählige sehr kleine Früchte », production continue sur fenêtre ; fils hot-pain 28180 et chili-pepper 4954 non relus | B |
| Jasmina White | annuum | ✔ Chili-pepper 1639, Lauser : rendement exceptionnel en intérieur, photos mai 2020, goût décevant | B |
| Black Pearl | annuum | ✔ Chili-pepper 1639, Chris12345 : 20 fruits et fleurs en cours, mai 2021, sur fenêtre ; chili-pepper 1066 : réussit en petit pot, goût quelconque | B |
| Pequin de Ischia, Hontaka, Thai / Thai Dragon, Cayenne | annuum | ✔ recommandés par mph (chili-pepper 76, 1639) comme « klein und relativ problemlos… auf der Fensterbank » ; Thai Dragon aussi par Lucero96 (37007) | C |
| Super Chilli, Cherry Bomb, NuMex Twilight, Rooster Spur, Stumpy, Basket of Fire, Heat n' Neat, Aji Cristal, Inca Red Drop, Early Jalapeño, Santa Fe, Black Hungarian, Bolivian Rainbow, Ecuador Purple, Champion, Cajamarca, Chinese Pot Chilli, Rocoto M2, Scotch Bonnet Brown, X-Strain, Petit Marseillais, Jimmy Nardello | divers | brief : candidats, recommandations de pépiniéristes (Sea Spring, Plants4Presents), observations partielles ; Heat n' Neat et Inca Red Drop apparaissent chez Spicemad 2020-2021 (fenêtre d'étage 5 L pour Heat n' Neat) — non relus en détail | D (C pour les recommandations de producteurs) |

## 8. Cas conservé hors shortlist : Super Chinense Yellow

Observation (brief, non relue) : fenêtre **est**, hiver, température ambiante, pas d'éclairage,
fruits mûrs. **Mais** le cultivateur maintient cette plante par **bouturage depuis de nombreuses
années** : la preuve concerne un génotype / clone précis, sélectionné de fait pour ce comportement.
On ne généralise pas à des graines vendues sous un nom voisin. Statut : **case study /
genotype-specific evidence** (`caseStudies` dans le JSON).

## 9. Contre-exemples et résultats négatifs

Une base qui ne contient que des réussites est fausse. À conserver, et à relier aux pages
« Pas assez de lumière » et « Chute des fleurs » :

- ✔ **Sweet Banana, Helsinki, automne** : deux fruits noués desséchés à 5 cm quand la lumière a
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
- Brief, non relus : fenêtres est où la lumière hivernale ne permet pas de fructifier ; **Paprika
  Oro** nettement retardé sans éclairage complémentaire ; certains **Habanero** avec forte chute de
  fleurs ; **Kashmiri Mirch** chute de fleurs dans une fenêtre assez ombragée ; **Panamanian**
  chinense difficile en fenêtre est ; **Rocoto M1** fleurit sans nouer alors qu'un autre génotype
  noue ; grands fruits épais souvent moins adaptés à un faible budget photonique.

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
| certaines génétiques gardent une meilleure nouaison à faible DLI | Ávila Silva 2019 : l'ombrage a un effet **modéré** sur la nouaison, le génotype et l'azote un effet **fort** (Biquinho vs Habanero) ; Darmawansyah 2025 : génotypes « shade-tolerant » chez *C. frutescens* | essais tropicaux, pas de fenêtre ; pas les cultivars de la shortlist |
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
- Les pages pédagogiques (« Survivre ou produire », « Produire des fruits derrière une baie
  vitrée ») s'appuient sur les cas relus (Sweet Banana, Rocoto Peru, Spicemad) pour montrer F, N,
  G, M comme quatre marches distinctes.

## 13. Ce qu'il manque

- Relire les 63 sources non ouvertes, en priorité : Gartenforum 2013-2014 (fenêtre, sans lumière
  artificielle — probablement la source de l'« Apache fenêtre nord »), Overclockers p. 19 (Aji Limón
  Birmingham), les huit archives Chilivaari restantes, Puutarha.net (deux pages), les fils SHP sur
  Grillsportverein et ORF, Alys Fowler (Guardian 2012 et 2015), Sea Spring (NuMex Twilight, Stumpy,
  Rooster Spur).
- Une seule mesure de DLI derrière une fenêtre domestique avec production observée : aucune dans le
  corpus. À produire nous-mêmes (téléphone + [mesurer le PPFD](../../sources/guide/06-lumiere/mesurer-le-ppfd-avec-son-telephone/readme.md)).
- Des observations **françaises** : Inferno Peppers (page intérieur, non relue) est la seule.
- Des cultivateurs indépendants pour Malawi Bird's Eye, Mako Akokosrade, Peruvian White Habanero,
  Purple Tiger, Cayenne Gold, SHP (maturation).
