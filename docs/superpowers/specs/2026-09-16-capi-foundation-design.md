# Capi — socle de l'application : design

Date : 2026-09-16. **Révision 2 du 2026-09-18 : web d'abord.** Le premier format livré est une PWA
(Astro + îlots React) ; l'application mobile React Native + Expo vient ensuite, dans le même
monorepo, en réutilisant contenu, moteur et jetons de design. Les sections 2, 3, 5, 7, 8, 9, 10 et
12 ont été révisées en conséquence ; les modèles de contenu (4), de setup et le contrat du moteur
(11) ne changent pas. Contexte de la décision : [ideas/README.md](../../../ideas/README.md).
**Révision 3 du 2026-09-19 : le catalogue.** La section 4.2 est mise à jour d'après les décisions
du propriétaire — couverture de toutes les variétés du commerce, trois niveaux de fiche (carte,
fiche longue, détails), bloc `market` (semenciers, stabilité, variété propre), règle de
regroupement, référentiel des semenciers ; détail dans
[variety-card-structure.md](../../content/variety-card-structure.md) v3 et chantiers dans
[TODO.md](../../../TODO.md). Le reste de la spec ne change pas.
**Révision 4 du 2026-09-20 : la stack à l'échelle du contenu réel.** Relecture technique validée par
le propriétaire : contenu servi en deux niveaux (index léger + fiches à la demande) et pré-cache
limité ; Cloudflare Workers avec assets statiques plutôt que Pages ; collections de contenu Astro
(Content Layer) sur nos schémas Zod ; routage i18n natif d'Astro pour les pages statiques ; les
pipelines de données deviennent `tools/refs` avec leurs sorties dans `packages/content/refs` ;
recherche Pagefind, sitemap et images OG ; accessibilité mesurée (axe, Lighthouse) et police
lisible ; restes de la révision 1 retirés du § 1 ; `de` avant `es`. Sections touchées : 1, 2.2,
3.1-3.3, 7, 8, 9, 13.
**Révision 5 du 2026-09-22 : reliquats de la revue du socle.** § 8 : « quinze features » (comme en
§ 1) ; § 8.1, § 2.2 et § 9.4 : plus de budget « PWA » dans Lighthouse (la catégorie n'existe plus en
Lighthouse 12 ; l'installabilité et le hors-ligne sont prouvés par `e2e/app-offline.spec.ts`) ;
§ 8.1 : `pnpm build:tokens` dans le gate.
Statut : validé par le propriétaire section par section en conversation, en attente de relecture
du document écrit.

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
  `it` — `de` avant `es` depuis le 2026-09-20 (Allemagne : zone 5 et culture domestique du
  cannabis légale, [cannabis-legal-markets-notes.md](../../content/cannabis-legal-markets-notes.md)). Le socle livre `fr` complet et `en` partiel pour prouver le mécanisme.
- **Le contenu éditorial vit dans le repo**, en JSON validé par Zod, embarqué au build. La base
  locale ne contient que les données utilisateur.
- **Sauvegarde sans serveur** : export/import manuel d'une archive (téléchargement / partage de
  fichier sur le web ; outils de l'OS sur mobile), plus, sur mobile, le backup système (Android Auto
  Backup, iCloud). La synchronisation Drive appData (web) / Drive-iCloud (mobile) vient plus tard.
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
- **PWA d'abord** (révision 2) ; l'application mobile suit, Android puis iOS sans Mac (EAS Build),
  100 % React Native / Expo, aucun module natif Kotlin ou Swift écrit pour ce projet.
- Codé par Claude Code. **ChatGPT Codex est le second agent**, en charge des illustrations et, à
  l'occasion, de code sur la partie illustration de l'app ; `AGENTS.md` est le contrat commun,
  `TODO-IMAGES.md` sa liste de travail. Les images de contenu viennent de deux sources seulement :
  libres de droits (Wikimedia Commons, Creative Commons sans NC/ND, domaine public) ou générées à
  partir d'un prompt écrit par un agent ; chaque image a une entrée de manifeste (licence, auteur,
  URL ou prompt, texte alternatif) validée en CI ([docs/content/images.md](../../content/images.md)).

