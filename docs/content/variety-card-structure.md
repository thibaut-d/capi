# Structure d'une fiche variété

Référence pour le schéma Zod (`src/content/schemas/variety.ts`), pour l'écran de fiche et pour
quiconque rédige une variété. Établie le 2026-09-17 à partir des deux prompts du propriétaire
([recherche](prompts/variety-research.md), [fiche visuelle](prompts/variety-visual-card.md)) et
des fiches de référence dans [docs/design/reference/](../design/reference/). Peut évoluer ; le
schéma Zod est la version exécutable et les deux se mettent à jour dans le même commit.

## 1. Deux niveaux dans une même fiche

Une fiche porte **deux niveaux d'information**, issus des deux sorties du prompt de recherche :

| Niveau | Source | Contenu | Affichage |
| --- | --- | --- | --- |
| **Visuel** | « Données visuelles consolidées » | notes, chiffres, microphrases, mots-clés | la fiche telle qu'elle défile, lisible en quelques secondes |
| **Détail** | analyse sourcée | justification de chaque note, provenance (documenté / estimé), sources | derrière un geste « En savoir plus » sur une ligne ou une section ; jamais dans le flux principal |

Le niveau visuel est obligatoire et complet ; le niveau détail est facultatif champ par champ, mais
une note sans justification est une note qu'on ne peut pas défendre — le validateur émet un
avertissement, pas une erreur.

## 2. Lisibilité d'abord

La fiche est conçue pour un **lecteur dyslexique sur un petit téléphone**. Ces règles s'appliquent à
l'écran, pas seulement à la donnée, et s'imposent au design system :

- **une seule colonne** ; jamais deux sections importantes côte à côte — les faiblesses viennent
  *sous* les points forts ;
- **une grande carte par mode de culture et par information clé**, pas de tableau dense ;
- **textes surdimensionnés**, sans-serif épaisse et très contrastée, aucune légende en petits
  caractères ;
- **aucun paragraphe dans le niveau visuel** : microphrases de 1 à 2 lignes, mots-clés, chiffres
  très grands ;
- **quand c'est trop dense, on enlève et on allonge** ; on ne réduit jamais la police ;
- le titre display et le bandeau au pinceau sont les seuls textes autorisés à être décoratifs ; tout
  le reste est en police de corps lisible.

## 3. Les sections, dans l'ordre d'affichage

| # | Section | Contenu visuel | Bornes |
| --- | --- | --- | --- |
| 1 | **Héros** | photo, nom en très grand, espèce en petit, une accroche, badge optionnel, annotation manuscrite optionnelle | 1 accroche |
| 2 | **Identité** | espèce, origine, créateur, particularité | 4 lignes exactement |
| 3 | **Évaluations** | 5 critères : icône, libellé, 5 pictos, note, microphrase | 5 lignes, aucune explication |
| 4 | **Modes de culture** | une carte par mode : icône, titre, étoiles, note, verdict, microphrase optionnelle | 4 modes principaux + 2 optionnels |
| 5 | **Informations clés** | une carte par info : hauteur, maturation, pot minimum, pot recommandé, Scoville ; microphrase optionnelle | 5 cartes |
| 6 | **Reproduction** | autofertile, allogamie possible, auto-incompatible | 3 lignes oui/non |
| 7 | **Le fruit** | photo (avec coupe si utile), couleur, taille, arômes, brûlure ; forme et usages en détail | 4 lignes visibles |
| 8 | **Points forts** | carte verte, microphrases à icône | 4 à 6 |
| 9 | **Faiblesses** | carte rouge, sous les points forts | 4 à 6 |
| 10 | **Fin** | résumé court, phrase mémorable, signature « Cultiver • Goûter • Explorer » | 1 phrase |
| — | **Sources** | niveau détail uniquement | — |

## 4. Le modèle de données

Conventions : `L` = texte localisé `{ fr: string, en?: string, de?: string, es?: string, it?: string }`
(`fr` obligatoire) ; `Rating` = nombre de 1 à 5 par pas de 0,5 ; `Range` = `[min, max]` avec
`min ≤ max` ; les identifiants et énumérations ne sont jamais localisés.

