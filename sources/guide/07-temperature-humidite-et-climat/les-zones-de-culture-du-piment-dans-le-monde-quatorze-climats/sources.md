# Sources — Les zones de culture du piment en Europe et au Canada : six climats

Recherche sur les sous-types de Köppen-Geiger, les autres systèmes de zonage horticole et les
besoins thermiques du piment, pour affiner la typologie en six zones du guide (§ 2.7 de
`docs/content/guide-plan.md`). Synthèse complète, tableaux et grille à deux axes dans
[docs/content/climate-typology-notes.md](../../../../docs/content/climate-typology-notes.md).
Ne recite pas les sources déjà listées dans `sources/guide/07-temperature-humidite-et-climat/sources.md`
(NMSU H240/H249, INRAE ePhytia, de Swart 2007, Erickson & Markhart 2002, FAO EcoCrop rocoto,
McKenney et al. 2025) — reprises par référence uniquement. Budget utilisé : 23 WebSearch,
21 WebFetch (2026-09-18).

## Guides et articles

- [Köppen climate classification](https://en.wikipedia.org/wiki/K%C3%B6ppen_climate_classification) — Wikipedia, anglais, encyclopédie ★★★
  · Droits : **réutilisable** (CC BY-SA 4.0, attribution « Wikipedia »)
  · Pages : « Les zones de culture du piment en Europe et au Canada : six climats »
  · Ce qu'on y prend : seuils exacts de température (mois le plus froid, mois le plus chaud, nombre de mois > 10 °C) et de précipitation pour Csa, Csb, Csc, Cfa, Cfb, Cfc, Dfa, Dfb, Dfc, Dsb, Dwb ; extension géographique en Europe/Canada/nord des États-Unis pour chaque sous-type.

- [Semi-arid climate](https://en.wikipedia.org/wiki/Semi-arid_climate) — Wikipedia, anglais, encyclopédie ★★★
  · Droits : **réutilisable** (CC BY-SA 4.0)
  · Pages : « Les zones de culture du piment en Europe et au Canada : six climats »
  · Ce qu'on y prend : définition exacte du seuil BSk (température annuelle moyenne < 18 °C, précipitations entre 50 et 100 % d'un seuil calculé), distribution en Espagne intérieure, Ukraine, Grèce, Roumanie, Italie, Portugal, Macédoine du Nord.

- [Present and future Köppen-Geiger climate classification maps at 1-km resolution](https://www.nature.com/articles/sdata2018214) — Beck, Zimmermann, McVicar et al. 2018, *Scientific Data* 5, anglais, étude ★★★
  · Droits : **réutilisable** (CC BY 4.0) — licence reprise de la vérification déjà faite dans `docs/content/climate-data-notes.md` (fetch de cette passe bloqué par une redirection d'authentification Nature/idp.nature.com, non re-tenté)
  · Pages : « Les zones de culture du piment en Europe et au Canada : six climats »
  · Ce qu'on y prend : carte de référence mondiale des sous-types Köppen à 1 km, 1980-2016.

- [Updated world map of the Köppen-Geiger climate classification](https://hess.copernicus.org/articles/11/1633/2007/) — Peel, Finlayson & McMahon 2007, *Hydrology and Earth System Sciences* 11, anglais, étude ★★★
  · Droits : © Auteurs 2007, **CC BY-NC-SA 2.5 — inspiration seule** (clause non commerciale confirmée par lecture directe de la mention de licence sur la page ; incompatible avec une app payante)
  · Pages : « Les zones de culture du piment en Europe et au Canada : six climats »
  · Ce qu'on y prend : méthode de la carte Köppen historique de référence (interpolation spline 0,1°×0,1° sur stations), utile comme repère académique mais non exploitable pour des données embarquées.

- [Hardiness zone](https://en.wikipedia.org/wiki/Hardiness_zone) — Wikipedia, anglais, encyclopédie ★★★
  · Droits : **réutilisable** (CC BY-SA)
  · Pages : « Les zones de culture du piment en Europe et au Canada : six climats »
  · Ce qu'on y prend : historique et méthodologie USDA (13 zones, révisions 1960/1965/1990/2012), formule complète de l'indice composite canadien (Ouellet & Sherk, 7 variables, table de conversion indice→zone), confirmation qu'aucun système européen unifié n'existe (RHS britannique seul, cartes nationales disparates). Utilisée en remplacement du fetch direct de `planthardiness.gc.ca` (échec, voir plus bas).

- [Trewartha climate classification](https://en.wikipedia.org/wiki/Trewartha_climate_classification) — Wikipedia, anglais, encyclopédie ★★★
  · Droits : **réutilisable** (CC BY-SA 4.0)
  · Pages : « Les zones de culture du piment en Europe et au Canada : six climats »
  · Ce qu'on y prend : critère de reclassement par nombre de mois > 10 °C (C ≥ 8 mois, D 4-7 mois, E 1-3 mois) ; reclasse Paris/Londres/Vancouver en « Do » (tempéré océanique) — validation croisée utile pour l'axe été de la grille.

- [Growing degree-day](https://en.wikipedia.org/wiki/Growing_degree-day) — Wikipedia, anglais, encyclopédie ★★★
  · Droits : **réutilisable** (CC BY-SA 4.0)
  · Pages : « Les zones de culture du piment en Europe et au Canada : six climats »
  · Ce qu'on y prend : formule GDD = (Tmax+Tmin)/2 − Tbase, base 10 °C usuelle pour cultures de saison chaude, exemples de GDD à maturité (maïs, blé) pour calibrer l'ordre de grandeur des seuils proposés pour le piment.

- [Huglin index](https://en.wikipedia.org/wiki/Huglin_index) — Wikipedia, anglais, encyclopédie ★★★
  · Droits : **réutilisable** (CC BY-SA 4.0)
  · Pages : « Les zones de culture du piment en Europe et au Canada : six climats »
  · Ce qu'on y prend : formule complète H = K·Σ[(Tmoy+Tmax)/2 − 10] du 1er avril au 30 septembre, coefficient de latitude K (1,02 à 40°, 1,06 à 50°) ; méthode transposable au piment (même base 10 °C), seuils publiés (1500-2200) spécifiques à la vigne donc non réutilisables tels quels.

- [RHS hardiness rating](https://www.rhs.org.uk/advice/rhs-hardiness-rating) — Royal Horticultural Society, anglais, fiche conseil ★★★
  · Droits : **inspiration seule** (© The Royal Horticultural Society 2026)
  · Pages : « Les zones de culture du piment en Europe et au Canada : six climats »
  · Ce qu'on y prend : échelle complète H1a (> 15 °C, serre chauffée tropicale) à H7 (< −20 °C) avec température absolue minimale (pas une moyenne) et description d'usage pour chaque palier ; H2/H3 correspondent au profil du piment cultivé sous abri en climat britannique.

- [2023 USDA Plant Hardiness Zone Map](https://planthardiness.ars.usda.gov/) — USDA Agricultural Research Service, anglais, carte officielle ★★★
  · Droits : carte en **domaine public** ; données SIG propriété OSU/PRISM réutilisables avec logos USDA-ARS + OSU affichés (licence déjà détaillée dans `docs/content/climate-data-notes.md`, non re-détaillée ici)
  · Pages : « Les zones de culture du piment en Europe et au Canada : six climats »
  · Ce qu'on y prend : définition officielle (moyenne annuelle des minimums hivernaux extrêmes, zones 10 °F/sous-zones 5 °F, 13 zones de 0 à 13) ; méthode confirmée par fetch direct, page ne détaille pas explicitement les conditions de licence des données (renvoi à phzminfo@usda.gov).

- [Heat Zones, Plant Health, and the AHS Heat Zone Map](https://www.usbg.gov/blog/heat-zones-plant-health-and-ahs-heat-zone-map) — United States Botanic Garden, anglais, article institutionnel ★★★
  · Droits : **réutilisable** (contenu d'une institution du gouvernement fédéral américain, domaine public)
  · Pages : « Les zones de culture du piment en Europe et au Canada : six climats »
  · Ce qu'on y prend : 12 zones AHS Heat Zone (zone 1 : 0 jour > 86 °F/30 °C, zone 12 : ≥ 210 jours), créé en 1997 par H. Marc Cathey, complémentaire de l'USDA côté été ; le seuil 30 °C rejoint le seuil de stérilité du pollen déjà documenté pour le piment.

- [American Horticultural Society Plant Heat-Zone Map (PDF)](https://www.usbg.gov/sites/default/files/2024-06/AHS-heat-zone-map.pdf) — United States Botanic Garden / American Horticultural Society, anglais, carte officielle ★★
  · Droits : **réutilisable** (institution gouvernementale US, domaine public)
  · Pages : « Les zones de culture du piment en Europe et au Canada : six climats »
  · Ce qu'on y prend : carte des 12 zones — fetch effectué mais contenu retourné en binaire PDF non décodé par l'outil, chiffres de zones repris via `usbg.gov/blog` (entrée précédente) plutôt que directement de ce PDF ; fichier non enregistré (contenu illisible).
  · Fichier : non enregistré (échec de décodage, PDF brut non exploitable par l'outil de lecture).

- [Sunset Climate Zones – Sunset Magazine](https://sunset.com/garden/climate-zones/climate-zones-intro-us-map) — Sunset Magazine, anglais, système de zonage commercial ★★
  · Droits : **inspiration seule** (© 2026 S Media International Corporation, marque déposée)
  · Pages : « Les zones de culture du piment en Europe et au Canada : six climats »
  · Ce qu'on y prend : liste des critères du modèle multi-facteurs (latitude, altitude, influence océanique/continentale, montagnes/vallées, humidité, vent, minimum hivernal, longueur de saison) — le seul système qui combine explicitement hiver et été, utile comme modèle conceptuel même sans carte européenne ni données réutilisables.

- [Vegetable degree-day models: An introduction for farmers and gardeners (EM 9305)](https://extension.oregonstate.edu/catalog/em-9305-vegetable-degree-day-models-introduction-farmers-gardeners) — Oregon State University Extension Service, anglais, fiche technique universitaire ★★★
  · Droits : **inspiration seule** (© 1995-2026 Oregon State University ; chiffres factuels citables)
  · Pages : « Les zones de culture du piment en Europe et au Canada : six climats »
  · Ce qu'on y prend : modèle degrés-jours du poivron doux transplanté — seuil bas 52 °F/11 °C, seuil haut 100 °F/38 °C, méthode sinusoïdale simple ; GDD à la nouaison (575-739), à la première récolte verte (1212-1447), à la première récolte mûre (1682-1998), données Willamette Valley 2013-2015.

- [Pepper — Home & Garden Information Center](https://hgic.clemson.edu/factsheet/pepper/) — Clemson University Cooperative Extension, anglais, fiche technique universitaire ★★
  · Droits : **inspiration seule** (© 2026 Clemson University Cooperative Extension)
  · Pages : « Les zones de culture du piment en Europe et au Canada : six climats »
  · Ce qu'on y prend : plage optimale 70-85 °F jour / 60-70 °F nuit, 70-85 jours de la transplantation à maturité (100-120 jours depuis le semis) — confirme l'ordre de grandeur déjà utilisé ailleurs dans le domaine, pas de nouvelle donnée chiffrée par variété.

- [Effect of extreme temperatures on tomato and pepper crops](https://www.ontario.ca/page/effect-extreme-temperatures-tomato-and-pepper-crop) — Gouvernement de l'Ontario (OMAFRA), anglais, fiche technique institutionnelle ★★★
  · Droits : **réutilisable** (Licence du gouvernement ouvert – Ontario)
  · Pages : « Les zones de culture du piment en Europe et au Canada : six climats »
  · Ce qu'on y prend : seuils chiffrés complets — 0-10 °C prolongé = feuillage plissé/croissance ralentie ; < 8 °C prolongé = dégâts sur fruit ; 7-10 °C pendant le développement floral = fruits déformés/petits ; 0 à −1 °C = dégâts de gel sur fruit ; > 32 °C le jour = stérilité du pollen/chute de fleurs ; > 24 °C la nuit = mauvaise nouaison ; nuit < 15,5 °C = très peu de nouaison ; optimum floraison/fructification autour de 16 °C jour et nuit < 15,5 °C. Source la plus complète et la plus fiable trouvée sur les seuils de dégâts thermiques du piment.

- [30-year Average Growing Degree Days (GDDs), Base 10](https://open.canada.ca/data/en/dataset/86b4da86-dbc3-4978-9a0b-0cb76e5f5188) — Agriculture et Agroalimentaire Canada, anglais/français, jeu de données ouvert ★★★
  · Droits : **réutilisable** (Licence du gouvernement ouvert – Canada)
  · Pages : « Les zones de culture du piment en Europe et au Canada : six climats »
  · Ce qu'on y prend : confirmation du calcul GDD base 10 °C déjà en produit fini sur grille 10×10 km, période 1961-2010 pour le jeu vérifié — recoupe l'entrée déjà présente dans `docs/content/climate-data-notes.md` sans la dupliquer en détail.

- [England's growing season now almost a month longer, says Met Office](https://www.carbonbrief.org/englands-growing-season-now-almost-a-month-longer-says-met-office) — Carbon Brief, relayant le Met Office (Royaume-Uni), anglais, article de vulgarisation ★★
  · Droits : **inspiration seule** (© Carbon Brief)
  · Pages : « Les zones de culture du piment en Europe et au Canada : six climats »
  · Ce qu'on y prend : définition Met Office de la saison de végétation (suite de ≥ 5 jours consécutifs à moyenne journalière ≥ 5 °C, jusqu'à ≥ 5 jours consécutifs < 5 °C) — utilisée en remplacement du fetch direct de la page Britannica « Growing season » (échec, 403, non contourné).

- [30-year Average Frost Free Period (0 °C)](https://open.canada.ca/data/en/dataset/482a7d6d-e494-45c1-a38d-9d8a07946938) — Agriculture et Agroalimentaire Canada, anglais/français, jeu de données ouvert ★★★
  · Droits : **réutilisable** (Licence du gouvernement ouvert – Canada)
  · Pages : « Les zones de culture du piment en Europe et au Canada : six climats »
  · Ce qu'on y prend : définition officielle de la « période sans gel » (du lendemain de la dernière gelée de printemps 0 °C à la veille de la première gelée d'automne 0 °C), à distinguer de la saison de végétation générique à seuil 5 °C (entrée précédente).

## Images

- [Hardiness zones of Europe](https://commons.wikimedia.org/wiki/File:Hardiness_zones_of_Europe.jpg) — Gmihail (Wikipédia serbe) · **Licence : CC BY-SA 3.0 Serbia** (réutilisable avec attribution et partage à l'identique)
  · Pages : « Les zones de culture du piment en Europe et au Canada : six climats »
  · Usage : référence pour comprendre l'état de l'art des cartes de rusticité européennes ; carte dérivée de Heinze & Schreiber 1984, même publication de base que la mise à jour Wulff & Bouillon 2024 déjà documentée dans `docs/content/climate-data-notes.md` (inspiration seule, pas de couche SIG téléchargeable identifiée pour l'une ou l'autre version) — pas d'usage direct prévu dans une page du guide (illustration de recherche, pas un asset de contenu).

## Non retenu / échecs de fetch

- `planthardiness.gc.ca/?m=15` et `?lang=en&m=15` (Ressources naturelles Canada) — **échec** : « unable to verify the first certificate » (erreur TLS) sur les deux tentatives d'URL. Formule et méthodologie reprises via la page Wikipedia « Hardiness zone » (entrée ci-dessus), elle-même ouverte et lue.
- `https://www.britannica.com/topic/growing-season` — **échec** : HTTP 403. Définition de la saison de végétation reprise via Carbon Brief/Met Office (entrée ci-dessus).
- `https://www.nature.com/articles/sdata2018214` (Beck et al. 2018) — **échec** : redirection vers une page d'authentification Nature (`idp.nature.com`), non poursuivie. Licence et méthodologie reprises de la vérification déjà effectuée dans une passe antérieure, documentée dans `docs/content/climate-data-notes.md`.
- Recherche ResearchGate *Development of Prediction Growth and Yield Models by Growing Degree Days in Hot Pepper* — titre et chiffres de GDD par stade (branchement/floraison/nouaison) trouvés par WebSearch uniquement, page non ouverte par WebFetch (paywall ResearchGate probable) — **chiffres cités dans `docs/content/climate-typology-notes.md` comme « inspiration seule, à recouper avant citation ferme »**, pas comme source vérifiée au niveau habituel du dépôt.


## Recherche ciblée saison courte — angle 5, compléments (2026-09-19)

- [Demers & Gosselin 2002 — optimal photoperiod for greenhouse tomato and sweet pepper](https://doi.org/10.17660/actahortic.2002.580.9) — *Acta Horticulturae* 580:83-88, résumé lu sur ishs.org ; [Demers, Dorais, Wien & Gosselin 1998](https://doi.org/10.21273/jashs.123.2.202) — *JASHS* 123:202, via la revue Wubs 2009 ; inspiration seule
  · Ce qu'on y prend : **photopériode optimale du poivron 20 h** ; 16-24 h donnent plus de fruits que le jour naturel québécois ; seule la lumière continue (24 h) fait avorter davantage et accumuler l'amidon. Le modificateur « jours longs (> 55° N) » de la typologie est donc un **atout** (17-19 h en Scandinavie, dans l'optimum), et « floraison perturbée par la lumière continue » ne vaut qu'au nord du cercle polaire.
- [EM 9305](https://extension.oregonstate.edu/catalog/em-9305-vegetable-degree-day-models-introduction-farmers-gardeners) — relu le 2026-09-19 : modèle en °F-jours, converti en 930-1 110 °C·jour (base 11 °C) de la plantation à la première récolte mûre — voir `docs/content/short-season-notes.md`.
