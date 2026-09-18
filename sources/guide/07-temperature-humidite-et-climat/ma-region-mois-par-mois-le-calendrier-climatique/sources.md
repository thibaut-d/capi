# Sources — Ma région mois par mois : le calendrier climatique

## Guides et articles

- [Infoclimat](https://www.infoclimat.fr/) — Infoclimat (association française loi 1901), français, portail météo/archives
  · Droits : **inspiration seule** (conditions de réutilisation des données non détaillées sur la page d'accueil)
  · Ce qu'on y prend : archives climatologiques françaises depuis 1881 et normales par station (1981–2010), base possible pour construire un calendrier régional de gelées.

- [Les gelées tardives et les Saints de glace](https://www.meteo-centre.fr/les-gelees-tardives-et-les-saints-de-glace/) — Météo Centre, français, article météo régional
  · Droits : **inspiration seule** (© site)
  · Ce qu'on y prend : repères historiques régionaux (ex. Romorantin) illustrant la variabilité du dernier gel d'une année sur l'autre.

## Recherche ciblée — données ouvertes exploitables par l'app (2026-09-18)

Objectif de cette passe : trouver ce que l'app peut réellement **embarquer** (données ouvertes,
licence claire) plutôt que « s'inspirer de ». Résultat net : une seule source est directement
réutilisable en base, les autres sont soit d'inspiration, soit accessibles mais non redistribuables.

- [data.gouv.fr — Données climatologiques de base, quotidiennes (Météo-France)](https://www.data.gouv.fr/datasets/donnees-climatologiques-de-base-quotidiennes) — Météo-France, français, jeu de données ★★★
  · Droits : **réutilisable — Licence Ouverte / Open Licence version 2.0 (Etalab)**, réutilisation commerciale permise
  · Ce qu'on y prend : **c'est la source à embarquer.** CSV par département, toutes les stations métropole + outre-mer, mis à jour quotidiennement (2 dernières années) et mensuellement pour l'historique ; contient Tn/Tx quotidiens par station — permet de calculer soi-même dates de gel, sommes de degrés-jours, dernière/première gelée par région à la granularité de la station. Voir aussi le jeu jumeau [normales mensuelles](https://www.data.gouv.fr/datasets/donnees-climatologiques-de-base-mensuelles).
- [Données Publiques de Météo-France — Fiches climatologiques 1991-2020 (FICHECLIM)](https://donneespubliques.meteofrance.fr/FichesClim/FICHECLIM_63113001.pdf) — Météo-France, français, PDF par station ★★
  · Droits : **inspiration seule — réutilisation explicitement interdite** (mention imprimée sur chaque fiche : « La vente, redistribution ou rediffusion des informations reçues en l'état ou sous forme de produits dérivés est strictement interdite sans l'accord de METEO-FRANCE »). Fiche librement téléchargeable (accès libre) mais **pas de licence ouverte** : ne pas extraire les chiffres dans le contenu Capi sans reformulation/attribution, préférer le jeu de données Etalab ci-dessus pour les mêmes chiffres.
  · Fichiers : `ficheclim-clermont-ferrand-1991-2020.pdf` et `ficheclim-aurillac-1991-2020.pdf` (dans ce dossier, hors git) — voir section Auvergne ci-dessous pour les chiffres.
- [Infoclimat — Open Data](https://www.infoclimat.fr/opendata/) — Infoclimat (association loi 1901), français, API ★★
  · Droits : **mixte** — stations officielles (RESO40/OMM) et réseau StatIC sous **licence Etalab** selon le jeu [data.gouv.fr correspondant](https://www.data.gouv.fr/datasets/stations-en-open-data-du-reseau-meteorologique-infoclimat-static-et-meteo-france-synop), mais « certaines données météorologiques ne sont pas disponibles pour les réutilisations à but commercial » ; accès par clé API, requêtes limitées à 7 jours consécutifs sauf pour sa propre station.
  · Ce qu'on y prend : alternative à Météo-France pour des séries longues (archives depuis 1881 par station), mais plus contraignant à interroger que le CSV data.gouv.fr en accès direct.
- [DataClimat.fr](https://cartonumerique.blogspot.com/2026/05/infoclimatfr-et-dataclimatfr-deux-sites.html) (portail cité via cet article qui le décrit, le site lui-même `dataclimat.fr` n'a pas répondu directement) — Infoclimat × Data for Good, français, portail citoyen ★
  · Droits : **inspiration seule** (indicateurs « exportables en png/csv/html », données Météo-France en amont mais pas de mention de licence propre)
  · Ce qu'on y prend : indicateur thermique national (30 stations), écart à la normale 1991-2020, records — utile pour une page pédagogique « le climat change », pas pour des données brutes par station.
- [DRIAS — Les futurs du climat](https://www.drias-climat.fr/) — Météo-France + IPSL/CERFACS/CNRM, français, portail de projections climatiques ★★
  · Droits : **inspiration seule** (page d'accueil ne détaille pas la licence ; export netCDF/CSV existe dans l'espace « Données et produits », non vérifié ici)
  · Ce qu'on y prend : projections futures (nombre de jours de gel, vagues de chaleur) par scénario — utile pour une future page « et dans 20 ans ? », pas pour le calendrier actuel.
- [AgroClim — Données climatiques (INRAE)](https://agroclim.inrae.fr/services-et-outils/donnees-climatiques) — INRAE, français, portail institutionnel ★★
  · Droits : **inspiration seule** (accès sur demande pour les données Météo-France relayées ; pas de licence ouverte affichée sur cette page)
  · Ce qu'on y prend : confirme l'existence de données maillées SAFRAN (8 km, quotidien) et de projections DRIAS accessibles via INRAE — piste institutionnelle si data.gouv.fr ne suffit pas, mais pas un accès direct simple.
- [PlantMaps — France Interactive Plant Hardiness Zone Map](https://www.plantmaps.com/interactive-france-plant-hardiness-zone-map-celsius.php) — site anglophone, carte interactive
  · Droits : **non vérifié** — page inaccessible (403 Forbidden à chaque tentative), à retenter plus tard ; ne pas citer de chiffre avant relecture réussie.
  · Ce qu'on y prend rien pour l'instant : pas de carte USDA officielle pour l'Europe trouvée ; Météo-France ne publie pas de carte de rusticité équivalente USDA, seulement des normales par station.

### Conclusion pratique pour l'app

**Une seule donnée est embarquable telle quelle dans le produit** : le CSV quotidien Météo-France sur
data.gouv.fr (Licence Ouverte Etalab 2.0), qui permet de calculer, station par station, les dates de
gel et une saison utile approximative. Les fiches FICHECLIM (PDF) et Infoclimat donnent les mêmes
ordres de grandeur en lecture directe (pratique pour rédiger un texte), mais ne doivent pas être
redistribuées ou re-servies telles quelles par l'app (droits Météo-France, Infoclimat à conditions).
Aucune carte de rusticité USDA officielle pour l'Europe/la France n'a été trouvée ; à défaut, la seule
option est de dériver un score maison à partir des Tn minimales par station (Licence Ouverte).

## Auvergne — chiffres 1991-2020 (Clermont-Ferrand, Aurillac, Le Puy)

Chiffres lus directement dans les fiches/pages ci-dessus (droits : voir chaque entrée ; les chiffres
eux-mêmes sont factuels et citables avec attribution Météo-France, seule la redistribution du
document est restreinte).

- **Clermont-Fd (63113001, 331 m)** — Tn/Tx moyennes 1991-2020 : janvier 0,6/8,0 °C, avril 5,3/16,6 °C,
  mai 9,1/20,5 °C, octobre 8,3/17,8 °C, novembre 3,9/12,0 °C ; **55,7 jours de gel (Tn ≤ 0 °C) par an**,
  dont 12,3 jours ≤ −5 °C et 1,7 jour ≤ −10 °C. Fiche : `ficheclim-clermont-ferrand-1991-2020.pdf`.
- **Aurillac (15014004, 632 m)** — Tn/Tx moyennes 1991-2020 : janvier −0,5/6,9 °C, avril 4,0/14,5 °C,
  mai 7,6/18,4 °C, octobre 6,9/16,2 °C ; **70,6 jours de gel par an** ; record de froid −24,5 °C
  (comme un rappel que la moyenne cache des extrêmes rares mais réels). Fiche : `ficheclim-aurillac-1991-2020.pdf`.
- **Le Puy-en-Velay** (source secondaire Météo Express, normales 1991-2020 non attribuées à un code
  station précis sur la page) — Tn/Tx moyennes : janvier −2,6/5,4 °C, avril 2,1/13,4 °C, mai 5,7/17,4 °C,
  octobre 5,0/15,0 °C ; **104,1 jours de gel par an**, altitude de l'agglomération 600-888 m — de loin la
  plus froide et la plus tardive des trois préfectures auvergnates, cohérent avec son altitude et sa
  position dans le bassin du Puy.

**Lecture pour le calendrier climatique** : les trois préfectures auvergnates n'ont pas le même
calendrier utile — Le Puy a presque deux fois plus de jours de gel que Clermont-Ferrand (104 vs 56) et
des T° moyennes d'avril-mai nettement plus basses ; une « région Auvergne » unique serait trompeuse,
le calendrier doit être au moins à la maille département/station, ce que confirme le choix de calcul
« par position de l'utilisateur » déjà prévu par la page.

## Données climatiques ouvertes par pays (2026-09-18)

Inventaire pour la dérivation `climateZone` + normales de
[docs/superpowers/specs/2026-09-17-setup-input-and-derivation-design.md § 3.5](../../../../docs/superpowers/specs/2026-09-17-setup-input-and-derivation-design.md).
Chaque URL a été ouverte avec WebFetch avant citation ; quand le fetch direct a échoué (403, PDF
scanné, page vide) c'est noté explicitement et la licence vient alors d'une page secondaire ouverte
elle aussi, jamais d'une URL devinée. Synthèse chiffrée et recommandation dans
[docs/content/climate-data-notes.md](../../../../docs/content/climate-data-notes.md).

### A. Cartes de zone mondiales (classification climatique)

- [Köppen-Geiger — Beck et al. 2018, 1 km](https://www.gloh2o.org/koppen/) — Beck, Zimmermann, McVicar, Vergopolan, Berg, Wood, *Scientific Data* 5:180214, article ★★★
  · Droits : **réutilisable — CC BY 4.0** (licence standard des articles *Scientific Data*/Nature ; page d'accueil gloh2o.org, le site des auteurs, confirme pour la mise à jour ; `nature.com/articles/sdata2018214` redirige vers une page de login et n'a pas pu être ouvert directement)
  · Granularité : grille mondiale 1 km et 0,083° (~9 km) · Format : GeoTIFF / netCDF · Taille : non confirmée par fetch direct (figshare renvoie 403 sur les deux pages de données essayées) · **Embarquable : oui** (recadrer sur Europe + Canada réduit fortement le poids)
- [Köppen-Geiger — Beck et al. 2023, mise à jour 1901–2099](https://www.gloh2o.org/koppen/) — mêmes auteurs + Fan, Brun, Zeng, *Scientific Data* 10:724, article ★★★
  · Droits : **réutilisable — CC BY 4.0**, confirmé sur la page des auteurs (« freely use, adapt, and share the maps for both commercial and non-commercial purposes »), attribution Beck et al. (2023) requise
  · Granularité : 1 km (résolution la plus fine 0,0083°), 4 périodes historiques 1901–2020 + 2 périodes futures (scénarios SSP) · Format : GeoTIFF + netCDF (classification, confiance, climatologies sous-jacentes) · Taille : ~125 Mo pour l'archive `koppen_geiger_tif.zip` (chiffre vu dans un résumé de recherche, **non confirmé par fetch direct** — figshare a renvoyé 403 sur `springernature.figshare.com` et sur l'item individuel) · **Embarquable : oui** — c'est la meilleure base pour `climateZone`, mise à jour la plus récente, licence la plus permissive
- [Global Aridity Index and PET v3 (CGIAR-CSI)](https://www.global-ai-pet.org/) — Zomer et al., *Scientific Data* 9:409, portail ★★
  · Droits : **réutilisable — CC BY 4.0**, confirmé sur la page (« CC_BY 4.0 License (give attribution) »)
  · Granularité : 30 arc-secondes (~1 km), 1970–2000 · Format : GeoTIFF (WGS84) · Taille : non vérifiée · **Embarquable : partiel** — complément possible (indice d'aridité), pas nécessaire pour les six zones du guide si Köppen-Geiger suffit
- [WorldClim 2.1](https://worldclim.org/data/worldclim21.html) (licence : [worldclim.org/about.html](https://worldclim.org/about.html)) — Fick & Hijmans, portail université de Californie Davis ★★
  · Droits : **non réutilisable commercialement** — licence propre (pas CC) : « freely available for academic use and other non-commercial use, redistribution or commercial use is not allowed without prior permission »
  · Granularité : 30 s (~1 km) à 10 min, période 1970–2000 · Format : GeoTIFF, zip par variable (12 mois) · Taille : non vérifiée · **Embarquable : non** (sans accord préalable de WorldClim)
- [CHELSA — climatologies 1981–2010](https://www.chelsa-climate.org/datasets/chelsa_climatologies) — WSL/université de Hambourg, portail ★★★
  · Droits : **réutilisable — CC0 1.0** (domaine public) pour ce jeu précis, confirmé sur la page dédiée ; attention, les autres jeux CHELSA (daily, monthly, bioclim) affichent des licences différentes (CC BY 4.0 pour certains) — vérifier page par page avant d'en réutiliser un autre
  · Granularité : ~1 km, période de référence 1981–2010 · Format : COG (Cloud Optimized GeoTIFF) · Taille : non vérifiée · **Embarquable : oui** pour les climatologies (CC0), à revérifier pour toute autre couche CHELSA utilisée
- [E-OBS (Copernicus Climate Data Store / ECA&D)](https://cds.climate.copernicus.eu/licences/licence-to-use-E-OBS-products) — KNMI pour ECA&D, licence ★★
  · Droits : **non réutilisable commercialement** — licence confirmée : « strictly for use in non-commercial research and education projects only »
  · Granularité : grille européenne 0,1°/0,25°, quotidien depuis 1950 · Format : netCDF · **Embarquable : non**
- [ERA5-Land (Copernicus Climate Data Store)](https://cds.climate.copernicus.eu/datasets/reanalysis-era5-land?tab=overview) — ECMWF/Copernicus, fiche produit ★★★
  · Droits : **réutilisable — licence CC-BY** (la « Licence to use Copernicus Products » a été remplacée par une licence CC-BY au 2 juillet 2025 selon le forum ECMWF ; la fiche produit consultée affiche déjà « CC-BY licence »), attribution au C3S/ECMWF requise
  · Granularité : grille mondiale 0,1° (~9 km natif), horaire depuis janvier 1950, 4 couches de sol · Format : GRIB · Taille : élevée (réanalyse horaire mondiale, à extraire/agréger, pas à embarquer brut) · **Embarquable : partiel** — la licence permet de calculer et distribuer des normales dérivées (Tn/Tx, jours de gel, DJ base 10 °C) mais pas d'embarquer les fichiers bruts
- [AgERA5 (Copernicus Climate Data Store, indicateurs agrométéorologiques)](https://cds.climate.copernicus.eu/datasets/sis-agrometeorological-indicators?tab=overview) — ECMWF/Copernicus, fiche produit ★★★
  · Droits : **réutilisable — licence CC-BY**, confirmée sur la fiche produit
  · Granularité : grille mondiale 0,1°, quotidien depuis 1979 · Format : netCDF-4 (convention CF v1.7) · **Embarquable : partiel** — mêmes conditions qu'ERA5-Land, pertinent car déjà agrégé en indicateurs journaliers (Tn/Tx, etc.), donc moins de calcul qu'ERA5-Land brut

### B. Normales nationales, pays par pays

- **France** — voir plus haut : CSV Météo-France sur data.gouv.fr, Licence Ouverte Etalab 2.0, réutilisable. *(déjà documenté, non répété ici.)*
- [Allemagne — DWD Climate Data Center (CDC) Open Data](https://www.dwd.de/EN/ourservices/cdc/cdc.html) ([conditions](https://opendata.dwd.de/climate_environment/CDC/Terms_of_use.pdf)) — Deutscher Wetterdienst, portail ★★★
  · Droits : **réutilisable** — GeoNutzV (règlement fédéral allemand sur les géodonnées), utilisation libre avec mention de la source, réutilisation commerciale permise
  · Granularité : stations (mesuré et dérivé), grilles pour l'Allemagne, moyennes régionales/nationales ; horaire à pluriannuel (dont normales 30 ans) · Format : CSV/texte par station et par pas de temps · **Embarquable : oui**
- [Royaume-Uni — HadUK-Grid (Met Office Hadley Centre / CEDA)](https://catalogue.ceda.ac.uk/uuid/4dc8450d889a491ebb20e724debe2dfb/) — Met Office, fiche de jeu de données ★★★
  · Droits : **réutilisable — Open Government Licence v3**, confirmée sur la fiche (licence britannique standard, réutilisation y compris commerciale avec attribution)
  · Granularité : grille 1 km (régrillée en 5/12/25/60 km) + moyennes régionales, 1836–2025 selon variable · Format : netCDF (via CEDA) · Taille : non vérifiée · **Embarquable : partiel** — grille nationale à agréger par zone plutôt que par station
- [Belgique — IRM/RMI Open Data](https://opendata.meteo.be/) ([fiche station automatique](https://publish.geo.be/geonetwork/srv/api/records/RMI_DATASET_AWS_1DAY?language=fre)) — Institut royal météorologique, portail + catalogue ★★★
  · Droits : **réutilisable — CC BY 4.0**, confirmée sur la fiche de métadonnées de la station automatique (« Adapter — … pour toute utilisation, y compris commerciale »)
  · Granularité : stations automatiques, quotidien/10 min ; longues séries homogénéisées mensuelles (température depuis 1880 pour 61 stations, précipitations depuis 1880 pour 110 stations) · Format : non vérifié (portail non exploré en détail) · **Embarquable : oui**
- [Pays-Bas — KNMI Data Platform](https://english.knmidata.nl/open-data) — KNMI, portail ★★★
  · Droits : **réutilisable — CC BY 4.0**, confirmée sur la page (« state that they originate from KNMI »)
  · Granularité : observations 10 min, horaires, journalières, mensuelles, annuelles, réseau sol néerlandais · Format : non vérifié en détail (portail dataplatform.knmi.nl à explorer) · **Embarquable : oui**
- [Suisse — MétéoSuisse Open Government Data](https://opendatadocs.meteoswiss.ch/) ([annonce](https://www.meteoswiss.admin.ch/services-and-publications/service/open-data.html)) — MétéoSuisse, documentation ★★
  · Droits : **partiellement vérifiable** — l'OGD est en cours de déploiement depuis avril/mai 2025 (base légale : révision de l'ordonnance sur la météorologie et la climatologie, adoptée le 14 août 2024) ; les pages ouvertes disent « les données Open Data de MétéoSuisse peuvent être utilisées sans restriction, la source doit être citée », mais **aucune des pages ouvertes ne nomme explicitement une licence type CC BY** ni ne tranche noir sur blanc l'usage commercial — à revérifier avant d'embarquer
  · Granularité : mesures au sol, données climatiques par station annoncées, déploiement progressif par catégories (A à E) tout au long de 2025 · **Embarquable : partiel, à reconfirmer**
- [Autriche — GeoSphere Austria Data Hub](https://data.hub.geosphere.at/en/about?lang=en) — GeoSphere Austria (fusion ZAMG + institut géologique), portail ★★
  · Droits : **partiellement vérifiable** — les métadonnées du portail sont en **CC0 1.0**, réutilisation commerciale explicitement permise pour l'accès open data, mais la page précise que « les conditions d'utilisation et licences pour les données elles-mêmes peuvent varier » selon le jeu ; la licence précise d'un jeu de normales climatiques n'a pas été vérifiée jeu par jeu
  · **Embarquable : partiel, à reconfirmer par jeu de données**
- [Espagne — AEMET OpenData](https://www.aemet.es/en/datos_abiertos/AEMET_OpenData) — Agencia Estatal de Meteorología, portail ★★
  · Droits : **réutilisable** — la page confirme que la réutilisation de l'information AEMET « for commercial or non-commercial purposes » est autorisée par la Résolution du 30 décembre 2015, à condition de citer AEMET comme auteur ; ce n'est pas nommé « CC BY » sur cette page mais l'effet est équivalent (réutilisation commerciale + attribution)
  · Granularité : API REST par station, observations et climatologie · Format : JSON/CSV via API à clé · **Embarquable : oui** (sous réserve d'attribution)
- [Italie — SCIA (ISPRA)](https://scia.isprambiente.it/cose-scia/) — ISPRA (Istituto Superiore per la Protezione e la Ricerca Ambientale), portail national ★★
  · Droits : **non réutilisable — usage non commercial et non redistribuable explicitement interdit**, confirmé sur la page : « non possono essere commercializzati, riprodotti o ceduti a terzi, né essere inclusi in altri siti WEB o diffusi attraverso di essi », limité aux « attività conoscitive, di ricerca e di valutazione ambientale »
  · **Embarquable : non** — pour l'Italie, il faut une source alternative (ERA5-Land/AgERA5 CC-BY, ou CHELSA CC0, en grille pan-européenne) plutôt qu'une normale nationale italienne
- [Suède — SMHI Open Data](https://opendata.smhi.se/metobs/introduction) — SMHI, portail ★
  · Droits : **probablement réutilisable — CC BY 4.0** d'après plusieurs résultats de recherche concordants, mais **non confirmé par un fetch direct de texte de licence** : les deux pages SMHI ouvertes (`opendata.smhi.se/metobs/introduction`, page recherche SMHI) n'ont renvoyé aucun contenu de licence exploitable au fetch — **à revérifier avant d'embarquer**
  · **Embarquable : partiel, à reconfirmer**
- [Norvège — MET Norway (Frost API / API météo)](https://docs.api.met.no/doc/License.html) — Meteorologisk institutt, page de licence ★★★
  · Droits : **réutilisable — double licence NLOD 2.0 (Norwegian Licence for Open Government Data) et CC BY 4.0**, confirmées sur la page, réutilisation commerciale permise, attribution à MET Norway requise
  · Granularité : API par station (Frost) + API météo grillée · Format : JSON/XML via API · **Embarquable : oui**
- [Finlande — FMI Open Data](https://en.ilmatieteenlaitos.fi/open-data-licence) — Ilmatieteenlaitos, page de licence ★★★
  · Droits : **réutilisable — CC BY 4.0**, confirmée sur la page dédiée, réutilisation commerciale permise
  · Granularité : stations, téléchargement libre sans inscription · Format : WFS (opendata.fmi.fi), aussi copie S3 AWS · **Embarquable : oui**
- [Danemark — DMI Open Data](https://www.dmi.dk/friedata/dokumentation/terms-of-use) — Danmarks Meteorologiske Institut, page de conditions ★★★
  · Droits : **réutilisable — CC BY 4.0**, confirmée sur la page (« Share … even commercially », « Adapt … even commercially ») ; restriction notable : éviter les interrogations continues de l'API depuis une app mobile (« continuous updating … must be avoided »), ce qui n'est pas un problème pour un embarquement figé de normales
  · Granularité : API/téléchargement en masse, observations « brutes, non qualifiées » à utiliser avec prudence · **Embarquable : oui**

### C. Cartes de rusticité

- [Canada — Zones de rusticité des plantes (Ressources naturelles Canada / AAFC)](https://open.canada.ca/data/en/dataset/adda404d-93e4-48e9-b6bf-5d1d3952ff22) — Gouvernement du Canada, portail de données ouvertes ★★★
  · Droits : **réutilisable — Licence du gouvernement ouvert – Canada**, confirmée sur la fiche
  · Granularité : carte nationale, 4ᵉ édition basée sur les normales 1991–2020 (l'originale de 1960 utilisait 1930–1960), formule à 7 variables climatiques · Format : services web ESRI REST (fr/en), cartes statiques PDF/JPG 600 dpi, shapefiles · **Embarquable : oui**
- [États-Unis — USDA Plant Hardiness Zone Map (PHZM) 2023](https://planthardiness.ars.usda.gov/) ([copyright](https://planthardiness.ars.usda.gov/PHZMWeb/AboutCopyright.aspx)) — USDA-ARS + PRISM Climate Group (Oregon State University), portail ★★★
  · Droits : **partiellement réutilisable** — la carte en tant que publication du gouvernement fédéral américain est dans le domaine public et librement reproductible ; mais les **données SIG sous-jacentes restent la propriété d'Oregon State University (PRISM)**, réutilisables à condition d'afficher le logo USDA-ARS **et** le logo OSU sur toute carte dérivée — page de copyright elle-même ouverte mais sans détail texte exploité au fetch, condition de logo trouvée via une autre page de recherche synthétique, **à revérifier avant usage produit**
  · **Embarquable : partiel** — hors du périmètre Europe + Canada de toute façon
- [Europe — pas de carte de rusticité officielle équivalente USDA](https://ddg-web.de/files/DDG-Bilder/WHZ/MDDG_109_2024_081-098_Wulff_Bouillon_Neue-Winterhaertenzonen-fuer-Europa.pdf) — Wulff & Bouillon (2024), *Mitteilungen der Deutschen Dendrologischen Gesellschaft* 109, article (allemand), prix Camillo-Schneider 2023 de la DDG ★★
  · Droits : **non vérifiable automatiquement** — le PDF ouvert est une image scannée (mise en page Photoshop), aucun texte de licence extractible par le fetch ; des pages tierces citent une licence CC BY-SA 4.0 mais ce n'est **pas confirmé sur le document source lui-même**
  · Ce qu'on y prend : nouvelle carte de zones d'hiver pour l'Europe (référence 1991–2020, demi-zones de 2,77 °C, > 11 000 stations dans 37 pays, effets mésoclimatiques pris en compte) qui remplace la référence Heinze & Schreiber (1984) — confirme qu'aucune carte de rusticité européenne officielle n'existe, mais celle-ci reste **inspiration seule** (pas de couche SIG téléchargeable identifiée, licence non confirmée)
  · **Embarquable : non** (à ce stade)

### D. Dates de gel dérivées

- [États-Unis — NOAA NCEI, normales de gel/dégel dérivées des US Climate Normals 1991–2020](https://registry.opendata.aws/noaa-climate-normals/) — NOAA/NCEI, fiche du registre AWS Open Data ★★★
  · Droits : **réutilisable** — politique NODD de la NOAA confirmée sur la fiche : « data … are open to the public and can be used as desired », attribution demandée pour les données non modifiées, ne pas faire passer une version modifiée pour une donnée NOAA originale (l'équivalent fonctionnel du domaine public, standard pour les œuvres du gouvernement fédéral américain)
  · Granularité : ~15 000 stations US, dates de dernier gel printanier / premier gel automnal, longueur de saison de culture, degrés-jours dérivés des normales 1991–2020 · Format : CSV/netCDF/HDF5 (non détaillé sur cette page) · **Embarquable : oui**, mais hors périmètre Europe + Canada
- [Canada — Données climatiques normales dérivées (AAFC) : jours sans gel, degrés-jours de croissance](https://open.canada.ca/data/en/dataset/3a060b8f-e662-4a60-b297-3bed859ffc8a) — Agriculture et Agroalimentaire Canada, portail de données ouvertes ★★★
  · Droits : **réutilisable — Licence du gouvernement ouvert – Canada**, confirmée sur la fiche
  · Granularité : grille nationale, normales 30 ans (1961–1990, 1971–2000, 1981–2010, 1991–2020), variables précipitations/température/degrés-jours de croissance/unités thermiques maïs/gel/périodes sèches · Format : GeoTIFF + cartes PDF (fr/en) · **Embarquable : oui**
- [Canada — Jours sans gel pour cultures de saison chaude (AAFC)](https://open.canada.ca/data/en/dataset/2fbf086d-6792-4ff3-9488-18cc17b925da) — Agriculture et Agroalimentaire Canada ★★★
  · Droits : **réutilisable — Licence du gouvernement ouvert – Canada**, confirmée sur la fiche
  · Format : GeoTIFF pré-packagé, cartes PDF fr/en · **Embarquable : oui**
- [Canada — Degrés-jours de croissance, bases 0/5/10/15 °C (AAFC)](https://open.canada.ca/data/en/dataset/c7b40829-bacb-4f67-a19b-e090b3d32992) — Agriculture et Agroalimentaire Canada ★★★
  · Droits : **réutilisable — Licence du gouvernement ouvert – Canada**, confirmée sur la fiche
  · Granularité : grille nationale, base 10 °C disponible directement (correspond au calcul demandé par le guide) · Format : services ESRI REST + GeoTIFF · Période : depuis 2012-09-03, saison avril–octobre · **Embarquable : oui** — évite de recalculer soi-même les degrés-jours base 10 °C pour le Canada
- [Environnement et Changement climatique Canada — Normales climatiques canadiennes (fiche produit)](https://open.canada.ca/data/en/dataset/51dbf91e-509c-437b-ab9e-eca6d0bf6fa8) — ECCC, portail de données ouvertes ★★★
  · Droits : **réutilisable — Licence du gouvernement ouvert – Canada** sur cette fiche de métadonnées ; **attention** : l'outil de téléchargement en masse à `climate.weather.gc.ca/prods_servs/attachment1_e.html` affiche un **« LIMITED USE SOFTWARE AND DATA PRODUCT LICENCE AGREEMENT »** distinct et plus restrictif (« no fee will be charged explicitly for this … product to any party to whom it is distributed » — vente directe de la donnée brute non permise, mais services à valeur ajoutée facturables) : **privilégier l'accès via open.canada.ca (Licence du gouvernement ouvert) plutôt que le téléchargement direct de l'outil ECCC**, qui reste sous l'ancienne licence produit
  · Granularité : normales par station · **Embarquable : oui**, avec la réserve ci-dessus sur le point d'accès

### E. Outils / agrégateurs

- [Open-Meteo — API Climat/Archive historique](https://open-meteo.com/en/licence) ([conditions](https://open-meteo.com/en/terms)) — Open-Meteo, page de licence + CGU ★★★
  · Droits : **mixte** — les données elles-mêmes sont sous **CC BY 4.0** (confirmé : « API data are offered under Attribution 4.0 International (CC BY 4.0) »), ce qui autorise en théorie la réutilisation commerciale avec attribution ; **mais** les CGU réservent l'**API gratuite** à un usage non commercial (« You may only use the free API services for non-commercial purposes ») et définissent l'intégration dans un produit commercial comme nécessitant un abonnement payant ; l'ambiguïté precise — un export ponctuel hors-ligne (pas un appel API en continu) compte-t-il comme « intégration commerciale » ? — n'est pas tranchée dans les CGU et mériterait une question directe à Open-Meteo avant usage
  · Granularité : grille mondiale (résolution ERA5/ERA5-Land sous-jacente), archive quotidienne/horaire depuis 1940 · Format : JSON via API, pas de téléchargement en masse direct de fichiers · **Embarquable : partiel** — utilisable pour prototyper, mais un abonnement payant est probablement nécessaire pour un usage produit commercial en dur
- [Meteostat — données et licence](https://dev.meteostat.net/license) — Meteostat (projet agrégateur communautaire), page de licence développeur ★★
  · Droits : **réutilisable — CC BY 4.0**, confirmée sur la page (« Share … even commercially », « Adapt … even commercially »), attribution à Meteostat **et** aux fournisseurs météorologiques d'origine requise
  · Granularité : agrégat de stations mondiales + Meteostat's propre interpolation, quotidien/horaire, séries longues · Format : bibliothèque Python, API JSON, interface de données en masse · **Embarquable : oui**, à condition de vérifier que les fournisseurs amont cités (services météo nationaux agrégés) n'ont pas de restriction plus stricte que Meteostat lui-même pour les pays où ce serait le cas (ex. si des données Infoclimat ou d'autres sources restreintes au commercial transitent par Meteostat)

## Données climatiques ouvertes — Amérique latine (2026-09-19)

Inventaire complémentaire pour l'Amérique latine (Mexique à l'Argentine/Uruguay/Paraguay), même
méthode que ci-dessus : chaque URL a été ouverte avec WebFetch avant citation ; quand le fetch a
échoué (403, certificat auto-signé, erreur serveur non standard) c'est noté explicitement et rien
n'est cité sans confirmation, sauf mention explicite « rapporté par recherche, non confirmé par
fetch direct ». Synthèse et recommandation dans
[docs/content/climate-data-notes.md](../../../../docs/content/climate-data-notes.md) section
« Amérique latine (2026-09-19) ».

### F. Pays par pays

- **Mexique — SMN/CONAGUA** — [Normales Climatológicas por Estado](https://smn.conagua.gob.mx/es/climatologia/informacion-climatologica/normales-climatologicas-por-estado?estado=df) ★★
  · Droits : page ouverte et confirmée — **aucune licence affichée sur la page elle-même** (juste des liens génériques « Términos y Condiciones » non détaillés). Le cadre général « Términos de libre uso » de datos.gob.mx (dit familièrement « Libre Uso MX »), trouvé par recherche, permet explicitement l'exploitation commerciale et les jeux dérivés avec attribution obligatoire (nom du jeu, sigle de l'administration, lien, date de consultation) — mais **aucun jeu de données SMN précis n'a pu être ouvert sur datos.gob.mx** (recherche de dataset bloquée / 403 au fetch), donc le lien entre ce cadre légal et les normales climatologiques réelles n'est pas confirmé.
  · Granularité : >5 000 stations climatologiques (≈2 800 actives), normales mentionnées 1981-2010 sur les pages annexes vues (pas de confirmation directe des normales 1991-2020 en CSV) · Format : interface web par État, pas de téléchargement en masse identifié sur la page consultée · **Embarquable : à reconfirmer** (licence probable mais jeu précis non localisé)

- **Guatemala — INSIVUMEH** — [insivumeh.gob.gt](https://insivumeh.gob.gt/) ★
  · Droits : page d'accueil ouverte et confirmée — aucune section de données ouvertes, aucune licence identifiée. Accès aux données via une application mobile (Mi Clima GT) et des bulletins PDF, pas de jeu structuré téléchargeable trouvé.
  · **Embarquable : non**, aucun portail de données ouvertes identifié

- **Costa Rica — IMN** — [Atlas Climatológico](https://www.imn.ac.cr/atlas-climatologico) et [page d'accueil](https://www.imn.ac.cr/) ★
  · Droits : les deux pages ont été ouvertes et confirmées — aucune licence ni condition de réutilisation affichée sur l'Atlas lui-même (lien générique « Términos de uso y políticas de privacidad » en pied de page, contenu non détaillé sur les pages consultées)
  · Granularité : Atlas basé sur la période 1961-1980 (ancienne, pas 1991-2020), format GIS/images à l'échelle 1:1 600 000 · **Embarquable : non** (période datée, pas de licence, pas de téléchargement structuré)

- **Cuba — INSMET** ★
  · Droits : **aucun portail de données ouvertes identifié** par la recherche (institution, prévisions, bulletins PDF seulement) ; aucune URL de téléchargement de données structurées trouvée à ouvrir au fetch. **Embarquable : non**

- **République dominicaine — ONAMET/INDOMET** — portail [datos.gob.do](https://datos.gob.do/dataset?q=onamet) ★
  · Droits : **non confirmé par fetch direct** — les deux tentatives (page organisation `datos.gob.do/organization/oficina-nacional-de-meteorologia-onamet` et liste de jeux `?q=onamet`) ont renvoyé une erreur serveur non standard (473) au fetch. Une recherche rapporte des jeux température/humidité/précipitations 2018-2025 publiés par l'INDOMET sur ce portail, mais ni la licence ni le format n'ont pu être vérifiés directement.
  · **Embarquable : à reconfirmer**, portail difficile d'accès pour un agent automatisé

- **Colombie — IDEAM** — [section données ouvertes IDEAM](https://www.ideam.gov.co/transparencia/datos-abiertos/seccion-de-datos-abiertos) et [conditions du portail datos.gov.co](https://herramientas.datos.gov.co/terminos) ★★★
  · Droits : **réutilisable** — la page IDEAM confirme (fetch direct) que ses données sont de « l'information publique disposée dans des formats permettant son usage et sa réutilisation sous licence ouverte et sans restrictions légales », sans nommer la licence précise ; la page générale des conditions d'utilisation du portail datos.gov.co (fetch direct, confirmée) précise le cadre réel : gouverné par la **Loi 1712 de 2014** sur la transparence, réutilisation explicitement permise « pour tout type d'activité commerciale ou non commerciale », attribution obligatoire (« Fuente: Portal de Datos Abiertos www.datos.gov.co »), interdiction de dénaturer le sens des données. Ce cadre couvre les jeux IDEAM publiés sur le portail (température ambiante de l'air, catalogue national des stations, données hydrométéorologiques brutes).
  · Granularité : réseau de stations IDEAM (catalogue national), séries CSV/JSON via Socrata · **Embarquable : oui**

- **Venezuela — INAMEH** — [inameh.gob.ve/web](http://www.inameh.gob.ve/web/) ★
  · Droits : page ouverte (certificat SSL auto-signé signalé par l'outil de fetch — accès non sécurisé), aucune section données ouvertes ni licence identifiée sur les pages accessibles par ailleurs. **Embarquable : non**

- **Équateur — INAMHI** — [datosabiertos.gob.ec](https://datosabiertos.gob.ec/dataset/?organization=instituto-nacional-de-meteorologia-e-hidrologia-inamhi) ★
  · Droits : **non confirmé par fetch direct** — la page organisation INAMHI a renvoyé une erreur 403 au fetch. Une recherche rapporte que le portail équatorien utilise en principe une licence CC BY pour ses jeux (politique nationale de données ouvertes), mais **aucune page de licence ni aucun jeu INAMHI précis n'a pu être ouvert et lu directement** pour le confirmer.
  · **Embarquable : à reconfirmer**

- **Pérou — SENAMHI** — [Datos hidrometeorológicos de libre acceso](https://www.datosabiertos.gob.pe/dataset/datos-hidrometeorol%C3%B3gicos-de-libre-acceso) ★★
  · Droits : page ouverte et confirmée — la fiche de métadonnées affiche explicitement **« License Not Specified »**. Piège à noter : le nom du jeu (« libre acceso ») suggère une réutilisation libre, mais la licence elle-même est absente.
  · Format : téléchargement et consultation de données hydrométéorologiques, granularité et format précis non détaillés sur la page · **Embarquable : non** en l'état (licence absente malgré l'accès public)

- **Bolivie — SENAMHI** — [senamhi.gob.bo](https://senamhi.gob.bo/) ★
  · Droits : page d'accueil ouverte et confirmée — aucune section de données ouvertes ni licence identifiée (liens « Términos y condiciones de uso » en pied de page, contenu non détaillé sur la page consultée). **Embarquable : non**

- **Chili — DMC/Meteochile** — [Portal de Servicios Climáticos](https://climatologia.meteochile.gob.cl/) ★★
  · Droits : page ouverte et confirmée — les données sont dites « d'accès et d'usage public », avec demande explicite de citer la Dirección Meteorológica de Chile comme source ; **aucune mention explicite d'autorisation de réutilisation commerciale ou de redistribution de produits dérivés**.
  · Granularité : réseau de stations automatiques et conventionnelles, normales par station (1991-2020 mentionné par une recherche complémentaire, non revu en détail sur la page), services JSON/CSV · **Embarquable : partiel** — accès public confirmé, statut commercial à clarifier directement avec la DMC avant embarquement produit

- **Argentine — SMN** — [smn.gob.ar](https://www.smn.gob.ar/) et [page de téléchargement](https://www.smn.gob.ar/descarga-de-datos) ★★
  · Droits : **non confirmé par fetch direct** — toutes les tentatives de fetch (page d'accueil, page de téléchargement) ont renvoyé une erreur 403 (portail bloquant les agents automatisés). Plusieurs résultats de recherche concordants rapportent que le contenu de smn.gob.ar est sous **licence Creative Commons Attribution 2.5 Argentine (CC BY 2.5 AR)**, réutilisation libre avec attribution obligatoire de la source. **À revérifier dès que le site cesse de bloquer le fetch** — ne pas embarquer sur la seule foi de la recherche.
  · **Embarquable : probable mais non confirmé**

- **Uruguay — INUMET** — [Licencia de Datos Abiertos - Uruguay](https://www.gub.uy/agencia-reguladora-compras-estatales/datos-y-estadisticas/datos/licencia-datos-abiertos) et [catalogue INUMET](https://catalogodatos.gub.uy/dataset/?organization=inumet) ★★★
  · Droits : **réutilisable** — la page de licence ouverte et confirmée autorise explicitement que les données ouvertes soient « vendues, reproduites, distribuées, publiées, traduites, adaptées, transformées, communiquées ou mises à disposition du public », fusionnées avec des données propriétaires tierces, et intégrées à des produits et applications commerciaux internes et externes ; attribution obligatoire (source, référence à la licence, jeu de données utilisé). Le catalogue `catalogodatos.gub.uy` (ouvert et confirmé) liste 7 jeux météorologiques INUMET sous cette licence (température de l'air, insolation, précipitations ponctuelles, pression atmosphérique, direction/intensité du vent, etc.), publiés depuis 2022-2024 dans le cadre du projet « Datos Abiertos para la Acción Climática ».
  · Granularité : **limitée pour l'instant aux stations de Carrasco et Melilla** (réseau en expansion annoncée), quotidien · Format : CSV/JSON/XLSX/XML · **Embarquable : oui**, mais couverture station très réduite à ce jour

- **Paraguay — DMH/DINAC** — [meteorologia.gov.py](https://www.meteorologia.gov.py/) ★
  · Droits : page d'accueil ouverte et confirmée — aucune section de données ouvertes ni licence identifiée ; accès aux données semble se faire sur demande directe (contacts e-mail publiés). **Embarquable : non**

- **Brésil — INMET** — [Normais Climatológicas do Brasil 1991-2020](https://portal.inmet.gov.br/normais) ★★
  · Droits : page ouverte et confirmée — **aucune licence ni condition de réutilisation n'est affichée sur cette page**, malgré la richesse et la qualité du jeu (piège potentiel : ne pas supposer une réutilisation libre sans l'avoir vérifiée ailleurs, par exemple sur les pages générales « dados abertos »/LAI du gouvernement brésilien, non explorées dans cette passe).
  · Granularité : stations conventionnelles nationales, période 1991-2020, variables complètes (Tx/Tn, précipitations, humidité, insolation, pression, vent, évapotranspiration) · Format : fichiers Excel (.xlsx) et cartes · **Embarquable : à reconfirmer** (licence non trouvée)

### G. Portails régionaux

- **CIIFEN** (Centro Internacional para la Investigación del Fenómeno de El Niño, Guayaquil) ★
  · Non fetché directement (aucune page de licence identifiée à ouvrir). Une recherche rapporte que sept bases de données grillées ont été remises en 2023 aux services météorologiques de six pays (Venezuela, Colombie, Équateur, Pérou, Bolivie, Chili) avec un accès ouvert au public annoncé à partir de 2024, sans condition de licence trouvée. **Inspiration seule, non embarquable en l'état.**
- **CRC-SAS** (Centro Regional del Clima para el Sur de América del Sur — Argentine, Brésil, Paraguay, Uruguay, Bolivie, Chili) ★
  · Non fetché directement. Une recherche rapporte un système SISSA (sissa.crc-sas.org) avec des données grillées quotidiennes 2000-2019 (corrigées 2010-2019) pour la sécheresse et l'agriculture, sans licence trouvée. **Inspiration seule, non embarquable en l'état.**

### H. Jeux dérivés mondiaux (complément Amérique latine)

- **CHELSA — climatologies 1981-2010** et **AgERA5 / ERA5-Land (Copernicus)** — déjà documentés dans la section « A. Cartes de zone mondiales » ci-dessus (CC0 et CC-BY respectivement) : couvrent l'Amérique latine comme le reste du monde, c'est le filet recommandé faute de source nationale fiable.
- **TerraClimate** — [climatologylab.org/terraclimate.html](https://www.climatologylab.org/terraclimate.html) ★★
  · Droits : page ouverte et confirmée — **aucune licence n'est affichée sur la page elle-même**. Des résultats de recherche rapportent un statut CC0/domaine public, **non confirmé par ce fetch direct** — à revérifier avant tout embarquement.
  · Granularité : grille ~4 km (1/24°), mensuel de 1958 à aujourd'hui + scénarios de projection · Format : netCDF (THREDDS/OPeNDAP/Google Earth Engine) · **Embarquable : à reconfirmer**
- **CRU TS** (Climatic Research Unit, UEA) — [climateknowledgeportal.worldbank.org/metadata](https://climateknowledgeportal.worldbank.org/metadata) ★
  · Droits : fetch direct en échec (403). Des résultats de recherche mentionnent une licence Open Government Licence/Open Database License pour la donnée d'origine UEA et une licence CC BY 4.0 pour sa redistribution via le Climate Change Knowledge Portal de la Banque mondiale — **ni l'une ni l'autre confirmée par fetch direct**. Moins prioritaire qu'AgERA5/ERA5-Land déjà confirmés en CC-BY.
- **WorldClim** — hors périmètre (licence non commerciale, déjà exclu dans la section mondiale).

### Conclusion pratique — Amérique latine (2026-09-19)

Sur 15 pays vérifiés, **deux seulement ont une source nationale confirmée par fetch direct comme
réutilisable commercialement** : **Colombie** (IDEAM via datos.gov.co, Loi 1712/2014) et **Uruguay**
(INUMET via catalogodatos.gub.uy, Licencia de Datos Abiertos), ce dernier avec une couverture encore
très limitée (2 stations). L'**Argentine** a probablement un cadre équivalent (CC BY 2.5 AR, rapporté
par plusieurs sources concordantes) mais smn.gob.ar bloque systématiquement le fetch automatisé (403)
et n'a pas pu être confirmé. Le **Chili** publie ses données en accès public avec attribution demandée
mais sans trancher explicitement l'usage commercial. Les **onze autres pays** (Mexique, Guatemala,
Costa Rica, Cuba, République dominicaine, Venezuela, Équateur, Pérou, Bolivie, Paraguay, Brésil)
n'ont **aucune source nationale confirmée comme réutilisable commercialement** — soit parce
qu'aucun portail de données ouvertes n'existe (Guatemala, Cuba, Bolivie, Paraguay, Venezuela), soit
parce que la licence est explicitement absente sur le jeu consulté (Pérou : « License Not Specified »
malgré le nom « libre acceso » — un vrai piège ; Brésil : le jeu INMET le plus riche de la région,
Normais 1991-2020, n'affiche aucune licence), soit parce que le jeu ou la page de licence n'a pas pu
être ouvert par un agent automatisé (Mexique, République dominicaine, Équateur). Pour ces onze pays,
le filet recommandé est le même que pour l'Europe : **Köppen-Geiger Beck et al. 2023 (CC BY 4.0)**
pour `climateZone`, et **AgERA5 ou ERA5-Land (Copernicus, CC-BY)** calculés hors ligne pour les
normales dérivées (Tn/Tx, jours de gel, degrés-jours base 10 °C). Les portails régionaux CIIFEN et
CRC-SAS restent une piste d'inspiration mais aucune condition de licence n'a été trouvée. Détail et
recommandation complète dans
[docs/content/climate-data-notes.md](../../../../docs/content/climate-data-notes.md).

### Conclusion pratique (2026-09-18)

**Aucune source unique** ne couvre proprement Europe + Canada hors ligne et sans serveur ; la
combinaison minimale recommandée est : **Köppen-Geiger Beck et al. 2023 (CC BY 4.0)** pour la zone
mondiale (`climateZone`), **les portails nationaux CC BY / Licence Ouverte déjà confirmés**
(Allemagne, Royaume-Uni, Belgique, Pays-Bas, Espagne, Norvège, Finlande, Danemark, plus la France
déjà retenue) pour les normales par station là où ils existent, **ERA5-Land ou AgERA5 (CC-BY,
Copernicus)** calculés une fois hors ligne comme filet pan-européen pour les pays où la source
nationale est soit restrictive (Italie/SCIA, à exclure), soit encore à reconfirmer (Suisse, Autriche,
Suède), et pour le **Canada, la combinaison ECCC + AAFC (Licence du gouvernement ouvert – Canada)**
qui fournit déjà jours de gel, degrés-jours base 10 °C et zones de rusticité tout calculés — moins de
travail que pour la France. Détail et tableau récapitulatif dans
[docs/content/climate-data-notes.md](../../../../docs/content/climate-data-notes.md).