```jsonc
{
  "id": "carolina-reaper",                    // slug, nom du fichier
  "crop": "chili",                            // culture ; discrimine le bloc propre à la culture (§4.5)
  "species": "chinense",                      // annuum | chinense | baccatum | frutescens | pubescens | other
  "accent": "red",                            // red | orange | yellow | green | purple | brown | white — couleur d'accent de la fiche

  // 1 — Héros
  "name": { "fr": "Carolina Reaper" },
  "tagline": { "fr": "Petit fruit, énorme sensation !" },
  "badge": { "value": "1,64 M SHU", "label": { "fr": "Ancien record mondial 2013 – 2023" } },   // optionnel
  "images": {
    "hero": "carolina-reaper/hero.jpg",
    "fruit": "carolina-reaper/fruit.jpg",
    "fruitCut": "carolina-reaper/fruit-cut.jpg",   // optionnel
    "flower": "carolina-reaper/flower.jpg",        // optionnel
    "plant": "carolina-reaper/plant.jpg"           // optionnel
  },
  "annotations": [                              // optionnel, manuscrites, fléchées
    { "image": "hero", "text": { "fr": "Une forme unique !" } }
  ],

  // 2 — Identité (4 lignes)
  "identity": {
    "origin": { "fr": "Caroline du Sud, USA" },
    "breeder": { "fr": "Ed Currie" },           // « Pas d'obtenteur connu » est une valeur valide
    "highlight": { "fr": "Ancien record mondial 2013 – 2023" }
  },

  // 3 — Évaluations
  "ratings": {
    "taste":        { "score": 4, "label": { "fr": "Fruité et intense" },       "why": { "fr": "…" } },
    "heat":         { "score": 5, "label": { "fr": "Extrême" },                 "why": { "fr": "…" } },
    "speed":        { "score": 2, "label": { "fr": "Cycle long" },              "why": { "fr": "…" } },
    "ease":         { "score": 3, "label": { "fr": "Demande de l'attention" },  "why": { "fr": "…" } },
    "productivity": { "score": 4, "label": { "fr": "Bonne production" },        "why": { "fr": "…" } }
  },

  // 4 — Modes de culture
  "modes": {
    "outdoorShortSummer": { "score": 2, "verdict": { "fr": "Difficile" },
                            "note": { "fr": "Possible avec un démarrage très précoce" }, "why": { "fr": "…" } },
    "windowsill":         { "score": 2, "verdict": { "fr": "Production limitée" }, "why": { "fr": "…" } },
    "prunedCompact":      { "score": 4, "verdict": { "fr": "Très adapté" },        "why": { "fr": "…" } },
    "ledTent":            { "score": 5, "verdict": { "fr": "Excellent" },          "why": { "fr": "…" } },
    "greenhouse":         { "score": 4, "verdict": { "fr": "Bien adapté" } },      // optionnel
    "outdoorLongSummer":  { "score": 4, "verdict": { "fr": "Bien adapté" } }       // optionnel
  },

  // 5 — Informations clés
  "facts": {
    "heightCm":        { "range": [60, 100],  "note": { "fr": "Compact possible avec taille" } },
    "maturationDays":  { "range": [100, 120], "from": "sowing", "note": { "fr": "Assez tardif" } },
    "potMinL":         { "value": 5,          "note": { "fr": "Pour un bon développement" } },
    "potRecommendedL": { "range": [10, 15],   "note": { "fr": "Plus de rendement et de stabilité" } },
    "scovilleShu":     { "range": [1400000, 2200000], "note": { "fr": "Un des piments les plus forts du monde" } }
  },
  "estimated": ["potMinL", "potRecommendedL"],   // clés de facts qui sont des estimations, pas des données publiées

  // 6 — Reproduction
  "reproduction": {
    "selfFertile":      { "value": true,  "note": { "fr": "Se pollinise seul" } },
    "allogamyPossible": { "value": true,  "note": { "fr": "Peut se croiser avec d'autres variétés" } },
    "selfIncompatible": { "value": false, "note": { "fr": "Pas de problème particulier" } }
  },

  // 7 — Le fruit
  "fruit": {
    "color":  { "text": { "fr": "Rouge vif" },              "tags": ["red"] },
    "sizeCm": { "text": { "fr": "2 – 5 cm" },               "range": [2, 5] },
    "shape":  { "text": { "fr": "Bosselé, queue de scorpion" }, "tags": ["wrinkled", "scorpionTail"] },
    "aromas": { "text": { "fr": "Fruité • sucré" },         "tags": ["fruity", "sweet"] },
    "burn":   { "text": { "fr": "Extrême • durable" },      "onset": "slow", "duration": "long" },
    "uses":   { "text": { "fr": "Sauces, poudre, huile" },  "tags": ["sauce", "powder", "oil"] }
  },

  // 8 — Points forts, 9 — Faiblesses
  "strengths":  [ { "icon": "trophy", "text": { "fr": "Piquant exceptionnel" } }, { "icon": "heart", "text": { "fr": "Arômes fruités" } } ],
  "weaknesses": [ { "icon": "hourglass", "text": { "fr": "Cycle long" } }, { "icon": "thermometer", "text": { "fr": "Demande de la chaleur" } } ],

  // 10 — Fin
  "summary": { "fr": "Une plante exigeante, mais incroyablement gratifiante pour les passionnés." },
  "closing": { "fr": "Plus qu'un piment, une légende !" },

  // Détail — sources
  "sources": [
    { "title": "PuckerButt Pepper Company", "url": "https://…", "supports": ["identity", "scovilleShu"] }
  ]
}
```

