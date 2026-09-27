# Saisie d'un setup et dérivation : design

Date : 2026-09-17. **Statut au 2026-09-27 : validé comme cible**, avec les précisions du [moteur de recommandation](2026-09-27-recommendation-engine-design.md) § 9 (le moteur v1 se contente des champs existants et de niveaux grossiers). Complète le
[modèle des setups](2026-09-17-growing-setup-model-design.md) (ce qu'on stocke) en répondant à :
*de quoi le moteur a-t-il besoin, comment l'utilisateur peut-il nous le donner sans tout savoir, et
comment on convertit.* Ne dessine pas d'écran ; fixe les chemins de saisie, les dérivations et le
stockage.

## 1. Le principe

1. **On stocke ce que l'utilisateur sait, dans ses termes.** « Un pot rond de 60 de diamètre et 60
   de haut », « un pot de 4 L », « une lampe de 25 W », « PPFD 600 à 30 cm », « du Biobizz
   Light-Mix », « tourbe + coco + 20 % perlite », « le 63, à 800 m ». Chaque saisie garde son unité
   et sa forme d'origine.
2. **Le moteur dérive ce dont il a besoin** — des grandeurs canoniques — par des fonctions pures,
   à la lecture, jamais stockées : rien ne se désynchronise, une formule corrigée corrige tous les
   setups.
3. **Chaque grandeur dérivée porte une confiance** : `measured` (l'utilisateur l'a mesurée),
   `spec` (donnée constructeur ou référentiel), `computed` (calculée à partir de mesures),
   `estimated` (déduite d'un indice grossier : watts, prix, « petit pot »), `preset` (valeur d'un
   modèle), `unknown`. Le verdict du moteur montre sa confiance et **nomme ce qui manque pour
   affiner** : « Indique la hauteur de ton étagère pour vérifier la hauteur ».
4. **Plusieurs chemins par grandeur, du plus précis au plus vague**, tous valides. L'app propose
   d'abord le chemin le plus simple (preset, catégorie) et permet de préciser. « Je ne sais pas »
   est toujours une réponse ; elle donne `unknown`, jamais une valeur par défaut silencieuse.
5. **Une question par écran, jamais un formulaire long** (vision §9). Le questionnaire est
   *adaptatif* : la réponse à « pot, bac ou pleine terre ? » décide des questions suivantes.

## 2. Ce dont le moteur a besoin (grandeurs canoniques)

| Grandeur | Unité | Sert à | Critère du moteur |
| --- | --- | --- | --- |
| `rootVolumeL` — volume racinaire effectif par plant | L | pot, bac partagé | `checkRootVolume` |
| `rootSurfaceCm2`, `rootDepthCm` — surface et profondeur par plant | cm², cm | bac, pleine terre | `checkRootVolume` |
| `ppfdAtCanopy` — flux photonique reçu par la plante | µmol·m⁻²·s⁻¹ | toute lumière | `checkLight` |
| `photoperiodH` → `dli` | h → mol·m⁻²·j⁻¹ | LED : programmée ; soleil : par mois | `checkLight` |
| `usablePlantHeightCm` — hauteur végétale utile | cm | intérieur, serre basse | `checkHeight` |
| `lightAdjustable` — la lampe monte avec la plante | bool | intérieur | `checkHeight`, `checkLight` |
| `tempRangeC` — nuits et jours typiques par saison | °C | tout | `checkTemperature` |
| `seasonWindow` — dernière gelée, première gelée, semaines favorables | dates | extérieur, serre | `checkSeason`, calendrier |
| `mediumProfile` — rétention, aération, drainage, tampon nutritif, vivant/inerte, source de fertilité | qualitatif | tout substrat | `checkMedium`, conseils d'arrosage et de nutrition |
| `soilProfile` — texture, profondeur, drainage, pH (pleine terre) | qualitatif + pH | pleine terre | `checkMedium` |
| `pruningAccepted` | none/light/strong | intérieur | `checkHeight`, `checkPruning` |
| `waterReliability` | none…high | tout | `checkWater`, robustesse |

Le moteur n'a jamais besoin de « type de setup » : il ne consomme que ces grandeurs.

## 3. Les chemins de saisie, dimension par dimension

Chaque tableau va du plus précis au plus vague. `→` décrit la dérivation ; la confiance résultante
est entre crochets.

### 3.1 Contenant

| Chemin | L'utilisateur donne | Dérivation |
| --- | --- | --- |
| volume connu | « pot de 4 L », « bac de 200 L » | `rootVolumeL = volume × (1 / plants si partagé)` [spec] |
| dimensions, forme ronde | diamètre haut `D`, diamètre bas `d` (optionnel, défaut `0,8·D`), hauteur `h` | tronc de cône : `V = π·h·(D² + D·d + d²) / 12`, × 0,9 (pot non rempli à ras) [computed] |
| dimensions, forme carrée / rectangulaire | `L × l × h` | `V = L·l·h × 0,9` [computed] ; `surface = L·l` |
| dimensions, bac surélevé | `L × l`, profondeur de substrat `p` | `surface = L·l`, `depth = p`, volume par plant = surface / plants × p [computed] |
| pleine terre | surface par plant ou espacement `e` (défaut 50 cm), profondeur de sol si connue | `surface = e²` ; **jamais de volume de pot** [computed / unknown] |
| catégorie | « petit / moyen / grand / très grand pot » | 3 L / 10 L / 25 L / 50 L [estimated] |
| photo ou marque | ultérieur | — |

Exemples : rond 60 × 60 → `π·60·(60² + 60·48 + 48²)/12 × 0,9 ≈ 137 L` ; carré 120 × 120 × 40 →
`≈ 518 L`, partagé entre 4 plants → 130 L chacun, surface 3 600 cm² chacun.

### 3.2 Substrat

| Chemin | L'utilisateur donne | Dérivation |
| --- | --- | --- |
| référence commerciale | « Biobizz Light-Mix », « Canna Terra Pro », « Plagron Batmix » | référentiel `content/refs/media.json` → catégorie + composition type [spec] |
| catégorie | terreau horticole généraliste · terreau aéré (≈ 25 % perlite) · terreau riche pré-fertilisé · coco · coco/perlite · sol vivant prêt à l'emploi · no-till installé · hydro / laine de roche / billes · semi-hydro · mélange maison | profil qualitatif fixé par catégorie [preset] |
| mélange maison | ingrédients et parts : tourbe, coco, terreau, compost, vermicompost, perlite, vermiculite, pouzzolane, biochar, sable, écorce, terre de jardin | profil par pondération : aération = perlite + vermiculite + pouzzolane + coco·0,5 ; rétention = tourbe + coco + vermiculite ; tampon nutritif = compost + vermicompost + terreau·0,5 ; vivant si compost ou vermicompost ≥ 10 % [computed] |
| « je ne sais pas » | — | `unknown` ; le moteur suppose un terreau généraliste **et le dit** |

Le référentiel commercial est du contenu (un JSON, éditable), démarré avec les marques courantes en
France (Biobizz, Canna, Plagron, Gold Label, Klasmann…) et une catégorie par produit ; il grandit à
la demande. Les sols vivants du commerce sont classés « terreau aéré, vivant, pré-fertilisé ».

### 3.3 Lumière artificielle

| Chemin | L'utilisateur donne | Dérivation |
| --- | --- | --- |
| PPFD mesuré ou constructeur à une distance | « 600 à 30 cm » | `ppfdAtCanopy` à la distance réelle : même valeur si distance ≈ ; sinon correction `(d₀/d)^1,5` plafonnée (les barres ne suivent pas l'inverse du carré) [measured / spec] |
| référence de lampe | modèle connu | référentiel `content/refs/lamps.json` : W, efficacité µmol/J, surface couverte, PPFD à distances typiques [spec] |
| puissance + type | « LED horticole 200 W », « LED blanche 25 W », « CFL », « HPS 250 W » + surface éclairée (dimensions de l'étagère / tente) | `PPFD ≈ W × η × U / A` avec η : LED horticole 2,3 (1,8–2,8), LED blanche générique 1,2, CFL 0,9, HPS 1,6 µmol/J ; U : tente réfléchissante 0,85, étagère ouverte 0,6, pièce 0,4 ; A en m² [estimated] |
| puissance seule | « 25 W » | même formule avec type inconnu → η 1,2 et fourchette large ; si un **prix** est donné : < 30 € → générique, 30–150 € → LED horticole d'entrée, > 150 € → horticole ; sert seulement à choisir η [estimated] |
| niveau approximatif | ~250 / 300 / 400 / 600 / 800 / 1000+ (vision §10) | valeur du niveau [estimated] |
| photopériode | heures programmées (défaut 16 h en végétatif si inconnue, en le disant) | `dli = ppfd × h × 3600 / 10⁶` |
| hauteur | hauteur totale de l'espace, hauteur de pot, épaisseur de lampe, distance mini, **fixe ou réglable** | `usablePlantHeightCm = total − pot − lampe − distanceMin` ; réglable : la distance suit la plante, fixe : la plante s'arrête à `distanceMin` de la lampe |

Exemple : étagère 150 × 40 cm ouverte, LED horticole 200 W → `200 × 2,3 × 0,6 / 0,6 ≈ 460
µmol·m⁻²·s⁻¹` [estimated ±40 %] ; 16 h → DLI ≈ 26. Le moteur affiche « lumière : suffisante
(estimation) — indique le PPFD de ta lampe pour affiner ».

### 3.4 Lumière naturelle (fenêtre, serre, extérieur)

| Chemin | L'utilisateur donne | Dérivation |
| --- | --- | --- |
| heures de soleil direct mesurées | « 5 h en juin » | DLI par mois = table `dliOutdoor[latitude][mois]` × (heures directes / durée du jour) × transmission (fenêtre 0,6 ; serre 0,7 ; extérieur 1) + part diffuse (0,15 en intérieur, 0,3 en serre) [computed] |
| orientation + obstacles | S / SE / SO / E / O / N + « dégagé / partiellement masqué / masqué » | heures directes typiques par orientation et saison (S : 6 h en juin, 3 h en décembre à 45° N…) → même formule [estimated] |
| catégorie | « très lumineux / lumineux / peu lumineux » | DLI 15 / 8 / 3 [estimated] |

La table `dliOutdoor` (DLI mensuel en plein soleil par bande de latitude, 40–50° N pour commencer)
est du contenu : `content/refs/dli.json`.

### 3.5 Climat et saison (extérieur, serre)

**Révision du 2026-09-19** : la position et l'altitude sont d'abord une **donnée de profil**
saisie une fois (détection auto, grande ville proche parmi les villes de référence, ou code
postal ; altitude déduite, demandée seulement en zone montagneuse) ; chaque setup en hérite et
peut la surcharger. La chaîne de dérivation ci-dessous ne change pas. Sans setup, la fiche variété
s'en sert déjà (« Dehors chez toi », calendrier en dates) — voir
[variety-data-design.md § 4.2](../../content/variety-data-design.md).


| Chemin | L'utilisateur donne | Dérivation |
| --- | --- | --- |
| dates connues | dernière gelée, première gelée | `seasonWindow` direct [measured] |
| position de l'appareil | autorisation GPS, arrondie à ~10 km, **jamais transmise** | deux **cases climatiques** — été E0 (tropical de plaine), T (tropical d'altitude), E1-E4 (Tn de juillet et degrés-jours base 10 avril-octobre : ≥ 2 000 / 1 250-2 000 / 700-1 250 / < 700) et hiver H0-H2 (Tn du mois le plus froid : > 5 / −5 à +5 / < −5 °C) — plus les modificateurs humidité-lumière, jours longs (latitude en valeur absolue), altitude ; **hémisphère** dérivé de la latitude : au sud, mois chaud = janvier, somme de chaleur octobre-avril, gelées de mai à septembre, et tout ce qui est daté dans l'app est exprimé en position dans la saison (jours avant / après la dernière gelée), jamais en nom de mois ([climate-zones.md § 4](../../content/climate-zones.md)) ; calculées depuis les normales nationales ouvertes `content/refs/climate/<pays>.json` (station la plus proche corrigée de l'altitude, −0,6 °C par 100 m) [computed], sinon depuis la carte Köppen-Geiger (Beck 2023, CC BY 4.0, grille réduite Europe + Canada) + latitude + altitude [estimated]. La `climateZone` (quatorze zones nommées, périmètre mondial, [climate-zones.md](../../content/climate-zones.md)) en découle et sert au guide ; le moteur n'utilise que les cases, les modificateurs et les dates de gel |
| code postal, ville ou région | « 63 », « Gand », « Québec » | même chaîne : centroïde → zone, altitude demandée à part (« ~800 m ») [spec] |
| altitude | m | corrige la saison : −1 semaine par 150 m au-dessus de 400 m (règle à sourcer ; les normales par station donnent la vraie pente locale) |
| exposition et protection | plein sud, mur, vent, serre (hauteur, ventilation, chauffée ?) | ajuste `tempRangeC` (mur sud +2 °C nuit ; serre froide : +3 semaines chaque bout de saison, surchauffe estivale signalée) [estimated] |
| « je ne sais pas » | — | `unknown` ; le moteur ne juge pas la saison et le dit |

Le guide et le moteur raisonnent par **cases et zones climatiques**, pas par pays ni par région (décision du 2026-09-18 : aucune page régionale ; typologie affinée sur 50 villes de référence, [climate-zones.md](../../content/climate-zones.md)). La France sert de premier jeu de normales. **Source retenue (2026-09-18)** : le CSV
quotidien « Données climatologiques de base » de Météo-France sur data.gouv.fr, Licence Ouverte
Etalab 2.0 (réutilisation commerciale permise), station × jour ; un script du dépôt l'agrège en
normales 1991-2020 par station (dates moyennes de dernière et première gelée, jours de gel, mois à
nuits > 12 °C, degrés-jours base 10 °C) vers
`refs/climate/fr.json`, avec la station la plus proche affichée à l'utilisateur. **Couverture retenue
(inventaire du 2026-09-18, [climate-data-notes.md](../../content/climate-data-notes.md))** : zone
= Köppen-Geiger Beck et al. 2023 (CC BY 4.0) recadrée sur l'Europe et le Canada ; normales
nationales ouvertes et commercialement réutilisables pour FR (Etalab), DE (DWD), UK (HadUK-Grid,
OGL v3), BE (IRM), NL (KNMI), ES (AEMET), NO (MET), FI (FMI), DK (DMI) ; Canada via les produits
AAFC/ECCC (degrés-jours base 10 °C, jours sans gel, rusticité 1991-2020, Licence du gouvernement
ouvert — fiches open.canada.ca, pas l'outil climate.weather.gc.ca) ; filet **mondial** (ERA5-Land / AgERA5 couvrent la planète) pour l'Italie
(SCIA/ISPRA interdit la redistribution), la Suisse, l'Autriche, la Suède et tout pays non confirmé :
normales calculées une fois hors ligne depuis ERA5-Land / AgERA5 (Copernicus, CC BY depuis 2025),
seul le JSON dérivé est livré. Jamais embarqués : WorldClim (non commercial), E-OBS (recherche),
Open-Meteo (CGU ambiguës). Les cartes de rusticité canadiennes 2025 ont relevé les zones de 0,5 à
2 rangs : ne pas utiliser d'anciennes cartes. Les fiches FICHECLIM
de Météo-France ne sont pas redistribuables et Infoclimat restreint l'usage commercial : ni l'une
ni l'autre n'est embarquée. L'écart intra-régional est réel (Le Puy 104 jours de gel par an,
Aurillac 71, Clermont-Ferrand 56) : la bande d'altitude n'est pas facultative. Une source en ligne
(Open-Meteo) reste une option ultérieure.

**Climat de naissance de la variété (2026-09-19).** Chaque fiche porte `identity.selectedAt` (zone Capi et environnement où la variété a été sélectionnée — obtenteur localisé ou terroir,
[breeders-geography.json](../../content/breeders-geography.json),
[variety-selected-at.json](../../content/variety-selected-at.json)). Le moteur compare la **case
été** du lieu de sélection à celle du setup, jamais les zones par leur nom : si la case été du setup
est plus faible d'un cran ou plus (E3 chez l'utilisateur, E1 chez l'obtenteur), le verdict ajoute
« sélectionnée dans un climat plus chaud : comptez plus long » et allonge `maturationDays` d'une
marge affichée [spec] ; si la sélection s'est faite sous tunnel en case E3 (Dorset, pays de Galles)
ou en serre nordique (E3-E4), c'est un atout nommé pour les setups abrités des cases E3-E4 ;
`unknown` (F1 industriels) n'ajoute rien et la fiche dit « lieu de sélection non documenté ».
Le nom de l'obtenteur et son climat restent en mode expert.

### 3.6 Sol en pleine terre

| Chemin | L'utilisateur donne | Dérivation |
| --- | --- | --- |
| analyse | pH, texture, profondeur, drainage | `soilProfile` direct [measured] |
| tests simples guidés | test du bocal (sable / limon / argile en 24 h), test du boudin (argile), test du trou d'eau (drainage) — trois mini-guides | texture, drainage [computed] |
| catégorie | « argileux lourd / limoneux / sableux / caillouteux », « paillé », « travaillé chaque année / jamais » | profil par catégorie [preset] |
| « je ne sais pas » | — | `unknown` ; conseils génériques |

### 3.7 Espace, taille, entretien

Hauteur totale (étagère, tente, serre basse), largeur, `pruningAccepted` (aucune / légère / forte),
`timeBudget` (minimal / régulier / quotidien), fiabilité de l'arrosage (manuel régulier, réserve,
goutte-à-goutte, « je ne pourrai pas arroser »). Saisie directe, tous optionnels.

