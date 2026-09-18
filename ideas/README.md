# Idées — formats de sortie

Boîte d'entrée du propriétaire. Ce fichier tient l'inventaire des **quatre formats de sortie
envisagés** pour le même produit (nom de travail : Capi ; « PepperLab » dans les documents produits
avec ChatGPT), et les points à trancher. Décision sur le format à privilégier en premier : en
discussion (2026-09-18).

Ce qui ne change pas d'un format à l'autre — le **socle commun** :

- le contenu éditorial (pages du guide, fiches variétés, setups, glossaire, collections) en JSON
  validé par Zod, planifié dans [docs/content/guide-plan.md](../docs/content/guide-plan.md) et sourcé
  dans [sources/guide/](../sources/guide/) ;
- le moteur de recommandation (règles explicites, pas de LLM) et le modèle de setup composable,
  spécifiés dans [docs/superpowers/specs/](../docs/superpowers/specs/) ;
- le design : une colonne, PICTO + MOT-CLÉ + VALEUR, deux lecteurs (enfant dyslexique, adulte expert),
  charte crème / pinceau ([docs/product/vision.md](../docs/product/vision.md)) ;
- la règle « le contenu et le moteur ne dépendent d'aucune plateforme » (dossiers `content/` et
  `domain/` sans React, sans RN, sans DOM) — c'est ce qui rend les quatre formats possibles.

| Format | Document | Ce qu'il apporte | Ce qui coince |
| --- | --- | --- | --- |
| **Application mobile** (React Native + Expo, Android d'abord) | [application-mobile.md](application-mobile.md) | hors ligne total, SQLite, photos dans l'app + galerie, sauvegarde système, notifications, caméra ; c'est le format spécifié en premier (2026-09-16) | passage par les stores (compte développeur, revue, mises à jour), build iOS sans Mac (EAS), acquisition sans site web |
| **PWA** (web installable, local-first) | [pwa.md](pwa.md) | catalogue en ligne trouvable par Google, zéro store, mise à jour instantanée, coût ≈ 0 (Cloudflare Pages + R2), sans compte, IndexedDB + export/import, synchro facultative par Google Drive appData | stockage navigateur effaçable et limité (photos des utilisateurs : on ne les héberge pas tant que ce n'est pas rentable), hors ligne partiel, iOS bride les PWA, pas de notifications fiables |
| **Jeu Roblox** (simulateur 3D « Grow Your Pepper ») | [roblox_game.md](roblox_game.md) | public enfant/ado immense, apprendre en simulant, monétisation Robux naturelle, même base de données | tout autre outillage (Luau), pas de culture réelle, dépendance à la plateforme, effort 3D, le guide ne doit pas devenir « un jeu avec quelques infos » |
| **Livre papier** (autoédition Amazon KDP) | [livre-papier.md](livre-papier.md) | objet durable, cadeau, crédibilité, revenu sans serveur ; généré depuis la même base éditoriale une fois le contenu validé par les retours utilisateurs | impression couleur chère, pas de mise à jour, droits des images (seules les images réutilisables ou les nôtres), pas de moteur ni de suivi |

Ordre envisagé par le propriétaire (2026-09-18) : **PWA d'abord** (le catalogue en ligne), puis
Roblox ou application mobile selon les retours, et le livre si les utilisateurs sont contents.

Points à trancher pour choisir :

1. **Acquisition** : qui trouve le produit, et comment ? (Google → PWA ; Roblox → enfants ; store →
   recherche « piment » sur le Play Store).
2. **Données utilisateur** : où vivent graines, setups, plantes, photos ? (app : SQLite + fichiers ;
   PWA : IndexedDB, photos limitées ; Roblox : DataStore Roblox, pas de vraie culture).
3. **Une base de code ou deux ?** Expo sait produire un site web (react-native-web, sortie statique
   d'Expo Router), mais une PWA « catalogue trouvable » demande du HTML statique par page, du
   partage d'URL et un poids minimal — ce qu'un stack web dédié (Vite/Astro + React) fait mieux. Dans
   les deux cas `content/` et `domain/` sont partagés tels quels.
4. **Monétisation** : freemium in-app (stores, 15-30 % de commission), Stripe hors store (PWA),
   Robux (Roblox), prix de vente (livre). La sauvegarde n'est jamais payante.
5. **Enfant** : Roblox est le seul format où Tylian joue ; la PWA et l'app sont celles où il lit et
   cultive ; le livre est celui qu'il feuillette.

Historique : le plan en 32 rubriques du propriétaire (`catalogue_organisation_ideas.md`, supprimé le
2026-09-18) a été intégré dans [docs/content/knowledge-base-organisation.md](../docs/content/knowledge-base-organisation.md)
puis dans le plan du guide.

## Décision du 2026-09-18

**PWA d'abord, monorepo, Astro + îlots React** (validé par le propriétaire après vérification de
l'état 2026 : Expo web est devenu viable mais sans PWA de première classe et avec un runtime
react-native-web sur chaque page ; le guide Expo 2026 renvoie lui-même vers un site dédié quand le
web est le produit principal). L'application mobile React Native + Expo suit, dans le même
monorepo, en réutilisant `packages/content`, `packages/domain` et `packages/tokens`. Roblox et le
livre restent des extensions. Spec révisée : [docs/superpowers/specs/2026-09-16-capi-foundation-design.md](../docs/superpowers/specs/2026-09-16-capi-foundation-design.md)
(révision 2, sections 2, 3, 5, 7, 8, 9, 10, 12). Repli si un seul routeur devenait nécessaire :
TanStack Start.
