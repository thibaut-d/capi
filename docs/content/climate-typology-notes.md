# Typologie climatique du piment en Europe et au Canada — inventaire et grille (2026-09-18)

Pour affiner la typologie en six zones du guide (§ 2.7 de
[guide-plan.md](guide-plan.md), « Les zones de culture du piment en Europe et au Canada : six
climats ») : quels sous-types de climat tempéré à été court obligent à rentrer le piment
(pérenne tropicale) ou à le traiter en annuelle, et où la précocité variétale devient
indispensable. Détail des sources, droits et ce qui a été vérifié par fetch direct dans
[sources/guide/07-temperature-humidite-et-climat/les-zones-de-culture-du-piment-en-europe-et-au-canada-six-climats/sources.md](../../sources/guide/07-temperature-humidite-et-climat/les-zones-de-culture-du-piment-en-europe-et-au-canada-six-climats/sources.md).
Contexte : [climate-data-notes.md](climate-data-notes.md) (sources de données climatiques
embarquables) et le domaine 07 (`sources/guide/07-temperature-humidite-et-climat/sources.md`,
sections « Recherche zones climatiques », non recitées ici).

Méthode : chaque URL a été ouverte (WebFetch) avant citation ; quand un fetch a échoué (certificat
TLS, redirection, PDF binaire), c'est noté et l'information vient d'une source secondaire
elle-même ouverte. Budget utilisé : 23 WebSearch, 21 WebFetch.

