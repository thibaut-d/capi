# Organisation de la base de connaissances : lecture critique et proposition

Date : 2026-09-17. Répond à [sources/catalogue_organisation_ideas.md](../../sources/catalogue_organisation_ideas.md)
(32 rubriques, ≈ 600 pages, ≈ 110 variétés). Remplace le [plan en 21 chapitres](guide-outline.md)
du matin, qui devient obsolète. Statut : lecture critique ; le plan officiel qui en découle est [guide-plan.md](guide-plan.md).

## 1. En une phrase

Le plan est **bon et bien plus mûr que le précédent** — titres en questions, diagnostic différentiel,
living soil traité en profondeur, sécurité, science du piquant, botanique — mais il **mélange trois
natures de contenu** (pages de savoir, fiches de données, vues calculées), **duplique une trentaine
de sujets** entre rubriques, et **oublie une dizaine de thèmes** dont plusieurs sont critiques pour
nos deux lecteurs et pour le câblage avec le planificateur.

## 2. Ce qu'on garde tel quel

- **Les titres en questions ou en actions** (« Quand retirer le dôme ? », « Rincer la coco »). C'est
  le bon grain pour un lecteur dyslexique et pour la recherche.
- **Le principe « une fiche, un seul contenu, plusieurs entrées »** et l'identité par titre, pas par
  numéro. C'est exactement ce que le modèle ci-dessous formalise.
- **La rubrique 1 « Commencer »** comme parcours débutant curaté : la porte d'entrée de l'enfant.
- **Le diagnostic différentiel** (« Carence ou pH ? ») : ce sont les *questions* de l'arbre du plant
  doctor, déjà écrites.
- **Les rubriques par mode de culture** (12 à 17) : elles deviennent des parcours contextuels,
  affichés à l'utilisateur selon ses setups (section 6).
- La profondeur sur living soil, hydroponie, pH/EC, nutrition élément par élément, sécurité.

## 3. Trois problèmes de structure

### 3.1 Trois natures de contenu mélangées

| Nature | Rubriques | Ce que c'est vraiment |
| --- | --- | --- |
| **Pages de savoir** | 1 à 29, 32 (comparaisons de modes) | du contenu rédigé, en blocs |
| **Fiches de données** | 30 | des objets structurés (schéma de variété), pas des pages |
| **Vues calculées** | 31 (« Choisir une variété »), 32 (« Comparer deux variétés ») | des **requêtes** sur les fiches : filtres, classements, comparateur |

La rubrique 31 est le point sensible. « Piments pour étagère LED », « pour baie vitrée », « pour
saison courte » sont des listes **contextuelles**, écrites à la main — exactement ce que la
[vision](../product/vision.md) §4 interdit de stocker (« adapté à 30 cm »). Elles doivent être des
**collections dynamiques** : une requête sur les traits universels (`heightCm`, `lightNeed`,
`shortSeason`, `pruningTolerance`…), avec un titre et un texte d'intro rédigés. Elles restent
justes quand le catalogue grandit, et elles ne contredisent jamais le moteur. Certaines exigent des
traits que le modèle n'a pas encore (section 4).

### 3.2 Une trentaine de doublons

