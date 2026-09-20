# Structure d'une fiche variété

Référence pour le schéma Zod (`src/content/schemas/variety.ts`), pour l'écran de fiche et pour
quiconque rédige une variété. Version 2, établie le 2026-09-17 à partir de la
[vision produit](../product/vision.md) (§4 à §7), des deux prompts du propriétaire
([recherche](prompts/variety-research.md), [fiche visuelle](prompts/variety-visual-card.md)) et des
fiches de référence dans [docs/design/reference/](../design/reference/) ; **version 3 le
2026-09-19** (périmètre du catalogue, trois niveaux, bloc `market`). Peut évoluer ; le schéma
Zod est la version exécutable et les deux se mettent à jour dans le même commit.

**Ce qui a changé entre la v1 (matin du 2026-09-17) et la v2** : le bloc « modes de culture »
(été court, baie vitrée, taillé court, LED) est retiré. La vision impose des **critères universels**
— on ne stocke pas « adapté à 30 cm » mais la hauteur, la tolérance à la taille, le besoin
lumineux… — et c'est le moteur qui produit le verdict pour *chaque setup de l'utilisateur*. La
section « Modes de culture » du prompt de recherche reste utile comme *source* : l'agent qui
convertit en JSON en déduit les traits, sans recopier les verdicts.

**Ajout du 2026-09-19 (v2.1)** : un bloc optionnel `evidence` (§ 4.5) porte des **preuves
observées** par scénario — premier scénario : `windowProduction`, la production de fruits derrière
une fenêtre sans LED ([window-production-notes.md](window-production-notes.md)) ; deuxième scénario
(v2.2, même jour) : `compactPruning`, la tenue à ≈ 30 cm par la taille avec production
([compact-pruning-notes.md](compact-pruning-notes.md)). Ce n'est ni un
score ni un verdict : le moteur reste seul à juger, mais il peut s'appuyer sur une preuve directe
quand elle existe, et l'écran dit alors « observé » plutôt que « estimé ».

**Révision v3 (2026-09-19, décisions du propriétaire)** : le catalogue vise **toutes les variétés
du commerce des graines** et une réponse honnête à n'importe quelle recherche (§ 0) ; une fiche
existe en **trois niveaux** — carte, fiche longue, détails repliés (§ 1) ; un bloc **`market`**
dit qui produit la variété, si elle est stabilisée et si c'est une variété propre d'un semencier
(§ 4, § 4.6) ; la règle de regroupement des variétés proches est écrite (§ 0.3). Les deux chantiers
qui en découlent sont dans [TODO.md](../../TODO.md).

**Révision v3.1 (2026-09-19, décision du propriétaire)** : le score **`scores.taste` n'est plus
saisi, il est dérivé** — axe `TASTE_REPUTATION`, observations sourcées et typées dans
[taste-reputation-evidence.json](taste-reputation-evidence.json), règle de calcul et vocabulaire
dans [taste-reputation-notes.md](taste-reputation-notes.md), scores générés dans
[taste-scores.json](taste-scores.json) par `scripts/build-taste-scores.mjs` ; le bloc
`evidence.tasteReputation` (§ 4.5) porte le grade et la réserve ; `label` et `why` du score sont
assemblés, jamais rédigés (§ 3.1). Le même traitement est la cible des autres scores.

## 0. Périmètre du catalogue et regroupement

### 0.1 Ce que le catalogue couvre

Le catalogue liste **toutes les variétés existantes dans le commerce des graines** — semenciers-
producteurs et grands revendeurs d'Europe et du Royaume-Uni d'abord (recensés dans
`sources/guide/varietes/sources.md`, meilleures ventes dans [seed-bestsellers.json](seed-bestsellers.json)),
puis d'Amérique du Nord et d'Australie. Le but : qu'un utilisateur puisse chercher **n'importe quel
piment** et obtenir une réponse honnête — la fiche, ou « nous ne la connaissons pas », ou « c'est
un autre nom de X », jamais une fiche inventée.

On **exclut seulement** les piments obscurs impossibles à obtenir (aucun vendeur, disponibilité
épisodique sur un forum) et les lignées créées et maintenues par des particuliers sans passer par
un semencier. Une variété instable ou en cours de sélection (F3, F4…) vendue par un semencier est
**dans** le catalogue, avec sa stabilité dite noir sur blanc. Les exclus connus ont une **fiche
minimale « information seulement »** (`excluded.json` + fiche sans notes ni fournisseurs, comme
Pepper X) pour que la recherche réponde « connue, introuvable dans le commerce ». Les **hybrides
F1** sont des fiches complètes avec `stability = f1` et un « F1 » visible sur la carte. Une variété
vendue **seulement en plants** compte comme disponible (`suppliers[].plantsOnly = true`).

### 0.2 Courant ou spécialité

Chaque fiche dit **qui produit la variété** (`market.suppliers`, rôle de chacun : obtenteur,
producteur, revendeur) et le catalogue en dérive un niveau :

- **courante** : vendue par au moins trois semenciers indépendants, ou dans les meilleures ventes
  d'au moins deux producteurs ;
- **spécialité** : vendue par un ou deux semenciers, souvent son obtenteur ;
- **rare** : une seule source, disponibilité irrégulière.

Comptent dans le seuil (décision du 2026-09-19) : les **producteurs** (`role = producer` ou
`breeder`) et les **revendeurs à catalogue propre** (`role = reseller`, semencier référencé dans
`content/suppliers.json` avec `type = reseller`) ; **pas les places de marché** (eBay, Allegro,
Etsy, Amazon), qui ne sont jamais des fournisseurs. Un même groupe sous deux enseignes compte une
fois (`suppliers.json` porte un `groupId`).

**Créée par ≠ disponible seulement chez.** Les semenciers reprennent les variétés des autres quand
elles marchent (Sugar Rush Peach, Aji Charapita, Peppapeach). `market.proprietary` dit seulement
qu'un semencier l'a sélectionnée et nommée ; la liste des fournisseurs dit où on la trouve. Le
niveau n'est jamais écrit à la main : il est calculé à partir des fournisseurs et des ventes.

### 0.3 Regrouper les variétés vraiment proches

