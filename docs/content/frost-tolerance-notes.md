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
*Capsicum* — vérifié le 2026-09-19 sur PubMed, Consensus, OpenAlex et Plazi (§ 9). La littérature
mesure le froid non gélif (4-5 °C en chambre, nuits à 10 °C), cartographie les altitudes et les niches
d'origine, et — pour le rocoto — dit explicitement « frost-free » et « no es tolerante a heladas » ;
tout ce qui concerne la survie à un gel vient de cultivateurs, de forums, de pépinières et de deux
thèses mexicaines sur la protection du manzano. Ce que ces sources disent, une fois relues (66 URL,
61 lues, 5 résumés seuls ou inaccessibles) :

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
| **A** | épisode mesuré ou daté, plusieurs plants ou plusieurs hivers, issue documentée, idéalement répliqué | flexuosum : Hot-Pain 2018-2021 (22 plants, < −20 °C mesurés) + Vancouver (6/6 à −10 °C, un hiver) + Vérone (−12 °C, deux hivers) + Aquitaine |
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
| `obs-flex-hunter-vancouver-island` | île de Vancouver, un hiver (année non précisée ; fil 2019-21) | serre non chauffée, sol sec | **−10 °C** | **6 plants sur 6**, un hiver, repousse des racines |
| `obs-flex-dalzovo-verona` | Vérone (Caldiero), plusieurs hivers | dehors « senza alcuna protezione » | **−13 °C** (*Il Manifesto* 2020, lu) ; −12 °C en pots, deux hivers (cité sur Hot-Pain) | survie |
| `obs-flex-chillicrosser-uk` | Royaume-Uni, plusieurs hivers | non précisé | non chiffré (photos de givre) | plants qui repartent chaque année ; feuilles et branches abîmées, « root ball pretty tough » ; autofertile chez lui |
| `obs-flex-vinci-aquitaine` | Aquitaine, 2021-22 | pleine terre, sans protection | non mesuré | « passé l'hiver sans encombre », redémarré |
| `obs-flex-wildtomatoguy-illinois` | Illinois, nov. 2021 | pleine terre | −2 °C | vivant, fruits récoltables après la gelée qui a tout tué |

Affirmations sans observation (grade C) : Cicada Seeds −15 °C / zone 7 ; Small Island Seed Co
−12 à −15 °C « for extended periods » ; Saveurs Vivaces −15 °C ; HR Seeds −9 °C ; Pepperfriends
−20 °C « rapporté en Finlande » ; *Il Manifesto* −25 °C en Finlande ; blog polonais −10 à −15 °C.
Elles sont toutes **au-dessus** de ce que les observations directes établissent avec réplication
(−5 à −13 °C) et **en dessous** du cas unique de Hesse. On les cite comme affirmations. Le « −25 °C en
Finlande » est, dans l'article même qui le popularise, une rumeur (« si hanno notizie »).

Lecture : l'espèce est **caduque** (feuilles perdues en hiver, repousse en mai), la partie aérienne
meurt souvent et la plante **repart du collet** ; un plant de deux ans en massif drainé, sous un
conifère, avec peu de neige, a tenu une vague de froid continentale. Rien ne dit qu'un plant en pot,
jeune, ou d'une autre lignée, ferait de même. Réserves à recopier : lignée, âge, pot, sol trempé,
et la germination (4 à 10 semaines, parfois un an ; auto-incompatibilité : deux plants).

Contexte écologique (D) : Sud du Brésil, Paraguay oriental, Misiones ; 30-1 300 m ; sous-bois et
lisières, y compris la forêt ombrophile mixte (araucarias) des plateaux à gelées (Barboza 2022 ;
Jarvis 2005 : « forest margins »). Nom vernaculaire « pimenta-braba », « cumbari ». Note : Onus &
Pickersgill 2004 (incompatibilité unilatérale), cité dans la fiche variété, **ne contient pas**
*C. flexuosum* — relu le 2026-09-19.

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
- ***C. praetermissum*** (backlog « espèces sauvages et rustiques ») : Barboza 2022 le range dans
  *C. rabenii*, un baccatum sauvage de plaine (35-1 300 m, Cerrado, Caatinga, Mata Atlântique), « very
  low yield under northern european conditions » (Chilli Guru) ; aucune source ne parle de gel —
  `frostTolerance = none`, à retirer de l'étiquette « rustique ».

### 6.7 La fiche brouillon « Chasse aux piments résistants au gel », relue

