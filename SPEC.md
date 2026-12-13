# SPEC.md — le produit

État initial du 6 octobre 2026. Mise à jour du 13 décembre 2026 pour le jardin, la sauvegarde et les guides. Ce fichier résume ; l'autorité reste dans les
documents qu'il cite (AGENTS.md § 2). Une feature non spécifiée ne se construit pas par inférence :
brainstorming → spec dans `docs/superpowers/specs/` → plan → réalisation, pour chacune.

## Vision

**« Décris où tu peux cultiver. Dis-moi ce que tu aimes et quelles graines tu as. Je te montre quoi
planter, où et quand, et pourquoi. »** — [docs/product/vision.md](docs/product/vision.md)
(propriétaire, 2026-09-17, verbatim). Capi répond à *quoi planter ? où ? quand ?* en croisant les
espaces de culture décrits par l'utilisateur, le climat et la saison, les graines disponibles, les
préférences et un catalogue structuré ; puis accompagne : Découvrir → Planifier → Planter →
Suivre → Diagnostiquer → Partager. Hors ligne, sans serveur, tout local et explicable. Piments
d'abord ; la notion de culture (`crop`) existe partout et vaut `chili` pour l'instant. Deux lecteurs
en même temps : l'enfant dyslexique qui apprend et l'adulte expert qui vérifie — d'où une seule
colonne, des microphrases, PICTO + MOT-CLÉ + VALEUR, le détail derrière un geste.

## Les quinze features et leur état

Numéros et noms de la [spec socle](docs/superpowers/specs/2026-09-16-capi-foundation-design.md)
§ 1 (ordre de priorité du MVP, vision § 22). États : **socle** (livré), **socle partiel**
(une tranche utile est livrée), **spécifiée** (une spec existe, rien de construit),
**awaiting specification**.

| # | Feature | État | Ce qui existe |
| --- | --- | --- | --- |
| 1 | UX très visuelle et lisible (design system) | **socle** | `packages/tokens`, cinq polices locales, composants de la fiche dans `apps/web/src/ui` ; `Page`, `ModeCard`, `FactCard` et `schemas/collection.ts` (spec § 9) ne sont pas construits — inutiles à la tranche, ils viendront avec la feature qui les affiche |
| 2 | Catalogue : recherche, filtres, tris, classements, comparaison | **socle** — [spec](docs/superpowers/specs/2026-09-27-catalogue-design.md) | liste filtrable et triable ; recherche tolérante sur noms, alias et formes ; sept classements publics par langue ; comparaison locale de quatre variétés avec adresse partageable ; familles branchées sans contenu éditorial anticipé |
| 3 | Mes graines : ❤️ ça m'intéresse / 📦 j'ai les graines | **socle** — [parcours](docs/superpowers/specs/2026-09-27-grower-journey-design.md) | deux listes locales, passage d'une envie aux graines possédées, boutons sur les cartes et les fiches, choix direct au semis |
| 4 | Setups de culture composables (lieux) | **socle** | tables du jardin et profil dans Dexie v3, schéma `Setup` (`packages/domain/src/setup`), formulaire, modèles, liste et page d'un lieu ; specs [modèle](docs/superpowers/specs/2026-09-17-growing-setup-model-design.md) et [saisie / dérivation](docs/superpowers/specs/2026-09-17-setup-input-and-derivation-design.md) |
| 5 | Emplacements : libre / en réflexion / planifié / planté ; candidats | **socle** — [parcours](docs/superpowers/specs/2026-09-27-grower-journey-design.md) | état dérivé, candidats triés par le moteur avec volume propre à la place, comparaison, planification, plantation et repiquage |
| 6 | Recommandations quoi / où / quand, expliquées | **socle** : moteur v1, portes A et B (2026-09-28 ; écrans écrits, non vérifiés) — [spec](docs/superpowers/specs/2026-09-27-recommendation-engine-design.md) | `packages/domain/src/recommend` : besoins (`deriveNeeds`), climat et repère nord, saison et chaleur dehors, pot et lumière dedans, verdict, combinaison de moyens, calendrier en quinzaines, classement ; seuils dans `crops/chili.json` (bloc `engine`) ; `refs/climate/engine.json` (669 villes) ; écran `/app/chez-moi` et îlot `FicheChezToi` sur la fiche |
| 7 | Fiches variétés (dix sections, mode expert) | **socle** | la fiche Carolina Reaper, `/fr/varietes/carolina-reaper` et `/en/…`, depuis `packages/content/varieties/` |
| 8 | Plants, phases, suivi photo, timeline | **socle** — [parcours](docs/superpowers/specs/2026-09-27-grower-journey-design.md) | semis groupé puis plants individuels, mur « Mes plantes », page d'un plant, phases et moments, déplacement, fin de culture, timeline héritée et photos réduites sans questionnaire |
| 9 | Sauvegarde gratuite du jardin | **socle** — [sauvegarde](docs/superpowers/specs/2026-12-13-sauvegarde-design.md) | Réglages, export et restauration ZIP v1 jusqu’à 128 Mio, photos et préférences comprises, aperçu avant remplacement |
| 10 | Plant doctor | **socle** | « Mon plant a un problème » propose 26 entrées illustrées, accessibles depuis le guide et la fiche plant |
| 11 | Guides visuels et livre | **socle partiel** | 704 articles, 16 chapitres, 25 parcours et 247 étapes. Le livre reste à concevoir. Voir le [bilan](docs/product/bilan-2026-12-13.md). |
| 12 | Partage externe | awaiting specification (secondaire) | — (images OG non livrées par le socle) |
| 13 | Accès gratuit / payant | awaiting specification | champ `access` sur le contenu ; tout est gratuit |
| 14 | Sauvegarde directe Google Drive / iCloud | awaiting specification (ultérieure) | — |
| 15 | Assistant de setup : « quel setup pour moi ? » | spécifiée | [setup-advisor-design.md](docs/superpowers/specs/2026-09-17-setup-advisor-design.md) (contrat, pas d'écran) |

## Le contenu

- **Modèle** : [variety-card-structure.md](docs/content/variety-card-structure.md) (toutes les
  variétés du commerce, une fiche par lignée, trois niveaux carte / fiche longue / détails, bloc
  `market`) ; exécuté par `packages/content/schemas/` (Zod). Les scores (goût, précocité, taillé
  court, petit pot, productivité, facilité) sont dérivés des preuves par axe
  (`docs/content/*-evidence.json`, `*-notes.md`), jamais saisis.
- **Deux niveaux à l'exécution** : un index léger (identifiant, nom, espèce, traits et scores du
  moteur, pré-caché) et les fiches complètes chargées à la demande, une par variété et par langue.