**Une fiche par lignée.** Les formes qui ne diffèrent que par un détail — couleur du fruit, couleur
de la fleur, taille légèrement différente, nom commercial d'un autre vendeur — sont des **formes**
(`forms[]`) de la même fiche, listées dans la fiche longue (« existe aussi en jaune, rouge, orange »)
et indexées pour la recherche. Une **fiche séparée** n'est justifiée que si la forme apporte
vraiment quelque chose : un trait, un aspect, une histoire, un usage.

- Oui : **Black Pearl** et **Psychedelic Black Pearl** (Tummelsta) — le feuillage panaché change la
  plante et sa culture.
- Non : deux lignées de *C. flexuosum* tenues par un passionné, différentes par la couleur des
  fleurs — une fiche, deux formes.
- Les couleurs d'Aji Fantasy, de Sugar Rush ou de Carolina Reaper : une fiche par lignée avec ses
  formes ; Sugar Rush Peach et Aji Fantasy Stripey gardent leur fiche (histoire et goût propres).

`lineage` (§ 4.1) reste le lien entre fiches de la même famille quand deux fiches se justifient ;
`forms[]` absorbe tout le reste. Le validateur exige un `parent` par famille et refuse une fiche
`variant` sans `differs` renseigné.

### 0.4 Un seul identifiant par fiche (décision du 2026-09-20)

L'identifiant d'une fiche est le **slug de son dossier** `sources/guide/varietes/<slug>/`, enregistré
dans [variety-ids.json](variety-ids.json) avec son nom d'affichage et ses **alias** (les écritures
rencontrées ailleurs : `orange-habanero` → `habanero-orange`, `apache` → `apache-f1`,
`aji-limon` → `lemon-drop-aji-limon`). Les moteurs d'axes canonicalisent les alias à la lecture ;
`scripts/check-variety-ids.mjs` refuse un identifiant inconnu dans un fichier de preuves ou de scores et
signale les doublons probables ; `--sync` enregistre les dossiers nouveaux. Demain, `content/varieties/<id>.json`
porte le même identifiant, et `aliases[]` de la fiche (§ 3) reprend ceux du référentiel.

## 1. Trois niveaux dans une même fiche

| Niveau | Contenu | Où on le voit |
| --- | --- | --- |
| **Carte** (« carte Pokémon ») | photo, nom, espèce, **goût sur 5**, **force sur 5** (le SHU reste dans les détails, pour le lecteur averti), arômes en pictos, **hauteur**, **jours avant les premiers fruits**, une ou deux particularités, niveau courant/spécialité | listes, résultats de recherche, comparatifs, recommandations, « Mes graines » |
| **Fiche longue** (webtoon) | les sections 1 à 9 du § 3, empilées sur une seule colonne, lisibles au pouce sur mobile : scores, plante, fruits, goût, culture et verdicts, forces/faiblesses, conseils | l'écran de la variété |
| **Détails** (repliés) | derrière un bouton par section : justification de chaque score, valeurs précises (PPFD, températures, Scoville), provenance documenté/estimé, **semenciers trouvés et leur rôle, stabilité, formes, alias**, sources | jamais dans le flux principal |

Principe de la vision : *simple au premier regard, détaillé à la demande.* La carte est dérivée de
la fiche (jamais un second fichier) ; la fiche longue est obligatoire et complète ; les détails sont
facultatifs champ par champ, avec un avertissement du validateur pour un score sans justification.
Un même contenu n'est jamais saisi deux fois : `card` n'existe pas dans le JSON, c'est une
projection (`name`, `images.hero`, `scores.taste`, `scores.heat`, `taste.aromas.tags`,
`plant.heightCm`, `traits.maturationDays`, `highlights`, `market.tier`). Le score de force est
la lecture normalisée du SHU (échelle définie dans `crops/chili.json`, la même pour toutes les
fiches) ; `chili.scovilleShu` n'apparaît que dans les détails.

## 2. Lisibilité d'abord

Règles de la [charte](prompts/visual-charter.md), qui s'imposent au design system : une seule
colonne ; jamais deux sections importantes côte à côte ; une grande carte par information ; textes
surdimensionnés, sans-serif épaisse ; **PICTO + MOT-CLÉ + VALEUR** ; 3 à 5 informations par section ;
jamais un bloc de 3 lignes ; quand c'est trop dense, on enlève et on allonge. Jamais infantilisant.

## 3. Les sections, dans l'ordre d'affichage

| # | Section | Contenu visuel | Bornes |
| --- | --- | --- | --- |
| 1 | **Photo** | grande photo héros, badge optionnel, annotation manuscrite optionnelle | 1 image |
| 2 | **Nom + phrase courte** | nom en très grand, espèce en petit, une accroche | 1 accroche |
| 3 | **Gros scores** | goût, force, précocité, facilité, productivité, petit pot — icône, libellé, 5 pictos, score, microphrase | 6 lignes, aucune explication |
| 4 | **La plante** | photo ou illustration de la plante entière ; hauteur, largeur, port en PICTO + VALEUR | 1 image + 3 lignes |
| 5 | **Les fruits** | photo des fruits (coupe si utile) ; couleur, taille, forme | 1 image + 3 lignes |
| 6 | **Goût et arômes** | profil aromatique en pictos, sensation, usages | 3 à 4 lignes |
| 7 | **Culture** | traits universels en PICTO + VALEUR : lumière, froid, chaleur, saison courte, pot recommandé, maturation, taille acceptée ; **si l'utilisateur a des setups, le verdict du moteur par setup** (« Étagère LED : très adaptée ✅✅⚠️ ») | 5 à 7 lignes + verdicts |
| 8 | **Points forts / faiblesses** | carte verte puis carte rouge, l'une sous l'autre | 3 à 5 chacune |
| 9 | **Conseils** | 3 à 5 conseils de culture en microphrases à picto | 3 à 5 |
| 10 | **Détails et sources** | identité complète, reproduction, Scoville précis, températures, justifications, provenance, **semenciers, stabilité, formes et alias**, sources | replié, un bouton par bloc |

### 3.1 D'où vient un score (règle générale, appliquée au goût d'abord)