## 4. Stockage

Les blocs du [modèle des setups](2026-09-17-growing-setup-model-design.md) **sont** les saisies
brutes : ils gardent la forme et l'unité d'origine. Trois ajouts au schéma :

1. **Formes alternatives dans un même champ.** Là où plusieurs chemins existent, le bloc accepte
   l'une des formes, pas une seule : `container.size` est `{ volumeL }` **ou** `{ shape: "round",
   diameterCm, bottomDiameterCm?, heightCm }` **ou** `{ shape: "box", lengthCm, widthCm, heightCm }`
   **ou** `{ shape: "bed", lengthCm, widthCm, depthCm }` **ou** `{ category: "small" | … }` (union
   discriminée Zod). Idem `light.sources[].output` : `{ ppfd, atDistanceCm }` **ou** `{ model }`
   **ou** `{ powerW, type?, priceEur? }` **ou** `{ level }` ; `medium.spec` : `{ product }` **ou**
   `{ category }` **ou** `{ mix: [{ ingredient, parts }] }` ; `climate.origin` : `{ lastFrost,
   firstFrost }` **ou** `{ approxLocation }` **ou** `{ postalCode }` **ou** `{ department }`.
2. **`source` sur chaque saisie mesurable** : `measured` / `spec` / `guess`, défaut `guess`. C'est
   ce qui alimente la confiance.
3. **Rien de dérivé n'est stocké.** `domain/setup/derive.ts` calcule les grandeurs canoniques à la
   lecture, mémoïsé par setup ; chaque résultat est `{ value, confidence, from: [chemins utilisés],
   missing: [ce qui affinerait] }`. Un test par formule, avec les exemples de ce document comme
   cas.

Les **référentiels** sont du contenu validé en CI : `content/refs/media.json` (produits →
catégorie + composition), `content/refs/lamps.json` (modèles → W, η, couverture, PPFD),
`content/refs/dli.json` (DLI mensuel par latitude), `content/refs/climate/<pays>.json` (zone ×
altitude → saison), `content/refs/ingredients.json` (ingrédients de mélange → propriétés). Ils
grandissent par ajout ; une entrée cite sa source.

## 5. Comment on le demande (principes, pas d'écran)

- **Partir d'un preset** (« étagère LED », « baie vitrée », « serre », « potager »…) qui pré-remplit
  les blocs avec des valeurs `preset`, puis **préciser bloc par bloc** ; chaque bloc affiche sa
  précision (« estimé » / « mesuré ») et ce qu'il manque.
- **Une question par écran**, formulée en langage courant, avec le chemin le plus simple d'abord et
  un « je sais plus précisément » pour passer au chemin précis. « Je ne sais pas » toujours
  disponible.
- **Le moteur tire la saisie** : après le premier verdict, « ce qui manque pour affiner » est la
  porte d'entrée naturelle vers les précisions (« Indique la hauteur de ton étagère »).
- **Sliders non linéaires** pour volumes (1 L → 500 L) et surfaces, **niveaux** pour la lumière,
  **cartes** pour les catégories (vision §9, §10).
- Les mini-guides des tests simples (bocal, boudin, trou d'eau, mesurer un PPFD avec une app) sont
  des pages du guide, liées depuis la question.

## 6. Ce que ce document ne décide pas

- Les coefficients exacts (η par type de lampe, U par environnement, DLI par orientation, correction
  d'altitude) : valeurs de départ ci-dessus, à sourcer et tester dans la feature 4 / 6 ; ils vivent
  dans `content/refs/`, pas dans le code.
- Le recours à une source climatique en ligne.
- L'ordre et la forme des écrans du questionnaire : brainstorming de la feature 4.
- La reconnaissance d'un pot ou d'une lampe par photo : hors MVP.
