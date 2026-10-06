# Design des données d'une fiche variété — ce qui sert au lecteur, à quel niveau

Chantier 1, étapes 2 et 3 ([TODO.md](../../TODO.md)). Établi le 2026-09-19 à partir des fiches
mobiles ChatGPT du dossier ([docs/design/reference/](../design/reference/) : Carolina Reaper longue
v1-v4 et série en six écrans, Aji Charapita, QuickFire F1), de la [charte](prompts/visual-charter.md),
du [prompt de fiche visuelle](prompts/variety-visual-card.md) et de la
[structure v3](variety-card-structure.md). **Décisions prises par le propriétaire le 2026-09-19**
(§ 8) ; le document fait foi pour les maquettes (étape 4) et le schéma v4 (étape 6). Ce document précède le schéma ([AGENTS.md](../../AGENTS.md) § 1) : le schéma
v4 en découlera, pas l'inverse.

## 1. Ce qu'on garde des fiches ChatGPT, ce qu'on change

Les fiches images ont fixé ce qui marche : **une colonne, une grande carte par information, PICTO +
MOT-CLÉ + VALEUR**, cinq notes en pictos répétés (❤️❤️❤️❤️🤍 4/5), une accroche manuscrite, un
badge (« 1,6 M SHU — ancien record du monde »), une photo héros puis une photo du fruit coupé, des
points forts verts et des faiblesses rouges, une phrase de clôture. On les garde telles quelles.

Ce qui change, parce que l'app n'a pas les limites d'une image :

| Dans les images | Dans l'app | Pourquoi |
| --- | --- | --- |
| Une seule image de ≈ 2 000 px, tout doit tenir | **Longueur libre** : une section = un écran, on défile | Le lecteur dyslexique lit une chose à la fois ; plus long, plus gros, moins dense |
| Section « Modes de culture » notée 2/5, 4/5… | **« Chez toi »** : le verdict du moteur par setup de l'utilisateur, avec ses raisons ; sans setup, un appel « dis-nous où tu cultives » | La vision interdit les verdicts figés ; les traits sont universels, le verdict est personnel |
| « Créé par Ed Currie » | **Identité + marché** : obtenteur, stabilité, *qui la produit aujourd'hui*, courante ou spécialité | Réponse honnête à « c'est quoi, c'est stable, où je l'achète » |
| Une fiche par image, pas de lien entre fiches | **Formes et proches** : « existe aussi en Chocolate, Mustard », « à comparer avec 7 Pot Primo » | Regroupement par lignée (structure § 0.3) |
| Rien sur la provenance des chiffres | **Détails** derrière chaque section : pourquoi cette note, chiffre mesuré ou estimé, sources | L'expert vérifie ; l'enfant n'est pas gêné |
| Une seule photo du fruit | **Cinq à sept images** : héros, plante entière, fruit, coupe, fleur, plant en pot à l'échelle, jeune plant | Chaque section a son image |
| Pas de calendrier | **Calendrier** semis → repiquage → fleurs → premiers fruits, calé sur le climat de l'utilisateur | « Quand ? » est la question n° 1 après « c'est fort ? » |
| Notes fixes « 4/5 » | Les mêmes notes, **avec une microphrase** (« Fruité et intense ») et, dans les détails, la justification | Déjà dans la série 2/6, à généraliser |

### 1 bis. Face à la chaîne ChatGPT (prompt de recherche + prompt de fiche visuelle)

Comparaison faite le 2026-09-19 sur les deux prompts du propriétaire
([recherche](prompts/variety-research.md), [fiche visuelle](prompts/variety-visual-card.md)).

**Où le design gagne** : un niveau résumé (la carte) que l'image n'a pas ; les détails discrets
qui servent l'expert sans gêner l'enfant ; documenté / estimé / chiffre vendeur **affichés** et
non seulement demandés au rédacteur ; le marché, la stabilité (« se ressème ✅ »), les formes, les
preuves, le calendrier, les conseils — tous absents du prompt.

**Où le prompt était meilleur, et ce qu'on reprend** :