Huit candidats classés par « confiance ». Verdict (détail dans le JSON, `draftCardCheck`) : flexuosum
5/5 juste ; deux accessions NMCA/PBC de flexuosum sans aucune observation propre ; CGN 19198 (*C.
eximium* bolivien selon Pepperfriends) « tolerates cold very well … grows best outdoors, even here in
Finland » chez Fatalii = été finlandais, pas hiver — C, pas 4/5 ; Putapario « −2 à −5 °C sous
protection » et CAP 215 (*C. baccatum*) « −5 °C à tester » sans source — D ; cardenasii et eximium
« gel non démontré » exact. Le rocoto, seul outsider documenté, n'y figure pas. La carte ne sert pas
de base à la collection.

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
| rocoto-canario, rocoto-mini-red, rocoto-montufar, rocoto-orange-cap-867, rocoto-turbo-pube, rocotillo (si pubescens), Manzano | `light` | −2 = définition du niveau, pas une mesure ; **minimum observé −0,8** (Pikantista) — ne jamais l'afficher comme observé (corrigé le 2026-11-20) | B | une nuit de gel, pas un hiver ; le −5 °C est une rumeur de publication |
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

## 9. Ce que dit la littérature scientifique (relecture du 2026-09-19)

Requêtes : PubMed « Capsicum freezing tolerance » (7 résultats), « Capsicum flexuosum » (0),
« Capsicum species cold tolerance pubescens » (1) ; Consensus (3 requêtes, 3 résultats chacune) ;
OpenAlex (12 requêtes titre-résumé) ; Plazi TreatmentBank (8 traitements de Barboza et al. 2022) ;
PMC pour les textes intégraux. Fiches source dans la [feuille de la page](../../sources/guide/07-temperature-humidite-et-climat/resister-a-un-gel-leger-ce-que-rustique-veut-dire-pour-un-piment/sources.md),
§ « Science, second passage ».

### 9.1 Personne n'a congelé un piment

Les sept articles PubMed qui contiennent « freezing » et « Capsicum » testent un **gène de piment dans une
autre plante** : CaPF1 dans *Arabidopsis* (2004), la pomme de terre (2008) et le pin (2006) ; CBF3 de
poivron dans le tabac (2011) ; CaPAO2/CaPAO4 dans *Arabidopsis* à −8 °C (2022, texte intégral lu :
« almost all WT plants died, whereas the leaves of some transgenic plants were normal ») ; CaMYB80,
CaNAC76, CaCAD1 (2024-2025) travaillent à 4 °C sur le piment lui-même. Aucun essai sous 0 °C sur un
*Capsicum* entier. La distinction de Rajametov 2022 est la bonne : « chilling stress (0–20 °C) and
freezing stress (< 0 °C) » — la science du piment s'arrête à la première.

### 9.2 Le froid non gélif est bien étudié, surtout chez *C. annuum*

- **Criblages de plantules** : Rajametov et al. 2020 — 21 accessions, 38 jours, 3-4 feuilles, 5 °C
  pendant 25 jours ; PE-J-2 tolérante, Neokgwang sensible ; en 2022 les mêmes auteurs montrent que la
  tolérance au stade plantule **ne prédit pas** celle du plant adulte. Rajametov et al. 2021 (39
  accessions, nuits froides) reste le dossier `coldTolerance` du guide.
- **Lignées d'introgression** : Ji et al. 2020 — poivron « sauvage » CA157 résistant à 4 °C, 22
  lignées meilleures que le parent cultivé CA52, CL122 égale CA157 ; rien sous 0 °C.
- **Génomique** : Lee et al. 2026 — 192 accessions de *C. annuum*, score de survie 1-9 sur plants
  adultes, héritabilité ≈ 0,55, 13 régions candidates (TRM9, CAP1, PP2A-2) : trait **polygénique,
  héritable, à petits effets** — de quoi sélectionner une tolérance au froid, pas une rusticité.

### 9.3 *C. pubescens* : tolérant au froid, pas au gel — la science est nette

- Gao et al. 2022 : HNUCP0001 sans flétrissement après 12 h à 4 °C, *C. chinense* meurt (§ 6.2).
- Agnello et al. 2024 (Catane) : accessions **d'altitude** de *C. pubescens* (CP 2, CP 3, CP 4) et
  *C. baccatum* (CB 5, CB 9) comme porte-greffes ; à 15/5 °C pendant 28 jours, CP 2 et CP 3 font plus
  de biomasse que le porte-greffe commercial ‘Capsifort’ ; ‘Tiberio’/CP 3 photosynthétise mieux ;
  rendements commerciaux équivalents en serre. Une piste concrète pour le guide (rocoto comme
  porte-greffe de printemps frais), et zéro degré négatif.
- Palombo, Scaldaferro & Carrizo García 2026 (revue, *Genet. Resour. Crop Evol.*, préprint lu) :
  « thrives under **frost-free** conditions and marked thermal amplitudes (Bosland and Votava 2012).
  Optimal growth occurs between 16 and 24 ºC at elevations around 2,400 m, with a sharp decline …
  above 30 °C » ; pérenne 10 ans et plus ; 90-120 jours de la pollinisation au fruit mûr ; cultivé
  depuis plus d'un siècle en montagne indonésienne, au Tibet et à Nagano.
