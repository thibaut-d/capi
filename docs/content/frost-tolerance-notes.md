# Résister à un gel : ce que les Capsicum survivent réellement, et lesquels

Note de synthèse du 2026-09-19. Axe documentaire **transversal** `FROST_SURVIVAL` : il alimente le
trait `traits.frostTolerance` et le bloc `evidence.frostSurvival` du catalogue des variétés
([structure v2 § 4.5](variety-card-structure.md)), la collection « Piments qui résistent à un gel
léger », le preset de setup « Vivace au jardin » (cas 13 du
[modèle de setup](../superpowers/specs/2026-09-17-growing-setup-model-design.md)) et les cinq pages
« gel » du domaine 7 (Premières gelées · Résister à un gel léger · Protéger d'un gel léger · Après un
gel · Dernières gelées). Les observations structurées sont dans
[frost-tolerance-evidence.json](frost-tolerance-evidence.json) ; les fiches source, une par URL, dans
[`sources/guide/07-temperature-humidite-et-climat/resister-a-un-gel-leger-…/sources.md`](../../sources/guide/07-temperature-humidite-et-climat/resister-a-un-gel-leger-ce-que-rustique-veut-dire-pour-un-piment/sources.md).

## 0. Statut : une espèce documentée, une lignée nuancée, le reste est de la plausibilité

Il n'existe **aucune étude scientifique de tolérance au gel** (températures négatives) chez
*Capsicum*. La littérature mesure le froid non gélif (4 °C en chambre, nuits à 10 °C) et cartographie
les altitudes d'origine ; tout ce qui concerne le gel proprement dit vient de cultivateurs, de forums,
de pépinières et de deux thèses mexicaines sur la protection du manzano. Ce que ces sources disent,
une fois relues (47 URL, 43 lues, 4 inaccessibles ou illisibles) :

- **Capsicum flexuosum** est la seule espèce du genre avec des **survies répétées et indépendantes
  sous −5 à −12 °C** (Allemagne, Italie, île de Vancouver, Aquitaine), une **survie mesurée sous
  −20 °C** (un plant sur 22, Hesse, février 2021) et des **morts massives** dans le même hiver. Grade
  **A** pour « survit à un gel modéré », avec la réserve « selon la lignée, l'âge et le sol ».
- **Capsicum pubescens** (rocoto, manzano, toute la lignée) survit **une nuit de gel léger** quand
  le plant est lignifié, le sol sec et l'abri présent ; **deux ou trois nuits tuent**. Le « −5 °C »
  qui circule est une affirmation de publication ; la seule mesure d'un professionnel dit −0,8 °C. Au
  Mexique, les gelées précoces sont une contrainte de production qu'on combat au voile. Grade **B**,
  `frostTolerance = light` au mieux — sa vraie force est le froid *non* gélif.
- **Chiltepin** (*C. annuum* var. *glabriusculum*) : la partie aérienne gèle, la souche repart au
  printemps là où le sol ne gèle pas (Arizona, Texas, sous plante-mère). Grade **B**, `light`,
  « repart de la souche ».
- **C. eximium, C. cardenasii, Rocopica, C. chacoense (Putapario), C. tovarii** : altitude d'origine
  élevée pour certains, **aucune observation de gel survécu**. Grade **D**, `frostTolerance = none`
  tant qu'un cultivateur ne documente pas un hiver. Le plan les citait comme rustiques ; il faut le
  corriger.
- **Tous les autres piments cultivés** meurent ou sont gravement abîmés dès 0 °C : c'est la
  référence contre laquelle la collection se lit.

Règles de rédaction pour toute page ou fiche qui s'appuie sur cet axe :

- « Rustique jusqu'à −15 °C » ne s'écrit jamais d'après une pépinière (grade C). On écrit « survies
  documentées entre −5 et −12 °C ; −22 °C une fois, un plant sur 22 ».
