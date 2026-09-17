# Capi — socle de l'application : design

Date : 2026-09-16. Statut : validé par le propriétaire section par section en conversation, en attente
de relecture du document écrit.

Ce document cadre le **socle** de Capi : le stack, l'architecture, les modèles de données, le design
system, la méthode de travail et la tranche verticale qui prouve l'ensemble. Il ne spécifie aucune
feature produit au-delà de cette tranche ; chaque feature aura sa propre spec, son plan et son
implémentation. Il servira de point de départ à `SPEC.md`.

## 1. Le produit en une page

La source du produit est la [vision](../../product/vision.md) du propriétaire (2026-09-17). En une
phrase : **« Décris où tu peux cultiver. Dis-moi ce que tu aimes et quelles graines tu as. Je te
montre quoi planter, où et quand, et pourquoi. »** L'app répond à *quoi planter ? où ? quand ?* en
croisant les espaces de culture, leurs contraintes réelles, le climat et la saison, les graines
disponibles, les préférences et un catalogue structuré ; puis elle accompagne : Découvrir →
Planifier → Planter → Suivre → Diagnostiquer → Partager. Hors ligne, sans serveur, piments d'abord.

Features, dans l'ordre de priorité du MVP (vision §22) :

| # | Feature | Vision | État après le socle |
| --- | --- | --- | --- |
| 1 | UX très visuelle et lisible (design system) | §2, §3 | tokens, polices, composants de la fiche |
| 2 | Catalogue piments : recherche, filtres, tris, classements, comparaison | §4, §5, §7 | une fiche rendue ; format, axes et filtres définis par la culture |
| 3 | Mes graines : ❤️ ça m'intéresse / 📦 j'ai les graines | §8 | table définie |
| 4 | Setups de culture composables (lieux) | §9, §10, §11, §12 | table `setups` + schéma des blocs + formulaire minimal + liste ; modèles en feature |
| 5 | Emplacements : libre / en réflexion / planifié / planté ; candidats | §13 | tables définies |
| 6 | Recommandations quoi / où / quand, expliquées | §14, §15 | contrat du moteur (section 11) + première fonction pure |
| 7 | Fiches variétés mobiles (dix sections, mode expert) | §6 | la fiche Carolina Reaper |
| 8 | Plants, phases, suivi photo, timeline visuelle | §16 | tables définies |
| 9 | Sauvegarde fiable : export/import + backup système ; jamais derrière le paywall | §19 | format d'archive défini |
| 10 | Plant doctor : part de ce qu'on voit, actions simples, plusieurs diagnostics possibles | §17 | *secondaire* — format fixé |
| 11 | Guides : mini-guides visuels, puis le livre en 21 chapitres | §18 | *secondaire* — plan chargé, aucune page |
| 12 | Partage externe : montrer sa plante / demander de l'aide | §20 | *secondaire* — rien |
| 13 | Accès gratuit / payant (freemium à déblocage simple) | §21 | contenu et features portent un `access` ; rien de payant dans le socle |
| 14 | Sauvegarde directe Google Drive / iCloud | — | ultérieure |
| 15 | Assistant de setup : « quel setup pour moi ? », comparatif, compromis expliqués, questions de négociation ([design](2026-09-17-setup-advisor-design.md)) | — | `profile` sur les modèles de setup, page `story` |

Hors MVP, explicitement reportés mais que le modèle de contenu doit permettre (vision §23) : site
public, livres, fiches papier automatisées, QR codes, réseau social propriétaire, analyse IA des
photos, agrégation statistique. Le contenu étant du JSON dans le repo, indépendant de React Native,
il est réutilisable par un site ou un générateur de fiches sans changement.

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
  Le **fil directeur de la densité** est le corpus de fiches brouillon ChatGPT
  ([inventaire](../../content/draft-cards-inventory.md)) : elles ne sont pas réutilisées dans
  l'app, mais chaque page doit être aussi peu textuelle qu'elles.