- Hernández-Hernández, Pérez-Grajales et al. 2025 (Chapingo, *Rev. Fitotec. Mex.*) : le manzano « se
  produce en zonas templadas a frías, principalmente entre 1700 y 2200 msnm … pero **no es tolerante a
  heladas** » ; deux variétés enregistrées au SNICS — Mayito (précoce, titre 3290) et Reynolito
  (tardive, titre 3291, floraison 121 j après repiquage, fruit mûr 230 j).
- Serna-Lagunes et al. 2020 (Veracruz, *Rev. Fitotec. Mex.*, CC BY) : 44 accessions semi-domestiquées
  entre 1 332 et 2 592 m, modèle MaxEnt (pluie 43,9 %, potassium 23 %, altitude 22,3 %, température
  10,7 %) : « the presence of low temperatures and **frost at higher altitudes may limit its
  distribution** » ; régions à mois le plus froid entre −3 et 18 °C de moyenne. Le gel est la
  **borne haute** de l'aire du manzano, pas une tolérance.

### 9.4 *C. flexuosum* : la science décrit, elle ne mesure pas

Barboza et al. 2022 (habitat, 30-1 300 m, lisières, forêt à araucarias), Jarvis et al. 2005 (mission
de collecte au Paraguay guidée par SIG : « forest margins (the species' natural habitat) », six
populations nouvelles), Carrizo García 2011 (parthénocarpie, tubes polliniques). **Aucune publication
ne mesure sa tolérance au gel** ; PubMed ne connaît pas l'espèce. Les grades A du § 6.1 tiennent donc
entièrement sur la réplication indépendante entre cultivateurs — c'est dit sur la fiche.

### 9.5 Ulupicas et chiltepin : altitude et niche, jamais le gel

- Palombo et al. 2024 (*Front. Plant Sci.*) : *C. eximium* et *C. cardenasii* « ca. 1000-3000 m »,
  des Yungas aux vallées sèches ; hybrides naturels avec le rocoto ; origine probable du rocoto sur
  les hauts plateaux du centre-ouest bolivien. Palombo 2026 : *C. cardenasii* restreint aux vallées
  sèches de Luribay (2 400-3 000 m), **En danger** ; *C. eshbaughii* endémique de Florida (Santa Cruz),
  En danger. Rien sur le froid. van Zonneveld et al. 2015 (criblage Bolivie-Pérou, PLoS ONE) : idem.
- Kraft et al. 2014 (*PNAS*) : chiltepin sauvage « median annual average temperature of 24 °C »,
  premier prédicteur de l'aire = **température du trimestre le plus froid (53 %)**. Martínez-Ainsworth
  et al. 2023 (*Ecol. Evol.*) : les sauvages tolèrent le désert mais sont « notably excluded » des hautes
  altitudes où poussent les races locales. Un chiltepin est une plante de climat chaud qui repart de
  souche, pas une plante rustique.

## 10. Ce qu'il manque

- Le compte rendu original de Claudio Dal Zovo : l'article du *Manifesto* (2020) est maintenant lu via
  la Wayback Machine (−13 °C dehors sans protection, propos rapportés) ; le PDF Pepperfriends « Wild
  Capsicum of Brazil » reste illisible pour l'agent.
- Trois fils thehotpepper.com (« Cold tolerant varieties to grow outside as perennials », « Overwintering
  – what survives outdoors by variety », « cold tolerance capsicum pubescens ») : 403 et aucune capture
  Wayback ; le fil « Capsicum flexuosum » (2023) a été lu par capture.
- Le manuel UTTT du chile manzano (Valle del Mezquital, PDF > 10 Mo) et la thèse BUAP « El manejo del
  chile cera » restent non relus, mais la phrase qu'on leur prêtait (« no es tolerante a heladas »,
  1 700-2 200 m) est maintenant lue dans Hernández-Hernández et al. 2025 (§ 9.3).
- Le texte intégral d'Agnello 2024 (origine et altitude exacte des accessions CP 2-4) : Elsevier
  bloque ; résumé seul. Le protocole de froid de Lee 2026 (température, durée) : pas dans la page lue.
- Un essai de congélation contrôlé (−2, −5, −10 °C, plants lignifiés vs jeunes) sur flexuosum,
  rocoto et chiltepin : personne ne l'a fait ; c'est la seule chose qui ferait passer le rocoto de B
  à A ou le sortirait de la collection.
- Un hiver documenté de *C. eximium* ou *C. cardenasii* chez un cultivateur européen.
- Un flexuosum **en pot** sous −10 °C : toutes les survies profondes sont en massif, en serre froide
  ou de seconde main.
- L'issue à long terme du survivant de Hesse (après 2021) et de ses boutures (60 boutures, enracinement
  à 8 semaines, la plupart perdues).
