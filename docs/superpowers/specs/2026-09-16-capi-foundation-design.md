# Capi — socle de l'application : design

Date : 2026-09-16. Statut : validé par le propriétaire section par section en conversation, en attente
de relecture du document écrit.

Ce document cadre le **socle** de Capi : le stack, l'architecture, les modèles de données, le design
system, la méthode de travail et la tranche verticale qui prouve l'ensemble. Il ne spécifie aucune
feature produit au-delà de cette tranche ; chaque feature aura sa propre spec, son plan et son
implémentation. Il servira de point de départ à `SPEC.md`.

## 1. Le produit en une page

Capi est une application mobile, hors ligne, sans serveur, pour les cultivateurs de piments. Elle
contient :

| # | Feature | État après le socle |
| --- | --- | --- |
| 1 | Catalogue des variétés (fiches éditoriales) | une fiche rendue ; le format est fixé |
| 2 | Guide de culture : 21 chapitres, ~190 sujets ([plan](../../content/guide-outline.md)) | plan chargé et validé ; aucune page rédigée |
| 3 | Plant doctor : diagnostic par symptômes, recherche | format fixé, aucun contenu |
| 4 | Setups de culture composables (mes emplacements) | table `setups` + schéma des blocs + formulaire minimal + liste ; 16 modèles en feature |
| 5 | Profil de goûts (arômes, piquant, aspect, rapidité) | table définie, pas d'écran |
| 6 | Recommandations de variétés par setup, phases et goûts | une fonction pure (`modesForSetup`) |
| 7 | Short-lists et décisions « je cultive X dans Y » | tables définies |
| 8 | Plants, phases (changement de setup au fil de l'année), timeline d'événements | tables définies |
| 9 | Photos de suivi, copie dans la galerie | table définie |
| 10 | Partage social d'une carte prête (variété, sol, âge…) | rien |
| 11 | Sauvegarde : export/import d'archive + backup système | format d'archive défini |
| 12 | Sauvegarde directe Google Drive / iCloud | rien — feature ultérieure |

Contraintes de produit décidées le 2026-09-16 :

- **Internationalisé dès la première chaîne.** Langues dans l'ordre : `fr`, puis `en`, `de`, `es`,
  `it`. Le socle livre `fr` complet et `en` partiel pour prouver le mécanisme.
- **Le contenu éditorial vit dans le repo**, en JSON validé par Zod, embarqué au build. La base
  locale ne contient que les données utilisateur.
- **Sauvegarde sans serveur** : export/import manuel d'une archive par les outils de l'OS, plus le
  backup système (Android Auto Backup, sauvegarde iCloud de l'appareil) pour la base. L'intégration
  Drive/iCloud directe vient plus tard.
- **Recommandations et diagnostic 100 % locaux et explicites** : scores calculés à partir des
  attributs structurés des fiches, arbre de diagnostic écrit dans le contenu. Pas de LLM.
- **Photos** : dossier privé de l'app (source de vérité) + copie dans un album « Capi » de la galerie,
  activable dans les réglages, activé par défaut.
- **Priorité à la qualité du design.** Le rendu de référence est celui des fiches fournies par le
  propriétaire ([docs/design/reference/](../../design/reference/)) : identité éditoriale, pas
  Material Design.
- **Lisibilité d'abord, pour un lecteur dyslexique sur petit téléphone** (décidé le 2026-09-17) :
  une seule colonne, jamais deux sections importantes côte à côte, textes surdimensionnés,
  microphrases plutôt que paragraphes, chiffres très grands ; quand c'est trop dense on enlève et on
  allonge, on ne réduit jamais la police. Le détail (justifications, sources) vit derrière un geste.
  Règle d'écriture : **PICTO + MOT-CLÉ + VALEUR** ; 3 à 5 informations par section ; jamais un bloc
  de 3 lignes ou plus ; peu d'images mais grandes ([charte](../../content/prompts/visual-charter.md)).
- **Deux lecteurs** (décidé le 2026-09-17) : un enfant de 11 ans, dyslexique, qui a tout à
  apprendre ; un adulte qui maîtrise la culture indoor et la science derrière, et veut réviser ou
  apprendre le reste (produits, dosages…). Conséquences : les fiches sont très visuelles et peu
  textuelles pour tous ; le contenu porte un **niveau** (`level` 1 débutant · 2 confirmé · 3 expert)
  sur chaque sujet du guide et chaque page, et le niveau détail des fiches est la couche experte.
  La façon dont l'app construit une **progression** (parcours, niveau lecteur, ce qui est montré ou
  replié) n'est pas encore spécifiée (section 11) ; le contenu est prêt pour elle.
- **Les piments ne sont que le commencement** (décidé le 2026-09-17, hors MVP). À terme un sélecteur
  de plantes ajoutera tomates, aromatiques, médicinales… (liste non définitive) ; le guide généraliste
  restera illustré par les piments, mais certains conseils s'ajusteront selon la plante choisie.
  Conséquence pour l'implémentation dès le socle : **une notion de culture (`crop`) existe partout
  où le contenu ou les données en dépendent, et vaut `chili` pour l'instant** — voir section 4.6.
  Aucun nom de table, de route, de clé i18n, de type ou de composant ne dit « piment » quand il veut
  dire « plante cultivée ».
- **Android d'abord, iOS ensuite**, sans Mac (EAS Build). Testé sur Expo Go pendant le socle.
- **100 % React Native / Expo**, aucun module natif Kotlin ou Swift écrit pour ce projet.
- Codé par Claude Code. **ChatGPT Codex est le second agent**, en charge des illustrations et, à
  l'occasion, de code sur la partie illustration de l'app ; `AGENTS.md` est le contrat commun,
  `TODO-IMAGES.md` sa liste de travail. Les images de contenu viennent de deux sources seulement :
  libres de droits (Wikimedia Commons, Creative Commons sans NC/ND, domaine public) ou générées à
  partir d'un prompt écrit par un agent ; chaque image a une entrée de manifeste (licence, auteur,
  URL ou prompt, texte alternatif) validée en CI ([docs/content/images.md](../../content/images.md)).

