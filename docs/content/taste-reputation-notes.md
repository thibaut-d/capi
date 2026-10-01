# Intérêt gustatif : une note dérivée des preuves, jamais saisie

Axe `TASTE_REPUTATION` — données dans [taste-reputation-evidence.json](taste-reputation-evidence.json),
scores dérivés dans [taste-scores.json](taste-scores.json) (généré), script
`scripts/build-taste-scores.mjs`. Décision du propriétaire du 2026-09-19 : le score `scores.taste`
de la fiche variété n'est plus écrit à la main ; il sort de ce pipeline, avec son grade et sa réserve.

## 1. Le problème et la réponse

Avant : `scores.taste` était un entier 1-5 avec un `label` et un `why` rédigés par l'agent qui
convertissait la fiche — c'est-à-dire, en pratique, l'impression laissée par les fiches brouillon
ChatGPT et les pages de semenciers. Rien ne garantissait qu'un « 4 » de l'Aji Mango valait un « 4 »
du Poblano, ni qu'un 5 ne soit pas une hallucination locale.

Après : le goût est traité comme les axes fenêtre, taille compacte et gel — **des observations
sourcées, typées et gradées, et un grade « état de la documentation »** — avec une différence de
fond : le goût n'est pas un événement observable, c'est une **réputation**. On ne note donc pas
un goût, on note *l'état des preuves qu'une variété a bon goût*, et le chiffre en est une
fonction déterministe.

**Définition (à afficher telle quelle sur la page « Comment sont calculées les notes ») :**
intérêt gustatif = *à quel point des sources indépendantes, qui ne vendent pas la graine, disent
que cette variété vaut d'être cultivée pour sa saveur.* Pas « sucré », pas « j'aime », pas la
force (axe `heat`), pas l'usage.

## 2. Les signaux

| Signal | Définition | Base | Indépendant ? |
| --- | --- | --- | --- |
| **O** officiel | description organoleptique d'un cahier des charges AOP / DOP / IGP / DO | 4 | oui |
| **S** sensoriel | panel entraîné ou étude publiée (INIA/UPCH 2016, Embrapa) | 4 | oui |
| **P** patrimonial | Arche du goût, institution, rôle établi dans une cuisine de référence rapporté par une encyclopédie | 4 | oui |
| **E** éditorial | site spécialisé indépendant avec profil décrit (Pepper Geek, PepperScale, Chili Pepper Madness) | 3 | oui |
| **G** cultivateur | personne identifiée, dégustation décrite (forum, blog, growlog) | 3 | oui |
| **V** vendeur | fiche semencier ; compte seulement avec des descripteurs précis, jamais un « délicieux » | 2 | **non** |
| **D** brouillon | fiche ChatGPT | — | ne compte jamais |