Un score n'est jamais l'avis de l'agent qui remplit la fiche. Il est **dérivé** d'un fichier de
preuves par un script, avec un **grade** (état de la documentation, A-E) et une **réserve**
(`caveat`) affichés à côté des pictos. Premier axe traité, décision du 2026-09-19 : **le goût**.

- **Définition** : intérêt gustatif = à quel point des sources indépendantes, qui ne vendent pas la
  graine, disent que la variété vaut d'être cultivée pour sa saveur. Pas la force, pas l'usage, pas
  un goût personnel.
- **Entrée** : une observation par source lue — signal typé (O officiel, S sensoriel, P patrimonial,
  E éditorial, G cultivateur, V vendeur ; les brouillons D ne comptent jamais), polarité, citation
  courte, descripteurs pris dans `aromaTag` — dans
  [taste-reputation-evidence.json](taste-reputation-evidence.json).
- **Sortie** : `scores.taste.score`, `label` (liste fermée : Exceptionnel, Très bon, Bon, Correct,
  Pour le piquant), `why` assemblé, `evidence.tasteReputation` (§ 4.5) — tout vient de
  [taste-scores.json](taste-scores.json) ; le validateur refusera une fiche dont le score diffère.
- **Calcul** : grade A si un signal O ou S, B si deux éditeurs indépendants, C si un seul, D si
  vendeurs seuls, E sinon ; base 4 (O, S, P), 3 (E, G), 2 (V) ; +1 à partir de trois éditeurs
  indépendants ; −1 par avis négatif indépendant ; plafond 3 si C ou D ; plafond 4 si le grade
  n'est pas A (un 5 exige un cahier des charges ou un panel) ; avis négatif seul → 1 ; **pas de
  score si E**, l'écran dit « non noté » — jamais un 3 par défaut. Détail dans
  [taste-reputation-notes.md](taste-reputation-notes.md) § 4.
- **Ancres** : quelques variétés de référence ont un score attendu fixé par décision datée ; le
  script échoue si une ancre bouge.
- **Précis ou vague** (décision 2026-09-19) : toute source lue entre, même un « délicieux » nu ;
  le script la classe précise (arôme nommé, cahier des charges, panel) ou vague. Le vague compte
  pour la présence, pas pour l'excellence : le +1 exige un avis précis, que du vague plafonne à 3.
- **Forme et variante** (décisions 2026-09-19) : chaque observation dit ce qui a été goûté
  (`form` : cru mûr, vert, séché, cuisiné) et, si la source le dit, quelle forme cultivée
  (`variant`). La réserve affiche « réputé séché, pas cru » quand la réputation vient du produit
  transformé, et « profil différent selon la forme » quand deux formes divergent — jamais une
  moyenne.
- **Portée** : une source d'espèce ou de lignée (`scope`) compte pour le grade, jamais pour le +1,
  réservé aux sources qui parlent du cultivar.
- **Filiation** : une fiche sans observation peut afficher le score d'un proche parent (plafonné à 4), marqué
  `estimated: true` et « estimé d'après X » (`lineageFallbacks`) — oui pour les rocotos, non pour
  un profil d'espèce hétérogène (baccatum). Disparaît dès qu'une observation propre existe.
- **Force (`heat`)** : pas de fichier de preuves — le score est une tranche de `chili.scovilleShu`
  et la fourchette SHU s'affiche à côté ; mesuré vs annoncé se dit dans les détails.
- **Note personnelle** de l'utilisateur, séparée de la note catalogue : hors MVP.
- **Précocité** (`scores.earliness`, 2026-09-19) : même mécanique, deuxième axe — définition
  « jours entre la plantation et le premier fruit mûr », chaque source garde son chiffre et sa base
  (semis / plantation, vert / mûr), conversions fixes et marquées (−60 j semis→plantation, +20 j
  vert→mûr), médiane des sources indépendantes sinon des vendeurs (« annoncé », grade D), bandes
  ≤ 65 / 80 / 95 / 110 j → 5 … 1 ; chiffres douteux gardés au dossier mais écartés ; données dans
  [earliness-evidence.json](earliness-evidence.json), règle dans [earliness-notes.md](earliness-notes.md),
  bloc `evidence.earliness` (`grade`, `days`, `spread`, `vendorOnly`, `observations`, `caveat`).
  `traits.maturationDays` reste le chiffre affiché ; il est désormais rempli depuis `days` du
  fichier généré, base `transplant`.
- **Taillé court** (`scores.pruning`, septième axe, 2026-09-19) : barème de
  [variety-data-design.md § 7](variety-data-design.md) exécuté par `scripts/build-pruning-scores.mjs`
  sur les observations de [compact-pruning-evidence.json](compact-pruning-evidence.json) rattachées
  aux fiches par [pruning-evidence.json](pruning-evidence.json) ; 5 exige une observation B (plant
  tenu ≤ 35 cm par la taille, fruits sur la repousse), « tient bas sans taille » donne 4, une hauteur
  par le pot ne compte pas, sans observation la note vient de l'espèce et de la taille du fruit et
  s'affiche avec **~** ([pruning-notes.md](pruning-notes.md)).
- **Petit pot** (`scores.smallContainer`, quatrième axe, 2026-09-19) : le plus petit pot avec fruits
  mûrs observé chez un cultivateur (≤ 2 L → 5, ≤ 5 → 4, ≤ 10 → 3, ≤ 20 → 2, sinon 1) ; observations
  reprises des axes fenêtre et taille compacte, fruits sans maturité dite ≤ 3, recommandations ≤ 3
  « annoncé », sans observation estimation d'espèce avec **~** ([small-container-notes.md](small-container-notes.md),
  `scripts/build-small-container-scores.mjs`). `traits.potMinL` reste le chiffre affiché, rempli depuis `potL`.
