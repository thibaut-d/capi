# Structure d'une fiche variété

Référence pour le schéma Zod (`src/content/schemas/variety.ts`), pour l'écran de fiche et pour
quiconque rédige une variété. Version 2, établie le 2026-09-17 à partir de la
[vision produit](../product/vision.md) (§4 à §7), des deux prompts du propriétaire
([recherche](prompts/variety-research.md), [fiche visuelle](prompts/variety-visual-card.md)) et des
fiches de référence dans [docs/design/reference/](../design/reference/). Peut évoluer ; le schéma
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

## 1. Deux niveaux dans une même fiche

| Niveau | Source | Contenu | Affichage |
| --- | --- | --- | --- |
| **Visuel** | « Données visuelles consolidées » | scores, chiffres, microphrases, pictos | la fiche telle qu'elle défile, lisible en quelques secondes |
| **Expert** | analyse sourcée | justification de chaque score, valeurs précises (PPFD, températures, Scoville), provenance documenté/estimé, sources | derrière « Mode expert » ou un geste sur une ligne ; jamais dans le flux principal |

Principe de la vision : *simple au premier regard, détaillé à la demande.* Le niveau visuel est
obligatoire et complet ; le niveau expert est facultatif champ par champ, avec un avertissement du
validateur pour un score sans justification.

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
| 10 | **Mode expert et sources** | identité complète, reproduction, Scoville précis, températures, justifications, provenance, sources | replié |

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

  // 3 — Gros scores (axes définis par content/crops/chili.json ; ici les six du piment)
  "scores": {
    "taste":          { "score": 4, "label": { "fr": "Fruité et intense" },      "why": { "fr": "…" } },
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
    "highlight": { "fr": "Ancien record mondial 2013 – 2023" }
  },
  "lineage": { "family": "aji-fantasy", "role": "variant", "differs": { "fr": "Fruits jaunes" } },   // optionnel : lignée partagée (Aji Fantasy ×5, Sugar Rush ×3, Rocoto ×6)
  "summary": { "fr": "Une plante exigeante, mais incroyablement gratifiante." },
  "closing": { "fr": "Plus qu'un piment, une légende !" },
  "sources": [{ "title": "PuckerButt Pepper Company", "url": "https://…", "supports": ["identity", "scovilleShu"] }],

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
- **`lineage`** : `family` (slug partagé), `role` `parent` ou `variant`, `differs` (ce qui
  change : couleur, taille…). Les fiches d'une même famille partagent leur culture ; l'écran
  propose « les autres couleurs » et le comparateur les rapproche. Le validateur exige exactement
  un `parent` par famille.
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
| `aromaTag` (piment) | `fruity`, `floral`, `sweet`, `citrus`, `tropical`, `smoky`, `vegetal`, `earthy`, `herbal`, `chocolate`, `cinnamon`, `nutty` | `chili` |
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
`waterloggingTolerance` et `lowFertilityTolerance` complètent la grille des **axes de résistance**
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
[frost-tolerance-evidence.json](frost-tolerance-evidence.json)). Règles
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
- Le moteur, pour un setup de ce mode, combine dans cet ordre : preuve directe A-C → plausibilité
  D par les traits → jamais E seul ; le verdict dit laquelle des trois parle. Le comparateur montre
  grade et chaîne F/N/G/M côte à côte et ne départage pas deux B par un chiffre.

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