- **Deux lecteurs** (décidé le 2026-09-17) : un enfant de 11 ans, dyslexique, qui a tout à
  apprendre ; un adulte qui maîtrise la culture indoor et la science derrière, et veut réviser ou
  apprendre le reste (produits, dosages…). Conséquences : les fiches sont très visuelles et peu
  textuelles pour tous ; le contenu porte un **niveau** (`level` 1 débutant · 2 confirmé · 3 expert)
  sur chaque sujet du guide et chaque page, et le niveau détail des fiches est la couche experte.
  La façon dont l'app construit une **progression** (parcours, niveau lecteur, ce qui est montré ou
  replié) n'est pas encore spécifiée (section 13) ; le contenu est prêt pour elle.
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
│       ├── guides/           # index.tsx (parcours) + [path]/index.tsx (pages) + page/[slug].tsx
│       ├── doctor/
│       └── settings/         # setups, goûts, langue, sauvegarde
├── src/
│   ├── content/              # Contenu éditorial : données, pas de code métier
│   │   ├── varieties/*.json
│   │   ├── pages/*.json      # pages de savoir, à plat
│   │   ├── paths/*.json      # parcours (curatés, contextuels)
│   │   ├── collections/*.json
│   │   ├── glossary/*.json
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

La structure complète — dix sections dans l'ordre d'affichage (vision §6), modèle JSON, énumérations
partagées, définition d'une culture, pipeline de rédaction — est dans
[docs/content/variety-card-structure.md](../../content/variety-card-structure.md), établie le
2026-09-17 à partir des prompts du propriétaire ([recherche](../../content/prompts/variety-research.md),
[fiche visuelle](../../content/prompts/variety-visual-card.md)). Ce qui compte pour l'architecture :

- **Deux niveaux dans une fiche** : le *visuel* (notes, chiffres, microphrases — obligatoire) et le
  *détail* (justification de chaque note, provenance documenté/estimé, sources — derrière « En savoir
  plus »). Une seule source de vérité, un seul fichier `content/varieties/<id>.json`.
- **Six gros scores** pour le piment (goût, force, précocité, facilité, productivité, petit pot),
  définis par la culture (`crops/chili.json`), de 1 à 5 par pas de 0,5, chacun avec une microphrase
  et une justification. **La force n'est jamais un bonus** : score descriptif, confronté à la
  préférence.
- **Critères universels, pas contextuels** (vision §4) : on ne stocke pas « adapté à 30 cm » ni
  « adapté à l'Auvergne » mais des **traits** — hauteur, largeur, port, besoin lumineux (niveau +
  PPFD min), tolérance au froid et à la chaleur, saison courte, maturation, volume racinaire, pot
  minimum et recommandé, tolérance à la taille, pérennité. C'est le moteur qui croise ces traits
  avec chaque setup et produit un verdict expliqué (section 11). Le bloc « modes de culture » de
  la v1 est retiré.
- **Conseils** (3 à 5 microphrases) et **mode expert** (identité, reproduction, Scoville précis,
  justifications, sources) ; `access` (`free` / `premium`) et `level` (1–3) sur chaque fiche.
- **Données affichées et données de calcul séparées** : `text` (localisé, affiché) à côté de
  `tags` / `range` / `onset` (énumérations, jamais affichées telles quelles). Les énumérations
  (`aromaTag`, `colorTag`, `shapeTag`, `useTag`…) sont partagées avec le profil de goûts.
- **Provenance** : `estimated[]` liste les faits qui sont des estimations ; l'écran les préfixe
  d'un « ~ ».
- Bornes validées : 6 scores, 3 lignes de plante, 3 lignes de fruit, 3 à 4 lignes de goût, 5 à 7
  traits visibles, 3 à 5 points forts, 3 à 5 faiblesses, 3 à 5 conseils, une accroche.

### 4.3 Guide

Le guide est **un livre à lire** : une entrée de l'app parmi d'autres (plant doctor, mes emplacements
de culture, choisir mon piment, suivre mes cultures…), pas l'organisation de l'app, et il reste
**secondaire par rapport au planificateur** (vision §18). Son plan officiel est
[docs/content/guide-plan.md](../../content/guide-plan.md) (v1.2 : 658 pages en 32 domaines,
parcours, collections, câblage, lots de rédaction), issu du plan en 32 rubriques du propriétaire
et de sa [lecture critique](../../content/knowledge-base-organisation.md). Le plan est un
inventaire : tout est `planned` jusqu'à rédaction ; on n'invente pas de contenu pour remplir.

**Quatre objets, pas un arbre** (décidé le 2026-09-17) :

```
content/
├── pages/<slug>.json          # une page de savoir, en blocs ; existe une seule fois
├── paths/<slug>.json          # un parcours : liste ordonnée de références de pages
├── collections/<slug>.json    # une vue calculée sur les variétés : requête + titre + intro
└── glossary/<slug>.json       # un terme : définition en une phrase, picto, page qui approfondit
```

**Page** : `{ id, title (L), summary (L, une microphrase), level 1|2|3, crops ["*"] | ["chili"],
tags[], aliases[] (synonymes de recherche), related[], prerequisites[], access, status, blocks[],
sources[] }`. Le slug est figé à la création, le titre est localisé. `crops: ["*"]` = page
universelle, écrite au neutre, avec un bloc `variants` par culture si une valeur diffère.

**Parcours** : `{ id, title, intro, kind: "curated" | "contextual", level?, items: [{ page } |
{ path }], showWhen?: { setup: {...}, phase?: [...], month?: [...] } }`. Curaté : « Commencer »
(niveau 1, l'enfant), « Comprendre ce que dit l'app »… Contextuel : « Coco », « Étagère LED »,
« Hivernage »… affiché quand un setup, une phase ou la saison de l'utilisateur correspond. Une page
peut figurer dans dix parcours ; son contenu est unique.

**Collection** : `{ id, title, intro, crop, query: { where: {...}, orderBy: ... } }`. Les listes
« piments pour… » sont **toujours** des collections calculées sur les traits (vision §4), jamais
des listes écrites à la main. Les classements de `crops/<id>.json` en sont aussi.

**Glossaire** : chaque terme s'ouvre d'un geste depuis n'importe quel texte grâce au balisage
`[[terme]]`, résolu à l'affichage.

**Navigation** : dérivée, jamais écrite en dur — l'écran « Guide » liste les parcours ; un parcours
liste ses pages ; précédent / suivant suit le parcours d'où l'on vient ; une page ouverte hors
parcours (depuis le moteur, le doctor, une fiche) affiche ses parcours d'appartenance.

**Statuts** : `planned` (titre seul, grisé « à venir »), `draft` (rédigée, visible en
développement), `published`.

**Blocs** : une page est une liste de **blocs typés**, union discriminée Zod sur `type`, un bloc =
un composant du design system. Types prévus, extraits des fiches de référence :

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
| `important` | encart : liste ✓ et liste ✗ | `Callout` + `DoDont` |
| `stageStrip` | les stades de développement en images (« mon plant à 2, 4, 8 semaines ») | `StageStrip` |
| `story` | retour d'expérience : chronologie « j'ai fait → il s'est passé → j'ai changé », première personne | `StoryTimeline` |
| `progression` | un problème en 5 étapes : plante entière + feuille par stade, « où ça commence / ça évolue comment / signe clé / que faire » (brouillons « Évolution d'une carence… ») | `ProgressionStrip` |
| `scale` | échelle verticale à paliers (thermomètre du piment, Scoville) : valeur, icône, conséquence | `Scale` |
| `monthCalendar` | mois par mois : image, action, sous-titre | `MonthCalendar` |
| `rankingTable` | rang, vignette, nom, scores en pictos, profil — le rendu d'une collection | `RankingTable` |
| `map` | carte à zones et étiquettes (familles de piments) | `MapFigure` |
| `crossSection` | coupe technique annotée (pot à mèches, couches du bac) | `CrossSection` |
| `comparison` | deux options côte à côte — la seule paire autorisée, parce que c'est une comparaison | `Comparison` |
| `testProtocol` | un test simple guidé (bocal, boudin, trou d'eau) : matériel, étapes, lecture du résultat | `StepGrid` + `Compare` |
| `variants` | un même bloc avec des valeurs par culture, par approche (`frugal` / `balanced` / `premium`) ou par substrat | rendu du bloc enfant qui correspond à l'utilisateur ; sinon le bloc par défaut |

Un nouveau type de bloc = un schéma + un composant. **Jamais de Markdown libre** dans une page.
Une page peut marquer un bloc `level: 3` pour le replier par défaut au lecteur débutant. Les
**motivations** de l'utilisateur (bio et goût, tranquillité, coût — objectifs `organic`,
`lowMaintenance`, `lowCost` de ses setups) et son **approche** (`management.approach`) choisissent
les variantes et l'ordre des parcours contextuels : un conseil qui suppose un achat dit toujours
ce qu'on peut faire sans. Les pages
« produit » (dosages d'un produit du commerce, ex. Plagron Cocos A+B) portent un en-tête `product`
(`brand`, `name`, `kind`) ; un éventuel catalogue de produits est *awaiting specification*.

**Validation** (`npm run validate:content`) : chaque référence (page, parcours, collection,
terme, image) existe ; chaque page est dans au moins un parcours **ou** est appelée par le doctor,
le moteur, le questionnaire de setup, une phase, une fiche ou le glossaire — pas de page orpheline ;
aucun cycle de prérequis ; `crops` cohérent avec les blocs `variants` ; les requêtes des
collections ne référencent que des traits et scores connus de la culture.

**Le socle livre** : les schémas (page, parcours, collection, terme), `content/index.ts`, le
parcours « Commencer » chargé avec ses pages en `planned`, un terme de glossaire, l'écran
parcours → pages (grisées si `planned`). Aucune page rédigée : « Comprendre l'EC » sera la
première, dans la feature 11.

### 4.4 Diagnostic (plant doctor)

Le diagnostic **part de ce que l'utilisateur voit** (feuilles jaunes, tombantes, taches, pointes
brûlées, trous, insectes, moisissure, croissance lente) et **propose plusieurs diagnostics possibles
plutôt qu'une fausse certitude** (vision §17).

`content/doctor/*.json` : un graphe de nœuds. Nœud `observe` : un symptôme d'entrée, avec grande
photo. Nœud `question` : `{ id, type: "question", text, image?, answers: [{ label, image?, next }] }`.
Nœud `action` : une consigne très simple à faire avant de répondre (« Regarde sous la feuille »,
« Mets un doigt dans le substrat »), avec image, puis ses réponses. Nœud `result` : `{ id, type:
"result", candidates: [{ diagnosis, likelihood: "likely" | "possible" | "unlikely" }] }` — une liste
ordonnée, jamais un seul verdict. Chaque `diagnosis` : `{ id, title, causes[], remedies[],
relatedGuides[], page }`. Une liste `symptoms` taggée alimente la recherche texte. La validation
vérifie que chaque `next`, `diagnosis` et `relatedGuides` pointe vers un nœud, un diagnostic ou
un guide existant, et qu'aucun chemin ne boucle.

Le graphe reçoit le **contexte du plant** (substrat, environnement, phase, saison) et les nœuds
peuvent porter `when: { medium: [...] }` : en sol vivant, un jaunissement mène d'abord à l'eau, à
la température racinaire et à la biologie, pas à « ajoute du magnésium » ; en coco, à l'EC et au
runoff. Un `result` peut reclasser ses `candidates` selon le contexte.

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

Le modèle des **setups de culture (lieux), emplacements, plants, phases, événements et photos** est
défini dans [2026-09-17-growing-setup-model-design.md](2026-09-17-growing-setup-model-design.md) :
un setup est une composition de blocs indépendants et optionnels (emplacement, environnement,
lumière, contenant, substrat, irrigation, nutrition, climat, ventilation, contraintes, objectifs)
stockée en document JSON validé par Zod ; un lieu contient des emplacements ; un plant traverse
des phases, chaque phase sur un setup et, souvent, un emplacement. Ce modèle a remplacé la table
`zones` du 2026-09-16.

| Table | Colonnes | Notes |
| --- | --- | --- |
| `setups` | `id`, `name`, `blocks` (JSON `Setup`, `schemaVersion`), `archived`, `createdAt`, `updatedAt` | un lieu de culture (vision §9) |
| `slots` | `id`, `setupId`, `label`, `position`, `overrides?` (JSON : contenant ou volume propre à l'emplacement) | « étagère = 4 pots = 4 emplacements » (vision §13) ; l'état libre / en réflexion / planifié / planté est **dérivé** (candidats, plants) |
| `candidates` | `id`, `slotId`, `varietyId`, `note?`, `addedAt` | les variétés en réflexion pour un emplacement |
| `seeds` | `varietyId`, `crop`, `status` (`interested` / `owned`), `updatedAt` | Mes graines (vision §8) ; pas de stock |
| `plants` | `id`, `crop`, `varietyId?`, `customVariety?`, `nickname?`, `count`, `origin`, `status` (`planned` / `active` / `ended`), `startedAt?`, `endedAt?`, `endReason?`, `notes` | `planned` = marqué comme prévu sur un emplacement ; `active` = confirmé planté |
| `phases` | `id`, `plantId`, `position`, `kind` (ouvert), `setupId`, `slotId?`, `startedAt`, `plannedEndAt?`, `endedAt?`, `notes` | la phase courante est celle sans `endedAt` ; déplacer = clore + ouvrir |
| `events` | `id`, `plantId`, `at`, `kind` (ouvert), `data` (JSON), `note?` | la timeline factuelle du plant |
| `setup_events` | `id`, `setupId`, `at`, `kind` (ouvert : `topDressing`, `amendment`, `mulch`, `coverCrop`, `wormsAdded`, `soilTest`, `flush`, `reset`, `rest`…), `data` (JSON), `note?` | la timeline du **setup** — en sol vivant, c'est le sol qui vit longtemps ; âge, cycles et échéances en sont dérivés |
| `photos` | `id`, `plantId`, `at`, `localUri`, `galleryAssetId?`, `heightCm?`, `caption?` | une photo enregistre d'elle-même date, âge, variété, emplacement (dérivés) ; hauteur et note optionnelles |
| `taste_profile` | une ligne **par culture** : `crop`, `prefs` (JSON validé par le schéma de goûts de la culture : pour `chili`, plage de force recherchée, arômes, poids de facilité, productivité, précocité, décoratif) | |
| `entitlements` | `key`, `grantedAt`, `source` | déblocages payants (feature 13) ; jamais requis pour `domain/backup` |

Règles :

- `varietyId` référence l'`id` du contenu, jamais une copie des données de la fiche.
- Le socle ne crée que `setups` ; les autres tables sont **définies** (ici et dans le document des
  setups) et créées par la feature qui les utilise, avec leur migration.
- Les short-lists du 2026-09-16 n'existent plus : Mes graines (`seeds`) et les candidats par
  emplacement (`candidates`) les remplacent (vision §8, §13).
- La saisie d'un setup à précision variable (volume ou dimensions, watts ou PPFD, produit ou
  mélange, GPS ou département) et les dérivations vers les grandeurs canoniques du moteur sont
  décrites dans [2026-09-17-setup-input-and-derivation-design.md](2026-09-17-setup-input-and-derivation-design.md) :
  on stocke ce que l'utilisateur sait, dans ses termes ; rien de dérivé n'est stocké ; chaque
  grandeur dérivée porte une confiance et nomme ce qui manque pour affiner.
- Les blocs d'un setup sont un document JSON validé par Zod (`schemaVersion`) : ajouter un champ à
  un bloc modifie un schéma, pas une migration SQL. Les `kind` sont des énumérations **ouvertes** :
  valeur connue proposée et comprise par le moteur, ou chaîne libre acceptée et neutre.
- Identifiants : chaînes UUID générées côté app (`expo-crypto`).

**Archive de sauvegarde** (`domain/backup`, feature 9) : un ZIP contenant `manifest.json`
(`schemaVersion`, `appVersion`, `exportedAt`), `data.json` (dump de toutes les tables — lieux,
emplacements, graines, planning, plants, préférences) et `photos/`. L'import refuse une archive dont
`schemaVersion` est plus récent que celui de l'app. **Sauvegarde, restauration et récupération ne
dépendent jamais d'un déblocage payant** (vision §19). Le socle ne livre que ce paragraphe ; il fixe
le contrat.

**Partage externe** (feature 12) : pas de table, pas de réseau propriétaire. Deux cartes composées à
la volée et envoyées à la feuille de partage de l'OS : *montrer sa plante* (photo, nom, âge) et
*demander de l'aide* (photo + ce que l'app sait déjà : variété, setup de la phase courante, âge,
derniers événements).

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
3. **Contenu** : schémas Zod (`common`, `enums`, `crop`, `variety`, `page`, `path`, `collection`,
   `glossary`, `doctor`), `content/index.ts`, `crops/chili.json`, `carolina-reaper.json` avec ses
   images, le parcours « Commencer » avec ses pages en `planned`, un terme de glossaire,
   `scripts/validate-content.ts`.
4. **Fiche** : route `catalog/[slug]`, écran `features/catalog/VarietyScreen` qui rend la fiche
   Carolina Reaper depuis le JSON validé, en `fr`, avec bascule `en` pour prouver le mécanisme.
   C'est la preuve du design ; validée par capture d'écran. Plus la navigation du guide :
   `guides/index` (parcours) et `guides/[path]` (pages, grisées si `planned`), dérivées de
   `content/paths/`.
5. **Base** : Drizzle + expo-sqlite, table `setups`, migration, repository ; schéma Zod du document
   `Setup` (`domain/setup/schema.ts`) ; `SetupForm` minimal (nom, `location.kind`,
   `environment.kind`, une source de lumière, `container.kind` + volume) en React Hook Form + Zod ;
   liste réactive (`useLiveQuery`) sous `settings/setups` ; un modèle de setup dans
   `content/setups/` pour prouver le mécanisme.
6. **Domaine** : les deux premières fonctions pures du moteur (section 11), testées :
   `usablePlantHeightCm(setup)` — hauteur totale − pot − lampe − distance lampe/plante (vision
   §11), `null` si une donnée manque ; et `checkHeight(variety, setup, pruning)` — le premier
   critère d'adaptation, qui rend `{ status: "ok" | "warn" | "no", reason }` (« bonne hauteur »,
   « taille légère conseillée », « trop haute pour cet espace »). Plus le schéma qui refuse
   `volumeL` en pleine terre.
7. **État** : store Zustand de langue, persisté ; réglage dans `settings`.
8. **Tests** : validation du contenu (et un fichier volontairement invalide rejeté),
   `usablePlantHeightCm` et `checkHeight` (dont le cas « donnée manquante » et le cas « refuse »),
   schéma `Setup` (un document invalide rejeté), rendu de `RatingRow`, soumission de `SetupForm`.
9. **Méthode** : `AGENTS.md`, `CLAUDE.md`, `TODO.md`, `SPEC.md`, `README.md`, cinq ADR, CI, dépôt
   GitHub, premier push.

Hors socle, listés dans `TODO.md` comme features à spécifier chacune par brainstorming → spec →
plan, dans l'ordre de priorité de la section 1 : catalogue (recherche, filtres, classements,
comparaison), Mes graines, setups complets (presets, sliders, calendrier), emplacements et
candidats, moteur quoi / où / quand, plants et suivi photo, sauvegarde ; puis plant doctor, guides,
partage, accès payant, Drive direct, thème sombre, langues `de`/`es`/`it`, build iOS.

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

## 11. Moteur de recommandation : le contrat

Le moteur (feature 6, `domain/recommend/`) répond à *quoi planter ici, et quand* pour un
emplacement, à partir des traits universels des variétés, du setup, du profil de goûts et de
Mes graines (vision §14, §15). Ce que le socle fixe, sans écrire les formules :

- **Deux étages, l'adaptation d'abord.** *Adaptation* = compatibilité réelle : hauteur végétale
  utile, volume ou surface racinaire, lumière (PPFD ou heures de soleil, par saison), climat et
  fenêtre de saison, substrat, températures, taille acceptée. *Préférences* = goût, force recherchée,
  facilité ; éventuellement productivité, précocité, décoratif. **Un excellent goût ne compense
  jamais une incompatibilité majeure** : un critère d'adaptation en `no` plafonne le verdict.
- **Un verdict expliqué, jamais un score seul** : `{ verdict: "great" | "good" | "limited" | "no",
  checks: [{ criterion, status: "ok" | "warn" | "no", reason }], preferences: [...], expert: {...} }`
  → « Très adaptée · ✅ bonne hauteur · ✅ bon volume de pot · ✅ lumière suffisante · ✅ très précoce ·
  ⚠️ taille légère conseillée ». Le détail horticole (valeurs comparées) est dans `expert`.
- **Quand** : pour un emplacement extérieur, le moteur propose un calendrier (démarrage intérieur,
  sortie, récolte probable) à partir des gelées, de la durée de saison, de `maturationDays` et d'un
  éventuel démarrage intérieur (vision §12).
- **Survivre n'est pas produire** : la lumière est jugée sur la capacité à *fleurir, nouer et
  mûrir*, pas à maintenir la plante.
- **Deux stratégies de saison, pas une** : `checkSeason` ne compare pas seulement la maturation
  à la longueur de la saison. Une variété lente mais qui tient le frais et continue de mûrir en
  septembre-octobre (`lateSeason`, `coldTolerance` — les rocotos) est une réponse valable à une
  saison courte, surtout sous serre ou avec un démarrage précoce ; le verdict le dit (« lente, mais
  tient l'automne : récolte probable en octobre ») au lieu de la rejeter.
- **Une fonction pure par critère** (`checkHeight`, `checkRootVolume`, `checkLight`,
  `checkSeason`, `checkTemperature`, `checkPruning`), chacune testée avec un cas qui la fait
  refuser ; `recommend(variety, setup, slot, prefs, crop)` les compose. Le moteur reçoit la
  définition de la culture ; il ne connaît pas le piment.
- Les **formules et seuils** (PPFD par niveau de besoin, volumes racinaires, marges de saison) sont
  la matière de la feature 6, avec des sources agronomiques, et ne sont pas décidés ici.

## 12. Accès gratuit et payant

Freemium à déblocage simple, pas d'abonnement obligatoire (vision §21). Ce que le socle prépare :

- Le contenu porte `access: "free" | "premium"` (variétés, pages de guide) ; les features
  avancées (filtres, comparaison avancée, recommandations approfondies, planification avancée) sont
  identifiées par une clé d'`entitlement`.
- Le gratuit est réellement utile et **toujours** : créer ses setups, découvrir le catalogue,
  essayer les recommandations, suivre ses cultures, prendre ses photos, **sauvegarder et
  restaurer**. Aucune de ces fonctions ne vérifie un déblocage.
- Le mécanisme d'achat (StoreKit / Google Play Billing via une librairie, ce qui exigera un
  development build) est la feature 13 ; le socle ne livre que le champ `access` et la table
  `entitlements`, vides de sens tant que tout est gratuit.

## 13. Ce que cette spec ne décide pas

- Le contenu réel du catalogue, des pages du guide et du diagnostic : produit par feature, fiche
  par fiche. Le plan du guide lui-même est un brouillon et évoluera avec le contenu.
- Les formules et seuils du moteur au-delà de `checkHeight` (section 11) : feature 6.
- L'interface de composition d'un setup (presets, cartes, sliders non linéaires, niveaux de PPFD
  approximatifs) : brainstorming de la feature 4. Décidé : pas de formulaire long.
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