- **Productivité** (`scores.productivity`, 2026-09-19, définition d'agent à valider) : fruits par plant
  sur une saison, jugés selon la classe de taille du fruit (petits ≥ 100 / moyens ≥ 40 / gros ≥ 15 → 5…),
  médiane des comptages indépendants (INIA, growlogs de l'axe fenêtre), vendeurs « annoncé » ≤ 4,
  tendances sans chiffre 4 / 2 ; contexte (plein champ, pot) gardé en réserve, jamais converti
  ([productivity-notes.md](productivity-notes.md)).
- **Facilité** (`scores.ease`, 2026-09-19, définition d'agent à valider) : note **composée** — base par
  espèce (annuum 4, baccatum 4, frutescens 3, chinense 3, pubescens 2), −1 si précocité ≤ 2 non
  estimée ni annoncée, ±1 par majorité de témoignages indépendants (prix AGM / AAS comptent +), 5 exige
  deux éditeurs favorables, note d'espèce seule marquée **~** ; la réserve cite « ce qui peut mal
  tourner » ([ease-notes.md](ease-notes.md)). Le froid et la lumière restent des traits du moteur, pas
  des composantes de la facilité.
- Les six axes de `crops/chili.json` (goût, force, précocité, facilité, productivité, petit pot) plus
  le septième (taillé court) ont donc chacun leur provenance ; la force seule reste une tranche de SHU
  sans fichier de preuves.

## 4. Le modèle de données

Conventions : `L` = texte localisé `{ fr: string, en?, de?, es?, it? }` (`fr` obligatoire) ;
`Score` = 1 à 5 par pas de 0,5 ; `Range` = `[min, max]` ; identifiants et énumérations jamais
localisés. Le modèle est un **tronc commun** à toute culture plus un **bloc propre à la culture**,
discriminé par `crop` ([spec §4.6](../superpowers/specs/2026-09-16-capi-foundation-design.md)).

```jsonc
{
  "id": "carolina-reaper",
  "crop": "chili",
  "accent": "red",                              // red | orange | yellow | green | purple | brown | white
  "access": "free",                             // free | premium (modèle économique, vision §21)
  "level": 2,                                   // 1 débutant · 2 confirmé · 3 expert

  // 1–2 — Photo, nom, phrase courte
  "name": { "fr": "Carolina Reaper" },
  "tagline": { "fr": "Petit fruit, énorme sensation !" },
  "badge": { "value": "1,64 M SHU", "label": { "fr": "Ancien record mondial 2013 – 2023" } },
  "images": { "hero": "carolina-reaper/hero.webp", "plant": "carolina-reaper/plant.webp",
              "fruit": "carolina-reaper/fruit.webp", "fruitCut": "carolina-reaper/fruit-cut.webp" },
  "annotations": [{ "image": "hero", "text": { "fr": "Une forme unique !" } }],
  "highlights": [{ "icon": "trophy", "text": { "fr": "Ancien record du monde" } }],   // 1 à 2 particularités, pour la carte ; à défaut, strengths[0]
  "aliases": ["HP22B", "Reaper"],               // autres noms du commerce et orthographes, indexés par la recherche, jamais affichés comme titre

  // 3 — Gros scores (axes définis par content/crops/chili.json ; ici les six du piment)
  "scores": {
    "taste":          { "score": 4, "label": { "fr": "Très bon" }, "why": { "fr": "4 — Très bon · cahier des charges officiel (EUR-Lex) · patrimoine (Slow Food)" } },   // dérivé de taste-scores.json (§ 3.1) : score, label fermé et why assemblé ; jamais saisi
    "heat":           { "score": 5, "label": { "fr": "Extrême" },                "why": { "fr": "…" } },
    "earliness":      { "score": 2, "label": { "fr": "Cycle long" },             "why": { "fr": "…" } },
    "ease":           { "score": 3, "label": { "fr": "Demande de l'attention" }, "why": { "fr": "…" } },
    "productivity":   { "score": 4, "label": { "fr": "Bonne production" },       "why": { "fr": "…" } },
    "smallContainer": { "score": 3, "label": { "fr": "Possible avec taille" },   "why": { "fr": "…" } }
  },

  // 4 — La plante
  "plant": {
    "heightCm":  { "range": [60, 100], "note": { "fr": "Compact possible avec taille" } },
    "widthCm":   { "range": [40, 70] },
    "habit":     { "text": { "fr": "Buisson étalé" }, "tag": "bushy" },      // upright | bushy | spreading | compact | trailing
    "decorative": { "score": 4, "label": { "fr": "Fruits spectaculaires" } }
  },

  // 5 — Les fruits
  "fruit": {
    "color":  { "text": { "fr": "Rouge vif" },                 "tags": ["red"] },
    "sizeCm": { "text": { "fr": "2 – 5 cm" },                  "range": [2, 5] },
    "shape":  { "text": { "fr": "Bosselé, queue de scorpion" }, "tags": ["wrinkled", "scorpionTail"] }
  },

  // 6 — Goût et arômes
  "taste": {
    "aromas":    { "text": { "fr": "Fruité • sucré • fumé" }, "tags": ["fruity", "sweet", "smoky"] },
    "sensation": { "text": { "fr": "Extrême • durable" } },
    "uses":      { "text": { "fr": "Sauces, poudre, huile" },  "tags": ["sauce", "powder", "oil"] }
  },

  // 7 — Culture : traits universels (ce que le moteur croise avec les setups)
  "traits": {
    "lightNeed":        { "level": "high",   "ppfdMin": 400,  "why": { "fr": "…" } },   // low | medium | high | veryHigh
    "coldTolerance":    { "level": "low",    "minNightC": 12,  "why": { "fr": "…" } },   // low | medium | high — nuits fraîches
    "frostTolerance":   { "level": "none",   "minC": 2 },                                  // none | light (≈ −2 °C, une nuit) | moderate (≈ −5 °C bref) | hardy (vivace de pleine terre, repart du collet après −10 °C) — gel
    "heatTolerance":    { "level": "medium", "maxDayC": 35 },                             // low | medium | high
    "shortSeason":      { "level": "low" },                                               // capacité à mûrir en saison courte
    "maturationDays":   { "range": [100, 120], "from": "transplant" },                     // sowing | transplant
    "rootVolume":       { "level": "high" },                                               // low | medium | high
    "potMinL":          { "value": 5 },
    "potRecommendedL":  { "range": [10, 15] },
    "pruningTolerance": { "level": "high", "note": { "fr": "Accepte bien la taille" } },  // low | medium | high
    "droughtTolerance": { "level": "low" },                                               // low | medium | high — « peu d'arrosage »
    "waterloggingTolerance": { "level": "low", "why": { "fr": "…" } },                    // low | medium | high — sol lourd, argileux, pot qui reste trempé ; optionnel, absent si rien ne le prouve
    "lowFertilityTolerance": { "level": "medium", "why": { "fr": "…" } },                 // low | medium | high — sol pauvre, jamais d'engrais, petit volume ; optionnel, absent si rien ne le prouve
    "saltTolerance":    { "level": "medium", "maxEcDsM": 3, "why": { "fr": "…" } },        // low | medium | high — eau dure ou salée ; seuil d'EC de l'eau d'arrosage en dS/m ; optionnel, absent si rien ne le prouve
    "lateSeason":       { "level": "medium" },                                            // low | medium | high — continue de mûrir en automne frais (rocotos : high)
    "diseaseResistance": { "tags": ["tmv"], "note": { "fr": "Résistant au TMV" } },       // optionnel ; tags : tmv, tswv, phytophthora, bacterialSpot, nematodes
    "perennial":        { "value": true }                                                  // peut vivre plusieurs années
  },
  "estimated": ["potMinL", "potRecommendedL", "lightNeed.ppfdMin"],

  // 7 bis — Preuves observées par scénario (optionnel ; § 4.5)
  "evidence": {
    "windowProduction": {
      "grade": "B",                                 // A | B | C | D | E — meilleur grade disponible, « état de la documentation »
      "events": ["F", "N", "G", "M"],               // événements démontrés derrière fenêtre sans LED
      "winterEvidence": "none",                     // none | flowering | newFruitSet | fruitGrowth | fruitMaturation | fullCycle
      "observations": ["obs-pwh-spicemad-2020", "obs-pwh-spicemad-2022"],   // ids de window-production-evidence.json
      "caveat": { "fr": "Un cultivateur, trois saisons, pays de Galles ; fruits sous-dimensionnés en pot de 9 L" }
    },
    "compactPruning": {
      "grade": "B",                                 // A | B | C | D | E — meilleur grade disponible
      "heightHeldCm": 25,                           // hauteur à laquelle la plante a été tenue (null si la source ne la donne pas)
      "heightLever": "pruning",                     // genetics | pot | pruning | unknown — ce qui a produit cette hauteur
      "fruitAfterPruning": true,                    // fleurs nouées ou fruits sur la repousse qui suit la taille
      "observations": ["obs-cpde-golden-limon-8d"], // ids de compact-pruning-evidence.json
      "caveat": { "fr": "Un cultivateur, bonchi ; repousse en 8 jours, production non chiffrée" }
    },
    "frostSurvival": {
      "grade": "A",                                 // A | B | C | D | E — meilleur grade disponible
      "minObservedC": -22,                          // minimum survécu au moins une fois
      "reliableRangeC": [-5, -12],                  // plage où la survie est répliquée par des cultivateurs indépendants
      "regrowthFromBase": true,                     // partie aérienne morte, repousse du collet ou des racines
      "observations": ["obs-flex-hotpain-2021-survivor", "obs-flex-hunter-vancouver-island"],   // ids de frost-tolerance-evidence.json
      "caveat": { "fr": "Un plant sur 22 sous −20 °C ; selon la lignée, l'âge, un sol sec et un abri" }
    },
    "tasteReputation": {
      "grade": "A",                                 // A | B | C | D | E — état de la documentation, dérivé
      "signals": ["O", "P"],                        // types de signaux positifs présents (§ 3.1)
      "independentPublishers": 2,                   // éditeurs indépendants (ne vendent pas la graine) positifs
      "descriptors": ["fruity", "smoky", "hay"],    // union des descripteurs sourcés, ⊆ aromaTag ; alimente taste.aromas.tags
      "reputedForm": "dried",                       // dried | cooked | null — la réputation vient du produit transformé
      "variants": [],                               // formes qui divergent (« rouge », « jaune ») quand la réserve dit « selon la forme »
      "estimated": false,                           // true + estimatedFrom quand le score est hérité d'un parent (lineageFallbacks)
      "observations": ["obs-taste-espelette-eurlex", "obs-taste-espelette-ark"],   // ids de taste-reputation-evidence.json
      "caveat": null                                // généré ; obligatoire si grade ≤ B ou un seul éditeur indépendant
    }
  },

  // 8 — Points forts / faiblesses
  "strengths":  [{ "icon": "trophy", "text": { "fr": "Piquant exceptionnel" } }],
  "weaknesses": [{ "icon": "hourglass", "text": { "fr": "Cycle long" } }],

  // 9 — Conseils
  "tips": [{ "icon": "sun", "text": { "fr": "Démarre tôt, en février" } },
           { "icon": "scissors", "text": { "fr": "Pince pour rester compact" } }],

  // 10 — Mode expert
  "identity": {
    "origin":    { "fr": "Caroline du Sud, USA" },
    "breeder":   { "fr": "Ed Currie" },
    "highlight": { "fr": "Ancien record mondial 2013 – 2023" },
    "selectedAt": {                               // où la variété a été sélectionnée — son climat de naissance (breeders-geography.json)
      "breederId": "puckerbutt",                  // renvoie à breeders-geography.json
      "place": { "fr": "Fort Mill, Caroline du Sud" },
      "refCity": "Rock Hill",                     // ville de climate-reference-cities.csv
      "zone": 2,                                  // zone Capi 1-14 du lieu de sélection
      "environment": "mixed"                      // field | tunnel | greenhouse | indoor | mixed | unknown
    }
  },
  "lineage": { "family": "aji-fantasy", "role": "variant", "differs": { "fr": "Fruits jaunes" } },   // optionnel : lignée partagée (Aji Fantasy ×5, Sugar Rush ×3, Rocoto ×6)
  "summary": { "fr": "Une plante exigeante, mais incroyablement gratifiante." },
  "closing": { "fr": "Plus qu'un piment, une légende !" },
  "sources": [{ "title": "PuckerButt Pepper Company", "url": "https://…", "supports": ["identity", "scovilleShu"] }],

  // 10 bis — Marché : qui la produit, stabilité, variété propre (§ 4.6) ; `tier` est dérivé
  "market": {
    "stability": "stable",                        // stable | f1 | selection | unstable | landrace | unknown
    "generation": null,                           // "F4" quand stability = selection (ce que le vendeur annonce)
    "proprietary": true,                          // sélectionnée et nommée par un semencier (variété « maison »)
    "breeder": { "name": "PuckerButt Pepper Company", "supplierId": "puckerbutt" },
    "suppliers": [
      { "id": "puckerbutt", "role": "breeder",  "url": "https://…", "seen": "2026-09-19" },   // breeder | producer | reseller
      { "id": "fatalii",    "role": "producer", "url": "https://…", "seen": "2026-09-19", "bestsellerRank": 10 },
      { "id": "chili-food", "role": "reseller", "url": "https://…", "seen": "2026-09-19" }
    ],
    "tier": "common"                              // common | specialty | rare — calculé (§ 0.2), le validateur refuse une valeur incohérente
  },
  "forms": [                                      // formes mineures regroupées dans cette fiche (§ 0.3)
    { "name": "Carolina Reaper Chocolate", "color": "chocolate", "suppliers": ["fatalii", "chilibaron"] },
    { "name": "Carolina Reaper Mustard",   "color": "yellow",    "suppliers": ["fatalii"] }
  ],

  // Bloc propre au piment (crop === "chili")
  "chili": {
    "species": "chinense",                          // annuum | chinense | baccatum | frutescens | pubescens | flexuosum | eximium | cardenasii | chacoense | praetermissum | other
    "scovilleShu": { "range": [1400000, 2200000] },
    "bellPepper": false,                              // vrai pour un poivron (gros fruit à parois épaisses, sans capsaïcine) ; exclut de la collection « piments doux à intérêt gustatif » ✿
    "burn": { "onset": "slow", "duration": "long" },
    "reproduction": {
      "selfFertile":      { "value": true,  "note": { "fr": "Se pollinise seul" } },
      "allogamyPossible": { "value": true,  "note": { "fr": "Peut se croiser" } },
      "selfIncompatible": { "value": false }
    }
  }
}
```

### 4.1 Règles du schéma

- **`scores`** : les clés sont celles de `content/crops/<crop>.json` (`axes`) ; toutes obligatoires ;
  `score` est un `Score` ; `label` microphrase obligatoire ; `why` niveau expert, facultatif avec
  avertissement. **La force n'est pas une qualité** : c'est un score descriptif, confronté à la
  préférence de l'utilisateur, jamais additionné comme un bonus.
- **`traits`** : chaque trait a un `level` (énumération) *et/ou* une valeur précise ; le niveau
  suffit au visuel, la valeur sert au moteur et au mode expert. `maturationDays.from` vaut
  `sowing` ou `transplant`. `potMinL` et `potRecommendedL` sont absents pour une culture qu'on ne
  met pas en pot.
- **`plant.heightCm`** est la hauteur *naturelle* ; la hauteur atteignable avec taille est une
  dérivation du moteur (`heightCm.min` et `pruningTolerance`), jamais un champ.
- **`estimated`** : chemins de `traits` qui sont des estimations ; l'écran préfixe « ~ ».
- **`identity.selectedAt`** : le climat où la variété est née. `zone` et `environment`
  sont lus par le moteur : « précoce », « productive », « 90 jours » sont *relatifs à cette zone*.
  Si la case été de l'utilisateur est plus faible que celle du lieu de sélection (E3 chez
  l'utilisateur, E1 chez l'obtenteur), la fiche affiche « sélectionnée dans un climat plus chaud :
  comptez plus long » ; si l'obtenteur sélectionne sous tunnel en zone 5 (Dorset Naga, Welsh
  Dragon), la fiche le dit comme un atout pour les zones 5, 6, 8. Référentiel des lieux :
  [breeders-geography.json](breeders-geography.json), lecture dans
  [breeders-geography-notes.md](breeders-geography-notes.md). `unknown` autorisé et affiché. Pré-remplissage du backlog dans [variety-selected-at.json](variety-selected-at.json) (176 variétés : 24 « breeder », 100 « terroir », 52 « unknown »).
- **`lineage`** : `family` (slug partagé), `role` `parent` ou `variant`, `differs` (ce qui
  change : couleur, taille…). Les fiches d'une même famille partagent leur culture ; l'écran
  propose « les autres couleurs » et le comparateur les rapproche. Le validateur exige exactement
  un `parent` par famille.
- **`market`** (§ 4.6) : `suppliers` non vide pour toute fiche publiée (au moins une source
  commerciale ouverte et datée) ; `stability` obligatoire, `unknown` autorisé et affiché tel quel ;
  `tier` calculé par le validateur à partir de `suppliers` et des meilleures ventes, une valeur
  écrite à la main qui ne correspond pas fait échouer la validation ; `proprietary = true` exige
  `breeder`. Les identifiants de `suppliers[].id` renvoient au référentiel `content/suppliers.json`
  (nom, pays, type, zones d'expédition, URL du catalogue).
- **`forms`** et **`aliases`** : indexés par la recherche ; une recherche sur une forme ouvre la
  fiche parente avec la forme mise en avant ; une recherche sur un nom inconnu répond « pas dans le
  catalogue » avec les fiches les plus proches, jamais une fiche vide.
- **`text` / `tags`** : `text` s'affiche, `tags` filtrent et recommandent, jamais affichés tels
  quels.
- **`strengths` / `weaknesses`** : 3 à 5 ; **`tips`** : 3 à 5 ; `icon` du jeu du design system.
- **`images`** : `hero`, `plant`, `fruit` obligatoires ; chemins relatifs à `assets/content/varieties/`,
  chaque image inscrite au [manifeste](images.md).
- **`access`** : `free` ou `premium` ; le validateur vérifie qu'au moins N fiches sont `free`
  (N fixé par la feature « accès »). **`level`** : 1, 2 ou 3.
- **Bloc de culture** : obligatoire, sa clé est la valeur de `crop` ; son schéma vient de la
  définition de la culture.

### 4.2 Énumérations partagées (`src/content/schemas/enums.ts` et `crops/<id>.json`)

Partagées entre fiches, filtres, profil de goûts et moteur ; extensibles par ajout, jamais par
renommage.

| Énumération | Valeurs de départ | Portée |
| --- | --- | --- |
| `level` (traits) | `low`, `medium`, `high`, `veryHigh` (lumière seulement) | commune |
| `habit` | `upright`, `bushy`, `spreading`, `compact`, `trailing` | commune |
| `colorTag` | `red`, `orange`, `yellow`, `green`, `purple`, `chocolate`, `white`, `peach`, `black` | commune |
| `useTag` | `fresh`, `cooked`, `sauce`, `powder`, `flakes`, `oil`, `pickles`, `drying`, `ornamental` | commune |
| `accent` | `red`, `orange`, `yellow`, `green`, `purple`, `brown`, `white` | commune |
| `aromaTag` (piment) | `fruity`, `floral`, `sweet`, `citrus`, `tropical`, `smoky`, `vegetal`, `earthy`, `herbal`, `chocolate`, `cinnamon`, `nutty`, `berry`, `apple`, `melon`, `cucumber`, `raisin`, `tomato`, `cumin`, `hay` (ajouts 2026-09-19, table de traduction dans [taste-reputation-notes.md](taste-reputation-notes.md) § 3 ; le script `build-taste-scores.mjs` lit cette ligne comme vocabulaire de référence) | `chili` |
| `shapeTag` (piment) | `elongated`, `round`, `wrinkled`, `scorpionTail`, `lantern`, `cone`, `bell`, `cherry`, `pod` | `chili` |
| `species` (piment) | `annuum`, `chinense`, `baccatum`, `frutescens`, `pubescens`, `flexuosum`, `eximium`, `cardenasii`, `chacoense`, `praetermissum`, `other` | `chili` |
| `burnOnset` / `burnDuration` | `fast`, `slow` / `short`, `long` | `chili` |

### 4.3 La définition d'une culture (`content/crops/chili.json`)

```jsonc
{
  "id": "chili",
  "name": { "fr": "Piments" },
  "icon": "chili",
  "axes": ["taste", "heat", "earliness", "ease", "productivity", "smallContainer"],
  "axisMeta": { "heat": { "isPreferenceOnly": true } },   // jamais un bonus
  "filters": ["heat", "taste", "earliness", "ease", "productivity", "heightCm", "smallContainer",
              "color", "decorative", "coldTolerance", "heatTolerance", "shortSeason"],
  "rankings": [
    { "id": "bestTaste", "axis": "taste" }, { "id": "earliest", "axis": "earliness" },
    { "id": "easiest", "axis": "ease" }, { "id": "bestSmallPot", "axis": "smallContainer" },
    { "id": "mostDecorative", "trait": "plant.decorative" },
    { "id": "bestMild", "axis": "taste", "where": { "heat": { "max": 2 } } },
    { "id": "bestSuperhot", "axis": "taste", "where": { "heat": { "min": 5 } } }
  ],
  "enums": { "aromaTag": ["…"], "shapeTag": ["…"], "species": ["…"] }
}
```

`frostTolerance` est distinct de `coldTolerance` : le premier dit si la plante survit à un gel
(flexuosum = `hardy` ; rocoto et chiltepin = `light`, une nuit ; tout le reste = `none`), le second si elle
produit avec des nuits fraîches (rocoto = `high`). Les valeurs par fiche et leurs preuves sont dans
[frost-tolerance-notes.md](frost-tolerance-notes.md) § 8 ; le bloc `evidence.frostSurvival` (§ 4.5) porte
le grade, le minimum observé et la réserve. Les traits
`droughtTolerance`, `lateSeason`, `frostTolerance` et `diseaseResistance` alimentent les collections
« peu d'arrosage », « automne tardif » et « résistants » du [plan du guide](guide-plan.md).
`waterloggingTolerance`, `lowFertilityTolerance` et `saltTolerance` complètent la grille des **axes de résistance**
de la page « Les piments increvables : qui résiste à quoi ? » : une variété est tolérante *à quelque
chose*, jamais « résistante » en général — il n'existe pas de score global de robustesse, et un
niveau n'est renseigné que si une observation ou une publication le soutient (une jauge « sécheresse
5/5 » sans source ne se transcrit pas).

Les extensions de la vision (§24) tiennent dans ce format : tomates = axes `taste`, `acidity`,
`sweetness`, `productivity`, `earliness`, `smallSpace`, `staking` ; basilics = `aromaIntensity`,
`profile`, `regrowth`, `ease` ; etc.

### 4.4 Ce que le moteur en fait

Le moteur ([spec §11](../superpowers/specs/2026-09-16-capi-foundation-design.md)) croise `traits`
avec un setup et un emplacement : hauteur végétale utile ↔ `heightCm` × `pruningTolerance` ;
volume ou surface disponible ↔ `rootVolume`, `potMinL` ; PPFD ou heures de soleil ↔ `lightNeed` ;
climat et saison ↔ `coldTolerance`, `heatTolerance`, `shortSeason`, `maturationDays` ; taille
acceptée par l'utilisateur ↔ `pruningTolerance`. Le résultat est un **verdict expliqué** (« Très
adaptée » + liste ✅ / ⚠️ / ❌), affiché dans la section Culture de la fiche pour chaque setup de
l'utilisateur, et dans les recommandations depuis un emplacement.