1. **Les quatre modes de culture** (« Baie vitrée ⭐⭐ 2/5 — production limitée ») donnaient une
   réponse immédiate, sans compte ni setup. On **renonce** à cette lecture immédiate (décision 1) :
   on ne sait si ça pousse chez le lecteur que s'il a décrit son lieu, et écrire « Chez toi » sans
   rien savoir serait un mensonge. Sans setup, la fiche montre un lien « Crée ton setup pour savoir
   si ça pousse chez toi » ; avec un ou plusieurs setups, la section « Chez toi » affiche un verdict
   par setup, vers la fin de la fiche (elle s'allonge avec le nombre de setups). Ce que la fiche
   ChatGPT donnait par quatre notes figées, l'app le donne par un verdict vrai, ou pas du tout.
2. **« Informations clés » en quatre gros chiffres** (hauteur, maturation, pot minimum, pot
   recommandé) : le meilleur écran du prompt pour la compréhension rapide. **Correction** : écran
   **« En chiffres »** rétabli après « Chez toi » ; hauteur et pots n'apparaissent plus ailleurs.
3. **La règle de simplification** du prompt — *supprime les informations secondaires, transforme
   en mots-clés, agrandis les blocs, allonge la fiche, ne réduis jamais la police* — devient la
   règle de chaque section, avec des bornes strictes sur les sections nouvelles (≤ 4 setups, ≤ 3
   semenciers, ≤ 5 résistances visibles ; le reste derrière « Détails ›»).

**Ce qu'on assume** : 12 à 16 écrans au lieu d'une image. Qui veut tout voir défile plus ; les
trois premiers écrans répondent déjà aux questions principales, la carte y répond avant même
d'ouvrir la fiche.

## 2. Les lecteurs et leurs questions

Deux lecteurs ([vision § 2](../product/vision.md)), trois situations. Chaque question ci-dessous
a une réponse à un niveau précis ; ce tableau est la source de tout le reste.

| # | Question | Qui | Situation | Réponse (forme) | Niveau |
| --- | --- | --- | --- | --- | --- |
| Q1 | C'est fort ? | enfant, expert | liste, sachet en main | force sur 5 en pictos + mot (« Extrême ») | carte |
| Q2 | C'est bon ? Ça a quel goût ? | enfant, expert | liste, choix | goût sur 5 + 2-3 arômes en pictos (fruité • fumé) | carte |
| Q3 | Ça pousse chez moi ? Sur mon étagère ? | tous | choix, planification | verdict par setup ✅ / ⚠️ / ❌ avec 1 raison | carte (si setups), fiche « Chez toi » |
| Q4 | C'est grand comment ? | tous | choix, place disponible | hauteur en cm (fourchette) + port en picto | carte |
| Q5 | J'aurai des fruits quand ? | tous | choix, calendrier | jours avant premiers fruits + calendrier | carte (jours), fiche (calendrier) |
| Q6 | Qu'est-ce qu'elle a de spécial ? | tous | liste, découverte | 1-2 particularités (« ancien record du monde », « feuillage noir ») | carte |
| Q7 | C'est courant ou une rareté ? | tous | découverte, achat | badge « Courante » / « Spécialité de Tummelsta » / « Rare » | carte |
| Q8 | Où j'achète les graines ? | tous | achat | 3 semenciers en tête + « et N autres », zones d'expédition | fiche, détails |
| Q9 | Je peux garder mes graines ? | tous | fin de saison | « Se ressème conforme ✅ » / « Hybride F1 ❌ » / « En sélection F4 ⚠️ » | fiche |
| Q10 | C'est quelle espèce, d'où ça vient, qui l'a créée ? | expert, enfant curieux | fiche | espèce, origine, obtenteur, année | fiche (identité) |
| Q11 | Il lui faut quoi ? (lumière, chaleur, pot, eau) | tous | culture | traits en PICTO + VALEUR | fiche (culture) |
| Q12 | Ça résiste à quoi ? | tous | culture difficile | tolérances (froid, chaleur, sécheresse, sol lourd…) — seulement si prouvé | fiche (culture), détails (preuve) |
| Q13 | Ça marche vraiment derrière ma fenêtre / taillé à 30 cm / dehors l'hiver ? | expert | doute | « Observé » avec grade et réserve, ou « estimé » | fiche (preuves), détails |
| Q14 | Elle ressemble à quoi, le fruit, la plante, la fleur ? | tous | découverte | images | fiche |
| Q15 | Quels conseils ? Quels pièges ? | tous | culture | 3-5 conseils, 3-5 faiblesses | fiche |
| Q16 | Il existe d'autres couleurs ? Des proches ? | tous | découverte, comparaison | formes, lignée, « à comparer avec » | fiche |
| Q17 | Pourquoi 4/5 et pas 3 ? | expert | doute | justification par score | détails |
| Q18 | Le SHU exact ? Mesuré ou estimé ? PPFD, températures ? | expert | vérification | valeurs précises, ~ si estimé | détails |
| Q19 | D'où vient l'info ? | expert | vérification | sources par affirmation | détails |
| Q20 | Elle est stable ? C'est une vraie variété ou un nom de vendeur ? | expert | achat, doute | stabilité, génération, obtenteur, alias, doublons | fiche (un mot), détails (tout) |
| Q21 | Autofertile ? Se croise ? | expert | reproduction | reproduction | détails |
| Q22 | Je la connais sous un autre nom | tous | recherche | la recherche répond « autre nom de X » | recherche |
| Q23 | Vous ne l'avez pas ? | tous | recherche | « pas dans le catalogue » + proches, ou « connue, introuvable dans le commerce » | recherche |

Ce que le tableau dit : **huit questions tiennent sur la carte** (Q1-Q7, Q9 en badge), la fiche
longue en couvre neuf de plus, les détails servent cinq questions d'expert (derrière des liens discrets, § 5), la recherche deux.
Aucune question ne demande un paragraphe.

## 3. Niveau 1 — la carte

La carte est **une projection** de la fiche, jamais saisie à part. Deux densités du même objet :

**Carte pleine** (comparatif, recommandations, « Mes graines », résultat unique) :

```
┌────────────────────────────────────────┐
│ [photo héros carrée]   CAROLINA REAPER  │
│                        Capsicum chinense│
│                        ● Courante       │
│ ❤️ Goût     ❤️❤️❤️❤️🤍  4/5  Fruité et intense │
│ 🌶 Force    🌶🌶🌶🌶🌶  5/5  Extrême          │
│ 👃 Arômes   🍑 fruité • 🍬 sucré • 🔥 fumé     │
│ 📏 Hauteur  60 – 100 cm   🌿 buisson étalé    │
│ ⏱ Fruits   ~110 jours après repiquage         │
│ 🏆 Ancien record du monde 2013 – 2023          │
│ [si setups] Étagère LED ✅ très adaptée · Balcon ⚠️ tardif │
│ [Mes graines : ★ intéressé  ·  ✓ j'en ai]     │
└────────────────────────────────────────┘
```

**Carte compacte** (listes longues, recherche) : photo, nom, espèce, force et goût en pictos,
hauteur, jours, badge courant/spécialité, verdict du lieu courant s'il existe. Une ligne et demie.

Sur les deux cartes, un petit **« F1 »** suit le nom d'un hybride (décision du 2026-09-19) : qui
veut garder ses graines le voit avant d'ouvrir la fiche. Les variétés **exclues du catalogue**
(aucun vendeur, lignée de particulier) ont une **fiche minimale « information seulement »** sur le
modèle de Pepper X — héros, identité, la raison de l'absence de graines, sources ; ni notes, ni
« Où trouver » — que la recherche ouvre avec la mention « connue, introuvable dans le commerce ».

Ce que la carte **ne montre pas** : SHU brut, pot, lumière, origine, obtenteur, sources. Tout cela
est à un tap.

Champs de la fiche projetés : `name`, `chili.species`, `images.hero`, `scores.taste`,
`scores.heat`, `taste.aromas.tags` (3 max), `plant.heightCm`, `plant.habit`,
`traits.maturationDays`, `highlights` (1-2), `market.tier` (+ `market.breeder.name` pour
« Spécialité de … »), verdicts du moteur (par setup, ou pastille « dehors chez toi » dès que la
localisation du profil est connue, § 4.2), état dans Mes graines.

## 4. Niveau 2 — la fiche longue

Ordre proposé, une section = un écran. Les sections marquées ◦ n'apparaissent que si la donnée
existe ; rien n'est affiché vide.

| # | Section | Image | Contenu | Bornes |
| --- | --- | --- | --- | --- |
| 1 | **Héros** | photo héros (pastille **CC** discrète et cliquable : auteur, licence, lien — sur chaque image de la fiche) | nom en très grand, espèce en petit, sous-titre, accroche manuscrite, badge de particularité | 1 image, 1 accroche, 1 badge |
| 2 | **Identité** | — | 4 cartes : espèce · origine · créée par (ou « type traditionnel ») · particularité ; + une ligne **statut** : « Courante — 7 semenciers » / « Spécialité de Tummelsta » / « Rare » | 4 cartes + 1 ligne |
| 3 | **Le piment** (notes) | — | 2 lignes : ❤️ goût, 🌶 force (avec son ancre : « comme un cayenne ») — picto, libellé, 5 pictos, note, microphrase | 2 lignes |
| 3 bis | **La culture** (notes) | — | 5 lignes : ⚡ précocité, 🌱 facilité, 🧺 productivité, 🪴 petit pot (volume racinaire), ✂️ **taillé court** (reste productif tenu bas — bonchi, étagère ; « ~ » quand la note vient de l'espèce et de la taille des fruits, sans observation) | 5 lignes |
| 4 | **En chiffres** | — | quatre grandes cartes, valeurs énormes : 🌿 hauteur · ⏱ maturation (jours après repiquage) · 🪴 pot minimum · 🪴 pot recommandé ; « ~ » devant une estimation ; repère d'échelle à côté de la hauteur (§ 9) | 4 cartes |
| 5 | **La plante** | plante entière ; plant en pot à l'échelle (main ou pot 10 L) | largeur · port · vit plusieurs années ✓/✗ · accepte la taille | 2 images + 4 lignes |
| 6 | **Le fruit** | fruit + coupe | couleur (avec la séquence vert → rouge) · taille (avec repère : petit pois, pièce, main) · forme · arômes · brûlure (arrivée, durée) · usages | 2 images + 6 lignes |
| 7 | **Culture** | — | lumière · chaleur · froid · **saison courte** (trait universel : « ☀️ Été court : adapté ✓ ») · **dehors chez toi** ◦ (seulement avec la localisation du profil : « 🏡 Dehors chez toi (Lyon, été chaud) : ✅ mûrit avant l'automne — estimé », calculé par le moteur sur un extérieur implicite, § 4.2) · eau (tolérance sécheresse) · **graines : se ressème conforme ✅ / F1 ✗ / en sélection ⚠️** | 6-7 lignes |
| 8 | **Calendrier** | frise | v1 : frise générique « jours après repiquage » (0 → premières fleurs → premiers fruits → pleine récolte) tirée de la maturité ; convertie en dates (« repique après le 15 mai, fruits fin août ») dès que la **localisation du profil** est connue (dates de gel de la station de référence), affinée par le setup | 1 frise |
| 9 | **Ça résiste à quoi ?** ◦ | — | toutes les tolérances prouvées, **gel compris** : sécheresse, sol lourd, froid, canicule, peu de lumière, sol pauvre, vent, gel (« survit à −12 °C, repart du pied — observé A »), taille ; chaque ligne porte son grade ou « estimé » | ≤ 5 lignes visibles, le reste en détails |
| 10 | **Testé en vrai** ◦ | — | seulement les modes de production testés : « Derrière une fenêtre sans LED : fruits mûrs — observé (B), un cultivateur, pays de Galles », « Tenu à 25 cm en bonchi, fruits sur la repousse — observé (B) » | 1 carte par mode |
| 11 | **Points forts** / **Faiblesses** | feuille | carte verte puis carte rouge | 3-5 + 3-5 |
| 12 | **Conseils** | — | 3-5 microphrases à picto | 3-5 |
| 13 | **Formes et proches** ◦ | vignettes | « Existe aussi en : Chocolate, Mustard, White » (formes) · « À comparer avec : 7 Pot Primo, Trinidad Moruga » (lignée, voisins) | 2 rangées |
| 14 | **Chez toi** ◦ | — | **seulement si un setup existe** : une grande carte par setup — nom du lieu, ✅✅⚠️, une microphrase, la confiance (« estimé : indique la hauteur de ton étagère ») ; sans setup : un lien « Crée ton setup pour savoir si ça pousse chez toi ». Placée ici parce qu'elle s'allonge avec le nombre de setups | 1 carte par setup |
| 15 | **Où trouver des graines** | logos ou noms | 3 semenciers **classés par règle** (§ 4.1) + « et N autres ›» ; mention « classés pour la France · changer ›» | 3 cartes |
| 16 | **Clôture** | fleur ou feuille | la phrase de fin (« Plus qu'un piment, une légende ! ») | 1 phrase |
| 17 | **Sources** | — | un dernier lien « Sources ›» ; les autres détails sont sous leur section ; **fiche courte** : une ligne qui dit pourquoi (« variété rare — un seul semencier, aucune source indépendante ») et un mail de contact « Tu la cultives ? Dis-nous ce que tu as vu » | 1 lien + 1 ligne |

### 4.2 La localisation du lecteur (décision du 2026-09-19)

Une **donnée de profil**, saisie une fois — pas à l'ouverture de l'app, mais la première fois
qu'une fiche, une liste ou le calendrier peut s'en servir —, stockée en local, dans la
sauvegarde, jamais envoyée. Chaque setup en hérite ; un setup peut la surcharger (le potager chez
les parents). Trois chemins, tous vers la chaîne déjà spécifiée (position → station de normales la
plus proche corrigée de l'altitude → cases climatiques → zone, [climate-zones.md § 5](climate-zones.md)) :

1. **détection auto** — API du navigateur, arrondie à ~10 km, proposée en premier ;
2. **grande ville proche** — recherche parmi les 1 050 villes de référence du dépôt, hors ligne ;
3. **code postal** — La Poste (France, Licence Ouverte) et GeoNames (par pays, CC BY), chargés à
   la demande.

**Altitude** : déduite du point ; demandée (« ~ 400 / 800 / 1 200 m ? ») seulement si le relief
autour du point varie beaucoup — « le 63 » couvre Clermont (350 m) et le Sancy (1 000 m).

**Remplacé le 2026-09-27** par la [spec du moteur](../superpowers/specs/2026-09-27-recommendation-engine-design.md) : l'intérieur est jugé dès la v1 (hauteur, pot, lumière), plus de ✅ par défaut sous LED. Texte d'origine : **Moteur minimal v1** (décision du 2026-09-19) : la localisation est capturée dès la v1 ; **sous
LED, tout peut marcher** — verdict ✅ par défaut pour tout setup LED, que hauteur et pot nuanceront
plus tard ; **dehors**, cases climatiques × saison courte / maturation. Tant que le moteur complet
n'existe pas, les sections qui en dépendent restent ◦.

Ce que la localisation donne à la fiche, sans aucun setup : la ligne « **Dehors chez toi** » (le
moteur juge un extérieur implicite : cases climatiques × traits saison courte, maturation,
tolérances), la **pastille ☀️✅ / ⚠️ / ❌ sur la carte** (listes et recommandations personnelles
avant tout setup) et le **calendrier en dates**. Chaque verdict porte sa confiance et ce qui
l'affinerait (« indique tes dates de gel ») ; la zone est corrigeable. La ligne universelle « Été
court : adapté ✓ » reste affichée : c'est la variété ; « Dehors chez toi » est le lecteur.

### 4.3 Sur ordinateur (décision du 2026-09-20)

La colonne de lecture ne change pas : ~600 px (≈ 60 caractères par ligne), mêmes tailles de texte,
jamais deux sections importantes côte à côte. **L'espace en plus va aux rails, pas au contenu.**

- **< 700 px** : la fiche mobile telle quelle.
- **700 – 1 100 px** : colonne de lecture centrée + **rail droit collant** avec la carte (niveau 1),
  « ★ Mes graines » et « ⇄ Comparer » — le résumé reste sous les yeux pendant le défilement.
- **≥ 1 100 px** : **sommaire collant à gauche** (les 17 sections, la courante surlignée — ce que
  l'en-tête collant aurait fait sur mobile), colonne au centre, rail droit.
- **Listes** : grille de cartes pleines sur 2-3 colonnes ; cartes compactes en liste de 840 px.
- **Comparatif** : 2 à 4 cartes côte à côte, lignes alignées — c'est là que l'ordinateur sert.
- **Détails** : toujours ouverts en place ; l'héros reste dans la colonne, jamais en pleine largeur.

Maquette : `docs/design/mockups/*-desktop.png` (rendu 1 280 px, `capi-mockup-desktop.css`).

### 4.1 Classer les semenciers affichés

Jamais écrit dans la fiche : calculé à l'affichage à partir de `market.suppliers` et du référentiel
`suppliers.json` (pays, `shipsTo`, type). Ce qu'on sait du lecteur : le **pays** — déduit de la
localisation déjà saisie pour le climat de son setup ; sans setup, une question unique « Tu es
où ? » posée à la première ouverture de cette section (pays, stocké en local, jamais envoyé) ; sans
réponse, « Europe entière ». Ordre :

1. **expédie chez le lecteur** (pays dans `shipsTo`) — sinon relégué aux détails avec « n'expédie
   pas vers la France » ;
2. **rôle** : obtenteur s'il vend, puis producteurs, puis revendeurs à catalogue propre ;
3. **proximité** : même pays avant le reste de l'UE ou du Royaume-Uni ;
4. **rang de vente** chez le semencier, s'il est connu ;
5. alphabétique.

Longueur : 17 écrans au maximum, souvent 12 (sans preuves, sans setup, sans formes : 12). C'est plus long que les images ChatGPT (qui
compressent tout en un) et c'est voulu : **on n'enlève pas d'information, on l'étale**. Règle de
chaque section, reprise du prompt : si c'est trop dense — supprime le secondaire, transforme en
mots-clés, agrandis, allonge ; ne réduis jamais la police.

## 5. Niveau 3 — les détails

**Règle de discrétion** (propriétaire, 2026-09-19) : les détails ne doivent pas se voir. Pas de
gros boutons, pas de cartes « En savoir plus » : un **petit lien gris en fin de section**, toujours
le même mot (« Détails ›»), même taille de texte que les microphrases, jamais de picto. Il s'ouvre
sous la section, en place, texte plus petit autorisé (lecteur averti), se referme d'un tap. Sur la
carte : aucun lien. Un lecteur qui n'en veut pas ne les remarque pas ; l'expert sait qu'il est
toujours au même endroit.

Pour tenir cette discrétion, **cinq liens au lieu de huit**, chacun sous une seule section :

| Lien (« Détails ›») sous | Contenu |
| --- | --- |
| **Le piment / La culture** (un lien sous chaque écran de notes) | pour chaque note : la justification ; les chiffres précis qui la portent — SHU en fourchette avec « mesuré HPLC » / « chiffre vendeur » / « ~ estimé », PPFD min, températures nuit/jour, jours à maturité depuis semis et depuis repiquage, volumes ; pour « taillé court » : le levier (génétique / pot / taille), la hauteur observée, le coût (« + 2 à 4 semaines avant la première récolte ») |
| **Chez toi** | la liste complète ✅ ⚠️ ❌ par critère, avec la valeur du setup et le trait de la variété |
| **Identité** | stabilité en clair (« population fixée », « hybride F1 », « sélection en cours, F4 annoncée par Fatalii », « instable : les vendeurs le disent », « type traditionnel variable ») ; obtenteur et année ; variété propre ✓/✗ ; famille et formes ; autres noms ; doublons connus ; espèce et incertitudes taxonomiques ; reproduction (autofertile, allogamie, auto-incompatible) |
| **Ça résiste à quoi / Testé en vrai** | chaque observation : qui, où, quand, conditions, ce qui a été vu, grade, réserve — un seul lien pour les deux sections quand elles sont contiguës |
| **Où trouver des graines** | tous les semenciers : rôle (obtenteur / producteur / revendeur), pays, expédie vers l'UE / le Royaume-Uni, rang dans ses meilleures ventes, date de lecture, lien ; la règle du statut (« courante = ≥ 3 semenciers ») |

Les **sources** ne sont pas un sixième lien : chaque bloc de détails se termine par ses sources
(ce qu'elles soutiennent, leurs droits), et la clôture de la fiche porte un dernier « Sources ›»
qui liste tout. Une fiche sans preuve ni setup n'a donc que **trois** liens visibles.

## 6. Trois exemples remplis à la main

Valeurs illustratives, tirées des fiches de référence et des dossiers de sources ; « (à sourcer) »
marque ce qui reste à établir. Le but est de voir la forme, pas de fixer les chiffres.

### 6.1 Carolina Reaper — une courante, superhot, histoire connue

**Carte** — photo · CAROLINA REAPER · *Capsicum chinense* · ● Courante · ❤️ 4/5 Fruité et intense ·
🌶 5/5 Extrême · 🍑 fruité 🍬 sucré 🔥 fumé · 📏 60-100 cm, buisson étalé · ⏱ ~110 j après
repiquage · 🏆 Ancien record du monde 2013-2023 · [Étagère LED ✅ · Balcon nord ❌ pas assez de
lumière]

**Fiche longue** — Héros « Petit fruit, énorme sensation ! », badge 1,6 M SHU · Identité : chinense ·
Caroline du Sud, USA · créée par Ed Currie (PuckerButt) · record 2013-2023 · **Courante — 7
semenciers, n° 1 chez quatre d'entre eux** · Le piment : goût 4 « fruité et intense », force 5
« extrême — 50 × un jalapeño » · La culture : précocité 2 « cycle long », facilité 3 « demande de
l'attention », productivité 4, petit pot 3 « possible avec taille », ~taillé court 3 « tolère la
coupe, repousse lente » · En chiffres : 60-100 cm (repère : jusqu'à la taille d'un enfant de 6 ans) · 100-120 j · 5 L ·
10-15 L · La plante : 40-70 cm de large · buisson étalé ·
vivace ✓ · taille acceptée ✓ · Le fruit : vert → rouge vif · 2-5 cm · bosselé, queue de scorpion · fruité, sucré,
cannelle, chocolat · brûlure lente et très longue · sauces, poudre, flocons (très petites
quantités) · Culture : lumière forte · chaleur ✓ · nuits fraîches ✗ · saison courte ✗ · pot 5 L mini,
10-15 L conseillé · eau régulière · **graines : se ressème conforme ✅** · Calendrier (zone
tempérée, repiquage fin mai) : semis février · repiquage mai · fleurs juillet · premiers fruits
mûrs fin août-septembre · Points forts : piquant exceptionnel · arômes complexes · bonne
productivité · accepte la taille · idéale sous LED · Faiblesses : cycle long · beaucoup de chaleur ·
peu fiable en été court · fruits souvent verts en fin de saison · gants obligatoires · Conseils :
démarre tôt (février) · pince pour rester compact · récolte échelonnée · sèche les surplus ·
Formes : Chocolate, Mustard, White, Peach, Yellow · À comparer : 7 Pot Primo, Trinidad Moruga
Scorpion, Pepper X (graines non diffusées) · Chez toi (lecteur avec un setup) : Étagère LED 60 cm ✅✅⚠️ « lumière ✓, hauteur ✓ avec
pincement, cycle long ⚠️ — estimé : indique la hauteur de ton étagère » ; (visiteur) « Crée ton
setup pour savoir si ça pousse chez toi ›» · Où trouver (lecteur en France) : CoqHot (producteur,
FR, n° 1), Fatalii (producteur, FI, n° 10, expédie UE), Semillas.de (producteur, ES, expédie UE) ·
et 4 autres — Red Dragon (UK, n° 1) relégué : expédie hors UE avec droits de douane · Clôture
« Plus qu'un piment, une légende ! »

**Détails** — Pourquoi ces notes : goût 4 « fruité et complexe mais la brûlure masque tout au-delà
d'une pointe » ; précocité 2 « 100-120 j après repiquage, chinense tardif » · Chiffres : 1,4-2,2 M
SHU (mesuré, Winthrop University 2013 ; record Guinness 1 641 183 en moyenne) ; PPFD ≥ 400 ;
nuits ≥ 12 °C · Où trouver — tout : 7 producteurs + 3 revendeurs, tableau · Stabilité : population
fixée (à sourcer : générations F8+ annoncées par PuckerButt) ; obtenteur Ed Currie, 2013 ; variété
propre ✓ (PuckerButt) mais produite partout ; alias HP22B, « Reaper » ; formes listées · Preuves :
fenêtre sans LED, grade B, deux saisons (pays de Galles) · Botanique : autofertile, allogamie
possible, auto-incompatible non · Sources : PuckerButt, Guinness, Winthrop, Fatalii, fiches vendeurs.

### 6.2 Rawit — un type traditionnel de cuisine, chiffres contradictoires

**Carte** — photo · RAWIT · *Capsicum annuum* · ● Courante · ❤️ 3,5/5 Vif et net · 🌶 4/5 Très fort ·
🌿 herbacé 🍋 vif · 📏 60-100 cm, dressé · ⏱ ~75 j après repiquage · 🍲 Le piment du sambal

**Fiche longue** — Héros « Le piment-oiseau du sambal », pas de badge · Identité : annuum (à
confirmer : plusieurs types) · Indonésie, Asie du Sud-Est · **type traditionnel, pas d'obtenteur** ·
noms : cabe rawit, cili padi, siling labuyo · **Courante — 3 producteurs en tête de ventes** ·
Le piment : goût 3,5, force 4 « très fort » · La culture : précocité 4 « rapide », facilité 4
« robuste », productivité 5 « des centaines de fruits », petit pot 4, ~taillé court 4 « petits
fruits, annuum : candidat de premier rang » · La plante : 60-100 cm · dressé, touffu ·
supporte les coups de frais et de chaud (Fatalii) · Le fruit : vert → orange → rouge · 2-4 cm ·
effilé, dressé · vert = herbacé, rouge = plus fruité · brûlure rapide et nette · sambal, soupes,
riz frit, cru avec les fritures · Culture : lumière forte · chaleur ✓ · sol ≥ 22 °C au repiquage
(Sow Diverse) · saison courte ✓ (70-80 j) · pot 5 L mini · **graines : type traditionnel, se
ressème mais varie d'un lot à l'autre ⚠️** · Calendrier · Points forts : productif · rapide ·
robuste · le goût de la cuisine indonésienne · Faiblesses : très petits fruits à récolter · le
piquant annoncé varie du simple au quadruple selon le vendeur · Conseils : récolte vert pour le
sambal ijo, rouge pour le sambal oelek · Formes : — · À comparer : Bird's Eye thaï, Piri Piri, Thai
Hot · Où trouver : Fatalii (n° 4), Peperhof (n° 2), Sow Diverse (n° 4, Irlande, cultivé en serre)

**Détails** — Chiffres : SHU **50 000-100 000 (Fatalii) · 100 000-350 000 (Peperhof) · jusqu'à
400 000 (Sow Diverse)** — chiffres vendeurs, aucune mesure ; la note 4 prend la fourchette basse
commune, la réserve est affichée · Stabilité : **type traditionnel (landrace)** : le nom couvre
plusieurs petits piments dressés, dont des *frutescens* ; ce que vend chaque semencier n'est pas
forcément le même piment · Sources : Fatalii, Peperhof, Sow Diverse (fiches vendeurs, D) ; à
compléter par une source B (institut indonésien ou WorldVeg).

### 6.3 Psychedelic Black Pearl — une spécialité, forme d'une lignée courante

**Carte** — photo (feuillage panaché) · PSYCHEDELIC BLACK PEARL · *Capsicum annuum* · ● Spécialité
de Tummelsta · ❤️ 2,5/5 Correct, sans plus · 🌶 3/5 Fort · 🌿 végétal · 📏 40-60 cm, compact · ⏱ ~80 j
après repiquage · 🎨 Feuillage panaché noir, violet et blanc

**Fiche longue** — Héros « Black Pearl en habit de fête », badge « Spécialité Tummelsta » ·
Identité : annuum · Italie, sélection Semi Strani (Weird Seeds), distribuée par Tummelsta, à
partir de Black Pearl (AAS
2006, PanAmerican Seed) · particularité : feuillage panaché · **Spécialité — 1 producteur** ·
Le piment : goût 2,5 « on la plante pour la regarder », force 3 · La culture : précocité 3,
facilité 3 « la panachure demande de la lumière », productivité 3, petit pot 4,5, taillé court 4
« tient bas sans taille ; observé en bonchi » · La plante : 40-60 cm · compact ·
feuilles noires, violettes et blanches · Le fruit : noir → rouge · 1-1,5 cm · rond, dressé ·
végétal, peu d'arôme · brûlure vive et courte · ornemental, séché · Culture : lumière forte
(la panachure pâlit à l'ombre) · pot 3 L mini · **graines : sélection en cours ⚠️ — la panachure
ne ressort pas sur tous les plants (à sourcer : ce que dit Tummelsta)** · Ça résiste à quoi :
chaleur et humidité ✓ observé (lignée Black Pearl) · sécheresse : estimé · Points forts : la plus
belle des ornementales · compacte · Faiblesses : goût quelconque · panachure instable · exige la
lumière · Formes : — · **Lignée : Black Pearl (fiche parente) → « voir Black Pearl »** · À comparer :
Purple Flash, NuMex Twilight, Bolivian Rainbow · Où trouver : Tummelsta (producteur-distributeur, SE,
n° 30 de ses ventes, expédie UE)

**Détails** — Stabilité : sélection en cours, génération annoncée (à sourcer) ; variété propre ✓
Semi Strani ; famille `black-pearl`, rôle variant, différence « feuillage panaché » · Où trouver —
tout : Tummelsta seul ; Black Pearl (la parente) chez 6 semenciers · Sources : Tummelsta, AAS
(pour Black Pearl), notes « piments increvables ».

## 7. Bilan pour le modèle v4

**Ce que le tableau des questions ajoute à la structure v3** :

- `highlights` porte aussi le badge héros (un seul objet, `badge` disparaît).
- Section « Chez toi » : rien à stocker dans la fiche, tout vient du moteur et des setups de
  l'utilisateur ; pas de presets ; mais la fiche doit exposer chaque
  trait avec une microphrase de raison réutilisable par le verdict (`traits.*.why` devient
  obligatoire pour les traits qui pèsent dans le verdict : lumière, froid, hauteur, pot).
- Ligne « graines : se ressème » : dérivée de `market.stability` + `chili.reproduction.selfFertile`,
  pas un champ.
- Calendrier : dérivé de `traits.maturationDays` (+ `flowerDays`, nouveau, jours avant premières
  fleurs, optionnel) et de la zone climatique de l'utilisateur ; pas de champ « mois ».
- « Formes et proches » : `forms[]` (structure v3) + `related[]` (nouveau, 2-4 ids « à comparer
  avec », saisis) ; les formes ont besoin d'une vignette (`forms[].image`, optionnel).
- « Où trouver des graines » : `market.suppliers[]` avec `shipsTo` venant du référentiel
  `suppliers.json`, pas de la fiche ; classement par règle (§ 4.1) ; **pays du lecteur** = donnée
  utilisateur locale (`profile.country`, déduit du setup ou demandé une fois).
- Calendrier v1 : `traits.maturationDays` + `flowerDays` suffisent à la frise générique ; les
  dates viennent de la localisation du profil (§ 4.2), pas de la fiche.
- « Dehors chez toi » : rien dans la fiche ; `profile.location` (position, altitude, confiance,
  zone corrigée) côté utilisateur, moteur sur un setup extérieur implicite.
- Séquence de couleur du fruit : `fruit.color.sequence` (nouveau, ex. `["green", "orange", "red"]`),
  utile pour Rawit, Bolivian Rainbow, NuMex Twilight.
- `subtitle` (une ligne : ce que c'est — « Le petit joyau d'Amazonie ») à côté de `tagline`
  (l'accroche — « Petit fruit, grand caractère ! »).
- Du § 9 : table d'ancres de force dans `crops/chili.json`, paliers de repères d'échelle,
  `identity.originPoint`, `estimated[]` étendu aux notes.
- **Septième note `pruning`** (« taillé court ») dans `crops/chili.json` : axe universel (réponse de la
  plante à la taille, pas du lieu), valeurs 5 = observé productif ≤ 30 cm (grade A/B) · 4 = petits
  fruits + tolérance haute sans observation (~) · 3 = tolère la coupe, repousse lente (*chinense*
  petits fruits) · 2 = entre-nœuds longs ou fruits moyens (*baccatum*) · 1 = gros fruits, rocotos ;
  le validateur exige une observation B pour un 5 et marque « ~ » toute note dérivée de l'espèce ;
  `smallContainer` (volume) reste distinct. Les notes s'affichent en deux écrans : « Le piment »
  (goût, force) et « La culture » (les cinq autres), jamais plus de cinq lignes par écran.
- Note goût avec contradictions : `chili.scovilleShu` porte `basis` (`measured` / `vendor` /
  `estimated`) et, si plusieurs chiffres vendeurs, `vendorRanges[]` affichés tels quels.

**Champs de la v3 sans usage identifié** (à retirer ou à fondre) :

| Champ | Verdict |
| --- | --- |
| `badge` | fondu dans `highlights[0]` |
| `summary` (mode expert) | retiré : aucune question n'y mène ; `closing` suffit |
| `accent` | conservé mais **dérivé** de `fruit.color.tags[0]`, plus saisi |
| `annotations` | conservé (la note manuscrite sur la photo est une des choses qui marchent) |
| `access` | conservé (modèle économique) mais hors de ce document |
| `level` (1-3) | conservé pour le guide ; sur une fiche variété, aucune question ne l'utilise → optionnel, non affiché |
| `plant.decorative` | conservé : classement « plus décoratifs » et Q6 |
| `identity.highlight` | doublon de `highlights` → retiré |

**Échelle force ← SHU** (décision du 2026-09-19 : score sur 5 sur la carte, SHU dans les détails),
proposition à valider — bornes cohérentes avec les fiches de référence (Charapita 30-50 k = 3,
QuickFire 35-50 k = 3, Reaper = 5) et avec la définition ♨ des superhots (≥ 1 M = 5) :

| Score | SHU (borne basse de la fourchette) | Repère |
| --- | --- | --- |
| 1 | 0 – 1 000 | poivron, Habanada, Peppapeach |
| 1,5 | 1 000 – 2 500 | Kashmiri, Padrón (avant la surprise) |
| 2 | 2 500 – 10 000 | Jalapeño, gochu coréen, Spaghetti |
| 2,5 | 10 000 – 30 000 | Serrano, Peter Pepper |
| 3 | 30 000 – 60 000 | Cayenne, Charapita, Tabasco |
| 3,5 | 60 000 – 100 000 | Ring of Fire, Rawit (bas) |
| 4 | 100 000 – 350 000 | Habanero, Scotch Bonnet, Madame Jeanette, Fatalii |
| 4,5 | 350 000 – 1 000 000 | Bhut Jolokia, Naga Morich |
| 5 | ≥ 1 000 000 | superhots ♨ |

La note utilise la **borne basse** de la fourchette retenue (la plus prudente) ; la microphrase
(« Extrême », « Fort », « Doux ») est fixe par score, l'enfant lit le mot, l'expert ouvre le SHU.

## 8. Décisions prises (propriétaire, 2026-09-19)

1. **« Chez toi »** — seulement si un setup existe ; sinon un lien « Crée ton setup » (un ou
   plusieurs) ; placée vers la fin de la fiche (elle s'allonge avec les setups). Pas de presets, pas
   de question en place.
2. **Carte pleine** — deux notes : goût et force ; les quatre autres restent dans la fiche (le
   comparatif peut ajouter une ligne de mini-pictos).
3. **« Où trouver des graines »** — dans la fiche, trois semenciers classés par règle (§ 4.1) ;
   pays du lecteur déduit du setup, sinon demandé une fois, sinon Europe entière.
4. **Calendrier** — frise générique « jours après repiquage » dès la v1, convertie en dates quand
   le moteur climatique connaît le setup.
5. **Échelle SHU → force** — les neuf paliers du § 7, borne basse de la fourchette.
6. **Goût des ornementales** — noté honnêtement, avec la microphrase qui le dit.
7. **Images** — cinq obligatoires (héros, plante, fruit, coupe, fleur), deux optionnelles (plant en
   pot à l'échelle, jeune plant).
8. **Presets « Chez toi »** — sans objet après la décision 1.
9. **§ 9** — retenues : ancre de force, repères d'échelle, mini-carte d'origine, « ~ » sur les
   notes (les quatre qui touchent aux données). Non retenues pour l'instant : lecture à voix haute,
   glossaire au tap, en-tête collant, typographie dyslexie — à reprendre dans la spec du design
   system, pas dans ce chantier.
10. **Localisation** (§ 4.2) — donnée de profil saisie une fois, héritée par les setups ; trois
    chemins dès la v1 (détection auto, grande ville proche, code postal) ; altitude déduite,
    demandée seulement en zone montagneuse ; ligne « Dehors chez toi », pastille sur la carte et
    calendrier en dates dès que la localisation est connue, sans setup.
11. **Note « Taillé court »** — septième note, axe universel (reste productif tenu bas : bonchi,
    étagère), distincte de « Petit pot » ; les notes sont scindées en deux écrans, « Le piment »
    (goût, force) et « La culture » (précocité, facilité, productivité, petit pot, taillé court) ;
    « ~ » quand la note vient de l'espèce sans observation.
12. **Exclus et F1** — fiche minimale « information seulement » pour chaque variété connue mais
    exclue (liste `excluded.json` + fiche sans notes) ; hybrides F1 : même fiche, `stability = f1`,
    « F1 » sur la carte. **Gel** dans « Ça résiste à quoi ? », « Observé » devient « Testé en vrai ».

## 9. Aller plus loin que la fiche ChatGPT

Relecture du 2026-09-19 d'une fiche récente (Aji Charapita, charte « crème-pinceau »). Ce qu'elle
fait bien est déjà dans les sections 3 à 5 : espèce en petites capitales au-dessus du nom, nom en
deux couleurs, **sous-titre** (« Le petit joyau d'Amazonie ») *et* accroche manuscrite — on ajoute
`subtitle` à la fiche —, annotation sur la photo, « Créateur : landrace traditionnelle (pas
d'obtenteur) » dans la case elle-même, clôture de marque. Ce qu'elle fait moins bien, nos bornes
l'évitent : modes et forts/faiblesses côte à côte, cinq cartes serrées sur une ligne avec un
sous-texte minuscule, capitales partout.

Huit améliorations que ni la fiche image ni le design ci-dessus ne faisaient, par ordre d'impact.
**D** = touche aux données (champ ou dérivation), **UI** = pure interface.

| # | Amélioration | Où | Type |
| --- | --- | --- | --- |
| 1 | **Ancre de comparaison sur la force** : « 🌶 3/5 — comme un cayenne », « 5/5 — 50 × un jalapeño ». Une ancre fixe par palier de l'échelle SHU → force (§ 7), jamais saisie par fiche | carte, Évaluations | D (table d'ancres dans `crops/chili.json`) |
| 2 | **Repères d'échelle** : la taille du fruit à côté d'un petit pois / d'une pièce / d'une main, la hauteur à côté d'une silhouette d'enfant ou d'un pot de 10 L ; un picto de référence par unité, toujours le même | En chiffres, Le fruit, La plante | D (paliers de référence dans le design system, dérivés des valeurs) |
| 3 | **Lecture à voix haute par section** : bouton discret, Web Speech API, hors ligne ; lit la microphrase et la valeur, pas les détails | toutes les sections | UI — *non retenue pour l'instant* |
| 4 | **Glossaire au tap** : mot technique souligné discrètement (allogamie, repiquage, SHU, landrace) → bulle de deux lignes tirée du domaine 32 du guide | toutes les sections | UI — *non retenue pour l'instant* |
| 5 | **En-tête collant** au défilement : nom, force, goût toujours visibles sur 12-17 écrans | fiche longue | UI — *non retenue pour l'instant* |
| 6 | **Mini-carte d'origine** : un point sur une carte muette à côté de « Amazonie péruvienne » | Identité | D (`identity.originPoint` lat/lon, optionnel ; image statique) |
| 7 | **« ~ » aussi sur les notes** : une note fondée sur une estimation (Rapidité 2/5 sans maturité mesurée) porte le ~, comme un chiffre | Évaluations, carte | D (`estimated[]` accepte `scores.*`) |
| 8 | **Typographie dyslexie** : capitales réservées aux titres de section courts (la marque, sur coup de pinceau), jamais aux valeurs ni aux noms dans le corps ; police pensée pour la dyslexie (Atkinson Hyperlegible ou Lexend), interlignage large, pas d'italique | design system | UI — *non retenue pour l'instant* |

Décision 9 : les quatre **D** sont retenues et entrent dans le modèle v4 (§ 7) ; les quatre **UI**
ne sont pas retenues pour l'instant — elles restent notées ici pour la spec du design system
([spec socle § 6](../superpowers/specs/2026-09-16-capi-foundation-design.md)), hors de ce chantier.