## 2. Stack

Décisions vérifiées contre l'état de l'écosystème au 2026-09-16.

| Rôle | Choix | Pourquoi |
| --- | --- | --- |
| Base | **Expo SDK 57** (React Native 0.86, React 19.2, New Architecture obligatoire) | Sorti le 2026-06-30 ; corrige la régression mémoire Hermes V1 du SDK 56 |
| Navigation | **Expo Router** | Routage par fichiers, tabs + stack sans configuration |
| UI | **Design system maison** — aucune librairie de composants | Les fiches de référence ne sont pas Material ; une librairie imposerait son look. Voir ADR 0002 |
| Styles | `StyleSheet` + tokens dans `src/ui/theme` | Une identité visuelle forte, peu de variantes ; pas besoin d'un compilateur de classes |
| Animations | `react-native-reanimated` (inclus dans Expo) | Micro-interactions |
| Feuilles | `@gorhom/bottom-sheet` | Feuilles modales natives en sensation, pur JS |
| SVG | `react-native-svg` | Coups de pinceau, icônes pleines colorées |
| Polices | `expo-font` + `@expo-google-fonts/*` | Chargement au démarrage |
| État | **Zustand** (+ middleware `persist` sur AsyncStorage) | Minimal ; ne porte que ce qui n'est ni contenu ni base |
| Données utilisateur | **expo-sqlite + Drizzle ORM** (`drizzle-kit` pour les migrations, `useLiveQuery`) | Schéma typé, migrations générées, réactivité |
| Contenu | **JSON + Zod** dans `src/content` | Décision produit ; validé en CI |
| Formulaires | **React Hook Form + Zod** (`@hookform/resolvers`) | Défaut le plus sûr ; même schéma Zod que le contenu |
| i18n | **i18next + react-i18next + expo-localization** | Standard, pluriels, interpolation |
| Photos | `expo-image-picker`, `expo-camera`, `expo-media-library`, `expo-image` | Tous Expo, compatibles Expo Go |
| Partage | `react-native-view-shot` + `expo-sharing` | Capture d'une carte en image, feuille de partage native |
| Fichiers / sauvegarde | `expo-file-system`, `expo-document-picker`, `expo-sharing`, `fflate` (ZIP) | Export/import sans compte |
| Qualité | TypeScript strict, ESLint (`eslint-config-expo` + règles de couches), Prettier, Jest (`jest-expo`) + React Native Testing Library | |
| CI | GitHub Actions | Même gate que localement |
| Build | EAS Build | iOS sans Mac |

Écartés : Flutter (ADR 0001), React Native Paper 5.15 / 6.0-alpha, Expo UI, Gluestack, NativeWind,
`react-native-unistyles` (exige un development build), TanStack Form, WatermelonDB,
`react-native-cloud-storage` (réservé à la feature 12).

Expo Go suffit pour tout le socle. Le premier besoin d'un development build (`expo-dev-client`)
sera l'OAuth de la feature 12.

## 3. Architecture

### 3.1 Arborescence

```
capi/
├── app/                      # Expo Router : uniquement des routes, fines
│   ├── _layout.tsx           # providers (thème, i18n, base), chargement des polices
│   └── (tabs)/               # PROVISOIRE : les entrées de l'app ne sont pas décidées (section 11)
│       ├── index.tsx         # Mes cultures (accueil)
│       ├── catalog/          # index.tsx + [slug].tsx
│       ├── guides/           # index.tsx (chapitres) + [chapter]/index.tsx (sujets) + [chapter]/[topic].tsx
│       ├── doctor/
│       └── settings/         # setups, goûts, langue, sauvegarde
├── src/
│   ├── content/              # Contenu éditorial : données, pas de code métier
│   │   ├── varieties/*.json
│   │   ├── guides/index.json # le plan : chapitres → sujets
│   │   ├── guides/<chapter>/<topic>.json
│   │   ├── doctor/*.json
│   │   ├── schemas/          # Zod : le contrat de chaque type de contenu
│   │   └── index.ts          # charge + valide tout ; expose des collections typées
│   ├── domain/               # Logique pure : zéro import React / React Native / Expo
│   │   ├── recommend/
│   │   ├── doctor/
│   │   └── backup/
│   ├── db/                   # Drizzle : schema.ts, migrations/, repositories
│   ├── stores/               # Zustand
│   ├── features/             # Un dossier par feature : écrans composés + hooks
│   ├── ui/                   # Design system : theme/, components/, icons/
│   ├── i18n/                 # init + locales/{fr,en,…}.json
│   └── services/             # wrappers Expo : photos, partage, fichiers, galerie
├── assets/                   # polices, images de contenu, coups de pinceau
├── scripts/                  # validate-content, …
├── docs/
│   ├── decisions/            # ADR
│   └── superpowers/{specs,plans}/
├── AGENTS.md  CLAUDE.md  TODO.md  SPEC.md  README.md
```