### 4.5 Le bloc `evidence` : des preuves, pas des verdicts

`evidence` est optionnel et **par scénario**. Chaque scénario est une clé nommée d'après le mode de
culture qu'il documente ; le premier est `windowProduction` (mode `WINDOW_NATURAL_LIGHT_PRODUCTION`,
[window-production-notes.md](window-production-notes.md)), le deuxième `compactPruning` (mode
`LOW_CANOPY_PRUNED_PRODUCTION`, [compact-pruning-notes.md](compact-pruning-notes.md)), le troisième
`frostSurvival` (axe `FROST_SURVIVAL`, [frost-tolerance-notes.md](frost-tolerance-notes.md) : `grade`,
`minObservedC`, `reliableRangeC`, `regrowthFromBase`, `observations`, `caveat` ; données dans
[frost-tolerance-evidence.json](frost-tolerance-evidence.json)), le quatrième `tasteReputation`
(axe `TASTE_REPUTATION`, [taste-reputation-notes.md](taste-reputation-notes.md) : `grade`, `signals`,
`independentPublishers`, `descriptors`, `observations`, `caveat` ; données dans
[taste-reputation-evidence.json](taste-reputation-evidence.json) — c'est le seul scénario qui
**produit un score** (§ 3.1), parce qu'une réputation n'est pas un verdict de culture). Règles
communes, puis propres à chaque scénario :

