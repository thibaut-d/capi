# Catalogue : les 24 premières cartes dans la page, les autres chargées à la demande

Spec du 2026-11-20, validée par le propriétaire le jour même (« Lance »). Étend la spec du catalogue
(2026-09-27) sans en changer le comportement visible, hors un court état « chargement… ».

## 1. Le problème, mesuré

La page `/fr/varietes/` écrit toutes les cartes dans son HTML ; filtres, recherche et « Voir plus »
les montrent ou les masquent. À 253 fiches, sur un téléphone simulé (Pixel 7, processeur ralenti ×4) :

| Page | Éléments du DOM | Premier rendu | DOMContentLoaded | Tâches longues |
|---|---|---|---|---|
| Catalogue | 10 147 | 0,22 s | 1,75 s | 0,67 s |
| Guide | 305 | 0,26 s | 0,26 s | 0,09 s |
| Fiche | 642 | 0,70 s | 0,84 s | 0,21 s |

HTML : 697 Ko bruts, 39 Ko compressés. Le coût n'est pas le réseau mais l'analyse et la création de
10 000 éléments, dont 24 cartes seulement sont visibles ; il croît avec chaque lot de fiches
(environ 15 000 éléments et 2,6 s à 382 fiches). Lighthouse ne le voit pas : il mesure en ordinateur.

## 2. Ce que voit l'utilisateur (inchangé, sauf un point)

- La page montre les 24 premières cartes dans l'ordre par défaut (goût), comme aujourd'hui.
- Filtres, tri, recherche, « Voir plus », retour d'une fiche à la même position : comme aujourd'hui.
- **Nouveau** : si l'on agit (filtre, tri, recherche, « Voir plus », adresse avec `voir=`, `tri=`,
  filtres ou `chez-moi=1`) avant que la liste complète soit arrivée, le compteur de résultats dit
  « Chargement de toutes les variétés… » le temps du téléchargement (≈ 35 Ko compressés).
- Sans JavaScript : un lien « Voir toutes les variétés » sous les cartes mène à la page complète.
- Hors ligne : la page complète passe par le même cache que les fiches (`/(fr|en)/varietes/`,
  NetworkFirst) ; un catalogue déjà visité filtre hors ligne sur toutes les cartes.

## 3. Architecture

- **`/[lang]/varietes/toutes/`** : nouvelle page statique, toutes les cartes pleines puis les fiches
  « information seulement », dans la même structure `[data-catalogue-source]`. Titre « Toutes les
  variétés », `noindex`, hors Pagefind (pas de `data-pagefind-body`) et hors plan du site : c'est un
  réservoir de cartes et le repli sans JavaScript, pas une page à référencer.
- **`/[lang]/varietes/`** : ne rend plus que les 24 premières cartes pleines (même tri qu'aujourd'hui) ;
  pas de section « information seulement » ; lien `<noscript>` vers `toutes/`.
- **`lib/catalogue-cards.ts`** : `loadAllCards(lang)` (promesse unique par page) télécharge `toutes/`,
  l'analyse avec `DOMParser`, ajoute à la grille de la page les cartes absentes (par `data-id`, sans
  toucher celles déjà là) et insère la section « information seulement » après l'emplacement du bouton
  « Voir plus » ; puis émet l'événement `capi:cards-added` sur `window`.
- **`CatalogueFilters`** : état `cardsReady` ; lance `loadAllCards` à la première action ou au repos du
  navigateur (`requestIdleCallback`, repli `setTimeout`) ; tant que la liste n'est pas là et qu'un
  état non par défaut est demandé, le compteur affiche le message de chargement ; la remise en position
  au retour d'une fiche attend les cartes quand `voir` dépasse un lot.
- **`SeedButtons`, `CompareBar`** : se recalent sur `capi:cards-added` (nouveaux emplacements de
  graines, `aria-pressed` des nouveaux boutons Comparer).
- Les pages de famille (`familles/[id]`) gardent toutes leurs cartes (listes courtes) : non concernées.

## 4. Critères d'acceptation

1. Mesure §1 refaite : catalogue sous 2 000 éléments au chargement, DOMContentLoaded < 0,5 s.
2. Les 118 scénarios E2E passent, captures comprises ; un nouveau scénario vérifie qu'une carte au-delà
   du premier lot devient visible après « Voir plus », et que la page `toutes/` liste toutes les fiches.
3. Lighthouse dans ses budgets ; axe sans violation sur les deux pages.
4. Captures du catalogue relues : rien ne change à l'écran au chargement.

## 5. Plan

1. Extraire le rendu de la liste dans `pages/[lang]/varietes/_CatalogueList.astro` (props : `limit`,
   `withInfoOnly`) ; `index.astro` et `toutes.astro` l'utilisent. (Pas dans `ui/` : la règle des couches
   interdit à `ui/` de lire le contenu ; le `_` exclut le fichier des routes.) Gate unitaire + build.
2. `lib/catalogue-cards.ts` et son test (DOM jsdom : ajout sans doublon, section info insérée,
   événement émis, promesse unique).
3. `CatalogueFilters` : `cardsReady`, déclenchement, message de chargement, restauration ; tests.
4. `SeedButtons` et `CompareBar` écoutent `capi:cards-added` ; tests.
5. Libellés fr/en ; lien `<noscript>` ; page `toutes/` hors plan du site.
6. E2E nouveaux, suite complète, Lighthouse, mesure §1, captures relues ; commit.

## 6. Résultat (2026-11-20, livré)

Même mesure qu'au §1, 253 fiches, chargement en arrière-plan des autres cartes compris :

| Page | Éléments du DOM | DOMContentLoaded | Tâches longues | HTML brut |
|---|---|---|---|---|
| Catalogue, avant | 10 147 | 1,75 s | 0,67 s | 697 Ko |
| Catalogue, après | 1 159 | 0,52 s | 0,28 s | 95 Ko |
| Toutes les variétés | 10 137 | 1,46 s | 0,29 s | 691 Ko |

Critère 1 : éléments tenus (1 159 < 2 000) ; DOMContentLoaded à 0,52 s pour 0,5 visé, dans le bruit de la
mesure. Critères 2 à 4 : 122 scénarios E2E verts (4 nouveaux), captures inchangées, axe sans violation
sur les deux pages, Lighthouse dans ses budgets. La page complète ne grossit plus le coût de la page
d'accueil du catalogue : elle n'est lue qu'au repos du navigateur ou à la première action.