- **Localisé par champ** (`fr` obligatoire, puis `en`, `de`, `es`, `it`) ; pages statiques par
  langue (`/fr/…`, `/en/…`).
- **Guide** : [guide-plan.md](docs/content/guide-plan.md) ; pages, parcours, collections dans
  `packages/content/`. **Images** : manifeste `packages/content/images.json`, règles dans
  [images.md](docs/content/images.md), file d'attente `TODO-IMAGES.md` (Codex).
- **Climat** : la typologie mondiale en quatorze zones, [climate-zones.md](docs/content/climate-zones.md),
  villes de référence et normales dans `packages/content/refs/climate/` (produites par `tools/refs`).
  Notes liées : [breeders-geography-notes.md](docs/content/breeders-geography-notes.md) (climat de
  naissance des variétés), [pepper-production-regions.md](docs/content/pepper-production-regions.md),
  [cannabis-legal-markets-notes.md](docs/content/cannabis-legal-markets-notes.md) (marchés déjà
  équipés, `de` avant `es`).

## Le design system

- Rendu : [charte graphique](docs/design/charte-graphique.md) et exemples du propriétaire dans
  `docs/design/reference/charte-2026-11/` : photos ou photoréaliste, très grands titres, papier ivoire, une
  touche de pinceau et d'annotation. Le site en cours diffère encore (charte § 7).
- Jetons dans `packages/tokens` (couleurs, typo, espacements, rayons, ombres) → `dist/tokens.css` ;
  polices locales dans `apps/web/public/fonts/` (Luciole pour le corps, Atkinson Hyperlegible en repli, Anton,
  Permanent Marker, Caveat, Oswald — [licences](apps/web/public/fonts/LICENSES.md)).
- Règle d'écriture : **PICTO + MOT-CLÉ + VALEUR** (`InfoRow` est la forme canonique), 3 à 5
  informations par section, jamais un bloc de trois lignes, une seule colonne, textes
  surdimensionnés ; quand c'est trop dense on enlève, on ne réduit jamais la police.
- Mesuré : axe sans violation sur chaque page visitée, budgets Lighthouse (AGENTS.md § 9).