- On ne convertit jamais une altitude d'origine (« pousse à 3 000 m ») en tolérance au gel (§ 4).
- On ne convertit jamais une survie en garage, cellier ou serre froide en survie de pleine terre.
- Une nuit de gel survécue ne prouve pas la survie à un hiver (§ 5, cas chili-pepper.de).
- Les réserves attachées à chaque dossier font partie du dossier : on les recopie avec lui.

## 1. Gel ≠ froid : deux traits, deux questions

| Trait | Question | Mesure | Exemple |
| --- | --- | --- | --- |
| `coldTolerance` | la plante **produit** avec des nuits fraîches ? | nuits à 5-12 °C, 4 °C en chambre | rocoto = `high` (Gao 2022 : aucun flétrissement à 4 °C pendant 12 h, contre *C. chinense* qui meurt) |
| `frostTolerance` | la plante **survit** à un passage sous 0 °C ? | °C minimum, nombre de nuits, issue au printemps | flexuosum = `hardy` ; rocoto = `light` ; annuum = `none` |

Le trait `frostTolerance` de la structure v2 avait trois niveaux (`none`, `light` ≈ −2 °C bref,
`moderate` ≈ −5 °C bref). Les données imposent d'en ajouter un quatrième, **`hardy`** (plante
vivace de pleine terre, repart du collet après −10 °C et plus), qui ne concerne aujourd'hui que
*C. flexuosum*. Voir § 8 pour la valeur retenue par fiche.

## 2. Ce qu'une observation de gel doit dire

Une observation = une plante ou un lot, un épisode de gel ou un hiver, une source. Champs du JSON,
`null` quand la source ne le dit pas :

- **`minTempC`** : minimum rapporté (air). On ne convertit pas une zone USDA en température.
- **`durationDays`** : une nuit, deux jours, quatre jours sous −20 °C — la durée compte autant que le
  minimum (§ 5).
- **`setting`** : pleine terre, massif surélevé, pot dehors, pot abrité, serre non chauffée, garage,
  chambre climatique, habitat. Un pot gèle de toutes parts ; un massif sous 30 cm de neige reste
  près de 0 °C.
- **`protection`** : neige, sapin, mur, voile, plastique, sol sec, pots emboîtés dans l'eau.
- **`outcome`** au printemps : `aliveAboveGround` (tiges vivantes) · `regrewFromBase` (aérien mort,
  repousse du collet ou des racines) · `damagedSurvived` · `died` · `unknown`.
- **`plants` / `survivors`** : 1 sur 22 n'est pas 6 sur 6.

## 3. Hiérarchie des preuves

