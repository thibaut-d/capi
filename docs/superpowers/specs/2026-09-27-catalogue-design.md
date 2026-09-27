# Catalogue : recherche, filtres, classements, comparaison — design

Date : 2026-09-27. Statut : **design validé en conversation par le propriétaire, section par section, le
2026-09-27** ; spec écrite en attente de relecture. Feature 2 de la [spec socle](2026-09-16-capi-foundation-design.md).
Sources : [vision](../../product/vision.md) §§ 4, 5, 7 ; [variety-data-design.md](../../content/variety-data-design.md) ;
[moteur de recommandation](2026-09-27-recommendation-engine-design.md) ; TODO chantier 6 (familles).

## 1. Rôle du catalogue

Décision du 2026-09-27 : **deux lieux distincts**.

- **« Chez moi »** (moteur, porte B) répond à « que planter ? » — personnel, classé par le moteur.
- **Le catalogue** répond à « je cherche, je découvre » — toutes les variétés, recherche, filtres et tris
  libres, rien de caché. Celui qui cherche « Carolina Reaper » la trouve même si elle ne mûrit pas chez
  lui.

Le lien entre les deux : si la ville du profil est connue, chaque carte porte une **pastille « chez
toi »** ✅ / ⚠️ / ❌ (verdict dehors du moteur) et un filtre **« pousse chez moi »**, décoché par
défaut, est proposé. **Les filtres du catalogue ne modifient jamais le profil.**

## 2. Architecture

Choix du 2026-09-27 (écartés : tout dans Pagefind — pas de plages, peu tolérant aux fautes, ignore
le moteur ; tout dans l'application — invisible des moteurs de recherche).

- **Pages statiques** (Astro, par langue) : la liste `/fr/varietes`, les classements, les familles, la
  comparaison — toutes les cartes rendues, indexables.
- **Un îlot React** filtre, trie, cherche et compare **dans le navigateur**, sur l'index léger
  pré-caché : fonctionne hors ligne.
- **Fonctions pures** dans `packages/domain/src/catalogue/` : `normalizeName`, `searchVarieties`,
  `filterCatalogue`, `rankCatalogue`, `compareBadges`. Les pages et îlots ne font que du rendu.
- **Guide** : Pagefind, inchangé.

## 3. La recherche

**Un seul champ généraliste**, en haut du site et de l'application, avec un **filtre de portée** :
Tout · Variétés · Guide (décision du propriétaire : « les deux avec un seul champ plus un filtre »).
« Tout » par défaut.

**Une barre de recherche visible en haut des pages Variétés et Guide** (décision du propriétaire,
2026-09-27 : « l'utilisateur s'attend à en trouver une ici »). C'est le même composant que le champ
de l'en-tête, en grand, placé sous le titre de la page et **avant** la grille ou le sommaire, pas
une icône ni un lien vers `/recherche` :
- sur `/<lang>/varietes` (et les classements, les familles), portée **Variétés** présélectionnée ;
  la frappe filtre les cartes de la page en place (même îlot que les filtres, § 4), sans changer
  de page, et « Voir aussi dans le guide ›» mène à la recherche complète ;
- sur `/<lang>/guide` et ses pages, portée **Guide** présélectionnée ; les résultats s'affichent
  sous le champ, « Voir aussi les variétés ›» bascule la portée ;
- la portée reste modifiable d'un geste ; le texte tapé est gardé en passant d'une page à l'autre
  (adresse `?q=`) ;
- sans JavaScript, le champ est un formulaire qui envoie vers `/<lang>/recherche?q=…&portee=…`.

**Variétés** — un index de noms construit au build : `name` (toutes langues), `aliases`,
`forms[].name`, familles.
- Normalisation : minuscules, sans accents (NFD), sans ponctuation, sans les mots vides « piment »,
  « chili », « chilli », « pepper », « peperoncino », « pimiento », « ají » **seul** (« ají
  amarillo » garde « amarillo »).
- Tolérance : **une faute** jusqu'à 5 lettres, **deux** au-delà (distance de Damerau-Levenshtein, sur
  le nom entier et sur chaque mot) ; un préfixe de 3 lettres ou plus compte.
- Ordre : nom exact › autre nom › forme › **famille** (« rocoto » ouvre la page de la famille) ›
  approché, puis note de goût à égalité.
- **Rien ne correspond** : « Pas encore dans le catalogue » et les **3 noms les plus proches**. Nom
  d'une fiche `infoOnly` : « connue, introuvable dans le commerce » et sa fiche.

**Guide** — Pagefind. Dans « Tout » : au plus 5 variétés puis 5 pages, chaque groupe avec « voir
tout ›».

## 4. La liste du catalogue (`/fr/varietes`)