### 3.2 Les quatre règles de dépendance

Vérifiées par ESLint (`import/no-restricted-paths`) ; une violation fait échouer le gate.

1. **`domain/` n'importe rien de `react`, `react-native`, `expo*`.** Tout ce qui se décide (score,
   diagnostic, format d'archive, dérivation d'un type de contexte) est là, testable en Jest pur.
2. **`content/` est de la donnée.** Le code n'y lit rien directement : il passe par
   `content/index.ts`, qui expose des collections déjà validées et typées par inférence Zod.
3. **`app/` ne contient que des routes** qui rendent un écran de `features/`. Aucune logique, aucun
   style.
4. **`ui/` ne connaît ni la base, ni le contenu, ni les features.** `RatingRow` reçoit un entier et
   un jeu d'icônes ; il ne sait pas ce qu'est une variété.

### 3.3 Flux de données

Contenu (statique, en mémoire) + tables utilisateur (SQLite via Drizzle, `useLiveQuery`) →
`domain/` calcule → `features/` compose avec `ui/` → `app/` route. Zustand porte uniquement ce qui
n'est ni contenu ni persistant en base : langue choisie, filtres courants, préférences d'affichage.

## 4. Contenu éditorial

### 4.1 Localisation du contenu

Chaque champ textuel est un objet `{ fr: string, en?: string, de?: string, es?: string, it?: string }`.
Zod impose `fr` ; l'app retombe sur `fr` si la langue courante manque. Identifiants, nombres, notes
et énumérations sont indépendants de la langue. Le type `LocalizedText` et son schéma vivent dans
`content/schemas/common.ts`.

### 4.2 Variété

La structure complète — dix sections dans l'ordre d'affichage, modèle JSON, énumérations partagées,
définition des modes de culture, pipeline de rédaction — est dans
[docs/content/variety-card-structure.md](../../content/variety-card-structure.md), établie le
2026-09-17 à partir des prompts du propriétaire ([recherche](../../content/prompts/variety-research.md),
[fiche visuelle](../../content/prompts/variety-visual-card.md)). Ce qui compte pour l'architecture :

- **Deux niveaux dans une fiche** : le *visuel* (notes, chiffres, microphrases — obligatoire) et le
  *détail* (justification de chaque note, provenance documenté/estimé, sources — derrière « En savoir
  plus »). Une seule source de vérité, un seul fichier `content/varieties/<id>.json`.
- **Cinq évaluations** (goût, force, rapidité, facilité, productivité), notes de 1 à 5 par pas de 0,5,
  chacune avec une microphrase et une justification.
- **Modes de culture notés** : `outdoorShortSummer`, `windowsill`, `prunedCompact`, `ledTent`
  obligatoires ; `greenhouse`, `outdoorLongSummer` optionnels. C'est ce bloc que le moteur de
  recommandation croise avec les setups de l'utilisateur (`modesForSetup`).
- **Données affichées et données de calcul séparées** : `text` (localisé, affiché) à côté de
  `tags` / `range` / `onset` (énumérations, jamais affichées telles quelles). Les énumérations
  (`aromaTag`, `colorTag`, `shapeTag`, `useTag`…) sont partagées avec le profil de goûts.
- **Provenance** : `estimated[]` liste les faits qui sont des estimations ; l'écran les préfixe
  d'un « ~ ».
- Bornes validées : 4 lignes d'identité, 5 évaluations, 5 informations clés, 3 lignes de
  reproduction, 4 lignes de fruit visibles, 4 à 6 points forts, 4 à 6 faiblesses, une accroche, une
  phrase de fin.

### 4.3 Guide

Le guide est **un livre à lire** : une entrée de l'app parmi d'autres (plant doctor, mes emplacements
de culture, choisir mon piment, suivre mes cultures…), pas l'organisation de l'app. Son plan —
21 chapitres, environ 190 sujets — est un
brouillon du propriétaire daté du 2026-09-17 ([docs/content/guide-outline.md](../../content/guide-outline.md))
et **peut évoluer** : il est donc une donnée, pas du code. Réorganiser le guide = éditer un fichier.

**Plan** : `content/guides/index.json` liste les chapitres dans l'ordre, chacun avec ses sujets
dans l'ordre :

```jsonc
{
  "chapters": [
    {
      "id": "decouvrir-le-piment",
      "number": 1,
      "title": { "fr": "Découvrir le piment" },
      "topics": [
        { "id": "cycle-de-vie", "title": { "fr": "Cycle de vie" }, "kind": "page", "status": "planned" },
        { "id": "comprendre-l-ec", "title": { "fr": "EC" }, "kind": "page", "status": "published" }
      ]
    },
    {
      "id": "diagnostic",
      "number": 13,
      "title": { "fr": "Diagnostic / plant doctor" },
      "topics": [
        { "id": "feuilles-jaunes", "title": { "fr": "Feuilles jaunes" }, "kind": "feature",
          "route": "/doctor?symptom=feuilles-jaunes" }
      ]
    }
  ]
}
```