**Avertissement méthodologique.** Le sous-type Köppen d'une station donne un ordre de grandeur
(nombre de mois > 10 °C, présence ou non d'un mois < 0 °C) — pas le nombre exact de jours de gel
ni la date de dernière gelée, qui varient fortement à l'intérieur d'un même sous-type (Le
Puy-en-Velay 104 jours de gel/an contre Clermont-Ferrand 56, toutes deux climat Cfb proche —
donnée déjà établie dans `ma-region-mois-par-mois-le-calendrier-climatique/sources.md`). Le
Köppen sert à choisir la **case de la grille** (§ 4) ; le calendrier précis par station reste
calculé depuis les normales nationales (Météo-France, DWD, AAFC…) listées dans
`climate-data-notes.md`.

## 1. Sous-types de Köppen-Geiger présents en Europe, au Canada et au nord des États-Unis

Définitions d'après [Köppen climate classification, Wikipedia](https://en.wikipedia.org/wiki/K%C3%B6ppen_climate_classification)
(CC BY-SA 4.0, réutilisable avec attribution « Wikipedia »), complété par
[Semi-arid climate, Wikipedia](https://en.wikipedia.org/wiki/Semi-arid_climate) (CC BY-SA 4.0)
pour BSk. Cartographie mondiale de référence : [Beck et al. 2018, *Scientific Data*](https://www.nature.com/articles/sdata2018214)
(CC BY 4.0, déjà vérifié et détaillé dans `climate-data-notes.md` — le fetch direct de cette
passe a buté sur une redirection d'authentification Nature, non re-tenté, licence reprise de la
vérification précédente) et [Beck et al. 2023](https://www.gloh2o.org/koppen/) (même licence,
cité dans `climate-data-notes.md`). Carte historique de référence :
[Peel, Finlayson & McMahon 2007, *HESS*](https://hess.copernicus.org/articles/11/1633/2007/)
— **licence CC BY-NC-SA 2.5, donc inspiration seule pour une app payante** (clause non
commerciale confirmée par fetch direct du texte de licence sur la page).

Seuils communs au groupe C/D (tempéré/continental) : mois le plus froid **> 0 °C** (groupe C) ou
**< 0 °C** (groupe D) ; au moins 4 mois à plus de 10 °C requis pour les lettres a/b/o listées
ci-dessous (sinon c/subarctique, 1 à 3 mois > 10 °C).

| Sous-type | Définition exacte | Extension Europe / Canada / nord USA | Hiver | Été | Ce que ça impose au piment |
| --- | --- | --- | --- | --- | --- |
| **Csa** — Méditerranéen, été chaud | Mois froid > 0 °C ; ≥ 1 mois > 22 °C ; ≥ 4 mois > 10 °C ; précip. hiver ≥ 3× précip. été, mois sec d'été < 40 mm | Pourtour méditerranéen (sud France, Italie, Espagne côtière, Grèce) | Gel occasionnel, rare en plaine côtière | Chaud, ≥ 1 mois > 22 °C | Rentrer ou annuelle presque partout ; chaleur suffisante pour toute précocité ; risque = chaleur estivale, pas la saison |
| **Csb** — Méditerranéen, été tempéré | Mois froid > 0 °C ; tous les mois < 22 °C ; ≥ 4 mois > 10 °C ; même régime pluvial que Csa | Nord du Portugal, côtes atlantiques ibériques, poches d'altitude méditerranéenne | Gel occasionnel | Modérément chaud, aucun mois > 22 °C | Rentrer ou annuelle ; précoces et mi-saison plus sûres que tardives |
| **Csc** — Méditerranéen, été frais | Mois froid > 0 °C ; 1-3 mois > 10 °C seulement ; même régime pluvial | Quasi absent en Europe (poches de montagne côtière isolées, dépendant de la résolution de la carte) | Doux mais bref | Frais, courte fenêtre > 10 °C | Marginal, précoces seulement, abri conseillé |
| **Cfa** — Subtropical humide | Mois froid > 0 °C ; ≥ 1 mois > 22 °C ; ≥ 4 mois > 10 °C ; pas de saison sèche marquée | Rare en Europe (quelques marges balkaniques/est) ; fréquent au nord-est des États-Unis | Gel léger possible | Chaud et humide, ≥ 1 mois > 22 °C | Rentrer ou annuelle ; chaleur suffisante pour toute variété |
| **Cfb** — Océanique | Mois froid > 0 °C ; tous les mois < 22 °C ; ≥ 4 mois > 10 °C ; pas de saison sèche | Îles britanniques, Irlande, Bretagne/Normandie, Bénélux, Allemagne de l'Ouest, **bassin parisien**, littoral basque, sud du Québec littoral | Doux, gel léger fréquent l'hiver | Frais et souvent humide, aucun mois > 22 °C | Rentrer ou annuelle ; précoces/mi-saison recommandées — nuits d'été 12-15 °C fréquentes (voir § 3) |
| **Cfc** — Subpolaire océanique | Mois froid > 0 °C ; tous les mois < 22 °C ; 1-3 mois > 10 °C | Extrême nord de l'Écosse, côtes norvégiennes, Féroé, Islande côtière | Doux mais très peu d'été | Frais, fenêtre > 10 °C courte | Rentrer obligatoire, saison très courte ; précoces seulement, abri quasi obligatoire |
| **Dfa** — Continental, été chaud | Mois froid < 0 °C ; ≥ 1 mois > 22 °C ; ≥ 4 mois > 10 °C ; pas de saison sèche | Plaines d'Europe de l'Est (Hongrie, Roumanie, Serbie), nord-est des États-Unis, sud de l'Ontario | Gel dur, hiver net | Chaud, ≥ 1 mois > 22 °C | Rentrer obligatoire (gel dur), mais été assez chaud pour toute précocité une fois planté |
| **Dfb** — Continental, été tempéré | Mois froid < 0 °C ; tous les mois < 22 °C ; ≥ 4 mois > 10 °C | Allemagne centrale/est, Pologne, Suisse et Autriche hors zones alpines, sud de la Scandinavie, Baltique, Québec, Ontario | Gel dur, hiver net | Modérément chaud, aucun mois > 22 °C | Rentrer obligatoire ; précoces et mi-saison, tardives risquées |
| **Dfc** — Subarctique/boréal | Mois froid < 0 °C ; 1-3 mois > 10 °C | Nord de la Scandinavie et de la Finlande, nord du Québec/Ontario, intérieur de l'Alaska | Long et rude | Court, fenêtre > 10 °C réduite à 1-3 mois | Rentrer obligatoire, saison très courte ; précoces seulement, culture en pot recommandée même dehors l'été (déjà documenté : sol trop froid en pleine terre subarctique) |
| **Dsb** — Continental à été sec tempéré | Mois froid < 0 °C ; tous les mois < 22 °C ; ≥ 4 mois > 10 °C ; régime pluvial méditerranéen | Rare, poches montagneuses/intérieures à influence méditerranéenne (Balkans, Espagne intérieure d'altitude) | Gel dur | Modérément chaud, sec | Rentrer obligatoire ; précoces/mi-saison, vigilance sécheresse en plus du froid |
| **Dwb** — Continental à hiver sec, été tempéré | Mois froid < 0 °C ; tous les mois < 22 °C ; ≥ 4 mois > 10 °C ; ≥ 10× plus de pluie le mois le plus humide d'été que le plus sec d'hiver | Quasi absent d'Europe et du Canada (typique de l'Asie de l'Est/Sibérie orientale) — mentionné pour mémoire | — | — | Hors périmètre réel Europe/Canada |
| **BSk** — Semi-aride froid (steppe) | Température annuelle moyenne < 18 °C ; précipitations annuelles entre 50 % et 100 % d'un seuil = (T °C × 20) + 280/140/0 selon régime pluvial | Intérieur de l'Espagne (Madrid, Castille), sud de l'Ukraine, poches de Grèce, Roumanie, Italie, Portugal, Macédoine du Nord | Gel occasionnel net (Madrid : 3-4 jours de neige/an en moyenne) | Chaud et sec, contrainte hydrique dominante | Rentrer ou annuelle ; l'axe limitant n'est pas la température mais l'eau — hors du champ des deux axes thermiques de la grille (§ 4) |
| **ET** — Toundra | Mois le plus chaud entre 0 °C et 10 °C | Extrême nord de la Norvège/Finlande, Svalbard, intérieur de l'Islande, franges arctiques | Très long, très rude | Aucun mois > 10 °C | Abri obligatoire pour tout le cycle ; pas de saison extérieure exploitable même pour les précoces |

## 2. Les autres systèmes de zonage horticole

| Système | Ce qu'il mesure | Apport propre | Limite pour notre usage |
| --- | --- | --- | --- |
| **USDA Plant Hardiness Zone Map** ([planthardiness.ars.usda.gov](https://planthardiness.ars.usda.gov/), carte 2023) | Moyenne annuelle des minimums hivernaux extrêmes, zones de 10 °F (sous-zones de 5 °F), 13 zones (0-13) | Référence de rusticité la plus utilisée mondialement, granularité fine (mise à jour 1991-2020) | Hiver seulement — rien sur l'été ni la longueur de saison ; carte domaine public mais données SIG PRISM/OSU réutilisables sous condition de logo (déjà noté dans `climate-data-notes.md`) |
| **AHS Plant Heat Zone Map** ([usbg.gov](https://www.usbg.gov/blog/heat-zones-plant-health-and-ahs-heat-zone-map), créé par H. Marc Cathey en 1997) | Nombre moyen de jours par an > 86 °F/30 °C (« heat days »), 12 zones (zone 1 : 0 jour, zone 12 : ≥ 210 jours) | Complète l'USDA côté été — le seuil 30 °C rejoint directement le seuil de stress thermique du piment (chute de fleurs, stérilité du pollen) déjà documenté dans le domaine (Erickson & Markhart 2002, 32-33 °C) | Système américain, pas de carte équivalente officielle pour l'Europe ; contenu gouvernemental US, domaine public |
| **Sunset Climate Zones** ([sunset.com](https://sunset.com/garden/climate-zones/climate-zones-intro-us-map)) | Modèle multi-critères : latitude, altitude, influence océanique vs continentale, montagnes/vallées, humidité, vent, minimum hivernal, longueur de saison — pas seulement le froid hivernal | Le seul système qui combine explicitement tous les axes pertinents pour le piment (hiver ET été ET microclimat) ; modèle conceptuel utile même sans carte européenne équivalente | Propriétaire (© S Media International), zones définies uniquement pour l'ouest des États-Unis — inspiration seule, pas de données réutilisables |
| **RHS Hardiness Ratings H1a-H7** ([rhs.org.uk](https://www.rhs.org.uk/advice/rhs-hardiness-rating)) | Minimum absolu (pas une moyenne) : H1a > 15 °C (serre chauffée tropicale) à H7 < −20 °C ; H2 = 1-5 °C « tolère le froid mais pas le gel » (piment sous abri typique), H3 = −5 à 1 °C | Échelle pensée pour les plantes tendres/méditerranéennes, directement transposable au piment cultivé en climat britannique/océanique doux | © RHS, inspiration seule ; couvre le Royaume-Uni seulement |
| **Zones de rusticité du Canada (RNCan/AAFC)** ([Wikipedia « Hardiness zone »](https://en.wikipedia.org/wiki/Hardiness_zone), formule reprise d'Ouellet & Sherk ; fetch direct de `planthardiness.gc.ca` en échec — erreur de certificat TLS, deux tentatives) | Indice composite Y = −67,62 + 1,734X₁ + 0,1868X₂ + 69,77X₃ + 1,256X₄ + 0,006119X₅ + 22,37X₆ − 0,01832X₇ où X₁ = minimum moyen du mois le plus froid, X₂ = période sans gel, X₃ = pluie juin-nov., X₄ = maximum moyen du mois le plus chaud, X₅ = indice de rigueur hivernale (pluie janvier), X₆ = hauteur de neige max., X₇ = rafale de vent max. sur 30 ans ; indice 0-100 découpé en zones (40-44 = zone 4a, 45-49 = zone 4b…) | Le seul système de la liste qui **combine déjà hiver et été** dans un indice unique et publié avec formule ouverte — modèle transposable pour un score maison européen | Table de conversion index→zone reprise via Wikipedia (CC BY-SA), pas vérifiée sur la page NRCan elle-même (échec de fetch) ; carte 2025 (McKenney et al., CC BY 4.0, Licence du gouvernement ouvert) déjà citée dans `cultiver-en-climat-nordique-continental…/sources.md`, non re-détaillée ici |
| **Zones de rusticité européennes** ([Hardiness zones of Europe, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Hardiness_zones_of_Europe.jpg)) | Carte dérivée de Heinze & Schreiber 1984 (*Mitteilungen der Deutschen Dendrologischen Gesellschaft* 75) — même publication de base que la mise à jour Wulff & Bouillon 2024 déjà documentée dans `climate-data-notes.md` | Confirme qu'il n'existe pas de système paneuropéen officiel équivalent USDA, seulement des dérivés d'une unique carte de 1984 | Image CC BY-SA 3.0 Serbia (auteur Gmihail), mais **pas de couche SIG télécheargeable identifiée**, cohérent avec la conclusion déjà posée dans `climate-data-notes.md` : « inspiration seule, non embarquable » |
| **Classification de Trewartha** ([Wikipedia](https://en.wikipedia.org/wiki/Trewartha_climate_classification), CC BY-SA 4.0) | Redécoupe les latitudes moyennes par nombre de mois > 10 °C : C (subtropical) ≥ 8 mois, D (tempéré) 4-7 mois, E (boréal) 1-3 mois — reclasse Paris/Londres/Vancouver en « Do » (tempéré océanique) | Simplifie exactement l'axe qui nous intéresse (mois exploitables > 10 °C) — sert de validation croisée au découpage Köppen C/D utilisé dans la grille (§ 4) | Système académique peu utilisé en horticulture grand public, pas de carte commerciale ; inspiration seule |
| **Degrés-jours base 10 °C (GDD10)** ([Wikipedia « Growing degree-day »](https://en.wikipedia.org/wiki/Growing_degree-day), CC BY-SA 4.0 ; [dataset AAFC 30-year GDD base 10](https://open.canada.ca/data/en/dataset/86b4da86-dbc3-4978-9a0b-0cb76e5f5188), Licence du gouvernement ouvert – Canada) | GDD = (Tmax+Tmin)/2 − 10, cumulé jour par jour, valeurs négatives ramenées à zéro ; grille 10×10 km sur tout le Canada, normale 1961-1990 pour le jeu ouvert testé | Directement exploitable pour dimensionner l'axe été de la grille (§ 4) ; le Canada fournit déjà ce calcul en produit ouvert (pas de calcul à refaire) | Pas d'équivalent paneuropéen ouvert identifié à ce jour (cf. `climate-data-notes.md` : ERA5-Land/AgERA5 à agréger soi-même pour l'Europe) |
| **Longueur de saison de végétation / période sans gel** ([Britannica, échec de fetch — 403 — repris via le résumé de recherche Met Office](https://www.carbonbrief.org/englands-growing-season-now-almost-a-month-longer-says-met-office) ; définition AAFC via [open.canada.ca](https://open.canada.ca/data/en/dataset/482a7d6d-e494-45c1-a38d-9d8a07946938)) | Saison de végétation = suite de ≥ 5 jours consécutifs à moyenne journalière ≥ 5 °C jusqu'à ≥ 5 jours consécutifs < 5 °C (seuil UK/Europe le plus courant) ; « période sans gel » AAFC = du lendemain de la dernière gelée de printemps (0 °C) à la veille de la première gelée d'automne (0 °C), grille 10×10 km | Deux définitions différentes et à ne pas confondre : la « saison de croissance générique » (seuil 5 °C) sert pour les cultures rustiques, la « période sans gel » (seuil 0 °C) est celle pertinente pour le piment, sensible au gel | Britannica non accessible (403) — information reprise d'une source secondaire concordante (Carbon Brief relayant le Met Office), à reconfirmer par un fetch direct ultérieur si citation ferme nécessaire |
| **Indice héliothermique de Huglin** ([Wikipedia](https://en.wikipedia.org/wiki/Huglin_index), CC BY-SA 4.0) | H = K × Σ[(Tmoy + Tmax)/2 − 10] du 1er avril au 30 septembre (hémisphère nord), K = coefficient de latitude (1,02 à 40°, 1,06 à 50°) — conçu pour la vigne, base 10 °C | Formule directement transposable au piment (même base 10 °C que le GDD générique) ; le coefficient de latitude corrige un biais que le GDD simple n'a pas (jours plus longs en été au nord) | Aucun seuil publié spécifique au piment (les seuils 1500-2200 cités sont pour des cépages) — à utiliser comme méthode de calcul, pas comme grille de seuils prête à l'emploi |

## 3. Besoins du piment à mettre en face

| Indicateur | Valeur | Source |
| --- | --- | --- |
| GDD10 (base 52 °F/11 °C) à la nouaison, poivron doux transplanté | 575-739 DD | [OSU Extension EM 9305](https://extension.oregonstate.edu/catalog/em-9305-vegetable-degree-day-models-introduction-farmers-gardeners), Willamette Valley 2013-2015, © OSU, inspiration seule |
| GDD10 à la première récolte au stade vert | 1 212-1 447 DD | idem OSU EM 9305 |
| GDD10 à la première récolte mûre | 1 682-1 998 DD | idem OSU EM 9305 |
| GDD requis piment fort (branchement/floraison/nouaison) | 940-1 103 DD (1er branchement), 997-1 182 DD (1ère floraison), 1 289-1 526 DD (1ère nouaison) | étude ResearchGate *Development of Prediction Growth and Yield Models by Growing Degree Days in Hot Pepper* — titre confirmé par recherche, résumé non relu intégralement, **inspiration seule à recouper avant citation ferme** |
| Température de croissance | 18-27 °C | INRAE ePhytia, déjà cité dans `sources/guide/07-temperature-humidite-et-climat/sources.md` |
| Nuit minimale pour la nouaison | < 15,5 °C (60 °F) la nuit → chute de fleurs, très peu de nouaison ; nuit idéale ≈ 15 °C | [Ontario.ca — Effect of extreme temperatures on tomato and pepper crops](https://www.ontario.ca/page/effect-extreme-temperatures-tomato-and-pepper-crop), Licence du gouvernement ouvert – Ontario, réutilisable ; convergent avec INRAE ePhytia déjà cité (floraison retardée si nuits > 25 °C, idéal 15 °C) |
| Seuil de dégâts par temps frais (0-10 °C) | Feuilles plissées, croissance ralentie en exposition prolongée | Ontario.ca, idem |
| Seuil de dégâts au froid plus marqué | < 8 °C prolongé → dégâts sur fruits ; 7-10 °C pendant le développement floral → fruits déformés/petits | Ontario.ca, idem |
| Seuil de gel | 0 à −1 °C → dégâts sur fruit | Ontario.ca, idem |
| Seuil de stress thermique (jour) | > 32 °C → stérilité du pollen, chute de fleurs | Ontario.ca, idem ; convergent avec Erickson & Markhart 2002 déjà cité (32-33 °C) |
| Seuil de stress thermique (nuit) | > 24 °C (75 °F) → mauvaise nouaison | Ontario.ca, idem |
| Durée de saison par classe de précocité (readme domaine, cohérent avec les chiffres semenciers déjà cités : Ace 50-70 j, Early Jalapeño 60-80 j) | précoce 60-70 j, mi-saison 75-85 j, tardive 90-120 j après transplantation | Formulation de la mission, recoupée par `sources.md` du domaine (Cornell, Johnny's, OSA) déjà cité |
| Impact chiffré d'une nuit fraîche océanique (17,3/14,7 °C jour/nuit vs 21,1/18,7 °C) | −41 % de croissance relative (accessions sauvages/cultivées), −46 % (cultivars commerciaux de poivron doux) | de Swart 2007, thèse Wageningen, déjà cité dans `cultiver-en-climat-oceanique-doux…/sources.md` — non recité en détail ici |

## 4. Grille à deux axes proposée

**Axe hiver** (jours de gel / possibilité de laisser le piment dehors) :

| Case | Seuil proposé | Ce que ça impose |
| --- | --- | --- |
| **Dehors toute l'année (théorique)** | Mois le plus froid > 5 °C en moyenne et < 5 jours de gel/an | N'existe dans aucune des six zones du guide de façon fiable — au mieux quelques microclimats côtiers Csa très abrités (sud Espagne littoral, hors du périmètre France/Bénélux/Québec) ; à traiter comme cas limite documenté, pas comme case par défaut |
| **Rentrer (hivernage en pot) ou traiter en annuelle** | Mois le plus froid entre 0 °C et −5 °C environ (groupe C Köppen), gel présent mais période sans gel ≥ 150 jours | Couvre Csa, Csb, Cfa, Cfb, BSk — la case par défaut de la plupart de l'Europe de l'Ouest et du Québec littoral |
| **Rentrer obligatoire, saison très courte** | Mois le plus froid < 0 °C (groupe D Köppen) et/ou période sans gel < 140 jours | Couvre Dfa, Dfb, Dfc, Dsb, Cfc, ET — Allemagne/Pologne/Autriche continentales, Scandinavie, Québec/Ontario intérieurs, montagne, subarctique |

**Axe été** (chaleur disponible pour mûrir les fruits, mesurée en GDD10 cumulés sur la saison sans
gel, méthode Huglin/GDD § 2 et repères OSU § 3) :

| Case | Seuil GDD10 proposé | Correspondance Köppen (critère nombre de mois > 10 °C / > 22 °C) | Variétés possibles |
| --- | --- | --- | --- |
| **Chaleur suffisante pour toute variété** | ≥ 1 900-2 000 GDD10 sur la saison | ≥ 1 mois > 22 °C, ≥ 4 mois > 10 °C → Csa, Cfa, Dfa | Toute précocité, y compris tardives 90-120 j |
| **Précoces et mi-saison** | ≈ 1 200-1 900 GDD10 | Tous les mois < 22 °C, ≥ 4 mois > 10 °C → Csb, Cfb, Dfb | Précoces (60-70 j) et mi-saison (75-85 j) fiables ; tardives risquées |
| **Précoces seulement** | ≈ 700-1 200 GDD10 | 1 à 3 mois > 10 °C → Csc, Cfc, Dfc, Dsb | Seules les précoces (60-70 j) ; nouaison compromise par nuits < 15 °C (§ 3) |
| **Abri obligatoire** | < 700 GDD10 ou aucun mois > 10 °C | ET, ou Dfc en fin de plage la plus froide | Aucune culture extérieure fiable sur tout le cycle ; pot rentré, serre ou intérieur pour la totalité de la saison |

### Correspondance croisée et où affiner ou fusionner les six zones du guide

- **Méditerranéen nord (Csa)** correspond bien à la case hiver « rentrer ou annuelle » × été
  « chaleur suffisante » — cohérent avec la description actuelle (180-220 j sans gel, étés
  > 30 °C). Mais la zone mélange implicitement Csa et Csb (nord Portugal, façades atlantiques
  ibériques) : Csb tombe dans la case été « précoces et mi-saison », pas « chaleur suffisante » —
  **à noter dans la page**, pas nécessairement à scinder en zone séparée.
- **Océanique doux (Cfb)** — la définition Köppen (aucun mois > 22 °C) et le chiffre de Swart
  2007 (−41 à −46 % de croissance à 17/15 °C) placent cette zone plus près de la case été
  « précoces seulement » que « précoces et mi-saison » pour ses secteurs les plus frais (Irlande,
  ouest Écosse, nord Bretagne) — la description actuelle du guide (« nuits 12-15 °C ») est déjà
  correcte, mais la grille suggère de préciser que le haut de gamme de la zone (Bordeaux, Pays
  basque intérieur, souvent en transition Cfb/Csb) tolère mi-saison alors que son extrémité nord
  ne tolère que précoces — **gradient interne à documenter, pas une nouvelle zone**.
- **Tempéré continental (Île-de-France, Alsace, Allemagne, Suisse, Autriche)** — c'est le point le
  plus net à corriger : **l'Île-de-France est climatiquement Cfb (océanique), pas Dfb
  (continental)** — Paris n'a pas de mois sous 0 °C en moyenne. La zone actuelle regroupe donc
  deux sous-types Köppen différents (Cfb pour le bassin parisien, Dfb pour l'Allemagne
  intérieure/l'Autriche/la Suisse hors zones alpines) qui tombent dans des cases hiver
  différentes de la grille (« rentrer ou annuelle » vs « rentrer obligatoire »). **À signaler
  explicitement dans la page**, même sans forcément diviser la zone en deux pages.
- **Moyenne montagne (Massif central, Vosges, Jura, Préalpes)** — le Köppen de base résolution
  1 km ne capture pas bien l'effet d'altitude à l'intérieur d'une même zone climatique de plaine ;
  c'est cohérent avec le choix déjà fait dans le plan du guide de dériver la zone « depuis sa
  position **et son altitude** » plutôt que par sous-type Köppen seul — **rien à changer dans le
  principe**, mais confirmer qu'aucun système de la liste (USDA, RHS, RNCan, Trewartha) ne gère
  nativement l'altitude non plus : seul un ajustement empirique (gradient thermique ~0,6 °C/100 m)
  ou une source de grille fine (AAFC 10×10 km, DWD grille) le permet.
- **Nordique continental (Scandinavie du sud, Baltique, Québec, Ontario)** — cette zone mélange
  du Dfb (sud de la Scandinavie, Baltique, sud du Québec) et du Dfa (sud de l'Ontario, notamment
  autour de Windsor/Toronto, été plus chaud avec au moins un mois > 22 °C) : le Dfa tomberait dans
  la case été « chaleur suffisante », pas « précoces et mi-saison » comme le reste de la zone — le
  readme actuel dit déjà « croissance estivale rapide », cohérent avec Dfa localement, mais la
  grille suggère de **nuancer par sous-région (Ontario sud vs Scandinavie/Québec)** plutôt que de
  présenter une chaleur estivale uniforme sur toute la zone.
- **Subarctique (nord Finlande/Norvège, Alaska)** — correspond à Dfc (case été « précoces
  seulement », hiver « rentrer obligatoire ») avec une frange ET en zone la plus arctique (case
  été « abri obligatoire »). La description actuelle (« dehors seulement en pot par beau temps »)
  est cohérente avec Dfc mais **sous-entend une possibilité extérieure qui n'existe plus du tout
  en ET** — utile de distinguer, au moins en une phrase, la frange Dfc (pot dehors l'été
  possible) de la frange ET (aucune culture extérieure fiable, déjà en case « abri obligatoire »).
- **BSk (climat semi-aride froid, intérieur espagnol)** n'a pas de case dans le guide actuel — il
  tombe dans « rentrer ou annuelle » × plutôt « chaleur suffisante », mais sa contrainte
  dominante est l'**eau**, pas la température : hors du champ des deux axes thermiques de cette
  grille. À signaler comme angle mort si une zone ibérique intérieure devait un jour être ajoutée,
  mais ne justifie pas une septième zone à ce stade (couverture géographique marginale pour le
  public Europe/Canada de Capi).