Le plan a raison de vouloir une fiche en plusieurs endroits ; mais tel quel, il *l'écrit* deux fois.
Relevés : fonte des semis (2, 11) · pourriture racinaire (4, 11) · hiverner un piment (1, 18) ·
cultiver derrière une baie vitrée (1, 5) · choisir son pot (1, 12) · drainage (4, 12, 16) ·
paillage (14, 16) · acclimatation (3, 5, 16) · saison courte (6, 16) · photosynthèse (5, 26) ·
récolter / sécher / conserver des graines (2, 29) · polliniser à la main (19, 29) · accumulation de
sels (8, 13) · plantule qui file (2, 3) · rempoter (3, 12) · cultiver sous serre / mini-serre (1, 16,
17) · cultiver en bac potager (1, 17) · piments séchés / poudre / flocons (22, 23) · Rocotos (27
Diversité et 27 pubescens) · Aji Finlandia (annuum **et** baccatum — c'est un baccatum).

La solution n'est pas de choisir un emplacement : c'est de **séparer les pages des parcours**
(section 6). Une page existe une fois ; un parcours est une liste ordonnée de références.

### 3.3 Le plan ne porte ni niveau, ni culture, ni liens vers l'app

Aucune page n'a de niveau (débutant / confirmé / expert), alors que les deux lecteurs sont la
contrainte n° 1. Aucune page ne dit si elle vaut pour toutes les cultures ou pour le piment — or
« Comment le piment utilise l'eau », « Comprendre le pH », « Les racines ont besoin d'oxygène » sont
universelles à 95 % et serviront aux tomates. Et rien ne relie une page à ce que l'app *sait* de
l'utilisateur : ses setups, la phase de ses plants, la saison, le verdict du moteur. C'est ce câblage
qui fait qu'une base de connaissances devient un guide (section 6.3).

## 4. Ce qui manque

Par ordre d'importance pour le produit.

| Manque | Pourquoi ça compte | Où le mettre |
| --- | --- | --- |
| **Glossaire illustré** (une définition en une phrase + picto par terme : PPFD, EC, nouaison, cotylédon, runoff, topping…) | l'enfant bute sur le vocabulaire ; chaque terme technique d'une page doit s'ouvrir d'un geste | rubrique transversale, entrées liées depuis les pages |
| **« Comment sont calculées les notes ? »**, **« Comment marche la recommandation ? »**, **« D'où viennent nos données ? »**, **crédits des images** | confiance et mode expert (vision §2, §15) ; les licences CC **exigent** l'attribution | rubrique « À propos de ce guide » |
| **Stades de développement illustrés** (« à quoi ressemble mon plant à 2, 4, 8 semaines ») | très visuel, parfait pour l'enfant ; **c'est aussi la référence des phases** de l'app (germination, végétatif, floraison…) | rubrique 1 ou 3, liée aux phases |
| **Matériel et équipement** : choisir une LED, lire une fiche technique, mesurer le PPFD avec une app, tente, extraction, minuterie, thermo-hygromètre, **pH-mètre et EC-mètre (calibration, entretien des sondes)**, tapis chauffant, germoir, pots textiles vs plastique, balances | l'adulte révise « produits, dosages » ; le questionnaire de setup y renvoie (« comment connaître mon PPFD ? ») | nouvelle rubrique |
| **Produits et dosages** : fiches produit (Plagron Cocos A+B, Biobizz, Canna…), additifs (CalMag, silicium, enzymes, mycorhizes, Trichoderma, acides humiques), tableaux de dosage par stade | demandé explicitement ; la fiche Plagron existe déjà en référence | sous-rubrique de 9 Nutrition, en-tête `product` |
| **Lutte et prévention** : auxiliaires (coccinelles, *Amblyseius*, *Aphidius*), savon noir, huile de neem, Bt, pièges jaunes, quarantaine des nouveaux plants, hygiène | 11 liste les ravageurs mais **aucune page ne dit quoi faire** ; l'ancien plan avait « Identification / Prévention / Lutte » | 11 Maladies et ravageurs |
| **Ravageurs et maladies absents** : cochenilles, chenilles (noctuelles), punaises, nématodes, mineuses ; oïdium, botrytis, fusariose / verticilliose, anthracnose des fruits, virus (TMV, TSWV) ; **coup de soleil sur fruit**, **fruits fendus** | fréquents, et le plant doctor doit pouvoir y aboutir | 10, 11 |
| **Hivernage** en sous-rubrique (préparer, tailler, lumière minimale, arrosage, ravageurs d'hiver, reprise) et **bouturage** (multiplier un pied préféré) | présents comme une ligne ou absents ; le bouturage est la seule façon de garder un hybride | 18 Taille et conduite, 29 Reproduction |
| **Environnement intérieur** : ventilation et brassage, VPD, **coût électrique et consommation d'une LED**, sécurité électrique et eau, bruit | l'adulte ; cas 4 (tente) | nouvelle rubrique ou 6 |
| **Planifier sa saison** : rétro-planning depuis les gelées, semis échelonnés, journal de culture | c'est le cœur du produit ; une page doit expliquer ce que l'app fait | rubrique 1 |
| **Unités et conversions** : SHU, PPFD ↔ lux (et pourquoi c'est faux), EC mS/cm ↔ ppm 500 / 700, °C ↔ °F, L ↔ gallons | source d'erreurs classique | glossaire ou « À propos » |
| **Cultiver avec un enfant** : premier piment facile, ce qu'un enfant peut faire seul, sécurité | notre lecteur n° 1 | rubrique 1 |
| **Plantes compagnes et biodiversité au jardin** | prépare les autres cultures | 16 Pleine terre |
| **Synonymes** pour la recherche (aleurodes = mouches blanches, araignées rouges = tétranyques, topping = étêtage, runoff = drainage) | recherche par un enfant | champ `aliases` sur chaque page |
| **Traits manquants** pour les collections de la rubrique 31 : `droughtTolerance` (« peu d'arrosage »), `lateSeason` (« automne tardif »), `diseaseResistance` (F1 résistants), `bonchi` (dérivable : `pruningTolerance` haut + `perennial`) | sinon ces listes restent manuelles | schéma de variété |

## 5. Corrections de détail dans le plan

- **Rubrique 30** : « Habanero Mix » n'est pas une variété (mélange de graines) ; Aji Finlandia est
  un baccatum ; les couleurs d'une même lignée (Aji Fantasy Yellow / Red / Orange / Stripey, Sugar Rush
  ×3, Starfish ×2, Koral ×2, Biquinho ×2, Rocoto ×6) demandent une relation **`lineage`** entre
  fiches, sinon on écrit six fois la même culture ; « Autres et à classer » doit être classé par le
  prompt de recherche, pas à la main (Jamaican Bell et Malawi Peppadew sont des baccatum, Sili-a-top
  un frutescens, Psychedelic Black Pearl un annuum — à sourcer avant d'écrire).
- **Rubrique 30, intro** : « filtrables par mode de culture, climat » → filtrables par **traits** ;
  le mode de culture et le climat sont ceux de l'utilisateur, le moteur fait le lien.
- **Rubrique 31 « Par mode de culture »** : devient des collections dynamiques (section 3.1).
  « Piments pour bonchi » et « pour culture avec peu d'arrosage » attendent les traits de la
  section 4.
- **Rubrique 32** : « Comparer deux / plusieurs variétés » est une *feature* (comparateur), pas une
  page ; les comparaisons de modes restent des pages.
- **Rubrique 27** : « Rocotos » et « Piments sauvages » doublonnent les espèces ; garder les espèces.
- **« Ne crée pas de numérotation »** et pourtant 1–32 : la numérotation est celle du document, pas
  des identifiants. Un identifiant est un **slug figé** à la création (`quand-retirer-le-dome`), le
  titre est localisé et peut changer.
- **Le préambule** (« analyse la structure actuelle, migre proprement ») s'adressait à une app
  existante ; ici rien n'existe encore : on adopte, on ne migre pas.

## 6. Le modèle proposé

### 6.1 Quatre objets, pas un arbre

```
content/
├── pages/<slug>.json           # UNE page de savoir, en blocs ; existe une seule fois
├── paths/<slug>.json           # UN parcours : liste ordonnée de références de pages (et sous-parcours)
├── collections/<slug>.json     # UNE vue calculée sur les variétés : requête + titre + intro
└── varieties/<id>.json         # les fiches de données (structure v2)
```

**Page** : `{ id, title (L), question? (L), summary (L : une microphrase), level 1|2|3, crops:
["*"] | ["chili"], tags[], aliases[] (synonymes de recherche), related[] (pages), prerequisites[]
(pages), blocks[], access, status, sources[] }`. Le champ `crops` distingue une page universelle
(écrite au neutre, avec un bloc `variants` par culture si besoin) d'une page propre au piment.

**Parcours** : `{ id, title, intro, kind: "curated" | "contextual", level?, items: [{ page } |
{ path }], showWhen?: { setup: { medium: ["coco"] } } }`. Les 32 rubriques deviennent des parcours ;
« Commencer » est un parcours `curated` de niveau 1 ; « Culture en coco » est `contextual` avec
`showWhen.setup.medium = coco`. Une page peut figurer dans dix parcours ; son contenu est unique.

**Collection** : `{ id, title, intro, crop, query: { where: { "traits.lightNeed.level": ["low",
"medium"], "plant.heightCm.max": { "lte": 60 } }, orderBy: "scores.smallContainer" } }`. Les
sous-rubriques de 31 deviennent des collections ; les « classements » de `crops/chili.json` en sont
aussi.

**Tags** transversaux (`germination`, `led`, `coco`, `carence`, `securite`, `enfant`…) : l'entrée
libre de la recherche et des liens « voir aussi » automatiques.

### 6.2 Ce que ça remplace dans la spec

Le [socle](../superpowers/specs/2026-09-16-capi-foundation-design.md) §4.3 décrivait un plan
`guides/index.json` en chapitres → sujets et des pages rangées par chapitre. On remplace par
`pages/` à plat + `paths/`. La navigation reste dérivée : l'écran « Guide » liste les parcours,
un parcours liste ses pages ; précédent / suivant suit le parcours d'où l'on vient. Le validateur
vérifie : chaque référence existe, chaque page est dans au moins un parcours **ou** est atteinte
par le doctor / le moteur / le glossaire (pas de page orpheline), aucun cycle de prérequis, `crops`
cohérent avec les blocs `variants`.

### 6.3 Le câblage avec l'app

C'est ce qui manque le plus au plan et ce qui vaut le plus :

| Depuis | Vers | Comment |
| --- | --- | --- |
| **Plant doctor** | pages de symptômes (10 « Lire les feuilles »), pages de diagnostic (10 « Carences », 11), pages d'action (« Regarde sous la feuille ») | les nœuds `observe` / `diagnosis` référencent des pages ; les questions différentielles de 10 *sont* les nœuds `question` |
| **Moteur** | une page par critère : `checkLight` → « PPFD », « Pas assez de lumière » ; `checkHeight` → « Taille pour limiter la hauteur » ; `checkSeason` → « Saison courte », « Quand semer ? » | chaque `check` porte `explainPage` ; le verdict expliqué lie « ⚠️ taille légère conseillée » à la page |
| **Questionnaire de setup** | « Mesurer le PPFD », « Lire une carte PPFD », tests du sol (bocal, boudin, trou d'eau), « Quel volume de pot ? » | chaque question du questionnaire a un `helpPage` |
| **Phases du plant** | stades de développement, « Que faire juste après la levée ? », « Endurcir un plant », « Hiverner un piment » | chaque `kind` de phase a des pages `whatNow` ; l'écran d'un plant propose « à lire maintenant » |
| **Saison** | « Premières gelées », « Prolonger la saison », « Récolter avant les gelées » | pages taguées par mois / événement climatique du setup |
| **Fiche variété** | conseils → pages (« Pince pour rester compact » → « Pincement ») ; espèce → page de l'espèce ; usages → pages de cuisine | `tips[].page`, `chili.species` → page |
| **Glossaire** | chaque terme | balisage `[[terme]]` dans les textes, résolu à l'affichage |

### 6.4 Les parcours de départ

Curatés : *Commencer* (niveau 1, l'enfant), *Comprendre ce que dit l'app* (notes, recommandations,
sources), *Faire ses graines*, *Superhots en sécurité*, *Cuisiner ses piments*, *Science et
histoire*. Contextuels, montrés selon les setups : *Étagère LED*, *Tente*, *Baie vitrée*, *Terreau*,
*Coco*, *Living soil*, *Hydroponie*, *Pleine terre en climat tempéré*, *Serre*, *Bonchi*.

## 7. Priorité de rédaction

≈ 600 pages est un plan, pas un lot. Ordre proposé, aligné sur les priorités MVP :

1. **Les pages que l'app appelle** : celles référencées par les `check` du moteur (≈ 10), par le
   questionnaire de setup (≈ 8), par les phases (≈ 10), plus le glossaire de départ (≈ 40 termes).
   Sans elles, le verdict expliqué et « ce qui manque pour affiner » pointent dans le vide.
2. **« Commencer »** en entier (≈ 25 pages, niveau 1, très illustrées) et les stades de
   développement.
3. **Le doctor** : symptômes des feuilles, carences majeures (N, P, K, Ca, Mg, Fe), arrosage,
   ravageurs courants et leur lutte (≈ 40).
4. Les parcours contextuels des setups **que le propriétaire possède** (étagère LED coco, baie
   vitrée, bac potager, pleine terre difficile) — on écrit ce qu'on peut vérifier.
5. Le reste, par demande et par saison.

Tout ce qui n'est pas écrit existe en `status: planned` dans les parcours, grisé ; on n'invente pas
de contenu pour remplir.

## 8. Décisions à prendre

1. **Adopter ce plan en 32 rubriques comme source** à la place du plan en 21 chapitres — je le
   recommande ; le fichier `guide-outline.md` est marqué obsolète.
2. **Pages à plat + parcours + collections** à la place de chapitres → sujets (section 6.1).
3. **Pages universelles écrites au neutre** (« Comment la plante utilise l'eau ») avec un bloc
   « pour le piment », pour les cultures à venir — ou tout au piment aujourd'hui et on réécrit
   plus tard.
4. **Les rubriques 12–17 (modes de culture) sont des parcours contextuels** montrés selon les setups,
   pas des chapitres fixes.
5. **Ajouter les traits `droughtTolerance`, `lateSeason`, `diseaseResistance` et la relation
   `lineage`** au schéma de variété.
6. **Les images de `sources/graphic_ideas`** sont les fiches déjà archivées dans
   `docs/design/reference/` ; `sources/` reste la boîte d'entrée du propriétaire (le markdown est
   versionné, les images non), `tmp/` (8,8 Go) est ignoré par git.