## 2. Stack

Décisions vérifiées contre l'état de l'écosystème au 2026-09-16, révisées le 2026-09-18 (web
d'abord). Principe : **une base de code, deux cibles** — un monorepo où le contenu, le moteur et les
jetons de design sont des paquets sans dépendance à une plateforme ; l'app web et l'app mobile ne
sont que des couches de rendu.

### 2.1 Commun (paquets partagés)

| Rôle | Choix | Pourquoi |
| --- | --- | --- |
| Monorepo | **pnpm workspaces** (+ Turborepo si le cache devient utile) | Paquets `content`, `domain`, `tokens` consommés par `apps/web` puis `apps/mobile` |
| Langage | TypeScript strict partout | |
| Contenu | **JSON + Zod** dans `packages/content` | Décision produit ; validé en CI ; consommé tel quel par le web, le mobile et le générateur de livre |
| Moteur | `packages/domain`, TS pur | Zéro import React / DOM / RN ; testable en Vitest |
| Jetons de design | `packages/tokens` : couleurs, typographie, espacements, pictos SVG en source | Un thème, deux rendus (CSS sur le web, `StyleSheet` sur mobile) |
| Formulaires | **React Hook Form + Zod** | Même schéma Zod que le contenu ; identique sur web et mobile |
| État d'écran | **Zustand** | Minimal ; `persist` sur localStorage (web) ou AsyncStorage (mobile) |
| i18n | **i18next + react-i18next** | Chaînes d'interface ; le contenu est localisé par champ (section 4.1) |
| Tests | **Vitest** pour `domain`, `content`, `tokens` et les composants React ; Playwright pour les parcours web | Jest reste réservé à `apps/mobile` (jest-expo) |
| Qualité | ESLint (règles de couches par `import/no-restricted-paths`), Prettier | |
| CI | GitHub Actions | Même gate que localement |

### 2.2 Web — la PWA, livrée en premier (`apps/web`)

| Rôle | Choix | Pourquoi |
| --- | --- | --- |
| Cadre | **Astro** (sortie statique) | Contenu d'abord, 0 Ko de JavaScript par défaut : les ~700 pages du guide et les fiches variétés sont du HTML indexable par Google, partageable par URL, léger sur mobile. C'est le canal d'acquisition |
| Interactivité | **Îlots React 19** (`client:load` / `client:visible`) sur les pages de contenu ; **application React montée sous `/app/*`** avec **TanStack Router** pour le planificateur (Mes graines, emplacements, plants, journal, doctor) | Le catalogue est un site, le planificateur est une app ; Astro sert les deux |
| PWA | **@vite-pwa/astro** (Workbox) : manifeste, service worker ; **pré-cache de l'application, de l'index de contenu et des pages déjà visitées** — jamais des milliers de pages ; `stale-while-revalidate` pour les images et les fiches | Installable, hors ligne pour l'essentiel |
| Recherche | **Pagefind** (index statique généré au build) pour le guide ; l'index léger du catalogue (§ 3.3) consommé par un îlot pour les filtres | Zéro serveur ; 754 pages cherchables |
| SEO et partage | `@astrojs/sitemap` (multilingue), images Open Graph générées au build (satori) pour les fiches et les pages | Le catalogue indexé est le canal d'acquisition |
| Données utilisateur | **IndexedDB via Dexie** (+ `dexie-react-hooks` pour la réactivité) | Le seul stockage structuré durable du navigateur ; export/import ZIP (`fflate`) et synchro facultative par Google Drive appData plus tard |
| Styles | CSS natif (variables générées depuis `packages/tokens`), pas de framework utilitaire | Identité forte, peu de variantes ; les fiches ne sont pas Material |
| SVG | Inline (Astro) et composants React | Coups de pinceau, pictos pleins |
| Polices | Fichiers locaux, `font-display: swap`, préchargées par Astro ; police de lecture choisie pour la lisibilité (**Atkinson Hyperlegible** ou **Luciole**, conçues et évaluées pour ça, plutôt qu'OpenDyslexic dont les preuves sont faibles) — décision définitive au socle, sur capture | Lecteur dyslexique |
| Accessibilité | **axe** dans Playwright et budget **Lighthouse** (performance, accessibilité, SEO) en CI | « Lisibilité d'abord » est vérifié, pas déclaré |
| Photos | `<input type="file" capture>`, stockées en Blob dans IndexedDB, réduites côté client ; facultatives et signalées « effaçables avec les données du navigateur » ; jamais hébergées par nous | Vision §19 et ideas/pwa.md |
| Partage | Web Share API (`navigator.share`) avec repli « copier le lien » ; cartes rendues en image par `html-to-image` | |
| Hébergement | *Remplacé le 2026-09-27 par le VPS OVH du propriétaire derrière Caddy, [ADR 0008](../../decisions/0008-hebergement-vps-ovh.md).* Texte d'origine : **Cloudflare Workers avec assets statiques** (site) + **Cloudflare R2** (images de contenu via CDN) ; domaine à choisir | Coût ≈ 0 au lancement ; Cloudflare oriente les nouveaux projets vers Workers plutôt que Pages, et le petit backend de la feature 13 (droits, Stripe) vit au même endroit (Workers + KV ou D1) |
| Analytique | Aucune au lancement ; au plus Cloudflare Web Analytics (sans cookie) | |

### 2.3 Mobile — ensuite (`apps/mobile`)

Inchangé dans ses choix, différé dans le temps : **Expo SDK 57** (React Native 0.86, React 19.2,
New Architecture), Expo Router, design system maison en `StyleSheet` sur les mêmes jetons,
`react-native-reanimated`, `@gorhom/bottom-sheet`, `react-native-svg`, `expo-font`,
**expo-sqlite + Drizzle ORM** derrière la même interface de dépôt que Dexie, `expo-image-picker` /
`expo-camera` / `expo-media-library` / `expo-image`, `react-native-view-shot` + `expo-sharing`,
`expo-file-system` + `expo-document-picker`, Jest (`jest-expo`) + React Native Testing Library,
EAS Build pour iOS sans Mac. Expo Go suffit pour le socle mobile. **Expo pour le web n'est pas
retenu** : pas de PWA de première classe, +30-40 Ko de runtime par page, code partagé sans
`<a>`/`<div>` ni CSS natif — le guide Expo 2026 lui-même renvoie vers un site dédié quand le web
est le produit principal (ADR 0006).

Écartés : Flutter (ADR 0001), React Native Paper 5.15 / 6.0-alpha, Expo UI, Gluestack, NativeWind,
`react-native-unistyles`, TanStack Form, WatermelonDB, Expo web / react-native-web pour la PWA,
Next.js (full-stack, orienté Vercel, plus lourd sur les pages de contenu), TanStack Start (retenu
comme repli si un seul routeur devient nécessaire), Tailwind, un backend au lancement.

## 3. Architecture

### 3.1 Arborescence du monorepo

```
capi/
├── packages/
│   ├── content/              # Contenu éditorial : données validées, pas de code métier
│   │   ├── crops/, varieties/, pages/, paths/, collections/, glossary/, doctor/, setups/
│   │   ├── refs/             # données de référence produites par tools/refs : climate/ (villes, normales), scores, preuves
│   │   ├── schemas/          # Zod : le contrat de chaque type de contenu
│   │   ├── images.json       # manifeste des images (chemin R2, crédits, licence)
│   │   └── src/index.ts      # charge + valide tout ; expose des collections typées
│   ├── domain/               # Logique pure : zéro import React / DOM / RN / Expo
│   │   ├── setup/            # schéma Setup, dérivations à précision variable
│   │   ├── recommend/        # checkHeight, checkLight… verdicts expliqués
│   │   ├── doctor/
│   │   ├── backup/           # format d'archive (manifest, data, photos)
│   │   └── repo/             # interfaces des dépôts (SetupRepo, PlantRepo…) — implémentées par apps/*
│   └── tokens/               # couleurs, typo, espacements, pictos SVG ; génère CSS vars + objet TS
├── apps/
│   ├── web/                  # Astro : la PWA
│   │   ├── src/pages/        # routes de contenu (statiques) : /guide/[slug], /varietes/[slug], /collections/…
│   │   ├── src/pages/app/    # une seule page Astro qui monte l'application React (client:only)
│   │   ├── src/app/          # l'application React : routeur TanStack, écrans du planificateur, Dexie
│   │   ├── src/islands/      # composants React interactifs des pages de contenu (filtres, comparateur)
│   │   ├── src/ui/           # composants Astro + React du design system (rendu web des jetons)
│   │   ├── src/i18n/         # locales d'interface ; routes de contenu préfixées /fr, /en, …
│   │   └── public/           # manifeste, icônes, polices
│   └── mobile/               # Expo (plus tard) : app/ (routes), src/{db,features,ui,services,i18n}
├── tools/
│   ├── validate-content/     # Zod + références croisées + images ; utilisé en CI
│   ├── refs/                 # pipelines de données (climat Météo-France / DWD / …, scores dérivés des preuves, arbre du guide) → packages/content/refs ; testés
│   └── book/                 # plus tard : JSON → PDF KDP
├── sources/  docs/  ideas/  scripts/
├── AGENTS.md  CLAUDE.md  TODO.md  SPEC.md  README.md
```

### 3.2 Les cinq règles de dépendance

Vérifiées par ESLint (`import/no-restricted-paths`) et par les `dependencies` des paquets ; une
violation fait échouer le gate.

1. **`packages/domain` n'importe rien de `react`, `react-dom`, `react-native`, `expo*`, `astro`,
   ni du DOM.** Tout ce qui se décide (score, verdict, diagnostic, dérivation, format d'archive) est
   là, testable en Vitest pur.
2. **`packages/content` est de la donnée.** Le code n'y lit rien directement : il passe par
   `content/src/index.ts`, qui expose des collections déjà validées et typées par inférence Zod.
   Sur le web, les pages Astro utilisent les **collections de contenu d'Astro (Content Layer,
   loaders `glob`/`file`) déclarées avec les mêmes schémas Zod** — une seule source de vérité,
   `getCollection` typé, cache de build et références croisées gratuits ; `content/src/index.ts`
   reste l'entrée du domaine, de `/app` et du mobile.
3. **`packages/tokens` ne connaît aucune plateforme** : des valeurs et des SVG, rendus en CSS par
   `apps/web` et en `StyleSheet` par `apps/mobile`.
4. **Les apps implémentent les interfaces de `domain/repo`** (Dexie sur le web, Drizzle sur mobile)
   et ne contiennent aucune règle métier ; les pages Astro ne contiennent que du rendu.
5. **`ui/` (dans chaque app) ne connaît ni la base, ni le contenu, ni les écrans.** `RatingRow`
   reçoit un entier et un jeu d'icônes ; il ne sait pas ce qu'est une variété.

### 3.3 Flux de données

Sur le web : à la construction, Astro lit `packages/content` et génère une page HTML par page de
guide, par variété, par collection et par parcours (avec `generateStaticParams` équivalent :
`getStaticPaths`). À l'exécution, l'application `/app` lit le même contenu **en deux niveaux** : un **index
léger** (identifiant, nom, espèce, traits et scores nécessaires au moteur et aux filtres —
quelques centaines de Ko, mis en cache par le service worker) et des **fiches complètes chargées à
la demande**, un fichier par variété et par langue ; jamais tout le catalogue dans un bundle
+ les tables utilisateur (Dexie, `useLiveQuery`) → `domain/`
calcule → les écrans React composent avec `ui/`. Zustand porte uniquement ce qui n'est ni contenu
ni persistant en base : langue choisie, filtres courants, préférences d'affichage.

Sur mobile : identique, avec Drizzle/SQLite à la place de Dexie et Expo Router à la place d'Astro +
TanStack Router.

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

- **Trois niveaux dans une fiche** (v3) : la *carte* (résumé pour les listes, comparatifs et
  résultats de recherche : goût sur 5, arômes, SHU, hauteur, jours avant fruits, particularités —
  une projection de la fiche, jamais un second fichier), la *fiche longue* (format webtoon, une
  colonne, sections empilées, lisible au pouce — obligatoire et complète) et les *détails* (derrière
  un bouton par section : justifications, provenance documenté/estimé, semenciers trouvés,
  stabilité, sources). Une seule source de vérité, un seul fichier `content/varieties/<id>.json`.
- **Couverture** (v3) : le catalogue liste **toutes les variétés du commerce des graines**
  (semenciers-producteurs et grands revendeurs, Europe et Royaume-Uni d'abord), pour qu'une
  recherche sur n'importe quel nom donne une réponse honnête — fiche, alias d'une autre fiche, ou
  « pas dans le catalogue », jamais une fiche inventée. Exclus seulement les piments obscurs
  impossibles à obtenir ou tenus par des particuliers. Le catalogue distingue les variétés
  **courantes** des **spécialités** d'un semencier ; ce niveau est calculé, pas saisi.
- **Bloc `market`** (v3) : `suppliers[]` (qui la produit, avec rôle obtenteur / producteur /
  revendeur, URL ouverte et datée), `stability` (`stable`, `f1`, `selection` + génération,
  `unstable`, `landrace`, `unknown`), `proprietary` + `breeder` (variété propre d'un semencier —
  ce qui n'implique pas l'exclusivité : les semenciers reprennent les variétés qui marchent),
  `tier` dérivé. Descriptif : n'entre ni dans les scores ni dans le moteur. Les identifiants de
  semenciers renvoient à un référentiel `content/suppliers.json`.
- **Regroupement** (v3) : une fiche par lignée ; les formes proches (couleur du fruit ou de la
  fleur, nom commercial d'un autre vendeur) sont des `forms[]` de la même fiche, indexées par la
  recherche avec les `aliases[]` ; une fiche séparée seulement quand la forme apporte un trait,
  un aspect ou une histoire (Black Pearl et Psychedelic Black Pearl : oui ; deux flexuosum à fleurs
  de couleurs différentes : non).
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
[docs/content/guide-plan.md](../../content/guide-plan.md) (v1.5 : 734 pages en 32 domaines,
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

Le **modèle** est unique et défini ici ; le **stockage** dépend de la cible :

- **Web (premier)** : IndexedDB via **Dexie**, une table Dexie par table ci-dessous, index sur les
  clés étrangères et les dates ; les colonnes JSON sont stockées telles quelles (validées par Zod à
  l'écriture) ; versions de schéma Dexie = migrations. Les photos sont des Blob dans une table
  `photo_blobs` séparée, pour que l'export puisse les omettre. L'utilisateur est prévenu que vider
  les données du site efface tout : l'export ZIP et, plus tard, la synchro Google Drive appData sont
  la parade (jamais payants).
- **Mobile (ensuite)** : SQLite via expo-sqlite, schéma Drizzle, migrations `drizzle-kit`,
  `useLiveQuery`.
- Les deux implémentent les mêmes interfaces `packages/domain/repo` ; les tests du domaine
  tournent contre un dépôt en mémoire.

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
- Identifiants : chaînes UUID générées côté app (`crypto.randomUUID()` ; `expo-crypto` sur mobile).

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

Typographie (Google Fonts, fichiers locaux : `@fontsource-variable/*` ou woff2 dans `public/` sur le web, `expo-font` sur mobile) :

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

- Sur le web, les pages de contenu sont **générées par langue** (`/fr/guide/…`, `/en/guide/…`)
  par le **routage i18n natif d'Astro** (`i18n` de la config : locales, `defaultLocale: 'fr'`,
  repli vers `fr`, `hreflang` et sitemap multilingue fournis) ; i18next n'est utilisé que par
  l'application `/app` (et par le mobile), initialisé une fois, langue par défaut celle du
  navigateur / de l'appareil si supportée, sinon `fr`, changement de langue à chaud dans les
  réglages, persisté par Zustand.
- Chaînes d'interface dans `src/i18n/locales/<lang>.json`, organisées par feature. **Aucune chaîne
  visible en dur dans un composant ou un écran** — c'est la règle la plus facile à casser, une
  chaîne à la fois ; elle s'applique dès la première ligne de code UI.
- Le contenu éditorial est localisé par champ (section 4.1), pas par i18next.
- Formats de date et de nombre via `Intl` avec la locale courante.

## 8. Méthode et documents

Modèle repris d'ideashards (`C:/code/ideashards`) et adapté.

| Fichier | Autorité |
| --- | --- |
| `SPEC.md` | **Le produit.** Vision, les quinze features avec leur état (*socle* / *spécifiée* / *awaiting specification*), modèle de contenu, design system. Une feature non spécifiée ne se construit pas par inférence. |
| `AGENTS.md` | **La méthode.** Autorité des documents, règles de dépendance, i18n obligatoire, contenu = données validées, quality gate, git, ADR. Indépendant de l'outil. |
| `CLAUDE.md` | **Spécificités Claude Code.** PowerShell, `pnpm`, aperçu web local et vérification visuelle par le propriétaire (Playwright pour les captures), Expo Go pour le mobile, skills superpowers (brainstorming → spec → plan par feature), sous-agents. |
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
6. **Web d'abord, en monorepo** (2026-09-18) — la PWA est le canal d'acquisition (catalogue indexé,
   URL partageables, zéro store, coût ≈ 0) ; Astro + îlots React plutôt qu'Expo web (pas de PWA de
   première classe, runtime RNW sur chaque page) ; contenu, moteur et jetons partagés avec l'app
   mobile qui suit. Complété le 2026-09-20 : hébergement sur Cloudflare Workers (assets statiques)
   plutôt que Pages.

### 8.1 Quality gate

Depuis la racine, chaque code de sortie lu séparément :

```powershell
pnpm lint                 # eslint sur tous les paquets : règles de couches
pnpm typecheck            # tsc --noEmit, strict, par paquet
pnpm test                 # vitest (packages/*, apps/web) ; jest-expo pour apps/mobile quand elle existe
pnpm validate:content     # tools/validate-content : Zod + références croisées + images + licences
pnpm build:refs           # tools/refs : régénère packages/content/refs (climat, scores) et échoue si la sortie diffère du commit
pnpm build:tokens         # packages/tokens : régénère tokens.css en mémoire et échoue si dist/tokens.css diffère
pnpm --filter web build   # astro build : la sortie statique doit se construire sans avertissement
pnpm --filter web e2e     # playwright : parcours de la tranche verticale (dont l'installation et le hors-ligne de /app) + axe sur chaque page visitée
pnpm --filter web lighthouse  # budgets performance / accessibilité / SEO sur la fiche et /app (plus de catégorie PWA depuis Lighthouse 12)
```

La même séquence tourne en GitHub Actions (`.github/workflows/ci.yml`) à chaque push.

### 8.2 Git et dépôt

Dépôt **`capi`**, privé, dans l'espace personnel GitHub du propriétaire, créé avec `gh`. Branche
`main`. Le répertoire local est `C:/code/capsicum`. Commit et push à chaque étape autonome ; pas
de branches sauf demande. Messages de commit lisibles six mois plus tard : quoi et pourquoi.

## 9. Tranche verticale du socle

Une fiche, un formulaire, toutes les couches traversées une fois — sur le web.

1. **Scaffold** : monorepo pnpm (`packages/content`, `packages/domain`, `packages/tokens`,
   `apps/web`, `tools/validate-content`), TypeScript strict, ESLint + Prettier, Vitest, Astro
   (sortie statique) avec intégration React et `@vite-pwa/astro`, `.gitignore`, CI.
2. **Jetons et design system** : `packages/tokens` (couleurs, typo, espacements, pictos SVG) →
   variables CSS ; dans `apps/web/src/ui` : `Page`, `Text`, `Card`, `Button`, `TextField`,
   `Select`, `BrushBanner`, `InfoRow`, `RatingRow`, `PageHeader`, `Annotation`, `TintedPanel`,
   `ModeCard`, `FactCard`, icônes de la fiche — composants Astro pour le statique, React pour
   l'interactif, mêmes jetons.
3. **Contenu** : schémas Zod (`common`, `enums`, `crop`, `variety`, `page`, `path`,
   `collection`, `glossary`, `doctor`), `content/src/index.ts`, `crops/chili.json`,
   `carolina-reaper.json` avec ses images (manifeste + licence), le parcours « Commencer » avec ses
   pages en `planned`, un terme de glossaire, `tools/validate-content` ; `tools/refs` avec le
   premier pipeline migré depuis `scripts/` (villes de référence et normales climatiques →
   `refs/climate/`), testé, et la commande `pnpm build:refs`.
4. **Fiche et guide, statiques** : `/fr/varietes/carolina-reaper` rendue par Astro depuis le JSON
   validé, avec sa version `/en/…` pour prouver la localisation ; `/fr/guide` (parcours) et
   `/fr/guide/[parcours]` (pages, grisées si `planned`) dérivées de `content/paths/`. C'est la
   preuve du design ; validée par capture (Playwright), par axe et par Lighthouse (performance,
   accessibilité, SEO). Les pages sont produites depuis les collections de contenu Astro
   (Content Layer sur nos schémas Zod), le routage i18n natif et `@astrojs/sitemap` ; Pagefind
   indexe le guide.
5. **Application et base** : `/app` monte l'application React (TanStack Router, `client:only`) ;
   Dexie avec la table `setups` (version 1) derrière `SetupRepo` ; schéma Zod du document `Setup`
   (`domain/setup/schema.ts`) ; `SetupForm` minimal (nom, `location.kind`, `environment.kind`, une
   source de lumière, `container.kind` + volume) en React Hook Form + Zod ; liste réactive
   (`useLiveQuery`) ; un modèle de setup dans `content/setups/`.
6. **Domaine** : les deux premières fonctions pures du moteur (section 11), testées :
   `usablePlantHeightCm(setup)` et `checkHeight(variety, setup, pruning)` ; plus le schéma qui
   refuse `volumeL` en pleine terre.
7. **PWA** : manifeste, icônes, service worker qui pré-cache l'application, l'index léger du
   contenu et les pages de la tranche (pas plus) ; `navigator.storage.persist()` demandé ; l'app
   s'installe et `/app` s'ouvre hors ligne avec ses setups.
8. **État** : store Zustand de langue, persisté ; réglage dans `/app/reglages`.
9. **Tests** : validation du contenu (et un fixture invalide rejeté), `usablePlantHeightCm` et
   `checkHeight` (dont « donnée manquante » et « refuse »), schéma `Setup` (document invalide
   rejeté), `SetupRepo` sur Dexie en mémoire (`fake-indexeddb`), rendu de `RatingRow`, soumission de
   `SetupForm`, un parcours Playwright (ouvrir la fiche, créer un setup, recharger hors ligne).
10. **Méthode et déploiement** : `AGENTS.md`, `CLAUDE.md`, `TODO.md`, `SPEC.md`, `README.md`, six
    ADR, CI, déploiement Cloudflare Pages de la branche `main` (URL de prévisualisation par push).

Hors socle, listés dans `TODO.md` comme features à spécifier chacune par brainstorming → spec →
plan, dans l'ordre de priorité de la section 1 : catalogue (recherche, filtres, classements,
comparaison — en îlots sur les pages statiques), Mes graines, setups complets (presets, sliders,
calendrier), emplacements et candidats, moteur quoi / où / quand, plants et suivi photo, sauvegarde
(ZIP puis Drive appData) ; puis plant doctor, guides, partage, accès payant (Stripe), thème sombre,
langues `de`/`es`/`it` ; puis `apps/mobile`.

## 10. Tests et gestion d'erreur

- **`domain/`** : Vitest pur, sans DOM ni React. Toute fonction de décision a un test, et un test
  qui la voit refuser quelque chose.
- **Contenu** : la validation fait partie de la suite de tests ; un fixture invalide dans
  `content/__fixtures__/` prouve que le validateur refuse.
- **`ui/`** : Testing Library (React) pour le rendu et les props ; l'apparence est vérifiée par
  capture Playwright. Sur mobile, React Native Testing Library.
- **Dépôts** : `fake-indexeddb` derrière Dexie sur le web ; `better-sqlite3` derrière Drizzle sur
  mobile.
- **Erreurs** : une fiche invalide au démarrage en développement affiche l'erreur nommée (fichier,
  champ) ; en production le contenu est validé en CI donc réputé valide. Une migration Dexie ou SQLite qui échoue
  bloque l'app sur un écran d'erreur explicite (avec le bouton « exporter mes données ») plutôt que
  de continuer sur un schéma inconnu.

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
- Le mécanisme d'achat est la feature 13 : sur le web, Stripe avec un petit backend qui devient
  l'autorité sur les droits (ils ne peuvent pas vivre seulement dans IndexedDB) ; sur mobile,
  StoreKit / Google Play Billing (development build). Le socle ne livre que le champ `access` et la
  table `entitlements`, vides de sens tant que tout est gratuit.

## 13. Ce que cette spec ne décide pas

- Le contenu réel du catalogue, des pages du guide et du diagnostic : produit par feature, fiche
  par fiche. Le plan du guide lui-même est un brouillon et évoluera avec le contenu.
- Les formules et seuils du moteur au-delà de `checkHeight` (section 11) : feature 6.
- L'interface de composition d'un setup (presets, cartes, sliders non linéaires, niveaux de PPFD
  approximatifs) : brainstorming de la feature 4. Décidé : pas de formulaire long.
- Le détail des écrans autres que la fiche variété et le formulaire minimal de setup.
- Le thème sombre, les langues au-delà de `fr`/`en`, iOS, la date de démarrage de `apps/mobile`
  (après les premiers retours de la PWA).
- Le nom public et le domaine (Capi est un nom de travail ; « PepperLab » est celui des notes
  ChatGPT).
- La synchronisation multi-appareils (Google Drive appData, last-write-wins) : feature de
  sauvegarde, après l'export ZIP.
- **Le sélecteur de plantes** (tomates, aromatiques, médicinales…) : hors MVP. Décidé : `crop`
  partout dès le socle, `chili` seule culture livrée, rien de codé en dur (section 4.6).
- **La progression** : comment l'app adapte ce qu'elle montre au lecteur (réglage de niveau,
  parcours d'apprentissage, blocs repliés, quiz ou pas). Décidé : le contenu porte un `level`, le
  niveau détail des fiches est la couche experte, et rien n'est caché à qui veut voir.
- **Position → zone climatique hors ligne** : la table des villes de référence (≈ 150 Ko) est
  embarquée ; le raster Köppen ne l'est pas — grille grossière embarquée ou Worker, à trancher
  dans la feature 6.
- **Les entrées de premier niveau de l'app** (quels onglets, quel accueil, dans quel ordre). Le
  propriétaire y réfléchira ; les onglets de la section 3.1 sont un échafaudage provisoire pour
  atteindre les écrans du socle. Ce qui est décidé : le guide est un livre, une entrée parmi
  d'autres, et n'organise pas l'app.