### 4.1 Règles du schéma

- **`ratings`** : les cinq clés sont obligatoires ; `score` est un `Rating` ; `label` est une
  microphrase obligatoire ; `why` est le niveau détail, facultatif avec avertissement.
- **`modes`** : `outdoorShortSummer`, `windowsill`, `prunedCompact`, `ledTent` obligatoires ;
  `greenhouse` et `outdoorLongSummer` facultatifs — le prompt de recherche ne les couvre pas, mais
  les setups utilisateur les contiennent ; en leur absence, la recommandation retombe sur
  `ratings.ease`. `verdict` obligatoire, 1 à 3 mots.
- **`facts`** : chaque entrée a soit `value`, soit `range`, jamais les deux. `maturationDays.from`
  vaut `sowing` (défaut) ou `transplant`. `note` facultative, une microphrase.
- **`estimated`** : liste de clés de `facts` ; le validateur refuse une clé inconnue. L'écran
  affiche « ~ » devant une valeur estimée.
- **`fruit`** : `text` est ce qui s'affiche ; `tags` / `onset` / `duration` / `range` servent au
  filtrage et à la recommandation et ne sont jamais affichés tels quels.
- **`strengths` / `weaknesses`** : 4 à 6 éléments chacun ; `icon` vient du jeu d'icônes du design
  system (`src/ui/icons`), le validateur vérifie qu'elle existe.
- **`images`** : chemins relatifs à `assets/content/varieties/` ; `hero` et `fruit` obligatoires, le
  validateur vérifie que chaque fichier existe.
- **`annotations[].image`** : une clé de `images`.
- **`sources[].supports`** : clés de premier niveau ou de `facts` ; sert à tracer d'où vient quoi.

### 4.1 bis Tronc commun et bloc propre à la culture

Les piments ne sont que la première culture ([spec §4.6](../superpowers/specs/2026-09-16-capi-foundation-design.md)).
Dans ce modèle, le **tronc commun** à toute culture est : `id`, `crop`, `accent`, `name`,
`tagline`, `badge`, `images`, `annotations`, `identity`, `ratings` (axes définis par la
culture), `modes` (définis par la culture), `facts` (`heightCm`, `maturationDays`, `potMinL`,
`potRecommendedL`), `estimated`, `strengths`, `weaknesses`, `summary`, `closing`, `sources`.
Le **bloc propre au piment** est : `species`, `facts.scovilleShu`, `reproduction`, `fruit.burn`,
et les énumérations de `fruit` (arômes, formes). Le schéma Zod est une union discriminée sur
`crop` ; le socle ne livre que la branche `chili`, et les axes et modes sont lus dans
`content/crops/chili.json`, pas codés en dur.

### 4.2 Énumérations partagées (`src/content/schemas/enums.ts`)

Ces listes sont partagées entre les fiches et le profil de goûts de l'utilisateur, pour que le
scoring compare des identifiants et non du texte. Elles s'étendent par ajout, jamais par renommage.

