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