- `kind` : `page` (une page de guide en blocs, fichier `content/guides/<chapter-id>/<topic-id>.json`)
  ou `feature` (une entrée qui ouvre une feature de l'app par sa `route`). Les chapitres
  13 — Diagnostic et 21 — Encyclopédie sont composés d'entrées `feature` vers le plant doctor et le
  catalogue.
- `status` : `planned` (pas de fichier, affiché grisé « à venir »), `draft` (fichier présent,
  visible en développement seulement), `published`.
- La navigation du guide (liste des chapitres, liste des sujets, précédent/suivant) est **dérivée du
  plan**, jamais écrite en dur.
- Validation : chaque sujet `page` non `planned` a son fichier ; chaque fichier est référencé par le
  plan ; chaque `route` de `feature` existe dans `app/` ; les numéros de chapitre sont uniques
  et croissants.

**Page** : un fichier `content/guides/<chapter-id>/<topic-id>.json` : un en-tête (`id`, `title`,
`kicker`, `subtitle`, `hero`) et une liste de **blocs typés**. Chaque type de bloc correspond à un composant du design
system ; Zod valide chaque type avec ses champs propres via une union discriminée sur `type`.

Types de blocs du socle, extraits de la fiche « Comprendre l'EC » :

| Bloc | Contenu | Composant |
| --- | --- | --- |
| `definition` | icône, titre, texte, encart de puces | `Card` + `KeyPoints` |
| `steps` | étapes numérotées (image, titre, sous-titre), encart d'alerte optionnel | `StepFlow` + `Callout` |
| `stageTable` | lignes : image, icône, titre, sous-titre, valeur, couleur de stade, commentaire | `StageTable` |
| `doDont` | deux colonnes (image, liste ✓ / liste ✗) | `DoDont` |
| `keyPoints` | liste à icônes + post-it optionnel | `KeyPoints` + `StickyNote` |
| `materials` | liste de matériel : image, nom (protocole KNO₃) | `MaterialsRow` |
| `formula` | une formule ou un ratio en très grand (« 0,10 g + 50 mL = 0,20 % ») | `Formula` |
| `stepGrid` | étapes numérotées, chacune avec image, titre, microphrase, valeur optionnelle | `StepGrid` |
| `dosageTable` | lignes : image du stade, stade, sous-titre, dose en très grand dans une puce colorée (Plagron Cocos A+B) | `DosageTable` |
| `examples` | conversions : « pour 1 L → 1,5 mL A + 1,5 mL B » | `ExamplesList` |
| `important` | encart : liste ✓ et liste ✗ (« eau seule dans les cubes » / « pas de KNO₃ dans le cube ») | `Callout` + `DoDont` |

Un nouveau type de bloc = un schéma + un composant. **Jamais de Markdown libre** dans un guide.
Chaque page et chaque sujet du plan portent un `level` (1, 2 ou 3) ; une page peut aussi marquer
un bloc `level: 3` pour le replier par défaut au lecteur débutant. Les pages « produit » (dosages
d'un produit du commerce, ex. Plagron Cocos A+B) sont des pages du chapitre Nutrition avec un
en-tête `product` (`brand`, `name`, `kind`) ; un éventuel catalogue de produits est *awaiting
specification*.

### 4.4 Diagnostic (plant doctor)

`content/doctor/*.json` : un graphe de nœuds. Nœud `question` : `{ id, type: "question", text,
answers: [{ label, next }] }`. Nœud `diagnosis` : `{ id, type: "diagnosis", title, causes[],
remedies[], relatedGuides[], page }`. Une liste `symptoms` taggée alimente la recherche texte. La
validation vérifie que chaque `next` et chaque `relatedGuides` pointe vers un nœud ou un guide
existant.

Une `diagnosis` renvoie vers une **page de diagnostic** (`content/doctor/pages/<id>.json`), en
blocs comme un guide, avec les types propres au diagnostic, extraits de la fiche « Carence en
magnésium » : `annotatedPhoto` (grande photo de la plante + vignettes zoomées reliées par des
flèches : « bas d'abord », « jaune entre les nervures », « taches brunes »), `where` (où sur la
plante : vieilles feuilles / jeunes feuilles / partout, avec image), `compare` (bonne feuille ✓ /
mauvaise feuille ✗, deux grandes images), `actions` (que faire : 3 à 5 lignes picto + mot-clé),
`keySign` (le signe clé, deux photos côte à côte — la seule paire autorisée, parce que c'est une
comparaison — et une microphrase « bas jaune + nervures vertes = manque de Mg »), `lookFirst`
(la consigne finale : « regarde les vieilles feuilles d'abord »).

### 4.5 Validation

`npm run validate:content` (script dans `scripts/`) charge tout le contenu, exécute les schémas,
vérifie les références croisées (guides liés, images présentes **et inscrites au manifeste**
`content/images.json` avec licence ou prompt et texte alternatif, identifiants d'énumération,
niveaux valides) et échoue avec un message qui nomme le fichier et le champ. Il tourne dans le gate et en CI. Le même
chargement est exécuté par `content/index.ts` au démarrage de l'app, en mode développement
uniquement.

### 4.6 Multi-cultures : ce que le socle prépare sans le construire

Le sélecteur de plantes est hors MVP ; le socle se contente de ne rien lui fermer.

- **`content/crops/<id>.json`** définit une culture : `id` (`chili`), `name`, `icon`, et ce qui est
  propre à la culture dans le contenu : les **axes d'évaluation** (pour le piment : goût, force,
  rapidité, facilité, productivité), les **modes de culture** notés sur ses fiches, les énumérations
  de fruit (arômes, formes, brûlure). Le socle ne livre que `chili.json` ; le code lit ces listes
  dans la définition de la culture au lieu de les coder en dur.
- **Une variété appartient à une culture** : champ `crop` obligatoire. Le schéma d'une variété est
  un tronc commun (identité, images, évaluations, modes, informations clés, points forts et
  faiblesses, sources) plus un bloc propre à la culture (`chili` : Scoville, type de brûlure,
  reproduction…), discriminé par `crop`. Ajouter une culture = un fichier de définition + un bloc
  de schéma, pas une refonte.
- **Le guide est commun, ajustable** : une page ou un bloc peut porter `crops: ["tomato"]` (visible
  seulement pour ces cultures) ou `variants` par culture (le même bloc, des valeurs différentes :
  une plage d'EC pour le piment, une autre pour la tomate). Sans `crops`, le contenu vaut pour
  toutes. Le chapitre 21 « Encyclopédie » et le plant doctor sont filtrés par la culture choisie.
- **Les setups sont déjà indépendants de la culture.** Un plant porte la culture de sa variété (ou
  un `crop` explicite s'il est en variété libre). Le profil de goûts est **par culture** (la force
  n'a pas de sens pour une aromatique).
- **Le moteur** reçoit la définition de la culture (axes, modes) en paramètre ; il n'importe jamais
  une constante `chili`.
- **Nommage** : `catalog`, `varieties`, `plants`, `crop` — jamais `pepper`, `chili` ni `piment`
  dans un identifiant qui veut dire « plante cultivée ». Les textes visibles disent « piment » tant
  qu'il n'y a qu'une culture ; ce sont des clés i18n, elles changeront avec le sélecteur.

## 5. Données utilisateur

SQLite via expo-sqlite, schéma Drizzle dans `src/db/schema.ts`, migrations générées par
`drizzle-kit` dans `src/db/migrations/`, appliquées au démarrage par `useMigrations`.

Le modèle des **setups de culture, plants, phases, événements et photos** est défini dans
[2026-09-17-growing-setup-model-design.md](2026-09-17-growing-setup-model-design.md) : un setup
est une composition de blocs indépendants et optionnels (emplacement, environnement, lumière,
contenant, substrat, irrigation, nutrition, climat, ventilation, contraintes, objectifs) stockée en
document JSON validé par Zod ; un plant traverse des phases, chaque phase utilise un setup. Ce
document a remplacé la table `zones` du 2026-09-16, qui ne représentait qu'« un pot + du terreau +
une lampe ».

| Table | Colonnes | Notes |
| --- | --- | --- |
| `setups` | `id`, `name`, `blocks` (JSON `Setup`, `schemaVersion`), `archived`, `createdAt`, `updatedAt` | `domain/recommend/modesForSetup` traduit un setup en modes de culture notés sur les fiches |
| `plants` | `id`, `crop`, `varietyId?`, `customVariety?`, `nickname?`, `count`, `origin`, `startedAt`, `status`, `endedAt?`, `endReason?`, `notes` | un individu ou un lot ; `crop` = celle de la variété, ou explicite en variété libre ; une vivace reste active plusieurs années |
| `phases` | `id`, `plantId`, `position`, `kind` (ouvert), `setupId`, `startedAt`, `plannedEndAt?`, `endedAt?`, `notes` | la phase courante est celle sans `endedAt` ; déplacer = clore + ouvrir |
| `events` | `id`, `plantId`, `at`, `kind` (ouvert), `data` (JSON), `note?` | la timeline factuelle |
| `photos` | `id`, `plantId`, `at`, `localUri`, `galleryAssetId?`, `caption?` | `localUri` = dossier privé ; `galleryAssetId` = copie galerie |
| `taste_profile` | une ligne **par culture** : `crop`, `prefs` (JSON validé par le schéma de goûts de la culture : pour `chili`, `heatMin`, `heatMax`, `aromas`, `appearance`, poids des axes) | |
| `shortlists` | `id`, `name`, `createdAt` | |
| `shortlist_items` | `id`, `shortlistId`, `varietyId`, `setupId?`, `note`, `decided` | `decided` = « je le cultive là » → crée un plant et sa première phase |

Règles :

- `varietyId` référence l'`id` du contenu, jamais une copie des données de la fiche.
- Le socle ne crée que `setups` ; les autres tables sont **définies** (ici et dans le document des
  setups) et créées par la feature qui les utilise, avec leur migration.
- Les blocs d'un setup sont un document JSON validé par Zod (`schemaVersion`) : ajouter un champ à
  un bloc modifie un schéma, pas une migration SQL. Les `kind` sont des énumérations **ouvertes** :
  valeur connue proposée et comprise par le moteur, ou chaîne libre acceptée et neutre.
- Identifiants : chaînes UUID générées côté app (`expo-crypto`).

**Archive de sauvegarde** (`domain/backup`, feature 11) : un ZIP contenant `manifest.json`
(`schemaVersion`, `appVersion`, `exportedAt`), `data.json` (dump de toutes les tables) et `photos/`.
L'import refuse une archive dont `schemaVersion` est plus récent que celui de l'app. Le socle ne
livre que ce paragraphe ; il fixe le contrat.

Le socle livre pour le guide : le schéma du plan, `index.json` rempli avec les 21 chapitres et
tous leurs sujets en `planned` (sauf les entrées `feature`), et l'écran de navigation
chapitres → sujets. Aucune page rédigée : la fiche « Comprendre l'EC » sera la première, dans la
feature 2.

**Partage social** (feature 10) : pas de table. Une carte composée à la volée (variété, setup de la
phase courante, âge en jours, dernier événement, photo) rendue par `ui/` et capturée en image.

## 6. Design system

### 6.1 Référence

Les fiches fournies les 2026-09-16 et 2026-09-17 (Carolina Reaper en plusieurs variantes dont une
série de six écrans, Quickfire F1, Aji Charapita ; Comprendre l'EC) sont la référence visuelle,
dans `docs/design/reference/`. La série en six écrans est la plus proche de la cible : une
colonne, une grande carte par information, textes surdimensionnés. Leur identité : papier crème texturé, bandeaux rouges
au pinceau, titres condensés en capitales noires avec un mot en rouge brossé, annotations
manuscrites fléchées, cartes blanches arrondies à ombre douce, icônes pleines colorées, panneaux
teintés vert (points forts) et rouge (faiblesses), puces de valeur colorées par stade, post-it.

### 6.2 Tokens (`src/ui/theme`)

Valeurs de départ, à ajuster visuellement pendant la tranche verticale :

| Token | Valeur | Rôle |
| --- | --- | --- |
| `color.paper` | `#F4EFE6` + texture légère | fond de tous les écrans |
| `color.surface` | `#FFFFFF` | cartes |
| `color.ink` | `#111111` | titres, texte fort |
| `color.inkMuted` | `#6B6B6B` | sous-titres, commentaires |
| `color.brushRed` | `#D2261C` | bandeaux, mot display, croix |
| `color.leafGreen` | `#2E8B3A` | points forts, coches, bandeaux verts |
| `color.stage.{seedling,growth,flowering,fruiting,production}` | `#4FA3E0`, `#7CC24A`, `#F2B233`, `#F28C28`, `#D2261C` | puces de valeur par stade |
| `color.accent.{purple,sun,basket}` | `#7B3FA0`, `#F5B800`, `#B23A1E` | icônes de notation |
| `color.iconOff` | `#C9C9C9` | icône de note non atteinte |
| `color.stickyNote` | `#FFF3B0` | post-it |
| `radius.{sm,md,lg}` | 8, 16, 24 | |
| `space.{xs,sm,md,lg,xl}` | 4, 8, 16, 24, 32 | |
| `shadow.card` | ombre douce, faible opacité | cartes |

Typographie (Google Fonts via `expo-font`) :

| Rôle | Police | Usage |
| --- | --- | --- |
| `display` | Anton | « CAROLINA », capitales condensées grasses |
| `brush` | Permanent Marker | « REAPER », titres des bandeaux |
| `hand` | Caveat | annotations, post-its, tagline |
| `kicker` | Oswald | « CAPSICUM CHINENSE », capitales espacées |
| `body` | Inter — à confronter à Lexend ou Atkinson Hyperlegible sur capture, lisibilité dyslexique oblige | tout le reste, en grand |

Les coups de pinceau sont des assets SVG ou PNG avec alpha dans `assets/brush/`, en quelques
variantes (rouge, vert, court, long), générés initialement par le propriétaire puis figés.

Mode clair uniquement pour le socle. Les tokens sont structurés (un objet `theme` passé par
contexte) pour permettre un thème sombre plus tard sans réécrire les composants.

### 6.3 Vocabulaire de composants (`src/ui/components`)

Chaque composant éditorial correspond à un motif visible sur les fiches de référence.

- **Structure** : `Screen` (papier + safe area + scroll), `Card`, `Text` (variantes `display`,
  `brush`, `hand`, `kicker`, `title`, `body`, `muted`), `Button`, `TextField`, `Select`, `Chip`,
  `Sheet`, `Dialog`, `Toast`.
- **Éditorial** : `PageHeader` (kicker + titre noir/rouge + sous-titre + image + `Annotation`),
  `Annotation` (texte manuscrit + flèche), `BrushBanner` (rouge ou vert), `InfoRow` (icône + libellé
  + valeur), `RatingRow` (icône, libellé, 5 icônes pleines/éteintes, « 3/5 »), `HeroPhoto`,
  `TintedPanel` (bandeau + liste ✓ ou ✗), `StepFlow` + `Callout`, `StageTable`, `DoDont`,
  `KeyPoints`, `StickyNote`, `Tagline`.
- **Icônes** (`src/ui/icons`) : jeu SVG maison, plein et coloré. Pas de police d'icônes Material.

Tous les composants éditoriaux respectent la règle de lisibilité de la section 1 : une colonne,
tailles de texte au-dessus de ce qui paraît normal, jamais de petit caractère ; chaque information
suit **PICTO + MOT-CLÉ + VALEUR** (`InfoRow` en est la forme canonique). `ModeCard` et
`FactCard` (une grande carte par mode / par information clé), `MaterialsRow`, `Formula`,
`StepGrid`, `DosageTable`, `ExamplesList`, `AnnotatedPhoto`, `Compare`, `KeySign` rejoignent
le vocabulaire ; ils sont créés par la feature qui rend leur bloc.

Le socle livre : `Screen`, `Text`, `Card`, `Button`, `TextField`, `Select`, `BrushBanner`,
`InfoRow`, `RatingRow`, `PageHeader`, `Annotation`, `TintedPanel`, et les icônes nécessaires à la
fiche Carolina Reaper. Le reste est créé par la feature qui en a besoin.

### 6.4 Vérification visuelle

L'agent ne voit pas l'écran. La qualité visuelle est vérifiée par le propriétaire sur Expo Go :
l'agent livre, demande une capture, le propriétaire commente, l'agent itère. Une tâche UI est
« écrite, non vérifiée » tant que le propriétaire n'a pas validé la capture. La skill
`frontend-design` est invoquée par l'agent au moment d'implémenter `ui/`.

## 7. Internationalisation

- i18next initialisé dans `src/i18n/index.ts`, langue par défaut celle de l'appareil si supportée,
  sinon `fr`. Changement de langue dans les réglages, persisté par Zustand.
- Chaînes d'interface dans `src/i18n/locales/<lang>.json`, organisées par feature. **Aucune chaîne
  visible en dur dans un composant ou un écran** — c'est la règle la plus facile à casser, une
  chaîne à la fois ; elle s'applique dès la première ligne de code UI.
- Le contenu éditorial est localisé par champ (section 4.1), pas par i18next.
- Formats de date et de nombre via `Intl` avec la locale courante.

## 8. Méthode et documents

Modèle repris d'ideashards (`C:/code/ideashards`) et adapté.

| Fichier | Autorité |
| --- | --- |
| `SPEC.md` | **Le produit.** Vision, les douze features avec leur état (*socle* / *spécifiée* / *awaiting specification*), modèle de contenu, design system. Une feature non spécifiée ne se construit pas par inférence. |
| `AGENTS.md` | **La méthode.** Autorité des documents, règles de dépendance, i18n obligatoire, contenu = données validées, quality gate, git, ADR. Indépendant de l'outil. |
| `CLAUDE.md` | **Spécificités Claude Code.** PowerShell, Expo Go et vérification visuelle par le propriétaire, skills superpowers (brainstorming → spec → plan par feature), sous-agents. |
| `TODO.md` | **Le plan.** Une case par tâche ; section « Socle », puis une section par feature, mince tant qu'elle n'est pas attaquée. Cocher quand le gate passe. |
| `docs/decisions/` | **Les raisons.** Un ADR court par décision. |
| `TODO-IMAGES.md` | **Les images à produire**, pour Codex : une entrée par image avec chemin, taille, style, prompt, statut. |

ADR initiaux :

1. React Native + Expo plutôt que Flutter — l'argument décisif est le pipeline iOS sans Mac (EAS
   Build) ; Flutter serait à égalité avec un Mac.
2. Design system maison plutôt que Material (React Native Paper) — les fiches de référence ne sont
   pas Material ; posséder chaque pixel.
3. Contenu éditorial dans le repo, JSON validé par Zod — une fiche = un fichier, relu en diff,
   validé en CI.
4. Sauvegarde par export/import + backup système ; Drive direct différé — zéro OAuth, zéro
   development build pour la première version.
5. Recommandations et diagnostic locaux par règles explicites — testable, hors ligne, explicable.

### 8.1 Quality gate

Depuis la racine, chaque code de sortie lu séparément :

```powershell
npm run lint              # eslint : config expo + règles de couches
npm run typecheck         # tsc --noEmit, strict
npm run test              # jest-expo + React Native Testing Library
npm run validate:content  # Zod + références croisées + images
npx expo-doctor
```

La même séquence tourne en GitHub Actions (`.github/workflows/ci.yml`) à chaque push.

### 8.2 Git et dépôt

Dépôt **`capi`**, privé, dans l'espace personnel GitHub du propriétaire, créé avec `gh`. Branche
`main`. Le répertoire local est `C:/code/capsicum`. Commit et push à chaque étape autonome ; pas
de branches sauf demande. Messages de commit lisibles six mois plus tard : quoi et pourquoi.

## 9. Tranche verticale du socle

Une fiche, un formulaire, toutes les couches traversées une fois.

1. **Scaffold** : `create-expo-app` (template blank TypeScript), Expo Router, nettoyage du template,
   TypeScript strict, ESLint + Prettier, Jest, `.gitignore`, structure de dossiers de la section 3.
2. **Design system** : `ui/theme` (tokens, polices), `Screen`, `Text`, `Card`, `Button`,
   `TextField`, `Select`, `BrushBanner`, `InfoRow`, `RatingRow`, `PageHeader`, `Annotation`,
   `TintedPanel`, `ModeCard`, `FactCard`, icônes de la fiche.
3. **Contenu** : schémas Zod (`common`, `enums`, `variety`, `guideIndex`, `guidePage`, `doctor`),
   `content/index.ts`, `carolina-reaper.json` avec ses images, `guides/index.json` avec les
   21 chapitres et leurs sujets, `scripts/validate-content.ts`.
4. **Fiche** : route `catalog/[slug]`, écran `features/catalog/VarietyScreen` qui rend la fiche
   Carolina Reaper depuis le JSON validé, en `fr`, avec bascule `en` pour prouver le mécanisme.
   C'est la preuve du design ; validée par capture d'écran. Plus la navigation du guide :
   `guides/index` (chapitres) et `guides/[chapter]` (sujets, grisés si `planned`), dérivées de
   `guides/index.json`.
5. **Base** : Drizzle + expo-sqlite, table `setups`, migration, repository ; schéma Zod du document
   `Setup` (`domain/setup/schema.ts`) ; `SetupForm` minimal (nom, `location.kind`,
   `environment.kind`, une source de lumière, `container.kind` + volume) en React Hook Form + Zod ;
   liste réactive (`useLiveQuery`) sous `settings/setups` ; un modèle de setup dans
   `content/setups/` pour prouver le mécanisme.
6. **Domaine** : `domain/recommend/modesForSetup.ts` — traduit un setup en modes de culture.
   Première fonction pure, testée : étagère LED + hauteur max → `ledTent` + `prunedCompact` ;
   fenêtre → `windowsill` ; jardin été court sans abri → `outdoorShortSummer` ; serre →
   `greenhouse` ; setup vide → `[]`. Plus le schéma qui refuse `volumeL` en pleine terre.
7. **État** : store Zustand de langue, persisté ; réglage dans `settings`.
8. **Tests** : validation du contenu (et un fichier volontairement invalide rejeté), `modesForSetup`,
   schéma `Setup` (un document invalide rejeté), rendu de `RatingRow`, soumission de `SetupForm`.
9. **Méthode** : `AGENTS.md`, `CLAUDE.md`, `TODO.md`, `SPEC.md`, `README.md`, cinq ADR, CI, dépôt
   GitHub, premier push.

Hors socle, listés dans `TODO.md` comme features à spécifier chacune par brainstorming → spec →
plan : catalogue complet, pages du guide (chapitre par chapitre), plant doctor, goûts, recommandations, short-lists, cultures et
timeline, photos et galerie, partage, export/import, Drive direct, thème sombre, langues `de`/`es`/`it`,
build iOS.

## 10. Tests et gestion d'erreur

- **`domain/`** : Jest pur, sans mock React Native. Toute fonction de décision a un test, et un
  test qui la voit refuser quelque chose.
- **Contenu** : la validation fait partie de la suite de tests ; un fixture invalide dans
  `content/__fixtures__/` prouve que le validateur refuse.
- **`ui/`** : React Native Testing Library pour le rendu et les props ; l'apparence est vérifiée
  par capture.
- **`db/`** : tests de repository sur une base en mémoire (`expo-sqlite` en Jest via mock, ou
  `better-sqlite3` derrière Drizzle pour les tests — à trancher dans le plan, au premier test).
- **Erreurs** : une fiche invalide au démarrage en développement affiche l'erreur nommée (fichier,
  champ) ; en production le contenu est validé en CI donc réputé valide. Une migration qui échoue
  bloque l'app sur un écran d'erreur explicite plutôt que de continuer sur un schéma inconnu.

## 11. Ce que cette spec ne décide pas

- Le contenu réel du catalogue, des pages du guide et du diagnostic : produit par feature, fiche
  par fiche. Le plan du guide lui-même est un brouillon et évoluera avec le contenu.
- L'algorithme de scoring des recommandations au-delà de `modesForSetup` (capacité lumineuse
  survivre/produire, volume racinaire, fenêtre de saison, facteur limitant) : feature 6.
- Le détail des écrans autres que la fiche variété et le formulaire minimal de setup.
- Le thème sombre, les langues au-delà de `fr`/`en`, iOS.
- **Le sélecteur de plantes** (tomates, aromatiques, médicinales…) : hors MVP. Décidé : `crop`
  partout dès le socle, `chili` seule culture livrée, rien de codé en dur (section 4.6).
- **La progression** : comment l'app adapte ce qu'elle montre au lecteur (réglage de niveau,
  parcours d'apprentissage, blocs repliés, quiz ou pas). Décidé : le contenu porte un `level`, le
  niveau détail des fiches est la couche experte, et rien n'est caché à qui veut voir.
- **Les entrées de premier niveau de l'app** (quels onglets, quel accueil, dans quel ordre). Le
  propriétaire y réfléchira ; les onglets de la section 3.1 sont un échafaudage provisoire pour
  atteindre les écrans du socle. Ce qui est décidé : le guide est un livre, une entrée parmi
  d'autres, et n'organise pas l'app.