| Énumération | Valeurs de départ |
| --- | --- |
| `species` | `annuum`, `chinense`, `baccatum`, `frutescens`, `pubescens`, `other` |
| `accent` | `red`, `orange`, `yellow`, `green`, `purple`, `brown`, `white` |
| `mode` | `outdoorShortSummer`, `windowsill`, `prunedCompact`, `ledTent`, `greenhouse`, `outdoorLongSummer` |
| `aromaTag` | `fruity`, `sweet`, `citrus`, `tropical`, `floral`, `smoky`, `earthy`, `vegetal`, `herbal`, `chocolate`, `cinnamon`, `nutty`, `thai` |
| `colorTag` | `red`, `orange`, `yellow`, `green`, `purple`, `chocolate`, `white`, `peach`, `black` |
| `shapeTag` | `elongated`, `round`, `wrinkled`, `scorpionTail`, `lantern`, `cone`, `bell`, `cherry`, `pod` |
| `burnOnset` / `burnDuration` | `fast`, `slow` / `short`, `long` |
| `useTag` | `fresh`, `cooked`, `sauce`, `powder`, `flakes`, `oil`, `pickles`, `drying`, `ornamental` |

### 4.3 Définition des modes de culture

Reprises du prompt de recherche ; ce sont les définitions que le rédacteur et le moteur de
recommandation partagent.

| Mode | Définition | Ce que la note mesure |
| --- | --- | --- |
| `outdoorShortSummer` — Été court extérieur | climat tempéré, 4–5 mois favorables, sans serre | probabilité d'une vraie récolte mûre avant l'automne |
| `windowsill` — Baie vitrée | grande baie bien exposée, lumière naturelle uniquement ; pas de LED, pas de serre, pas de véranda | capacité à fleurir, nouer et mûrir derrière le vitrage — jamais la survie ou l'hivernage |
| `prunedCompact` — Taillé court | pincements, taille, conduite compacte | capacité à rester productif en restant compact |
| `ledTent` — LED / tente | cycle complet sous LED horticole dimensionnée, température maîtrisée, hauteur raisonnable | qualité du cycle complet |
| `greenhouse` — Serre (optionnel) | serre non chauffée en climat tempéré | récolte mûre et volume |
| `outdoorLongSummer` — Été long extérieur (optionnel) | climat à saison longue et chaude, sans serre | récolte mûre et volume |

Échelle commune : 1 très mauvais · 2 possible mais très limité · 3 viable avec contraintes ·
4 bien adapté · 5 excellent.

### 4.4 Lien avec les setups de l'utilisateur

Un setup de culture ([modèle](../superpowers/specs/2026-09-17-growing-setup-model-design.md)) se
traduit en un ou plusieurs modes par la fonction pure `domain/recommend/modesForSetup(setup)` :

| Blocs du setup | Modes |
| --- | --- |
| lumière `window` (et pas de `led`), intérieur | `windowsill` |
| lumière `led`, intérieur | `ledTent` |
| extérieur, `environment` sans abri, saison courte (`climate.seasonWeeks` sous 22 ou `summer` autre que `hot`) | `outdoorShortSummer` |
| extérieur, sans abri, saison longue | `outdoorLongSummer` |
| `environment.kind` = `greenhouse` | `greenhouse` |
| + contrainte `maxHeight` ou `environment.usableHeightCm` faible | ajoute `prunedCompact` |

Un setup sans lumière ni environnement renseignés ne donne aucun mode ; la recommandation retombe
alors sur `ratings.ease`.

## 5. Le pipeline de rédaction

1. Le propriétaire lance le [prompt de recherche](prompts/variety-research.md) et obtient l'analyse
   sourcée puis les données visuelles consolidées.
2. Un agent convertit ces deux sorties en un fichier `src/content/varieties/<id>.json` : le visuel
   remplit `label`, `verdict`, `note`, `text`, `strengths`, `weaknesses`, `closing` ; l'analyse
   remplit `why`, `estimated`, `sources`, les `tags`.
3. Le propriétaire fournit les images (héros, fruit, coupe…) dans `assets/content/varieties/<id>/`.
4. `npm run validate:content` doit passer ; le rendu est vérifié sur Expo Go par capture.

À terme, une variante du prompt de recherche produira le JSON directement, avec le schéma en entrée.