| Grade | Nature | Exemple |
| --- | --- | --- |
| **A** | épisode mesuré ou daté, plusieurs plants ou plusieurs hivers, issue documentée, idéalement répliqué | flexuosum : Hot-Pain 2018-2021 (22 plants, < −20 °C mesurés) + Vancouver (6/6 à −10 °C, deux hivers) + Vérone (−12 °C, deux hivers) + Aquitaine |
| **B** | un cultivateur, un hiver ou une nuit, température approximative | rocoto une nuit de gel (Günter) ; tepin −4 °C (Harald13) |
| **C** | affirmation d'une source professionnelle, associative ou institutionnelle sans observation primaire consultable | Cicada Seeds « hardy to −15 °C » ; Native Seeds/SEARCH « not frost tolerant » ; SDSU « no frost tolerance » |
| **D** | plausibilité écologique (altitude, climat d'origine) | *C. cardenasii* à 2 400-3 000 m (Barboza 2022) |
| **E** | preuve indirecte expérimentale, froid non gélif ou essai de protection | Gao 2022 (4 °C) ; Villaseñor 2022 (voile contre gelées précoces sur manzano) |

**E ne dépasse jamais A ou B.** Une affirmation de vendeur (C) ne devient jamais un seuil. La fiche
variété reçoit le meilleur grade disponible, étiqueté « état de la documentation », jamais « note ».

## 4. Attention à l'altitude

*C. pubescens* est cultivé de 1 200 à 3 500 m ; *C. cardenasii* pousse entre 2 400 et 3 000 m près
de La Paz ; *C. eximium* entre 1 000 et 3 000 m (Barboza et al. 2022). À ces altitudes tropicales il
gèle certaines nuits d'hiver — mais les plantes y sont **cultivées, protégées, ou vivent en versant
« chaud et sec »** (mots de Barboza pour *cardenasii*), et la même monographie ne confirme aucune
population sauvage de *pubescens*. À l'inverse, *C. flexuosum* vit **bas** (30-1 300 m) mais dans
les forêts à araucarias du Sud brésilien, un climat subtropical d'altitude à hivers froids, gelées,
neige occasionnelle et températures négatives. L'altitude ne dit rien : c'est le régime de gel de
l'habitat qui compte, et il n'est documenté pour aucune espèce.

## 5. Attention à la durée, au sol et à l'âge

Trois variables reviennent dans tous les succès et tous les échecs :

- **Durée.** Rocoto : une nuit passe, la deuxième ou la troisième tue (Günter, Hot-Pain 2017). Un
  rocoto de chili-pepper.de survit aux premières nuits de gel avec des dégâts, puis meurt après des
  semaines sous 10 °C. Flexuosum : quatre jours sous −20 °C tuent 21 plants sur 22.
- **Sol.** Les survies de rocoto et de flexuosum citent presque toutes un sol sec (serre froide de
  Vancouver « so the soil stayed pretty dry » ; rocoto Cabe Gondol non arrosé deux semaines) ou un
  abri de pluie (sapin, terrasse couverte). Un substrat trempé qui gèle tue les racines.
- **Âge et lignification.** 60N (Finlande) : les tiges lignifiées survivent à un gel qui tue les
  pousses vertes ; Anfänger2013 : « les plantes encore jeunes auront du mal à passer l'hiver » ;
  Cicada Seeds : les jeunes flexuosum meurent jusqu'au sol et repartent des racines.

Et une quatrième, propre au flexuosum : **la lignée**. Graines de plus de huit origines chez
Anfänger2013, « des différences de croissance et de rusticité », sélection annuelle du plus rustique.
Le « Capsicum flexuosum » d'une pépinière n'est pas celui d'une autre.

## 6. Ce que disent les sources relues, par variété

### 6.1 *Capsicum flexuosum* — grade A, `frostTolerance = hardy`

| Observation | Lieu, hiver | Conditions | Minimum | Issue |
| --- | --- | --- | --- | --- |
| `obs-flex-hotpain-2021-survivor` | Oberursel (Hesse), 2020-21 | massif surélevé 25 cm sous sapin, quelques cm de neige, aucune protection | **< −20 °C, 4 jours** (« −22 °C ») | **1 survivant sur 22**, repousse du collet en juin |
| `obs-flex-hotpain-kiwi58-died-2021` | Allemagne, 2020-21 | pleine terre derrière la serre | non mesuré | 2 plants morts « jusqu'aux racines » |
| `obs-flex-hotpain-2019-2020` | Hesse, 2019-20 (doux) | pots sous conifère, terrasse, pots emboîtés dans l'eau | non mesuré | la plupart survivent, repousse par la base, 2 morts |
| `obs-flex-hotpain-bluesman-2018` | Allemagne, nov. 2018 | serre non chauffée | −5 °C une nuit | vivant, les autres variétés mortes |
| `obs-flex-hotpain-iguana-2018` | Allemagne, 2018 | oublié dehors sur la pelouse | « sous zéro », plusieurs jours | repousse et fleurit ; ses chiltepins ont gelé |
| `obs-flex-hunter-vancouver-island` | île de Vancouver, 2019-21 | serre non chauffée, sol sec | **−10 °C** | **6 plants sur 6**, deux hivers, repousse des racines |
| `obs-flex-dalzovo-verona` | Vérone, deux hivers | pots dehors, sans protection | −12 °C (−13 °C selon la presse) | survie (seconde main) |
| `obs-flex-vinci-aquitaine` | Aquitaine, 2021-22 | pleine terre, sans protection | non mesuré | « passé l'hiver sans encombre », redémarré |
| `obs-flex-wildtomatoguy-illinois` | Illinois, nov. 2021 | pleine terre | −2 °C | vivant, fruits récoltables après la gelée qui a tout tué |

Affirmations sans observation (grade C) : Cicada Seeds −15 °C / zone 7 ; Small Island Seed Co
−12 à −15 °C « for extended periods » ; Saveurs Vivaces −15 °C ; HR Seeds −9 °C ; Pepperfriends
−20 °C « rapporté en Finlande » ; *Il Manifesto* −25 °C en Finlande ; blog polonais −10 à −15 °C.
Elles sont toutes **au-dessus** de ce que les observations directes établissent avec réplication
(−5 à −12 °C) et **en dessous** du cas unique de Hesse. On les cite comme affirmations.

Lecture : l'espèce est **caduque** (feuilles perdues en hiver, repousse en mai), la partie aérienne
meurt souvent et la plante **repart du collet** ; un plant de deux ans en massif drainé, sous un
conifère, avec peu de neige, a tenu une vague de froid continentale. Rien ne dit qu'un plant en pot,
jeune, ou d'une autre lignée, ferait de même. Réserves à recopier : lignée, âge, pot, sol trempé,
et la germination (4 à 10 semaines, parfois un an ; auto-incompatibilité : deux plants).

Contexte écologique (D) : Sud du Brésil, Paraguay oriental, Misiones ; 30-1 300 m ; sous-bois et
lisières, y compris la forêt ombrophile mixte (araucarias) des plateaux à gelées. Nom vernaculaire
« pimenta-braba », « cumbari ».

### 6.2 *Capsicum pubescens* — rocoto, manzano, toute la lignée — grade B, `frostTolerance = light`

Ce qui est observé :

- une nuit de gel : passe souvent (Günter), avec dégâts immédiats (chili-pepper.de) ;
- deux ou trois nuits : les plants gèlent (Günter) ;
- deux jours dans un sol gelé, en pleine terre sous plastique : survie et production (Hangu,
  Natalia et Gigante de los Incas) ;
- garage non chauffé sous −10 °C, plante dormante : Marlene et Orange Locoto survivent, Rote
  Riesen et Red Giant meurent (Micky6686) — une différence entre cultivars, mais pas du jardin ;
- serre froide : survit aux premières nuits de gel puis meurt après des semaines à 5-10 °C
  (chili-pepper.de, 2023 : « cela ne prouve pas que les rocotos supportent particulièrement bien le
  froid »).

Ce qui est affirmé : Pikantista distingue « −5 °C dans certaines publications » de « −0,8 °C selon
nos expériences » et conseille de protéger le rocoto avant tout vrai gel ; Sandia Seed (manzano) :
« they still do not tolerate frost », 15 ans de production si protégé ; Chili-Plant.com : « frost and
temperatures below 0 °C damage Rocoto plants » ; Pepper Geek : « can even tolerate a light frost » ;
El Holandés Picante : pubescens passe le mieux l'hiver, mais « aucun piment ne supportera un gel
intense » ; FAO EcoCrop : « highly cold-tolerant », sans seuil.

Ce qui est mesuré, hors gel : Gao et al. 2022, *C. pubescens* (HNUCP0001) à 4 °C pendant 12 h sans
flétrir quand *C. chinense* meurt — **c'est `coldTolerance = high`**, pas une tolérance au gel. Au
Mexique, Villaseñor 2022 (Michoacán) teste voile, antigel et « tabardillo » contre les gelées
précoces sur le manzano : les gelées y sont une contrainte de production, et la notice ne donne pas
de température.

Lecture pour les six fiches rocoto du catalogue (Canario, de Seda, Mini Red, Montúfar, Orange CAP
867, Turbo Pube) et pour Manzano : `frostTolerance = light` (≈ −2 °C, une nuit), `coldTolerance =
high`, `lateSeason = high`, et une phrase : « une nuit de gel passe, pas un hiver ; rentre-le ». Il
n'y a aucune preuve qu'un cultivar de rocoto soit plus rustique qu'un autre au jardin.

### 6.3 Chiltepin (*C. annuum* var. *glabriusculum*) — grade B, `frostTolerance = light`, repart de la souche

- Arizona (Phil Stevens, permies) : plants sains dans un canyon des Tumacácori (≈ 1 370 m) où « les
  gels sont fréquents et la neige tombe une ou deux fois l'hiver », sous micocouliers et contre les
  rochers ; à Tucson, record ≈ −7 °C, les vivaces sont contre les bâtiments et sous les arbres.
- Allemagne (Harald13, Hot-Pain) : tepin en pot, une nuit à −4 °C, survie, la plupart des feuilles
  perdues, repousse. Mais Iguana-Tinte, même forum : ses chiltepins ont gelé quand le flexuosum
  repoussait.
- Native Seeds/SEARCH (Del Rio) : « very drought tolerant, but not frost tolerant » ; des
  peuplements sauvages ont été tués par des gels précoces extrêmes. Growing in the Garden (Arizona) :
  vivace en zones 9b-10a, « even if frost damages the plant, the roots will regrow in the spring ».
- Barboza 2022 : du niveau de la mer à ≈ 2 500 m, en ombre, du sud des États-Unis au nord du Brésil ;
  Wikipedia : 35-50 ans « in areas without hard frost ».

Lecture : ce n'est pas une rusticité de la plante mais **une stratégie de souche** : le feuillage gèle
au premier gel, les racines survivent si le sol ne gèle pas. En climat tempéré européen, un hiver
entier dehors n'est documenté nulle part.

### 6.4 *C. eximium*, *C. cardenasii*, Rocopica — grade D, `frostTolerance = none`

Le plan du guide les rangeait parmi les « espèces rustiques ». Après relecture : *C. eximium* vit
dans des vallées sèches mésothermes de 1 000 à 3 000 m (Barboza 2022) et le seul texte qui parle de
gel dit « they are not tolerant of frost » (Agrihortico, sans source). *C. cardenasii* pousse à
2 400-3 000 m près de La Paz, mais « sur des versants chauds et secs » ; Publiagro le cultive à
2 000-2 500 m « avec des températures chaudes » ; Fatalii et Pepperfriends ne disent rien du froid et
Pepperfriends le classe « pour collectionneurs » (nouaison difficile, maturation très lente).
Rocopica (cardenasii × pubescens, Fatalii) : fiche produit muette sur le gel. Aucune observation d'un
plant ayant survécu à une température négative n'a été trouvée pour ces trois taxons. **Ils sortent
de la collection** jusqu'à preuve — la page « Autres espèces rustiques : eximium, cardenasii,
chacoense » doit être réécrite comme « espèces d'altitude, pas rustiques ».

### 6.5 *C. chacoense* (Putapario) et *C. tovarii* — grade D, `none`

*C. chacoense* : Gran Chaco, 50-2 700 m, **en sous-bois sous arbustes nourriciers** (Barboza 2022).
Le Chaco gèle l'hiver, mais rien n'est documenté en culture, et la fiche brouillon Putapario
(« étonnamment résistante au froid ») n'a pas de source : ne pas l'écrire. *C. tovarii* : vallée
sèche et chaude du Mantaro, 850-2 500 m ; rien.

### 6.6 Faux amis

- **Siberian Indoor Pepper** : *C. annuum* compact pour l'intérieur et la faible lumière ; aucune
  source ne lui attribue une survie sous 0 °C.
- **Bulgarian Carrot** « adapted to cooler northern climates » : été frais, pas gel.
- **« Piments rustiques » des vendeurs** (*C. rhomboideum*, *C. lanceolatum*…) : aucune preuve ;
  *rhomboideum* vit en fourrés xérophytes de 250 à 3 000 m.

## 7. La règle de base : un piment cultivé meurt à 0 °C

SDSU Extension classe les poivrons et piments en « No Frost Tolerance : à protéger ou à récolter
avant même un gel léger » ; Sandia Seed : « a light frost will likely kill the plant or at least
heavily damage the leaves » ; chili-pepper.de : annuum et baccatum morts à −7 °C en serre froide ;
Pikantista : dégâts sous 6 °C pour annuum et frutescens, 10-12 °C pour baccatum, 15 °C pour chinense.
C'est contre cette référence que la collection « Piments qui résistent à un gel léger » se lit — et
c'est pour ça qu'elle est courte.

## 8. Ce que le catalogue et le moteur en font

Valeurs proposées pour `traits.frostTolerance` (à reporter dans les fiches) :

| Fiche | `frostTolerance` | `minC` | `evidence.frostSurvival.grade` | Réserve en une phrase |
| --- | --- | --- | --- | --- |
| capsicum-flexuosum | `hardy` | −10 (réplicable) ; −22 observé une fois | A | lignée, âge, sol sec, abri ; 1 sur 22 sous −20 °C |
| rocoto-canario, rocoto-mini-red, rocoto-montufar, rocoto-orange-cap-867, rocoto-turbo-pube, rocotillo (si pubescens), Manzano | `light` | −2 | B | une nuit de gel, pas un hiver ; le −5 °C est une rumeur de publication |
| chiltepin | `light` | −4 (feuillage perdu) | B | repart de la souche si le sol ne gèle pas ; « not frost tolerant » (NSS) |
| capsicum-eximium, capsicum-cardenasii, rocopica, putapario, capsicum-tovarii | `none` | 2 | — (D : pas de bloc) | altitude ≠ gel ; aucune observation |
| siberian-indoor-pepper et tout annuum / baccatum / chinense / frutescens | `none` | 2 | — | meurt dès 0 °C |

Bloc `evidence.frostSurvival` (structure v2 § 4.5) : `grade`, `minObservedC`, `reliableRangeC`,
`regrowthFromBase`, `observations[]`, `caveat`. Absent quand seul D existe.

Collection « Piments qui résistent à un gel léger » : requête
`evidence.frostSurvival.grade ∈ {A, B}` (donc aujourd'hui flexuosum, la lignée rocoto, chiltepin),
tri par grade puis `minObservedC` ; l'intro dit « rustique ≠ tropical d'altitude » et « une nuit ≠ un
hiver » ; chaque carte montre le grade, le minimum observé, « repart de la souche » et la réserve.
Jamais de liste écrite à la main, jamais un −15 °C déduit d'une pépinière.

Preset « Vivace au jardin » (`constraints[frost]`, `objectives[perennial]`) : le verdict s'appuie sur
`evidence.frostSurvival` d'abord, puis sur `frostTolerance` ; il dit toujours **quelle** preuve parle,
et pour le rocoto il ajoute la contrainte de durée (une nuit).

## 9. Ce qu'il manque

- Le compte rendu original de Claudio Dal Zovo (Vérone, −12 °C, deux hivers) : cité de seconde main
  ; le PDF Pepperfriends « Wild Capsicum of Brazil » est illisible pour l'agent, l'article du
  *Manifesto* (2020) n'affiche que son titre.
- Les fils thehotpepper.com (« Cold tolerant varieties to grow outside as perennials », « Overwintering
  – what survives outdoors by variety », « cold tolerance capsicum pubescens », « Capsicum
  flexuosum ») : 403 pour l'agent, à ouvrir à la main.
- Le manuel UTTT du chile manzano (Valle del Mezquital, PDF > 10 Mo) et la thèse BUAP « El manejo del
  chile cera » : contiendraient les seuils mexicains (« no tolerante a heladas », 1 700-2 200 m) — non
  relus.
- Un hiver documenté de *C. eximium* ou *C. cardenasii* chez un cultivateur européen.
- Un flexuosum **en pot** sous −10 °C : toutes les survies profondes sont en massif, en serre froide
  ou de seconde main.
- L'issue à long terme du survivant de Hesse (après 2021) et de ses boutures (60 boutures, enracinement
  à 8 semaines, la plupart perdues).