**Quatre filtres en vue** (décision du 2026-09-27) : 🌶 **Force** et ❤️ **Goût** en plages — les mêmes
pastilles et les mêmes crans que le profil du moteur (§ 4.1 de sa spec : Doux · Moyen · Fort ·
Superhot avec l'usage, et 1 Pour le piquant … 5 Exceptionnel) ; 📏 **Taille de la plante** : petite
(≤ 50 cm), moyenne (≤ 100 cm), grande ; 🎨 **Couleur** : pastilles colorées, sans texte.

**« Plus de filtres »**, en deux groupes comme les deux écrans de notes de la fiche :
**Le piment** (arômes, décoratif) · **La culture** (précocité, facilité, productivité, petit pot,
froid, chaleur, saison courte).

**Tris** : goût (défaut), force, précocité, facilité, productivité, nom.

**Donnée absente ≠ mauvaise** : un filtre réglé et une variété sans la donnée ⇒ section repliée « pas
encore connu », jamais exclue en silence (même règle que le moteur, § 6).

**Adresse partageable** : l'état des filtres est dans l'URL (`?force=doux-moyen&gout=4-5&tri=gout`).

## 5. Les classements tout faits

Les sept classements de `crops/chili.json` (`rankings` : meilleurs goûts, plus précoces, plus faciles,
meilleurs petits pots, plus décoratifs, meilleurs doux, meilleurs superhots), chacun une **page
statique par langue** (`/fr/varietes/classements/meilleurs-doux`).

Règle d'honnêteté (décision du propriétaire, 2026-09-27) : les notes **estimées** sont incluses, mais
**après les notes prouvées à note arrondie égale**, avec une **couleur à part et un tag « estimé »** ;
le grade (A-E) s'affiche à côté de chaque note prouvée.

## 6. La comparaison

Décision du 2026-09-27 : **les cartes côte à côte**, plus visuel qu'un tableau.

- **Panier** : ➕ « Comparer » sur chaque carte et chaque fiche ; stocké sur l'appareil (pas de compte) ;
  barre en bas « Comparer (N) ›». **4 variétés au plus** ; au-delà, on remplace la plus ancienne après
  confirmation.
- **Écran** `/fr/varietes/comparer?ids=a,b,c` (partageable) : les cartes en grand, défilement
  horizontal (une carte et demie visible sur mobile, toutes sur ordinateur).
- **Badges de différence**, calculés seulement quand l'écart vaut **au moins un palier** : 🏆 la plus
  goûteuse · 🌶 la plus forte · ⚡ la plus précoce · 📏 la plus petite · 🪴 la meilleure en petit pot ·
  🌱 la plus facile. Aucun badge sur une note absente ; « ~ » si la note gagnante est estimée.
- Sous les cartes, replié : « N points identiques ». Mode expert : tableau complet (SHU, grades,
  besoins du moteur, sources). Ligne « chez toi » si la ville est connue.

## 7. Les familles dans la navigation

Nom retenu le 2026-09-27 : **« famille »** côté lecteur (page « Air de famille »), `kind: "family"`
côté modèle ; « groupe de cultivars » dans les détails pour l'expert.

- Page `/fr/varietes/familles/<id>` : ce que le nom annonce, d'où il vient, qui l'a travaillé, ce qui
  change d'un membre à l'autre, **fourchettes** de force et de taille (jamais de note), membres en
  cartes avec les filtres du catalogue.
- La recherche d'une base (« rocoto ») ouvre la famille ; chaque fiche membre affiche « Famille :
  Rocoto ›».
- **Le contenu** des familles (candidates, tri, structure, deux pilotes) relève du chantier 6 ; cette
  spec ne fixe que leur place.

## 8. Les données

L'index léger (`/varieties.index.json`) gagne ce qu'il faut pour filtrer sans charger les fiches :
`colors`, `aromas`, tolérances (`coldTolerance`, `heatTolerance`, `shortSeason`), `family`, pour chaque
note sa valeur, son grade et `estimated`, `aliases` et `forms` (recherche). **Budget : ≤ 150 Ko
compressés (gzip) pour 1 500 variétés**, vérifié par un test sur un index synthétique de 1 500
entrées ; au-delà, on scinde en un index de recherche et un index de filtres.

Le panier de comparaison vit dans le stockage local de l'appareil (`localStorage`, clé
`capi.compare`, liste d'ids) : une commodité, pas une donnée à sauvegarder.

## 9. Tests

- Domaine : normalisation (accents, mots vides, « ají » seul) ; tolérance (1 faute ≤ 5 lettres, 2
  au-delà, préfixe) ; ordre des résultats ; « pas dans le catalogue » avec 3 proches ; `infoOnly` ;
  filtres en plages et section « pas encore connu » ; classements (estimées après prouvées à égalité) ;
  badges (seuil d'un palier, aucun badge sur note absente).
- Vingt requêtes réelles (noms vendeurs, fautes, synonymes) — la liste de TODO chantier 1 étape 11.
- Budget de l'index. Captures Playwright : liste filtrée, recherche sans résultat, comparaison de trois
  cartes, un classement.

## 10. Hors périmètre

Contenu des familles (chantier 6) ; comparaison de plus de 4 variétés ; classements personnalisés
enregistrés ; recherche vocale ; filtre par usage (séché, sauce) tant que les fiches ne le portent
pas de façon sourcée.