- **`grade`** : le meilleur grade disponible dans les observations liées (A preuve directe forte ·
  B preuve directe limitée · C recommandation institutionnelle ou professionnelle · D plausibilité ·
  E preuve indirecte expérimentale). Un E seul ne donne jamais un grade supérieur à E ; un D seul
  n'a pas lieu d'être écrit (c'est ce que le moteur dérive des traits).
- **`events`** : sous-ensemble ordonné de `F` (floraison), `N` (nouvelle nouaison), `G` (le fruit
  grossit), `M` (fruit mûr), démontrés dans les conditions du scénario. Jamais déduits l'un de
  l'autre.
- **`winterEvidence`** : meilleur événement démontré en période sombre. « Fruits mûrs en décembre
  sur une plante nouée l'été » = `fruitMaturation`, pas `newFruitSet`.
- **`observations`** : identifiants d'observations du fichier de données du scénario
  (`docs/content/window-production-evidence.json`, futur `content/evidence/<scenario>.json`) ; le
  validateur vérifie qu'ils existent et que `grade`, `events`, `winterEvidence` ne dépassent pas
  ce que les observations liées contiennent.
- **`caveat`** : la réserve en une phrase, obligatoire dès que `grade` ≤ B ou qu'un seul cultivateur
  porte la preuve. Elle s'affiche avec le grade, jamais séparément.
- Le bloc est **absent** quand aucune observation A-C n'existe : le moteur dérive alors la
  plausibilité D des traits et l'écran affiche « estimé ». Il n'y a pas de valeur « inconnu ».
- **`compactPruning`** remplace `events` / `winterEvidence` par **`heightHeldCm`** (hauteur tenue),
  **`heightLever`** (`genetics` / `pot` / `pruning` / `unknown` : ce qui a produit la hauteur — une
  variété naine ou un pot de 0,35 L n'est pas une preuve de tolérance à la taille) et
  **`fruitAfterPruning`** (fruits noués sur la repousse). Le grade C y est fréquent (hauteur d'essai
  RHS / AAS / NMSU d'une variété **non taillée**) et s'affiche comme « tient sans taille », jamais
  comme « supporte la taille ». Le trait `pruningTolerance = high` doit pouvoir citer une observation
  B ou une justification par l'espèce ; le validateur avertit sinon.
- **`tasteReputation`** n'a ni `events` ni verdict de moteur : le grade dit combien de sources
  indépendantes ont été lues, `signals` lesquelles (O officiel, S sensoriel, P patrimonial, E éditorial,
  G cultivateur), `descriptors` ce qu'elles disent, et `scores.taste` en est dérivé (§ 3.1). Un
  bloc absent = grade E = « non noté ». Le comparateur montre grade et score côte à côte et ne
  départage pas deux 4 par un chiffre.
- Le moteur, pour un setup de ce mode, combine dans cet ordre : preuve directe A-C → plausibilité
  D par les traits → jamais E seul ; le verdict dit laquelle des trois parle. Le comparateur montre
  grade et chaîne F/N/G/M côte à côte et ne départage pas deux B par un chiffre.

### 4.6 Le bloc `market` : dire honnêtement d'où vient la graine

- **`stability`** — `stable` : population fixée, se ressème conforme ; `f1` : hybride, ne se
  ressème pas conforme (le sachet le dit) ; `selection` : en cours de stabilisation, avec la
  génération annoncée (`generation`, ex. « F4 ») ; `unstable` : variabilité reconnue par les vendeurs
  eux-mêmes (Big Black Mama) ; `landrace` : population locale variable par nature (Rawit, Kashmiri,
  gochu coréen) ; `unknown` : rien de fiable — affiché « stabilité inconnue », jamais deviné.
- **`proprietary`** et **`breeder`** — vrai pour une sélection maison nommée par un semencier
  (Sugar Rush Peach → Welsh Dragon Chilli ; Psychedelic Black Pearl → Tummelsta ; CC Piri Piri →
  ChilliChump). N'implique **pas** l'exclusivité : la liste `suppliers` fait foi.
- **`suppliers[]`** — chaque entrée est une URL ouverte et datée (`seen`), avec le rôle
  (`breeder`, `producer` = cultive ses graines, `reseller`) et, si connu, le rang dans le tri
  « meilleures ventes » du vendeur. C'est la matière du niveau « courant / spécialité / rare » et de
  la section « Où trouver des graines » des détails. Les fournisseurs viennent du recensement de
  `sources/guide/varietes/sources.md` et de [seed-bestsellers.json](seed-bestsellers.json).
- Ce bloc est **descriptif** : il n'entre ni dans les scores ni dans le moteur. Il sert la recherche
  (réponse honnête), les listes (badge « spécialité de … ») et la fiche (« produite par », « stable »).

## 5. Le pipeline de rédaction

1. Le propriétaire lance le [prompt de recherche](prompts/variety-research.md) et obtient l'analyse
   sourcée puis les données visuelles consolidées. *À faire évoluer* : remplacer sa section « modes
   de culture » par les traits universels (lumière, froid, chaleur, saison courte, volume racinaire,
   taille), et demander directement le JSON avec le schéma en entrée.
2. Un agent convertit en `src/content/varieties/<id>.json` : le visuel remplit `label`, `note`,
   `text`, `strengths`, `weaknesses`, `tips`, `closing` ; l'analyse remplit `why`, les valeurs
   précises des `traits`, `estimated`, `sources`, les `tags` ; le bloc `evidence` vient des fichiers
   de preuves par scénario, jamais du prompt de recherche.
3. Les images sont demandées dans `TODO-IMAGES.md` (Codex) ou trouvées libres de droits, puis
   inscrites au manifeste.
4. `npm run validate:content` passe ; le rendu est vérifié sur Expo Go par capture.
