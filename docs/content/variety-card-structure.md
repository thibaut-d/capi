# Structure d'une fiche variété

Référence pour le schéma Zod (`packages/content/schemas/variety.ts`), pour l'écran de fiche et pour
quiconque rédige une variété. Version 2, établie le 2026-09-17 à partir de la
[vision produit](../product/vision.md) (§4 à §7), des deux prompts du propriétaire
([recherche](prompts/variety-research.md), [fiche visuelle](prompts/variety-visual-card.md)) et des
fiches de référence dans [docs/design/reference/](../design/reference/) ; version 3 le
2026-09-19 (périmètre du catalogue, trois niveaux, bloc `market`) ; **version 4 le 2026-09-20**
(modèle complet après [variety-data-design.md](variety-data-design.md) : sept axes, `subtitle`,
`highlights`, `related`, `forms[].image`, `fruit.color.sequence`, `flowerDays`, `originPoint`,
`scovilleShu.basis`, `kind` info-only, `plantsOnly`, `estimated` sur les notes ; `badge`,
`summary`, `identity.highlight`, `accent` saisi retirés ; règles du validateur § 4.1, définition
de la culture § 4.3, référentiels § 4.7) ; **v4.1 le 2026-09-21** : `identity.nameOrigin`
optionnel (§ 4.1) ; **v4.2 le 2026-09-22** : forme de `crops/<crop>.json` alignée sur le schéma Zod
(un objet par axe : `key`, `label`, `icon`, `screen`, `labels`, `preferenceOnly` — § 4.3) et
quatrième type de semencier `association` (§ 4.7) ; **2026-09-22, décision du propriétaire** : le
palier 5 de `heatScale` s'appelle **« Superhot »** (« Extrême » reste le palier 4,5) — la maquette
`docs/design/mockups/variete-fiche-longue.html`, antérieure, disait « Extrême » au palier 5. C'est
cette version que le schéma Zod exécutera. Peut évoluer ; le schéma
Zod est la version exécutable et les deux se mettent à jour dans le même commit.

**v4.3 le 2026-10-06** : les champs descriptifs `plant.heightCm`, `plant.habit`,
`fruit.color`, `fruit.sizeCm`, `fruit.shape`, `taste.aromas`, `taste.sensation` et `taste.uses`
sont facultatifs ; une ligne absente ne se rend pas. `related` accepte une à quatre fiches.
`market.proprietary` a trois états : `true` sourcé, `false` sourcé, ou champ absent quand le statut
est inconnu. Les raisons d'une fiche courte sont calculées par l'interface à partir des sources et
du marché, jamais rédigées dans `closing`.

**Révision du 2026-09-23** — mise en accord avec le code après les décisions du 2026-09-22 et
l'audit des mécanismes :

- la **liste fermée de l'axe `heat` a neuf libellés**, ceux de `heatScale`, et non cinq (§ 4.3) ;
  le validateur **exige** désormais que les deux tables soient identiques, dans l'ordre. Quatre
  bandes de SHU étaient jusque-là impubliables ;
- les **cinq photos ne sont plus obligatoires** (§ 4, § 4.1) : les sept emplacements sont
  facultatifs, une fiche sans photo se publie, le validateur se contente d'un avertissement ; la
  « décision 7 » est caduque ;
- **les trois états d'une valeur** (§ 4.1, décision du propriétaire du 2026-09-23) : sourcée,
  estimée **et marquée** (« ~ » + la raison affichée), ou absente. Tous les traits sont
  facultatifs, `maturationDays` compris ; la liste `estimated: []` de chemins est retirée ;
- l'exemple du § 4 donnait `heat.label = « Extrême »` avec `score: 5` : c'est **« Superhot »**
  (« Extrême » est le palier 4,5) ;