**Précis ou vague** (décision 2026-09-19 : *on garde toutes les sources, on réserve l'excellence à
celles qui décrivent*). Rien n'est refusé pour imprécision : une source qui dit seulement « délicieux »
entre telle quelle. Le script classe chaque observation — **précise** si elle nomme au moins un arôme
du vocabulaire (ou si c'est un cahier des charges / un panel), **vague** sinon. Le vague compte pour la
présence (grade, base du score) ; le +1 des trois éditeurs exige qu'au moins l'un d'eux soit précis ;
une fiche qui n'a que des avis vagues plafonne à 3. Les mots d'arôme hors vocabulaire sont gardés
dans `freeDescriptors` (jamais perdus, jamais comptés) ; `form` absent vaut `unspecified`.

`polarity` : `+` le goût est un motif de culture · `0` description sans jugement, ou autre matériel
sous le même nom (l'Arche du goût « malagueta » parle de l'ají malagueta péruvien) · `−` goût
ordinaire ou secondaire (« cultivée pour la couleur », « pour le piquant seulement »). Sans signal
négatif possible, tout finit à 4 ; c'est lui qui tient la distribution.

## 3. Vocabulaire d'arômes fermé

`taste.aromas.tags` n'accepte que l'énumération `aromaTag` de
[variety-card-structure.md](variety-card-structure.md) § 4.2 (le script la lit là, pas ailleurs).
Table de traduction depuis les sources :

| Source dit | Tag |
| --- | --- |
| fruity, frutal, afrutado, fruttato, fruité | `fruity` |
| citrus, citrusy, lemon, lime, cítrico, agrumes | `citrus` |
| tropical, passion fruit, mango, pineapple, papaya, maracuyá | `tropical` |
| floral, flowery, perfume | `floral` |
| sweet, dulce, doce, sucré, candy-like | `sweet` |
| smoky, grilled, roasted, grillé, ahumado | `smoky` |
| earthy, terreux | `earthy` |
| green, grassy, vegetal, hierba, herbaceous, pimiento (saveur de poivron, descripteur INIA) | `vegetal` |
| herbal, oregano, orégano | `herbal` |
| chocolate, cocoa, tobacco | `chocolate` |
| nutty, almond, noix | `nutty` |
| berry, fruits rouges, baies | `berry` |
| apple, manzana, pomme | `apple` |
| melon | `melon` |
| cucumber, concombre (rocotos) | `cucumber` |
| raisin, dried fruit, raisin sec | `raisin` |
| tomato, sun-dried tomato, tomate | `tomato` |
| cumin | `cumin` |
| hay, foin coupé | `hay` |
| cinnamon | `cinnamon` |

Un mot qui n'est dans aucune ligne ne devient pas un tag : on l'ajoute ici **et** dans l'énumération
(par ajout, jamais par renommage), dans le même commit. Pour la page expert, les familles
« fruité / floral / vert » correspondent à des familles chimiques distinctes (He et al. 2026,
chimiotypes norisoprénoïdes-sesquiterpènes, monoterpénoïdes-floral, aldéhydes C9-vert ; Wu et al.
2026 : *chinense* riche en terpènes, *frutescens* en esters, les notes vertes baissent et les
fruitées montent à maturité) — sources dans `sources/guide/varietes/sources.md` § Réputation gustative.

## 4. Dérivation (copie lisible des `rules` du JSON ; le script fait foi)

1. **Grade** = état de la documentation : **A** un signal O ou S · **B** ≥ 2 éditeurs indépendants
   positifs distincts · **C** un seul · **D** semenciers seuls · **E** rien.
2. **Score** = base du meilleur signal positif (O, S, P → 4 ; E, G → 3 ; V → 2), **+1** si ≥ 3
   éditeurs indépendants positifs distincts, **−1** par éditeur indépendant négatif, borné [1, 5],
   **plafond 3 si grade C ou D** (une source unique ne fait jamais un 4), **plafond 4 si grade ≠ A**
   (un 5 exige un cahier des charges ou un panel : trois sites qui disent « bon » ne font pas un
   « exceptionnel »), **pas de score si E** (« non noté » affiché — jamais un 3 par défaut) ; une
   variété **sans avis positif mais avec un avis négatif indépendant** est notée **1**.
2 bis. **Avis négatif isolé** (décision 2026-09-20) : un éditeur négatif ne retire un point que si les
   négatifs sont au moins la moitié des positifs ; sinon il reste dans la réserve. Cas fondateur :
   Espelette, un « schmeckt mir persönlich nicht » sur Hot-Pain face à l'AOP, Slow Food et Wikipédia.
3. **Label** fermé : 5 Exceptionnel · 4 Très bon · 3 Bon · 2 Correct · 1 Pour le piquant.
4. **Caveat** généré, obligatoire si grade ≤ B ou si un seul éditeur indépendant porte le score ;
   affiché avec le score, jamais séparément.
5. **`why`** assemblé (« 4 — Très bon · cahier des charges officiel (EUR-Lex) · patrimoine (Slow
   Food) »), jamais rédigé.
6. **Forme goûtée** (`form` sur l'observation : `fresh` cru mûr · `green` cueilli vert · `dried` ·
   `cooked` · `unspecified`) : si la majorité des avis positifs indépendants portent sur du séché ou
   du cuisiné, la réserve dit **« réputé séché, pas cru »** (Urfa, Aleppo, Espelette, Senise) ou
   « réputé cuisiné » (Piquillo, Poblano, Jimmy Nardello frit). Décision 2026-09-19 : un jardinier
   qui croque un Urfa frais doit savoir pourquoi il ne retrouve pas la note.
7. **Vert ou mûr** : même champ (`green`). Les notes vertes baissent et les fruitées montent à
   maturité (Wu et al. 2026) ; conseil générique de fiche : « pour le goût, cueillir mûr », sauf
   variétés réputées vertes (Padrón, jalapeño, Pot-a-Peño).
8. **Selon la forme** (`variant` sur l'observation : couleur, lignée, accession) : deux avis de
   polarité opposée, ou aux descripteurs sans recouvrement, sur des formes différentes → la réserve
   dit **« profil différent selon la forme (rouge / jaune) »**, jamais une moyenne. Cas fondateurs :
   ají limo (rouge végétal-herbacé pour le panel INIA, jaune citronné pour les vendeurs), Aji Mango
   (sélection instable : forme pêche « schlechter Geschmack », forme longue « mittel ausgeprägtes
   Aroma »).
8 bis. **Portée de la source** (`scope` : `cultivar` par défaut, `species`, `lineage`) : une page
   sur *C. pubescens* ou sur « le bird's eye » renseigne le rocoto Canario ou le Thai Hot, mais ne
   parle pas d'eux. Elle compte pour le grade et la base du score, jamais pour le +1 des trois
   éditeurs, qui exige des sources parlant de ce cultivar (décision 2026-09-19, après qu'un rocoto
   est monté à 5 sur deux sources d'espèce et un « sehr lecker »).
9. **Filiation** (`lineageFallbacks`) : une fiche sans observation peut afficher le score d'un
   proche parent, marqué `estimated: true`, label « Estimé — … », réserve « score hérité de X ».
   Décision 2026-09-19 : oui pour les rocotos (espèce homogène : Mini Red, Montúfar, Orange CAP 867,
   Turbo Pube, Manzano, de Seda, San Isidro… héritent de rocoto-canario), **non pour un « profil
   baccatum » global** (trop hétérogène). Un score hérité est plafonné à 4 (jamais « exceptionnel »
   par héritage). Le fallback disparaît dès que la fiche a une observation à elle.

Un 4 A (Espelette) et un 3 C (Bahamian Goat) ne se ressemblent plus : le grade s'affiche à côté
des pictos, petit, comme ⌂ B pour la fenêtre.

## 5. Ancres et anti-dérive

- **Ancres** (`anchors` du JSON) : variétés de référence dont le score attendu est fixé par
  décision datée. Le script **échoue** si une ancre bouge. Aujourd'hui : Aji Charapita 5, Espelette 5
  (relevée de 4 à 5 le 2026-09-19 quand la troisième source indépendante a été lue — le garde-fou a
  bien arrêté le build avant), Habanero Orange 4, Jimmy Nardello 4, Diavolicchio 3, Black Pearl 2 et NuMex Twilight 1 — les deux
  dernières proposées par l'agent et **confirmées par le propriétaire le 2026-09-19** (« on pourra
  toujours recalibrer à l'usage ») : Black Pearl 2 (PepperScale la trouve
  « pleasant », un article de catégorie la range parmi les ornementales « bred more for looks than
  taste » — la note personnelle du propriétaire « goût correct » n'est pas une source), NuMex
  Twilight 1 (« salty … bitter … not the most flavorful »).
- **Validateur** (dans le script, à reporter dans le schéma Zod) : refuse seulement ce qui rend
  l'observation invérifiable — pas d'`url`, pas de `quote` (≤ 400 caractères), pas de `verified: true`,
  pas de `reviewedOn`, pas de `rights`, source inconnue, `independent: true` sur un éditeur qui vend la
  graine. Il ne refuse **jamais** pour imprécision : tag inconnu → `freeDescriptors`, `form` absent →
  `unspecified`, jugement nu → observation « vague ». À terme : refuse `scores.taste` dans une fiche s'il diffère de `taste-scores.json`.
- **Vendeurs** : jamais indépendants, jamais un signal fort — même Fatalii, même Kokopelli. Un
  « délicieux » sans descripteur ne compte que comme présence (D).
- **Une observation par source lue**, jamais par extrait de moteur de recherche (`verified`).
- **Reprise** : quand une session lit une nouvelle source de goût, elle ajoute l'observation ici
  **et** l'entrée dans le `sources.md` de la variété ; le tableau ci-dessous est régénéré par
  `node scripts/build-taste-scores.mjs`.

## 6. Ce que ça donne sur les 29 fiches sourcées le 2026-09-19

Lecture : la colonne « Il manque » est la file de travail. Beaucoup de « 3 C » ne sont pas des
piments moyens, ce sont des piments dont une seule source indépendante a été lue ; c'est le sens
du plafond.

<!-- taste-scores:start -->

_Généré par `scripts/build-taste-scores.mjs` le 2026-10-01 — ne pas éditer._

| Fiche | Grade | Score | Label | Éditeurs indép. (précis / vagues) | Forme | Descripteurs | Réserve | Il manque |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 7-pot-bubblegum | C | 1 | Pour le piquant | 0 (0 / 0) (−1) | — | — | un seul avis indépendant, négatif (Chili-Pepper.de (forum)) | signal O ou S ; descripteurs aromatiques |
| 7-pot-yellow | C | 3 | Bon | 1 (1 / 0) | — | fruity, nutty, tropical | une seule source indépendante (PepperScale) ; pas de panel ni d'appellation | signal O ou S ; 3 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| aji-amarillo | A | 5 | Exceptionnel | 4 (4 / 0) | — | sweet, fruity, vegetal, tropical, smoky, raisin | — | — |
| aji-ayuyo | C | 3 | Bon | 1 (1 / 0) | — | sweet, vegetal, fruity | une seule source indépendante (Reddit r/HotPeppers) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| aji-cachucha | B | 4 | Très bon | 2 (1 / 1) | — | smoky | 2 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| aji-charapita | A | 5 | Exceptionnel | 5 (2 / 3) | — | apple, fruity, vegetal, citrus, floral | — | — |
| aji-cristal | C | 2 | Correct | 1 (0 / 1) (−1) | — | — | une seule source indépendante (Hot-Pain.de (forum)) ; pas de panel ni d'appellation ; avis négatif : Hot-Pain.de (forum) | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; descripteurs aromatiques ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| aji-delight | C | 2 | Correct | 1 (1 / 0) (−1) | — | sweet, fruity | une seule source indépendante (Hot-Pain.de (forum)) ; pas de panel ni d'appellation ; avis négatif : Hot-Pain.de (forum) | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| aji-dulce | C | 3 | Bon | 1 (1 / 0) | — | smoky | une seule source indépendante (Wikipédia) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| aji-fantasy-stripey | C | 2 | Correct | 1 (0 / 1) (−1) | — | — | une seule source indépendante (Chili-Pepper.de (forum)) ; pas de panel ni d'appellation ; avis négatif : Hot-Pain.de (forum) ; profil différent selon la forme (forme crème / blanche / forme blanche) | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; descripteurs aromatiques ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| aji-finlandia | C | 2 | Correct | 1 (1 / 0) (−1) | — | fruity | une seule source indépendante (Hot-Pain.de (forum)) ; pas de panel ni d'appellation ; avis négatif : Hot-Pain.de (forum) | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| aji-golden | C | 3 | Bon | 1 (0 / 1) | — | — | une seule source indépendante (Hot-Pain.de (forum)) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; descripteurs aromatiques ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| aji-jobito | C | 3 | Bon | 1 (1 / 0) | — | sweet, fruity | une seule source indépendante (Chili-Pepper.de (forum)) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| aji-largo | E | — | non noté | 0 (0 / 0) | — | sweet, vegetal | 1 source(s) lue(s), aucune ne juge le goût (descriptif seulement) : non noté | signal O ou S |
| aji-limo | A | 4 | Très bon | 2 (2 / 0) | — | citrus, vegetal, herbal, fruity | profil différent selon la forme (toutes couleurs / rouge (accession 20-ICA) / jaune) | 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| aji-mango | B | 2 | Correct | 2 (2 / 0) (−1) | — | sweet, fruity, tropical, citrus | 2 sources indépendantes concordantes, pas de panel ni d'appellation ; avis négatif : Hot-Pain.de (forum) ; profil différent selon la forme (forme pêche, courte / forme longue, plus piquante) | signal O ou S ; 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| aji-minas-gerais | C | 3 | Bon | 1 (0 / 1) | — | — | une seule source indépendante (Hot-Pain.de (forum)) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; descripteurs aromatiques ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| aji-norteno | C | 3 | Bon | 1 (1 / 0) | — | apple | une seule source indépendante (Hot-Pain.de (forum)) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| aji-omnicolor | C | 3 | Bon | 1 (1 / 0) | — | fruity | une seule source indépendante (Hot-Pain.de (forum)) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| aji-panca | B | 4 | Très bon | 2 (1 / 1) | — | fruity | 2 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| aji-pineapple | B | 3 | Bon | 2 (1 / 1) | — | fruity, floral | 2 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| aji-rico-f1 | C | 3 | Bon | 1 (0 / 1) | — | — | une seule source indépendante (All-America Selections (jury d'essais indépendants)) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; descripteurs aromatiques ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| aji-white-fantasy | C | 2 | Correct | 1 (1 / 0) (−1) | — | sweet, melon | une seule source indépendante (Reddit r/HotPeppers) ; pas de panel ni d'appellation ; avis négatif : Reddit r/HotPeppers | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| aleppo-halaby | B | 4 | Très bon | 2 (2 / 0) | dried | fruity, cumin, tomato | 2 sources indépendantes concordantes, pas de panel ni d'appellation ; réputé séché, pas cru | signal O ou S ; 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| anaheim | C | 3 | Bon | 1 (1 / 0) | cooked | sweet, smoky | une seule source indépendante (Wikipédia) ; pas de panel ni d'appellation ; réputé cuisiné, pas cru | signal O ou S ; 3 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| apache-f1 | C | 3 | Bon | 1 (0 / 1) | cooked | — | une seule source indépendante (Reddit r/HotPeppers) ; pas de panel ni d'appellation ; réputé cuisiné, pas cru | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; descripteurs aromatiques ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| bahamian-goat | B | 3 | Bon | 2 (1 / 1) | — | fruity, citrus, floral | 2 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| beaver-dam | B | 3 | Bon | 3 (0 / 3) | — | — | 3 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; descripteurs aromatiques ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| bhut-jolokia | B | 4 | Très bon | 2 (1 / 1) | — | sweet, fruity, smoky | 2 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| biquinho-yellow | C | 3 | Bon | 1 (0 / 1) | — | sweet | une seule source indépendante (Embrapa Hortaliças) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| bishops-crown | B | 2 | Correct | 2 (2 / 0) (−1) | — | sweet, apple, fruity, vegetal | 2 sources indépendantes concordantes, pas de panel ni d'appellation ; avis négatif : Reddit r/HotPeppers | signal O ou S ; 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| black-pearl | C | 2 | Correct | 1 (1 / 0) (−1) | — | sweet, citrus | une seule source indépendante (PepperScale) ; pas de panel ni d'appellation ; avis négatif : Illinois Country Living (L. A. Jackson, 2014) | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| bulgarian-carrot | B | 3 | Bon | 2 (0 / 2) | — | — | 2 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; descripteurs aromatiques ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| canoncito-new-mexico | E | — | non noté | 0 (0 / 0) | — | — | 1 source(s) lue(s), aucune ne juge le goût (descriptif seulement) : non noté | signal O ou S ; descripteurs aromatiques |
| carolina-reaper | C | 3 | Bon | 1 (1 / 0) | — | fruity, sweet | une seule source indépendante (Wikipédia) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| cascabel | C | 3 | Bon | 1 (1 / 0) | dried | nutty, smoky | une seule source indépendante (Wikipédia) ; pas de panel ni d'appellation ; réputé séché, pas cru | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| cayenne | B | 3 | Bon | 2 (0 / 2) | — | sweet | 2 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| cayennetta-f1 | C | 3 | Bon | 1 (0 / 1) | — | — | une seule source indépendante (All-America Selections (jury d'essais indépendants)) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; descripteurs aromatiques ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| cherry-bomb | C | 3 | Bon | 1 (1 / 0) | — | sweet | une seule source indépendante (PepperScale) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| chilaca | C | 3 | Bon | 1 (0 / 1) | dried | — | une seule source indépendante (Wikipédia) ; pas de panel ni d'appellation ; réputé séché, pas cru | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; descripteurs aromatiques ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| chilhuacle-negro | B | 3 | Bon | 2 (0 / 2) | dried | — | 2 sources indépendantes concordantes, pas de panel ni d'appellation ; réputé séché, pas cru | signal O ou S ; 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; descripteurs aromatiques ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| chiltepin | B | 4 | Très bon | 2 (1 / 1) | — | smoky | 2 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| corno-di-toro | B | 2 | Correct | 2 (1 / 1) (−1) | — | sweet, vegetal | 2 sources indépendantes concordantes, pas de panel ni d'appellation ; avis négatif : Hot-Pain.de (forum) ; profil différent selon la forme (Giallo / jaune et rouge) | signal O ou S ; 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| criolla-sella | C | 3 | Bon | 1 (0 / 1) | — | — | une seule source indépendante (Hot-Pain.de (forum)) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; descripteurs aromatiques ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| cumari-do-para | C | 3 | Bon | 1 (1 / 0) | — | sweet | une seule source indépendante (Reddit r/HotPeppers) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| datil | B | 4 | Très bon | 3 (2 / 1) | — | sweet, fruity, tropical | 3 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; un signal O ou S pour 5 |
| dedo-de-mocha | C | 3 | Bon | 1 (0 / 1) | — | — | une seule source indépendante (Hot-Pain.de (forum)) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; descripteurs aromatiques ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| diavolicchio-calabrese | B | 3 | Bon | 2 (2 / 0) | — | fruity, smoky | 2 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| dorset-naga | C | 3 | Bon | 1 (1 / 0) | — | sweet, floral, fruity | une seule source indépendante (PepperScale) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| espelette-gorria | A | 5 | Exceptionnel | 4 (3 / 1) (−1) | — | fruity, smoky, hay, sweet, berry | avis négatif : Hot-Pain.de (forum) | — |
| fatalii | B | 4 | Très bon | 3 (2 / 1) | — | fruity, citrus, sweet, earthy | 3 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; un signal O ou S pour 5 |
| fish-pepper | B | 3 | Bon | 2 (1 / 1) (−1) | — | fruity | 2 sources indépendantes concordantes, pas de panel ni d'appellation ; avis négatif : Reddit r/HotPeppers | signal O ou S ; 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| friggitello | C | 3 | Bon | 1 (0 / 1) | — | vegetal | une seule source indépendante (Reddit r/HotPeppers) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| gernika | C | 3 | Bon | 1 (0 / 1) | — | — | une seule source indépendante (Interempresas (Víctor Comas, 2012)) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; descripteurs aromatiques ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| guajillo | C | 3 | Bon | 1 (1 / 0) | dried | sweet, fruity | une seule source indépendante (Wikipédia) ; pas de panel ni d'appellation ; réputé séché, pas cru | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| guindilla-de-ibarra | C | 3 | Bon | 1 (0 / 1) | cooked | — | une seule source indépendante (Wikipédia) ; pas de panel ni d'appellation ; réputé cuisiné, pas cru | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; descripteurs aromatiques ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| habanada | B | 4 | Très bon | 4 (2 / 2) (−1) | — | floral, fruity, sweet, vegetal | 4 sources indépendantes concordantes, pas de panel ni d'appellation ; avis négatif : Reddit r/HotPeppers | signal O ou S ; un signal O ou S pour 5 |
| habanero-chocolate | B | 3 | Bon | 2 (2 / 0) | — | fruity, sweet, earthy, smoky | 2 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| habanero-mellow | D | 2 | Correct | 0 (0 / 0) | — | — | seuls des semenciers en parlent : à confirmer par une source qui ne vend pas la graine | signal O ou S ; 3 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; descripteurs aromatiques |
| habanero-orange | A | 5 | Exceptionnel | 5 (5 / 0) | — | floral, fruity, citrus, tropical, sweet, smoky | — | — |
| hungarian-hot-wax | C | 3 | Bon | 1 (1 / 0) | — | vegetal, sweet | une seule source indépendante (PepperScale) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| jalapeno | B | 4 | Très bon | 3 (1 / 2) | — | vegetal, sweet | 3 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; un signal O ou S pour 5 |
| jalapeno-pot-a-peno | C | 3 | Bon | 1 (1 / 0) | — | sweet | une seule source indépendante (All-America Selections (jury d'essais indépendants)) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| jimmy-nardello | B | 4 | Très bon | 5 (3 / 2) | — | sweet, fruity, smoky | 5 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; un signal O ou S pour 5 |
| kashmiri | B | 4 | Très bon | 2 (1 / 1) | dried | smoky | 2 sources indépendantes concordantes, pas de panel ni d'appellation ; réputé séché, pas cru | signal O ou S ; 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| lemon-drop-aji-limon | B | 4 | Très bon | 4 (3 / 1) (−1) | — | citrus, sweet, fruity | 4 sources indépendantes concordantes, pas de panel ni d'appellation ; avis négatif : Hot-Pain.de (forum) | signal O ou S ; un signal O ou S pour 5 |
| lesya | C | 3 | Bon | 1 (1 / 0) | — | sweet | une seule source indépendante (Pepper Geek) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| madame-jeanette | C | 3 | Bon | 1 (1 / 0) | — | fruity, tropical | une seule source indépendante (Wikipédia) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| malagueta | C | 3 | Bon | 1 (0 / 1) | cooked | — | une seule source indépendante (Wikipédia) ; pas de panel ni d'appellation ; réputé cuisiné, pas cru | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; descripteurs aromatiques ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| marconi | B | 4 | Très bon | 2 (2 / 0) | — | sweet | 2 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| mulato | C | 3 | Bon | 1 (1 / 0) | — | chocolate | une seule source indépendante (Chili-Pepper.de (forum)) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| naga-morich | C | 3 | Bon | 1 (1 / 0) | — | sweet, smoky | une seule source indépendante (Hot-Pain.de (forum)) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| numex-twilight | C | 1 | Pour le piquant | 0 (0 / 0) (−1) | — | sweet | un seul avis indépendant, négatif (Spicy Exchange) | signal O ou S |
| peperone-di-senise | C | 3 | Bon | 1 (1 / 0) | dried | sweet | une seule source indépendante (Wikipédia) ; pas de panel ni d'appellation ; réputé séché, pas cru | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| peppadew | B | 4 | Très bon | 2 (2 / 0) | cooked | sweet | 2 sources indépendantes concordantes, pas de panel ni d'appellation ; réputé cuisiné, pas cru | signal O ou S ; 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| pimiento-de-padron | A | 4 | Très bon | 2 (1 / 1) | — | sweet | — | 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| piquillo-de-lodosa | A | 4 | Très bon | 2 (2 / 0) | cooked | sweet, smoky | réputé cuisiné, pas cru | 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| piri-piri | C | 3 | Bon | 1 (0 / 1) | cooked | — | une seule source indépendante (Wikipédia) ; pas de panel ni d'appellation ; réputé cuisiné, pas cru | signal O ou S ; 3 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; descripteurs aromatiques ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| poblano-ancho | B | 4 | Très bon | 3 (2 / 1) | cooked | earthy, sweet, smoky | 3 sources indépendantes concordantes, pas de panel ni d'appellation ; réputé cuisiné, pas cru | signal O ou S ; un signal O ou S pour 5 |
| prairie-fire | C | 3 | Bon | 1 (0 / 1) | — | — | une seule source indépendante (Reddit r/HotPeppers) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; descripteurs aromatiques ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| quickfire | C | 3 | Bon | 1 (0 / 1) | — | — | une seule source indépendante (All-America Selections (jury d'essais indépendants)) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; descripteurs aromatiques ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| rocoto-canario | B | 3 | Bon | 2 (1 / 1) (−1) | — | cucumber, sweet, vegetal | 2 sources indépendantes concordantes, pas de panel ni d'appellation ; avis négatif : Hot-Pain.de (forum) | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| rocoto-cap-1492 *(estimé)* | B | 3 | Estimé — Bon | 2 (1 / 1) (−1) | — | cucumber, sweet, vegetal | 2 sources indépendantes concordantes, pas de panel ni d'appellation ; avis négatif : Hot-Pain.de (forum) ; aucune source propre à cette fiche, score hérité de rocoto-canario | une observation propre à cette fiche |
| rocoto-de-seda *(estimé)* | B | 3 | Estimé — Bon | 2 (1 / 1) (−1) | — | cucumber, sweet, vegetal | 2 sources indépendantes concordantes, pas de panel ni d'appellation ; avis négatif : Hot-Pain.de (forum) ; aucune source propre à cette fiche, score hérité de rocoto-canario | une observation propre à cette fiche |
| rocoto-m2 *(estimé)* | B | 3 | Estimé — Bon | 2 (1 / 1) (−1) | — | cucumber, sweet, vegetal | 2 sources indépendantes concordantes, pas de panel ni d'appellation ; avis négatif : Hot-Pain.de (forum) ; aucune source propre à cette fiche, score hérité de rocoto-canario | une observation propre à cette fiche |
| rocoto-manzano *(estimé)* | B | 3 | Estimé — Bon | 2 (1 / 1) (−1) | — | cucumber, sweet, vegetal | 2 sources indépendantes concordantes, pas de panel ni d'appellation ; avis négatif : Hot-Pain.de (forum) ; aucune source propre à cette fiche, score hérité de rocoto-canario | une observation propre à cette fiche |
| rocoto-mini-red | C | 1 | Pour le piquant | 0 (0 / 0) (−1) | — | — | un seul avis indépendant, négatif (Chili-Pepper.de (forum)) | signal O ou S ; descripteurs aromatiques |
| rocoto-montufar *(estimé)* | B | 3 | Estimé — Bon | 2 (1 / 1) (−1) | — | cucumber, sweet, vegetal | 2 sources indépendantes concordantes, pas de panel ni d'appellation ; avis négatif : Hot-Pain.de (forum) ; aucune source propre à cette fiche, score hérité de rocoto-canario | une observation propre à cette fiche |
| rocoto-orange-cap-867 *(estimé)* | B | 3 | Estimé — Bon | 2 (1 / 1) (−1) | — | cucumber, sweet, vegetal | 2 sources indépendantes concordantes, pas de panel ni d'appellation ; avis négatif : Hot-Pain.de (forum) ; aucune source propre à cette fiche, score hérité de rocoto-canario | une observation propre à cette fiche |
| rocoto-peru *(estimé)* | B | 3 | Estimé — Bon | 2 (1 / 1) (−1) | — | cucumber, sweet, vegetal | 2 sources indépendantes concordantes, pas de panel ni d'appellation ; avis négatif : Hot-Pain.de (forum) ; aucune source propre à cette fiche, score hérité de rocoto-canario | une observation propre à cette fiche |
| rocoto-san-isidro *(estimé)* | B | 3 | Estimé — Bon | 2 (1 / 1) (−1) | — | cucumber, sweet, vegetal | 2 sources indépendantes concordantes, pas de panel ni d'appellation ; avis négatif : Hot-Pain.de (forum) ; aucune source propre à cette fiche, score hérité de rocoto-canario | une observation propre à cette fiche |
| rocoto-turbo-pube *(estimé)* | B | 3 | Estimé — Bon | 2 (1 / 1) (−1) | — | cucumber, sweet, vegetal | 2 sources indépendantes concordantes, pas de panel ni d'appellation ; avis négatif : Hot-Pain.de (forum) ; aucune source propre à cette fiche, score hérité de rocoto-canario | une observation propre à cette fiche |
| rocoto-vasco-strain *(estimé)* | B | 3 | Estimé — Bon | 2 (1 / 1) (−1) | — | cucumber, sweet, vegetal | 2 sources indépendantes concordantes, pas de panel ni d'appellation ; avis négatif : Hot-Pain.de (forum) ; aucune source propre à cette fiche, score hérité de rocoto-canario | une observation propre à cette fiche |
| santa-fe-grande | C | 3 | Bon | 1 (0 / 1) | — | — | une seule source indépendante (Hot-Pain.de (forum)) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; descripteurs aromatiques ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| scotch-bonnet | B | 4 | Très bon | 4 (3 / 1) | — | sweet, fruity, citrus, smoky, tropical, tomato, apple, berry | 4 sources indépendantes concordantes, pas de panel ni d'appellation ; profil différent selon la forme (type (jaune-orange à rouge) / Safi (rouge) / jaune) | signal O ou S ; un signal O ou S pour 5 |
| serrano | B | 3 | Bon | 2 (0 / 2) | — | — | 2 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; descripteurs aromatiques ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| shishito | B | 3 | Bon | 2 (1 / 1) | — | sweet, smoky, vegetal, citrus | 2 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| starfish | C | 3 | Bon | 1 (1 / 0) | — | apple | une seule source indépendante (Hot-Pain.de (forum)) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| sugar-rush-peach | B | 4 | Très bon | 3 (3 / 0) | — | sweet, fruity, vegetal, tropical | 3 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; un signal O ou S pour 5 |
| sugar-rush-stripey | C | 3 | Bon | 1 (0 / 1) | — | — | une seule source indépendante (Hot-Pain.de (forum)) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; descripteurs aromatiques ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| sweet-banana | C | 3 | Bon | 1 (0 / 1) | — | — | une seule source indépendante (Wikipédia) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; descripteurs aromatiques ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| tabasco | B | 4 | Très bon | 2 (1 / 1) | — | sweet, smoky, fruity | 2 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| thai-hot | B | 4 | Très bon | 2 (2 / 0) | — | fruity, earthy | 2 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; 3 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| trepadeira-werner | C | 2 | Correct | 1 (0 / 1) (−1) | — | — | une seule source indépendante (Hot-Pain.de (forum)) ; pas de panel ni d'appellation ; avis négatif : Hot-Pain.de (forum) | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 ; descripteurs aromatiques ; un avis précis (arômes nommés) : les avis vagues plafonnent à 3 |
| trinidad-moruga-scorpion | C | 3 | Bon | 1 (1 / 0) | — | fruity, sweet | une seule source indépendante (Wikipédia) ; pas de panel ni d'appellation | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| trinidad-perfume | B | 3 | Bon | 2 (2 / 0) | — | citrus, smoky, tropical, melon, fruity | 2 sources indépendantes concordantes, pas de panel ni d'appellation | signal O ou S ; 1 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |
| urfa-biber | C | 3 | Bon | 1 (1 / 0) | dried | smoky, raisin, chocolate, sweet | une seule source indépendante (Wikipédia) ; pas de panel ni d'appellation ; réputé séché, pas cru | signal O ou S ; 2 éditeur(s) indépendant(s) de plus (sur ce cultivar) pour +1 |

<!-- taste-scores:end -->

## 7. Ce que les radars INIA disent (lus en image le 2026-09-19, pages 93, 107, 121, 123, 129, 131)

Échelle 0-10, panel QDA de 12 juges ; on retient comme descripteur tout axe ≥ 5, et l'observation
n'est **positive** que si un axe atteint 6 — un profil plat (ayuyo, largo, panca, rocotos : tout ≤ 5)
est neutre : mesuré, mais sans dominante à annoncer.

| Accession | Dominantes (≈) | Tags | À retenir |
| --- | --- | --- | --- |
| Ají amarillo 17-ICA | dulce 7, frutal 6, pimiento 5 ; manzana/hierba 4,5 | sweet, fruity, vegetal | 800 SHU frais : le « fruité doux » du Pérou est d'abord sucré |
| Ají limo rojo 20-ICA | pimiento 6, hierba 6 ; orégano/tomate 4,5 ; **cítrico 2,5** | vegetal, herbal | le panel **ne retrouve pas** l'agrume que les vendeurs annoncent (Fatalii « intense citrusy » sur la forme jaune) — la fiche doit dire « selon la forme » |
| Charapita amarillo 26-Pucallpa | manzana 7, frutal 5, hierba 5, cítrico 4,5 ; dulce 1,5 | apple, fruity, vegetal, citrus | pomme verte plus qu'agrume ; charapita rojo (p. 123) plus plat |
| Rocoto amarillo 45-Villa Rica | dulce 5, pimiento 5 ; frutal/hierba/manzana 4 | sweet, vegetal | le « concombre » de Wikipédia n'est pas un descripteur du panel ; profil plat → neutre |
| Ají escabeche 193-PER (Huaral) | dulce 5 ; pimiento/frutal/hierba/tomate 4,5 | sweet | seconde accession d'ají amarillo, même verdict : sucré d'abord |
| Ají ayuyo 97-PER (Huaral, *chinense*) | dulce 5, hierba 5 ; le reste 4-4,5 | sweet, vegetal | plat → neutre |
| Ají largo 206-PER (Huaral, *baccatum*) | dulce 5, pimiento 5 ; frutal/manzana 4,5 | sweet, vegetal | plat → neutre |
| Ají panca (Huaral frais, Ica frais et séché) | frais : tout ≤ 4,5, dulce 2 ; séché : dulce 4, frutal 4 | — | le fumé/raisin du panca n'est pas un axe du panel → neutre |

## 8. Décisions du propriétaire hors périmètre (2026-09-19)

- **Note personnelle de l'utilisateur** (« le catalogue dit 4, toi tu as mis 2 ») : hors MVP — pas
  de communauté pour la faire vivre. À reprendre quand il y aura des utilisateurs.
- **Force (`heat`)** : pas de pipeline de preuves séparé — la fourchette SHU affichée à côté du score
  répond à la question ; le score de force est une tranche de `chili.scovilleShu` (dérivé, trivial).
  La différence mesuré / annoncé (charapita 5 100 mesuré contre 50 000 annoncé) se dit dans les
  détails, pas dans la note.

## 9. Texte de la page « Comment sont calculées les notes des variétés ? »

Rédigé le 2026-09-19 pour être publié tel quel dès qu'un écran existe (transparence : décision du
propriétaire). Deux niveaux, comme toutes les pages.

### Version courte (niveau 1, l'enfant)

**La note de goût dit combien de gens sérieux ont goûté ce piment et l'ont aimé. Pas si toi tu
l'aimeras.**

- On ne note pas nous-mêmes. On cherche des gens qui ont goûté et qui ne vendent pas les graines :
  un jury officiel, une appellation (AOP), une encyclopédie, un site spécialisé, un jardinier qui
  raconte.
- Chaque source lue compte une fois. Plus il y en a, plus la note peut monter. Une seule source ne
  fait jamais plus de 3 étoiles. Les 5 étoiles demandent un jury ou une appellation.
- Les vendeurs de graines ne comptent pas : ils disent toujours « délicieux ».
- Si personne de sérieux n'a rien écrit, on affiche **« non noté »**, pas un 3 pour faire joli.
- La petite lettre à côté (A, B, C…) dit à quel point on est sûr. **A** = très sûr. **C** = une
  seule source. Un « 3 C » n'est pas un piment moyen : c'est un piment dont une seule personne a
  parlé.
- Exemples : Piment d'Espelette **5 A** (appellation + Slow Food + encyclopédie). Bahamian Goat
  **3 C** (un seul site sérieux l'a goûté, il l'adore). Aji Mango **2 C** (un jardinier adore, un
  autre dit « mauvais goût », et la variété n'est pas stable).

### Version détaillée (niveau 2-3)

**Ce que la note mesure.** L'*intérêt gustatif* : à quel point des sources indépendantes, qui ne
vendent pas la graine, disent que cette variété vaut d'être cultivée pour sa saveur. Pas la force
(elle a son propre score et sa fourchette Scoville), pas l'usage, pas un goût personnel.

**Les sources et leur poids.** Cahier des charges officiel (AOP, DOP, IGP, dénomination d'origine)
et panel de dégustation entraîné : les plus solides. Patrimoine (Arche du goût Slow Food),
institution, rôle établi dans une cuisine de référence : solides. Site spécialisé indépendant,
cultivateur identifié qui décrit sa dégustation : comptent, un cran en dessous. Fiche de semencier :
ne compte que si elle donne des arômes précis, et jamais comme source indépendante. Fiches générées
par une IA : jamais.

**Le calcul, public et reproductible.** Chaque source lue devient une observation (URL, citation
exacte, type, arômes dans un vocabulaire fermé de vingt mots). Un script en dérive : le **grade**
(A : appellation ou panel ; B : deux sources indépendantes ; C : une seule ; D : vendeurs seuls ;
E : rien) ; le **score** (base selon la meilleure source, +1 à partir de trois sources
indépendantes concordantes, −1 par avis négatif indépendant, plafond 3 avec une seule source,
plafond 4 sans appellation ni panel, « non noté » sans source) ; la **réserve** (« une seule source »,
« réputé séché, pas cru », « profil différent selon la forme »). Le libellé (Exceptionnel, Très
bon, Bon, Correct, Pour le piquant) et la justification sont assemblés, jamais rédigés.

**Ce que ça ne dit pas.** Une note basse avec un grade C ou D ne veut pas dire « mauvais » : elle
veut dire « pas encore documenté ». Certaines variétés sont réputées pour leur forme séchée ou
cuisinée (Urfa, Aleppo, Espelette, Piquillo) : la réserve le dit, et le fruit cru peut décevoir.
Quand une variété existe en plusieurs formes qui ne goûtent pas pareil (ají limo rouge et jaune), la
fiche le dit plutôt que de faire une moyenne. Une fiche sans source peut afficher le score d'un
proche parent, étiqueté « estimé » (les rocotos).

**Où vérifier.** Toutes les observations, leurs URL et le script sont dans le dépôt du projet
(`taste-reputation-evidence.json`, `build-taste-scores.mjs`). Chaque fiche montre ses sources.

## 10. Ouvert

- Premiers signaux négatifs lus (Black Pearl, NuMex Twilight) ; à étendre : Thai Hot, Cayenne
  « standard », autres ornementales NMSU — la distribution est encore mince en bas.
- Les rocotos sont rattachés provisoirement à `rocoto-canario` (observations d'espèce) ; à
  dupliquer quand les fiches pubescens existent.
- Forums (reddit bloqué, thehotpepper inaccessible) : le signal G est presque vide ; Hot-Pain.de et
  les growlogs déjà cités pour la fenêtre sont la piste.