- les chemins de référentiels du § 4.7 et le pipeline du § 5 sont corrigés (chemins réels,
  commandes `pnpm`, pas d'Expo).

La marche à suivre pour **écrire** une fiche est dans [REDACTION.md](REDACTION.md) ; ce
document-ci reste la référence du modèle.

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
minimale « information seulement »** (fiche `infoOnly` sans notes ni fournisseurs, comme
Pepper X) pour que la recherche réponde « connue, introuvable dans le commerce ». Les **hybrides
F1** sont des fiches complètes avec `stability = f1` et un « F1 » visible sur la carte. Une variété
vendue **seulement en plants** compte comme disponible (`suppliers[].plantsOnly = true`).

**Toutes, dans l'ordre de la diffusion** (décision du 2026-09-20) : chaque lignée relevée dans le
commerce a sa fiche, sans seuil — mais la rédaction suit la **priorité** portée par
[variety-ids.json](variety-ids.json) : 1 = courante (≥ 3 producteurs), 2 = spécialité (2),
3 = rare ou propre à un seul producteur. Lister tout n'empêche pas de commencer par ce qui compte.

### 0.2 Courant ou spécialité

Chaque fiche dit **qui produit la variété** (`market.suppliers`, rôle de chacun : obtenteur,
producteur, revendeur) et le catalogue en dérive un niveau :

- **courante** : vendue par au moins trois semenciers indépendants, ou dans les meilleures ventes
  d'au moins deux producteurs ;
- **spécialité** : vendue par un ou deux semenciers, souvent son obtenteur ;
- **rare** : une seule source, disponibilité irrégulière.

Comptent dans le seuil (décision du 2026-09-19) : les **producteurs** (`role = producer` ou
`breeder`) et les **revendeurs à catalogue propre** (`role = reseller`, semencier référencé dans
`packages/content/refs/suppliers.json` avec `type = reseller`) ; **pas les places de marché** (eBay, Allegro,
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

**Famille** (décision du propriétaire, 2026-09-27) : les fiches qui partagent une base de nom qui
annonce quelque chose (*Rocoto*, *7 Pot*, *NuMex*, *Ají Fantasy*…) forment une **famille** — le mot
côté lecteur (page « Air de famille »), `kind: "family"` côté modèle, « groupe de cultivars » (ICNCP)
dans les détails pour l'expert. Une famille regroupe des fiches qui se justifient séparément ; elle ne
remplace ni la règle « une fiche par lignée » ni `forms[]`. Place dans la recherche et la navigation :
[spec du catalogue](../superpowers/specs/2026-09-27-catalogue-design.md) § 7.

#### Air de famille · structure de lecture du 19 décembre 2026

Complément du 20 décembre. Le bloc facultatif `nearby` liste les identifiants
des fiches aux noms proches dont le rattachement est incertain. Les liens sont
repliés avant les cartes. Aucune entrée en double, déjà membre ou déjà expliquée
dans `distinction`. Ces fiches ne contribuent ni aux plages, ni au nombre de
membres, ni aux liens de parenté.

Le lecteur qui rencontre un nom pour la première fois doit comprendre ce que
ses membres partagent et pouvoir choisir une fiche. Celui qui connaît le nom
doit pouvoir contrôler les différences et la solidité de chaque rapprochement.

    Air de famille · 7 Pot
    Ce que le nom annonce                     [Origine et sélection]
    Ce qui change entre les membres           [Voir les fourchettes]
    Membres · 7                               [Filtrer] [Trier]
    [Portrait · Chaguanas]                    [Portrait · Douglah]
    À distinguer                              [Pourquoi ?]
    Sources

1. **Carte de recherche.** Nom usuel, nature du groupe (type, série ou base
   de croisement), nombre de fiches distinctes. Ni note agrégée ni rareté
   collective. Un nom commun peut correspondre à plusieurs histoires.
2. **En tête.** Dire en une phrase ce que le nom permet de reconnaître.
   Replier l’origine géographique, les dates, les obtenteurs et les sélections.
   Citer chaque affirmation et attribuer les récits commerciaux. Omettre une
   origine inconnue. Ne jamais présenter une parenté déclarée comme prouvée.
3. **Comparaison.** Décrire les différences observées. Calculer séparément
   hauteur et force avec les bornes des membres renseignés, en cm et en SHU.
   Afficher le nombre renseigné sur le total, les estimations et les conditions
   des extrêmes. Renvoyer aux fiches qui les portent. Avec une seule fiche
   renseignée, citer cette fiche seule. Sans donnée, omettre la ligne.
4. **Membres.** Reprendre les cartes, filtres et tris du catalogue. Conserver
   les chiffres de la famille entière au-dessus des filtres et compter à part
   les résultats visibles. Une fiche compte une fois, quel que soit le nombre
   d’alias et de formes. Garder les couleurs de Manzano sur sa fiche.
5. **À distinguer.** Donner le motif et un lien pour les homonymes et les
   croisements écartés. Les exclure des chiffres. Les cas non tranchés restent
   dans les notes de travail. Terminer par les sources et leurs limites.

Le contrat de publication est [familySchema](../../packages/content/schemas/family.ts).
Chaque JSON de `packages/content/families` porte un identifiant distinct des
variétés, le nom, le résumé, les différences, la liste sans doublons et un cas
à distinguer avec son motif. Les mesures et leurs sources restent sur les
fiches membres. Les noms, descriptions et motifs suivent la règle de langue
des fiches. Aucun seuil de publication automatique.

La liste des membres fait foi dans les deux sens. La fiche de variété renvoie
à chaque famille qui la cite. Le couple parent et variante de `lineage` reste
indépendant. Un membre comme Rocoto Turbo Pube peut avoir une famille sans
qu’un parent soit désigné pour toute l’espèce. Les
[deux essais chiffrés](variety-families-notes.md) restent provisoires.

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
  et la fourchette SHU s'affiche à côté ; mesuré vs annoncé se dit dans les détails. Pour le
  **tri par force du catalogue**, on compare la borne haute SHU retenue par chaque fiche — le
  maximum observé — et non la note dérivée de la borne basse. Le recordman n'est jamais codé en
  dur : au 2026-10-07, Pepper X précède ainsi l'ancien record Carolina Reaper.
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
  "id": "carolina-reaper",                      // = slug du dossier de sources, référentiel variety-ids.json (§ 0.4)
  "crop": "chili",
  "kind": "variety",                            // variety | infoOnly — infoOnly : fiche « information seulement » d'une variété connue mais introuvable (§ 0.1) ; pas de scores, pas de market.suppliers, un bloc `unavailable`
  "access": "free",                             // free | premium (modèle économique, vision §21)
  "level": 2,                                   // optionnel, non affiché sur une fiche variété (sert au guide)

  // 1–2 — Photo, nom, sous-titre, accroche
  "name": { "fr": "Carolina Reaper" },
  "subtitle": { "fr": "Le piment légendaire" },            // ce que c'est, une ligne (fiche Charapita : « Le petit joyau d'Amazonie »)
  "tagline": { "fr": "Petit fruit, énorme sensation !" },   // l'accroche manuscrite
  "images": { "hero": "carolina-reaper/hero.webp", "plant": "carolina-reaper/plant.webp",
              "fruit": "carolina-reaper/fruit.webp", "fruitCut": "carolina-reaper/fruit-cut.webp",
              "flower": "carolina-reaper/flower.webp",
              "potScale": null, "seedling": null },                          // les SEPT emplacements sont facultatifs (décision du 2026-09-22) : une fiche sans photo se publie ; attribution (auteur, licence) dans le manifeste, pastille CC obligatoire à l'écran
  "annotations": [{ "image": "hero", "text": { "fr": "Une forme unique !" } }],
  "highlights": [{ "icon": "trophy", "text": { "fr": "Ancien record du monde" }, "value": "1,6 M SHU" }],   // 1 à 2 particularités ; highlights[0] est aussi le badge du héros (value optionnel) ; à défaut, strengths[0]
  "aliases": ["HP22B", "Reaper"],               // autres noms du commerce et orthographes, indexés par la recherche, jamais affichés comme titre ; repris de variety-ids.json
  "related": ["7-pot-primo", "trinidad-moruga-scorpion", "pepper-x"],   // 1 à 4 fiches « à comparer avec » (ids), saisies

  // 3 — Notes (axes de packages/content/crops/chili.json : sept pour le piment, affichées en deux écrans « Le piment » / « La culture »)
  // Chaque note est DÉRIVÉE d'un fichier de preuves (§ 3.1) : score, label fermé, why assemblé, grade, caveat, estimated — jamais saisie.
  "scores": {
    "taste":          { "score": 4, "label": { "fr": "Très bon" }, "why": { "fr": "4 — Très bon · cahier des charges officiel (EUR-Lex) · patrimoine (Slow Food)" }, "grade": "A", "caveat": null, "estimated": false },
    "heat":           { "score": 5, "label": { "fr": "Superhot" }, "why": { "fr": "1,4–2,2 M SHU mesurés (Winthrop 2013)" }, "grade": "A", "caveat": null, "estimated": false },   // tranche de chili.scovilleShu par heatScale (§ 4.3) ; « Extrême » est le palier 4,5 ; l'ancre (« 50 × un jalapeño ») vient de heatAnchors, pas de la fiche. `why` et `caveat` de la force sont écrits (pas de fichier de scores) ; grade D imposé quand basis = vendor
    "earliness":      { "score": 2, "label": { "fr": "Cycle long" },             "why": { "fr": "…" }, "grade": "B", "caveat": null, "estimated": false },
    "ease":           { "score": 3, "label": { "fr": "Demande de l'attention" }, "why": { "fr": "…" }, "grade": "C", "caveat": { "fr": "Germination lente, exige 25 °C la nuit au semis" }, "estimated": false },
    "productivity":   { "score": 4, "label": { "fr": "Bonne production" },       "why": { "fr": "…" }, "grade": "B", "caveat": null, "estimated": false },
    "smallContainer": { "score": 3, "label": { "fr": "Possible avec taille" },   "why": { "fr": "…" }, "grade": "C", "caveat": null, "estimated": false },
    "pruning":        { "score": 3, "label": { "fr": "Tolère la coupe, repousse lente" }, "why": { "fr": "Aucune observation ; chinense à petits fruits" }, "grade": "E", "caveat": { "fr": "+ 2 à 4 semaines avant la première récolte" }, "estimated": true }   // « ~3/5 » à l'écran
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
    "color":  { "text": { "fr": "Rouge vif" },                 "tags": ["red"], "sequence": ["green", "red"] },   // sequence : couleurs du fruit dans l'ordre, pour « vert → orange → rouge » (Rawit, Bolivian Rainbow)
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
  // Tous les traits sont FACULTATIFS (2026-09-23). Chacun accepte l'enveloppe d'estimation :
  //   "estimated": true, "basis": "species" | "lineage" | "derived" | "vendor", "why": { "fr": "estimé d'après …" }
  // — obligatoire dès que `estimated` est vrai. Sans marquage, la valeur se dit sourcée : une
  // source doit alors la citer dans ses `supports`, sinon le validateur avertit.
  "traits": {
    "lightNeed":        { "level": "high",   "ppfdMin": 400,  "why": { "fr": "…" } },   // low | medium | high | veryHigh
    "coldTolerance":    { "level": "low",    "minNightC": 12,  "why": { "fr": "…" } },   // low | medium | high — nuits fraîches
    "frostTolerance":   { "level": "none",   "minC": 2 },                                  // none | light (≈ −2 °C, une nuit) | moderate (≈ −5 °C bref) | hardy (vivace de pleine terre, repart du collet après −10 °C) — gel
    "heatTolerance":    { "level": "medium", "maxDayC": 35 },                             // low | medium | high
    "shortSeason":      { "level": "low" },                                               // capacité à mûrir en saison courte
    "maturationDays":   { "range": [100, 120], "from": "transplant",                       // sowing | transplant — rempli depuis earliness-scores.json (§ 3.1) ; FACULTATIF (2026-09-23)
                          "estimated": true, "basis": "derived", "why": { "fr": "estimé : « about 120 days from potting-on » annoncé (South Devon Chilli Farm) ; fourchette élargie" } },
    "flowerDays":       { "range": [45, 60], "from": "transplant" },                        // optionnel ; premières fleurs, pour la frise du calendrier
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
  // Plus de liste `estimated` (retirée le 2026-09-23) : chaque valeur porte son propre marquage,
  // « estimated » + « basis » + « why », et l'écran en affiche le « ~ » **et** la raison.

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
    "originPoint": { "lat": 35.0, "lon": -80.9 },   // optionnel ; un point sur la mini-carte muette (décision 9)
    "nameOrigin": { "fr": "« Reaper » : la Faucheuse, pour le choc du piquant" },   // optionnel (v4.1) ; ce que le nom veut dire, quand c'est su ou savoureux
    "breeder":   { "fr": "Ed Currie" },
    "breederYear": 2013,                            // optionnel
    "selectedAt": {                               // où la variété a été sélectionnée — son climat de naissance (breeders-geography.json)
      "breederId": "puckerbutt",                  // renvoie à breeders-geography.json
      "place": { "fr": "Fort Mill, Caroline du Sud" },
      "refCity": "Rock Hill",                     // ville de climate-reference-cities.csv
      "zone": 2,                                  // zone Capi 1-14 du lieu de sélection
      "environment": "mixed"                      // field | tunnel | greenhouse | indoor | mixed | unknown
    }
  },
  "lineage": { "family": "aji-fantasy", "role": "variant", "differs": { "fr": "Fruits jaunes" } },   // optionnel : lignée partagée (Aji Fantasy ×5, Sugar Rush ×3, Rocoto ×6)
  "closing": { "fr": "Plus qu'un piment, une légende !" },   // une phrase à la main, 12 mots au plus ; `summary` retiré en v4
  "sourcesNote": { "fr": "La page du sélectionneur est la seule qui décrit la plante." },   // optionnel : note sur les sources, affichée dans « Sources »
  "fieldDetails": [{ "field": "identity.origin", "text": { "fr": "Brésil selon Tummelsta, ChiliLovers ; Pérou selon CoqHot…" } }],   // optionnel : le texte complet d'un champ visible, affiché dans « Détails » de sa section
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
      { "id": "chili-food", "role": "reseller", "url": "https://…", "seen": "2026-09-19" },
      { "id": "ruhlemanns",  "role": "producer", "url": "https://…", "seen": "2026-09-19", "plantsOnly": true }   // vendu en plants seulement : compte comme disponible, affiché « plants seulement »
    ],
    "tier": "common"                              // common | specialty | rare — calculé (§ 0.2), le validateur refuse une valeur incohérente
  },
  "forms": [                                      // formes mineures regroupées dans cette fiche (§ 0.3)
    { "name": "Carolina Reaper Chocolate", "color": "chocolate", "suppliers": ["fatalii", "chilibaron"], "image": "carolina-reaper/form-chocolate.webp" },   // image optionnelle (vignette)
    { "name": "Carolina Reaper Mustard",   "color": "yellow",    "suppliers": ["fatalii"] }
  ],

  // Bloc propre au piment (crop === "chili")
  "chili": {
    "species": "chinense",                          // annuum | chinense | baccatum | frutescens | pubescens | flexuosum | eximium | cardenasii | chacoense | praetermissum | other
    "scovilleShu": { "range": [1400000, 2200000], "basis": "measured",          // measured (HPLC, publication) | vendor | estimated — affiché dans les détails, jamais sur la carte
                     "vendorRanges": [{ "supplierId": "fatalii", "range": [1500000, 2200000] }] },   // chiffres vendeurs divergents, affichés tels quels (Rawit : 50 k–400 k)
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

- **`kind`** : `variety` (défaut) ou `infoOnly`. Une fiche `infoOnly` (variété connue mais
  introuvable : Pepper X, lignées de particuliers) n'a ni `scores`, ni `market.suppliers`, ni
  `tips` ; elle porte `unavailable: { reason: "patented" | "noVendor" | "privateLine" | "duplicate",
  text: L, duplicateOf?: id }`. Le fichier `excluded.json` du § 4.7 **n'existe pas encore** : c'est le bloc `unavailable` de la fiche qui porte l'information. La recherche l'ouvre avec
  « connue, introuvable dans le commerce ».
- **`scores`** : les clés sont celles de `packages/content/crops/<crop>.json` (`axes`) — sept pour le
  piment ; toutes obligatoires sur une fiche `variety`, mais une note **absente** est autorisée quand
  son fichier de preuves ne donne rien (grade E sur le goût : « non noté », jamais un 3 par défaut).
  `score` est un `Score` ; `label` vient de la liste fermée de l'axe ; `why`, `grade` (A-E),
  `caveat`, `estimated` sont **générés** par le script de l'axe (§ 3.1) et le validateur refuse une
  fiche dont une note diffère du fichier de scores. `estimated: true` s'affiche « ~ ». **La force
  n'est pas une qualité** : c'est un score descriptif, confronté à la préférence de l'utilisateur,
  jamais additionné comme un bonus ; il est la tranche de `chili.scovilleShu` par `heatScale`
  (borne basse de la fourchette), et son ancre de comparaison vient de `heatAnchors` (§ 4.3).
- **`subtitle`**, **`tagline`** : une ligne chacune ; **`highlights`** : 1 à 2, `highlights[0]`
  sert de badge au héros ; **`related`** : 1 à 4 ids existants.
- **`traits`** : chaque trait a un `level` (énumération) *et/ou* une valeur précise ; le niveau
  suffit au visuel, la valeur sert au moteur et au mode expert. `maturationDays.from` vaut
  `sowing` ou `transplant`. `potMinL` et `potRecommendedL` sont absents pour une culture qu'on ne
  met pas en pot.
- **Les trois états d'une valeur — 2026-09-23, décision du propriétaire** (elle remplace la règle
  du 2026-09-23 au matin, « un trait sans source ne s'écrit pas ») :

  > Une fiche peut se passer du nombre de jours à maturité si on ne le connaît pas. On peut aussi
  > afficher une estimation quand les incertitudes sont importantes. Pour cette information comme
  > pour toutes les autres, l'important est d'être **honnête** : donner une estimation quand c'est
  > possible, **sans cacher les incertitudes**.

  Toute valeur d'une fiche est donc dans l'un de ces trois états, et jamais dans un quatrième :

  1. **sourcée** — une source la donne ; elle s'affiche telle quelle et la source la soutient par
     `sources[].supports` ;
  2. **estimée** — personne ne la mesure sur cette variété, mais on sait raisonner (l'espèce, une
     variété voisine de la même lignée, une autre valeur de la fiche, un chiffre de vendeur). Elle
     porte alors `estimated: true`, un **`basis`** (`species` · `lineage` · `derived` · `vendor`) et
     un **`why`** en clair. L'écran affiche **« ~ valeur » et la raison à côté, dans le flux** —
     jamais repliée derrière un « Détails », et le « ~ » suit la valeur jusque sur la carte ;
  3. **absente** — on ne sait pas et on ne peut pas raisonner : le champ n'est pas écrit, la ligne
     ne s'affiche pas, la section disparaît si elle n'a plus rien. Une fiche courte est assumée.

  **Ce qui est interdit : une valeur qui se présente comme un fait alors qu'elle est un
  raisonnement.** Le schéma refuse `estimated: true` sans `basis` ni `why` (et
  `scovilleShu.basis: "estimated"` sans `why`) ; le validateur **avertit** d'une valeur ni marquée
  ni citée par une source, et compte « N sourcées, M estimées, K sans provenance ».

  Conséquences dans le schéma : **tous les traits sont facultatifs**, `maturationDays` compris ;
  `plant.heightCm`, `plant.habit`, `fruit.color`, `fruit.sizeCm`, `fruit.shape`, `taste.aromas`,
  `taste.sensation` et `taste.uses` le sont aussi, et leur ligne disparaît quand ils manquent ;
  chaque valeur estimable (`plant.heightCm`, `plant.widthCm`, `fruit.sizeCm` et tous les traits)
  accepte l'enveloppe `estimated` / `basis` / `why`. Une **fourchette large** est une façon honnête
  de dire l'incertitude : elle s'affiche entière, on n'en fait jamais une moyenne. Le moteur, lui,
  dit la donnée qui manque plutôt que de trancher (`checkHeight` → `height.unknown`,
  `missing: pruningTolerance`).
- **La liste `estimated: []`** de chemins (v4) est **retirée** : chaque valeur porte son propre
  marqueur, avec la raison que la liste ne pouvait pas porter. Deux marqueurs pour une même idée,
  c'est un marqueur qu'on oublie.
- **`plant.heightCm`** est la hauteur *naturelle* ; la hauteur atteignable avec taille est une
  dérivation du moteur (`heightCm.min` et `pruningTolerance`), jamais un champ.
- **`estimated`** : chemins de `traits` qui sont des estimations ; l'écran préfixe « ~ ».
- **`identity.nameOrigin`** (décision du 2026-09-21) : optionnel, une ou deux lignes, **seulement
  quand l'origine du nom est documentée ou vaut l'anecdote** (Putaparió : le juron « ¡puta que lo
  parió! » que le piquant arrache, ASALE + Arca del Gusto chilien ; Carolina Reaper : la
  Faucheuse). Une traduction d'usage, jamais littérale ; absent sinon — pas de « nom de
  l'obtenteur » ni de « nom du lieu » remplis pour remplir. Affiché en mode expert (§ 3, bloc 10),
  sourcé comme le reste de `identity`.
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
- **`market`** (§ 4.6) : `suppliers` non vide pour toute fiche `variety` publiée (au moins une
  source commerciale ouverte et datée) ; `stability` obligatoire, `unknown` autorisé et affiché tel
  quel ; `stability = f1` affiche « F1 » après le nom sur la carte et « ne se ressème pas conforme »
  dans Culture ; `proprietary = true` exige `breeder`. `proprietary = false` n'est écrit que si
  une source soutient explicitement ce statut ; si on ne sait pas, le champ est absent.
  **`tier` est calculé** par le validateur :
  on compte les fournisseurs de type `producer` ou `reseller` du référentiel (jamais `marketplace`),
  dédoublonnés par `groupId`, `plantsOnly` compris ; ≥ 3, ou présence dans les meilleures ventes
  d'au moins deux producteurs → `common` ; 1-2 → `specialty` ; 1 seul avec `availability =
  irregular` → `rare`. Une valeur écrite à la main qui ne correspond pas fait échouer la
  validation. `suppliers[].id` renvoie à `packages/content/refs/suppliers.json` (§ 4.7) ; la liste pratique par variété est dans `docs/content/seed-catalogues-lineages.json`.
- **`forms`** et **`aliases`** : indexés par la recherche ; une recherche sur une forme ouvre la
  fiche parente avec la forme mise en avant ; une recherche sur un nom inconnu répond « pas dans le
  catalogue » avec les fiches les plus proches, jamais une fiche vide.
- **`text` / `tags`** : `text` s'affiche, `tags` filtrent et recommandent, jamais affichés tels
  quels.
- **`strengths` / `weaknesses`** : 3 à 5 ; **`tips`** : 3 à 5 ; `icon` du jeu du design system : un nom de `ICON_NAMES`
  (`packages/content/schemas/enums.ts`), seul vocabulaire que Zod accepte depuis le 2026-11-28 — un nom inconnu
  s'affichait en carré noir. Un nouveau picto s'ajoute à la liste avec sa règle CSS et son SVG (`icons.test.ts`).
- **`images`** (révisé le 2026-09-22) : les **sept** emplacements — `hero`, `plant`, `fruit`,
  `fruitCut`, `flower`, `potScale`, `seedling` — sont **facultatifs**. Presque aucune variété n'a
  cinq photos libres : une fiche sans photo se publie, le rendu se passe de chaque emplacement
  absent et le validateur se contente d'un avertissement par emplacement vide (« publiable, mais
  pauvre »). Une même photo peut occuper deux emplacements ; la fiche ne l'affiche qu'une fois, et
  le validateur le dit. Chemins relatifs à `apps/web/public/images/varieties/`, chaque image
  inscrite au [manifeste](images.md) **avec auteur et licence** — le validateur refuse une image
  déclarée sans entrée, sans fichier ou sans auteur, l'écran affiche la pastille CC cliquable.
- **`accent`** n'existe plus : la fiche ne se teinte plus selon la couleur du fruit depuis le 2026-11-05 ([charte graphique](../design/charte-graphique.md)).
- **Fiche courte** : rien n'est exigé au-delà des obligatoires ci-dessus ; une section sans donnée
  ne s'affiche pas. La section Sources calcule ses raisons depuis les données (un seul semencier
  compté, aucune source indépendante, sélection récente) et affiche l'invitation à contribuer ;
  `closing` ne les répète pas.
- **`closing` et `sourcesNote`** (décision du propriétaire du 2026-11-29, audit de rendu) : la clôture
  est la seule phrase écrite à la main de la fin de fiche, donc une idée sur le piment en **12 mots au
  plus** (le validateur refuse au-delà) ; la charte réserve l'écriture manuscrite aux annotations
  courtes. Ce qui parle des sources (« seule page qui décrit la plante », « aucun chiffre de SHU »)
  va dans `sourcesNote`, affiché en tête du bloc « Sources ». Pas d'idée sur le piment : pas de clôture.
- **`access`** : `free` ou `premium` ; le validateur vérifie qu'au moins N fiches sont `free`
  (N fixé par la feature « accès »). **`level`** : 1, 2 ou 3.
- **Bloc de culture** : obligatoire, sa clé est la valeur de `crop` ; son schéma vient de la
  définition de la culture.

### 4.2 Énumérations partagées (`packages/content/schemas/enums.ts` et `packages/content/crops/<id>.json`)

Partagées entre fiches, filtres, profil de goûts et moteur ; extensibles par ajout, jamais par
renommage.

| Énumération | Valeurs de départ | Portée |
| --- | --- | --- |
| `level` (traits) | `low`, `medium`, `high`, `veryHigh` (lumière seulement) | commune |
| `habit` | `upright`, `bushy`, `spreading`, `compact`, `trailing` | commune |
| `colorTag` | `red`, `orange`, `yellow`, `green`, `purple`, `chocolate`, `white`, `peach`, `black` | commune |
| `useTag` | `fresh`, `cooked`, `sauce`, `powder`, `flakes`, `oil`, `pickles`, `drying`, `ornamental` | commune |
| `aromaTag` (piment) | `fruity`, `floral`, `sweet`, `citrus`, `tropical`, `smoky`, `vegetal`, `earthy`, `herbal`, `chocolate`, `cinnamon`, `nutty`, `berry`, `apple`, `melon`, `cucumber`, `raisin`, `tomato`, `cumin`, `hay` (ajouts 2026-09-19, table de traduction dans [taste-reputation-notes.md](taste-reputation-notes.md) § 3 ; le script `build-taste-scores.mjs` lit cette ligne comme vocabulaire de référence) | `chili` |
| `shapeTag` (piment) | `elongated`, `round`, `wrinkled`, `scorpionTail`, `lantern`, `cone`, `bell`, `cherry`, `pod` | `chili` |
| `species` (piment) | `annuum`, `chinense`, `baccatum`, `frutescens`, `pubescens`, `flexuosum`, `eximium`, `cardenasii`, `chacoense`, `praetermissum`, `other` | `chili` |
| `burnOnset` / `burnDuration` | `fast`, `slow` / `short`, `long` | `chili` |

### 4.3 La définition d'une culture (`packages/content/crops/chili.json`)

```jsonc
{
  "id": "chili",
  "name": { "fr": "Piments" },
  "icon": "chili",
  // Sept axes (v4), un objet par axe (v4.2) : la clé, son libellé localisé, son picto, l'écran où
  // il s'affiche (« Le piment » / « La culture ») et sa liste fermée de libellés — cinq pour les
  // axes notés (un par palier entier, § 3.1), NEUF pour `heat`, qui reprend exactement les paliers
  // de `heatScale`, demi-paliers compris (décision du 2026-09-22 ; le validateur refuse toute
  // divergence entre les deux tables). Le fichier de scores peut orner ce libellé (« ~ » d'une note
  // d'espèce, « (annoncé) » d'un chiffre vendeur) ; la fiche recopie celui du fichier de scores.
  "axes": [
    { "key": "taste", "label": { "fr": "Goût" }, "icon": "taste", "screen": "pepper",
      "labels": [{ "fr": "Pour le piquant" }, { "fr": "Correct" }, { "fr": "Bon" }, { "fr": "Très bon" }, { "fr": "Exceptionnel" }] },
    { "key": "heat", "label": { "fr": "Force" }, "icon": "flame", "screen": "pepper", "preferenceOnly": true,   // jamais un bonus
      "labels": [{ "fr": "Doux" }, { "fr": "À peine piquant" }, { "fr": "Piquant léger" }, { "fr": "Piquant" }, { "fr": "Fort" },
                 { "fr": "Très fort" }, { "fr": "Brûlant" }, { "fr": "Extrême" }, { "fr": "Superhot" }] },   // les NEUF paliers de heatScale, dans l'ordre (2026-09-22)
    { "key": "earliness", "label": { "fr": "Précocité" }, "icon": "clock", "screen": "growing",
      "labels": [{ "fr": "Très tardif" }, { "fr": "Tardif" }, { "fr": "Mi-saison" }, { "fr": "Précoce" }, { "fr": "Très précoce" }] },
    { "key": "ease", "label": { "fr": "Facilité" }, "icon": "leaf", "screen": "growing",
      "labels": [{ "fr": "Pour experts" }, { "fr": "Délicat" }, { "fr": "Demande de l'attention" }, { "fr": "Facile" }, { "fr": "Increvable" }] },
    { "key": "productivity", "label": { "fr": "Productivité" }, "icon": "basket", "screen": "growing",
      "labels": [{ "fr": "Avare" }, { "fr": "Peu productif" }, { "fr": "Correct" }, { "fr": "Productif" }, { "fr": "Très productif" }] },
    { "key": "smallContainer", "label": { "fr": "Petit pot" }, "icon": "pot", "screen": "growing",
      "labels": [{ "fr": "Bac ou pleine terre" }, { "fr": "Gros pot" }, { "fr": "Pot moyen" }, { "fr": "Petit pot" }, { "fr": "Minuscule pot" }] },
    { "key": "pruning", "label": { "fr": "Taillé court" }, "icon": "scissors", "screen": "growing",
      "labels": [{ "fr": "Pas fait pour ça" }, { "fr": "Difficile à tenir bas" }, { "fr": "Tolère la coupe" }, { "fr": "Tient bas" }, { "fr": "Taillé court, observé" }] }
  ],
  "heatScale": [                                          // SHU (borne basse de la fourchette) → score de force (décision 5)
    { "minShu": 0, "score": 1, "label": { "fr": "Doux" } },        { "minShu": 1000, "score": 1.5, "label": { "fr": "À peine piquant" } },
    { "minShu": 2500, "score": 2, "label": { "fr": "Piquant léger" } }, { "minShu": 10000, "score": 2.5, "label": { "fr": "Piquant" } },
    { "minShu": 30000, "score": 3, "label": { "fr": "Fort" } },      { "minShu": 60000, "score": 3.5, "label": { "fr": "Très fort" } },
    { "minShu": 100000, "score": 4, "label": { "fr": "Brûlant" } },  { "minShu": 350000, "score": 4.5, "label": { "fr": "Extrême" } },
    { "minShu": 1000000, "score": 5, "label": { "fr": "Superhot" } }
  ],
  "heatAnchors": { "1": "poivron", "1.5": "Padrón", "2": "jalapeño", "2.5": "serrano", "3": "cayenne", "3.5": "Ring of Fire", "4": "habanero", "4.5": "bhut jolokia", "5": "50 × un jalapeño" },   // ancres de comparaison (§ 9 du design), ids ou textes localisés
  "scaleReferences": {                                    // repères d'échelle affichés à côté d'une valeur (§ 9 du design)
    "fruitSizeCm": [{ "maxCm": 1.5, "ref": { "fr": "comme un petit pois" } }, { "maxCm": 3, "ref": { "fr": "comme une pièce de 2 €" } }, { "maxCm": 6, "ref": { "fr": "comme une grosse fraise" } }, { "maxCm": 12, "ref": { "fr": "comme une main" } }],
    "plantHeightCm": [{ "maxCm": 40, "ref": { "fr": "sur un rebord de fenêtre" } }, { "maxCm": 100, "ref": { "fr": "jusqu'à la taille d'un enfant de 6 ans" } }, { "maxCm": 180, "ref": { "fr": "jusqu'à un adulte" } }]
  },
  "tierRule": { "commonMinSuppliers": 3, "commonMinBestsellerProducers": 2, "countTypes": ["producer", "reseller"] },   // § 0.2, décision du 2026-09-19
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
- **`proprietary`** et **`breeder`** — trois états : `true` pour une sélection maison nommée par
  un semencier (Sugar Rush Peach → Welsh Dragon Chilli ; Psychedelic Black Pearl → Semi Strani ;
  CC Piri Piri → ChilliChump), `false` seulement si une source documente que la variété n'est pas
  propriétaire, champ absent si on ne sait pas. `true` n'implique **pas** l'exclusivité : la liste
  `suppliers` fait foi.
- **`suppliers[]`** — chaque entrée est une URL ouverte et datée (`seen`), avec le rôle
  (`breeder`, `producer` = cultive ses graines, `reseller`) et, si connu, le rang dans le tri
  « meilleures ventes » du vendeur. C'est la matière du niveau « courant / spécialité / rare » et de
  la section « Où trouver des graines » des détails. Les fournisseurs viennent du recensement de
  `sources/guide/varietes/sources.md` et de [seed-bestsellers.json](seed-bestsellers.json).
- Ce bloc est **descriptif** : il n'entre ni dans les scores ni dans le moteur. Il sert la recherche
  (réponse honnête), les listes (badge « spécialité de … ») et la fiche (« produite par », « stable »).

### 4.7 Référentiels et données hors fiche (v4)

- **`packages/content/refs/suppliers.json`** (chemin corrigé le 2026-09-23) — les semenciers :
  `{ id, name, country, type: "producer" |
  "reseller" | "marketplace" | "association", groupId?, shipsTo: ["FR", "EU", "UK", "WORLD"…], catalogUrl,
  agentAccess: "ok" | "blocked", seen, note? }`. Construit depuis le recensement de
  `sources/guide/varietes/sources.md` et de [seed-bestsellers.json](seed-bestsellers.json) ; sert
  au calcul du niveau, au classement « Où trouver des graines » ([design § 4.1](variety-data-design.md))
  et à la mention « expédie chez toi ». Les quatre types : **producer** cultive ses graines ·
  **reseller** tient un catalogue propre · **marketplace** est une place de marché (eBay, Allegro,
  Etsy), jamais comptée dans le niveau (§ 0.2) · **association** est une association ou une
  communauté qui diffuse des graines sans être une boutique (Pepperfriends) — jamais comptée non
  plus. `countTypes` de la culture (§ 4.3) dit lesquels comptent.
- **`excluded.json` — à créer** (constat du 2026-09-23 : ce fichier n'existe **nulle part** dans le
  dépôt). Il porterait les variétés connues mais exclues : `{ id, name, aliases[], reason,
  duplicateOf?, seen }` ; chacune a sa fiche `kind: infoOnly` (§ 4.1). En attendant, le seul
  porteur de l'information est la fiche `infoOnly` elle-même, par son bloc `unavailable` (voir
  `packages/content/varieties/pepper-x.json`). Emplacement prévu quand il sera créé :
  `packages/content/excluded.json`.
- **[seed-catalogues-exclusions.json](seed-catalogues-exclusions.json)** — à ne pas confondre avec
  le précédent : celui-ci **existe** et est **généré** par le recensement des catalogues ; il
  écarte des lignes de vente (mélanges, génériques, non-semences), pas des variétés du catalogue.
  `excluded.json` dirait l'inverse — une variété connue, volontairement sans fiche complète.
- **[variety-ids.json](variety-ids.json)** (§ 0.4) — identifiants et alias. `aliases[]` de la fiche
  en reprend les **noms lisibles** (« Bishop's Hat »), pas les slugs du référentiel
  (`bishops-hat`) : ils s'affichent tels quels dans le bloc Identité.
- **Fichiers de preuves et de scores par axe** (§ 3.1, § 4.5) — `docs/content/*-evidence.json` →
  `docs/content/*-scores.json` par script, puis copiés en `packages/content/refs/scores/<axe>.json`
  par `pnpm build:refs` ; c'est **cette dernière copie** que le validateur compare à la fiche.
- **[seed-catalogues-lineages.json](seed-catalogues-lineages.json)** — la liste pratique des
  semenciers par lignée, d'où se recopie `market.suppliers`. Attention : ses clés de semencier ne
  utilisent les mêmes identifiants que `refs/suppliers.json` ; le nom brut `diavolo` est normalisé
  en `diavolopiccante` à la génération.
- **Données utilisateur, jamais dans le contenu** : `profile.location` (position, altitude,
  confiance, zone corrigée, pays — [design § 4.2](variety-data-design.md)), setups, Mes graines.
  La fiche ne les connaît pas ; le moteur les croise à l'affichage (« Dehors chez toi », « Chez
  toi », calendrier en dates, classement des semenciers).

## 5. Le pipeline de rédaction

**Réécrit le 2026-09-23.** L'ancienne version donnait `src/content/varieties/`, `npm run
validate:content` et « vérifié sur Expo Go » : trois chemins et commandes qui n'existent pas (le
dépôt est en `pnpm`, web-first depuis le 2026-09-18). Elle faisait en outre démarrer le pipeline par
une action du propriétaire, ce qu'interdit [AGENTS.md](../../AGENTS.md) § 5.

La marche à suivre complète, avec les commandes, les messages d'erreur et leur correction, est dans
**[REDACTION.md](REDACTION.md)** ; les gabarits sont dans
`packages/content/__templates__/`. En résumé :

1. L'agent prend le slug dans [variety-ids.json](variety-ids.json) et lit
   `sources/guide/varietes/<slug>/sources.md`, produit par le recensement des catalogues et des
   axes de preuves. Aucune étape ne dépend du temps du propriétaire.
2. Il copie `packages/content/__templates__/variety.json` vers
   `packages/content/varieties/<slug>.json` : il **recopie** les six notes d'axe depuis
   `packages/content/refs/scores/*.json` (au caractère près), **écrit** la note de force d'après la
   table `heatScale`, prend les fournisseurs dans
   [seed-catalogues-lineages.json](seed-catalogues-lineages.json), et les traits, `strengths`,
   `weaknesses`, `tips`, `closing` dans les sources lues. Le bloc `evidence` vient des fichiers de
   preuves par scénario, jamais d'un prompt.
3. Les images libres repérées dans le `sources.md` reçoivent leur entrée dans
   `packages/content/images.json`, puis `pnpm --filter web images` les télécharge et les convertit
   ([images.md](images.md) § 3.1). Une fiche sans photo se publie.
4. Portes : `pnpm validate:content`, `pnpm test`, `pnpm --filter web build` — chacune séparément,
   chaque code de sortie lu. Le rendu se regarde sur `pnpm --filter web dev`
   (`http://localhost:4321/fr/varietes/<slug>/`).
