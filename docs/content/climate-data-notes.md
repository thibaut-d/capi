# Données climatiques ouvertes — inventaire et recommandation (2026-09-18)

Pour dériver `climateZone` (les six zones du guide) et les normales « ma région mois par mois »
(dernière/première gelée, jours de gel, mois à nuits > 12 °C, degrés-jours base 10 °C) sans serveur
et en respectant les droits d'une app payante. Détail complet, avec citations et ce qui a été
vérifié ou non par fetch direct, dans
[sources/guide/07-temperature-humidite-et-climat/ma-region-mois-par-mois-le-calendrier-climatique/sources.md](../../sources/guide/07-temperature-humidite-et-climat/ma-region-mois-par-mois-le-calendrier-climatique/sources.md)
(section « Données climatiques ouvertes par pays »). Contexte produit :
[2026-09-17-setup-input-and-derivation-design.md § 3.5](../superpowers/specs/2026-09-17-setup-input-and-derivation-design.md).

Méthode : chaque URL a été ouverte (WebFetch) avant d'être citée ici ; quand le fetch a échoué
(403, PDF scanné, page vide), c'est noté et la licence vient d'une page secondaire elle-même
ouverte — jamais d'une URL devinée ni d'une licence supposée par défaut.

## Tableau récapitulatif

**Réutilisable commercialement** = la licence permet explicitement l'usage commercial et la
redistribution (même sous forme dérivée) sans négociation préalable.

### Cartes de zone mondiales

| Source | Licence | Commercial | Granularité / période | Format | Taille approx. | Embarquable |
| --- | --- | --- | --- | --- | --- | --- |
| Köppen-Geiger, Beck et al. 2023 (gloh2o.org) | CC BY 4.0 | Oui | 1 km / 0,0083°, 1901–2099 (4 périodes historiques + projections) | GeoTIFF, netCDF | ~125 Mo (non confirmé par fetch direct, figshare bloqué) | **Oui** — meilleur candidat |
| Köppen-Geiger, Beck et al. 2018 | CC BY 4.0 (licence standard *Scientific Data*, confirmée via le site des auteurs) | Oui | 1 km / 0,083°, présent + projections | GeoTIFF, netCDF | non vérifiée | Oui, mais 2023 est plus récent |
| Global Aridity Index / PET v3 (CGIAR-CSI) | CC BY 4.0 | Oui | 30 arc-sec (~1 km), 1970–2000 | GeoTIFF | non vérifiée | Partiel (complément, pas indispensable) |
| WorldClim 2.1 | Licence propriétaire non-commerciale | **Non** sans accord préalable | 30 s à 10 min, 1970–2000 | GeoTIFF | non vérifiée | Non |
| CHELSA — climatologies 1981–2010 | **CC0 1.0** (ce jeu précis) | Oui | ~1 km | COG (GeoTIFF) | non vérifiée | Oui (revérifier les autres jeux CHELSA un par un, licences différentes) |
| E-OBS (Copernicus/ECA&D) | Licence dédiée « non-commercial research and education only » | **Non** | grille européenne 0,1–0,25°, quotidien depuis 1950 | netCDF | — | Non |
| ERA5-Land (Copernicus CDS) | CC-BY (depuis le 2 juillet 2025) | Oui | grille mondiale 0,1° (~9 km), horaire depuis 1950 | GRIB | élevée (brut, à agréger) | Partiel — normales dérivées oui, fichiers bruts non embarquables tels quels |
| AgERA5 (Copernicus CDS) | CC-BY | Oui | grille mondiale 0,1°, quotidien depuis 1979 | netCDF-4 | élevée | Partiel — idem ERA5-Land, déjà en indicateurs agro donc moins de calcul |

### Normales nationales (Europe)

| Pays | Source | Licence | Commercial | Embarquable |
| --- | --- | --- | --- | --- |
| France | Météo-France, CSV data.gouv.fr | Licence Ouverte Etalab 2.0 | Oui | **Oui** — déjà retenu, station × jour |
| Allemagne | DWD Climate Data Center Open Data | GeoNutzV (attribution) | Oui | Oui — stations + grilles + normales déjà calculées |
| Royaume-Uni | Met Office HadUK-Grid (CEDA) | Open Government Licence v3 | Oui | Partiel — grille 1 km à agréger, pas de station directe |
| Belgique | IRM/RMI opendata.meteo.be | CC BY 4.0 | Oui | Oui |
| Pays-Bas | KNMI Data Platform | CC BY 4.0 | Oui | Oui |
| Suisse | MétéoSuisse OGD (déploiement depuis 04/2025) | Non nommée explicitement sur les pages ouvertes (« sans restriction, source citée ») | À reconfirmer | Partiel, à reconfirmer |
| Autriche | GeoSphere Austria Data Hub | CC0 pour les métadonnées ; licence des jeux climatiques eux-mêmes variable | À reconfirmer par jeu | Partiel, à reconfirmer |
| Espagne | AEMET OpenData | Résolution du 30/12/2015 : réutilisation commerciale et non commerciale autorisée, attribution requise | Oui | Oui |
| Italie | SCIA (ISPRA) | Licence propre : commercialisation et redistribution **explicitement interdites** | **Non** | **Non** — utiliser un jeu pan-européen (ERA5-Land/AgERA5/CHELSA) à la place |
| Suède | SMHI Open Data | CC BY 4.0 rapporté par plusieurs sources tierces concordantes, **non confirmé par fetch direct** (pages ouvertes vides de texte de licence) | À reconfirmer | Partiel, à reconfirmer |
| Norvège | MET Norway (Frost API / API météo) | NLOD 2.0 + CC BY 4.0 | Oui | Oui |
| Finlande | FMI Open Data | CC BY 4.0 | Oui | Oui |
| Danemark | DMI Open Data | CC BY 4.0 (éviter l'interrogation continue depuis l'app, sans impact pour un embarquement figé) | Oui | Oui |

### Canada et États-Unis

| Source | Licence | Commercial | Contenu | Embarquable |
| --- | --- | --- | --- | --- |
| ECCC — Normales climatiques canadiennes (fiche open.canada.ca) | Licence du gouvernement ouvert – Canada | Oui | normales par station | Oui — **mais** l'outil de téléchargement direct `climate.weather.gc.ca/prods_servs/attachment1_e.html` affiche une licence produit distincte et plus restrictive (pas de revente de la donnée brute telle quelle) ; passer par open.canada.ca |
| AAFC — Données climatiques normales dérivées (jours sans gel, DJ croissance, unités thermiques) | Licence du gouvernement ouvert – Canada | Oui | grille nationale, 4 périodes 30 ans dont 1991–2020 | Oui |
| AAFC — Degrés-jours de croissance base 0/5/10/15 °C | Licence du gouvernement ouvert – Canada | Oui | grille nationale, base 10 °C directement disponible | Oui — évite le calcul |
| AAFC — Jours sans gel (cultures de saison chaude) | Licence du gouvernement ouvert – Canada | Oui | grille nationale | Oui |
| NRCan/AAFC — Zones de rusticité des plantes du Canada (4ᵉ édition) | Licence du gouvernement ouvert – Canada | Oui | carte nationale, normales 1991–2020 | Oui |
| NOAA NCEI — US Climate Normals 1991–2020 | Politique NODD, équivalent domaine public | Oui | ~15 000 stations US | Oui, hors périmètre Europe + Canada |
| USDA Plant Hardiness Zone Map (PHZM) 2023 | Carte : domaine public. Données SIG : propriété OSU/PRISM, réutilisables avec logos USDA-ARS + OSU affichés | Oui, avec condition de logo | carte nationale US | Partiel, hors périmètre Europe + Canada |

### Cartes de rusticité — Europe

Aucune carte de rusticité officielle équivalente USDA n'existe pour l'Europe. La référence
académique la plus récente, Wulff & Bouillon (2024, *Mitteilungen der Deutschen Dendrologischen
Gesellschaft* 109, prix Camillo-Schneider 2023), actualise la carte Heinze & Schreiber (1984) sur
la base des normales 1991–2020 avec effets mésoclimatiques, mais le PDF ouvert est une image
scannée sans texte de licence extractible ; des pages tierces évoquent CC BY-SA 4.0 sans que ce
soit confirmé sur le document source, et aucune couche SIG téléchargeable n'a été identifiée.
**Inspiration seule, non embarquable.**

### Outils / agrégateurs

| Source | Licence | Commercial | Remarque |
| --- | --- | --- | --- |
| Open-Meteo | Données : CC BY 4.0. API gratuite : usage non commercial seulement (CGU) | Ambigu — abonnement payant probablement requis pour un usage produit | Le CGU ne tranche pas si un export ponctuel hors-ligne compte comme « intégration commerciale » ; à clarifier avec Open-Meteo avant usage |
| Meteostat | CC BY 4.0 | Oui | Vérifier que les fournisseurs amont agrégés (services météo nationaux) n'imposent pas une restriction plus stricte que Meteostat pour un pays donné |

## Recommandation

**Aucune source unique** ne couvre Europe + Canada hors ligne, sans serveur et redistribuable dans
une app payante. La combinaison minimale :

1. **Zone climatique mondiale (`climateZone`)** — Köppen-Geiger, Beck et al. 2023 (CC BY 4.0,
   gloh2o.org). Recadrer la grille sur Europe + Canada pour réduire le poids embarqué ; licence la
   plus permissive et la plus récente des cartes de zone testées.
2. **Normales par pays, quand une source nationale ouverte et commercialement réutilisable
   existe** — étendre le pipeline déjà construit pour la France (CSV Météo-France / Etalab 2.0) à
   l'Allemagne (DWD), la Belgique (IRM/RMI), les Pays-Bas (KNMI), l'Espagne (AEMET), la Norvège
   (MET Norway), la Finlande (FMI) et le Danemark (DMI) — toutes en CC BY 4.0 ou équivalent,
   réutilisation commerciale confirmée par fetch direct de la page de licence. Le Royaume-Uni
   (HadUK-Grid, OGL v3) suit le même principe mais en grille plutôt qu'en station.
3. **Filet pan-européen pour les pays sans source nationale propre** — Italie (SCIA interdit
   explicitement la redistribution commerciale), Suisse et Autriche (licence non confirmée avec
   certitude), Suède (licence rapportée mais non confirmée par fetch direct), et tout pays non
   encore vérifié : calculer une fois hors ligne les normales (Tn/Tx, jours de gel, DJ base 10 °C)
   à partir d'**ERA5-Land ou AgERA5** (Copernicus, CC-BY, réutilisation commerciale permise), et
   ne livrer dans l'app que le JSON dérivé compact — jamais les fichiers GRIB/netCDF bruts.
4. **Canada** — Licence du gouvernement ouvert – Canada couvre tout : normales ECCC par station,
   et surtout les produits AAFC déjà calculés (degrés-jours base 10 °C, jours sans gel, zones de
   rusticité 1991–2020) — moins de travail de dérivation que pour l'Europe. Utiliser les fiches
   `open.canada.ca`, pas l'outil de téléchargement direct `climate.weather.gc.ca` qui porte une
   licence produit distincte et plus restrictive.
5. **Ne pas embarquer** : WorldClim 2.1 (non commercial sans accord), E-OBS (recherche/éducation
   uniquement), SCIA/ISPRA Italie (interdiction explicite), Open-Meteo au-delà du prototypage
   (statut commercial ambigu côté CGU malgré des données en CC BY 4.0).
6. **À reconfirmer avant tout embarquement** : MétéoSuisse OGD, GeoSphere Autriche (licence par
   jeu de données), SMHI Suède, et la licence exacte de l'archive Beck et al. 2023 (figshare
   inaccessible au fetch pendant cette passe).

## Amérique latine (2026-09-19)

Même méthode : chaque URL ouverte avec WebFetch avant citation ; échecs de fetch (403, certificat
auto-signé, erreurs serveur) notés explicitement, rien cité sur la seule foi d'une recherche web sans
le dire. Détail complet, avec citations pays par pays, dans
[sources/guide/07-temperature-humidite-et-climat/ma-region-mois-par-mois-le-calendrier-climatique/sources.md](../../sources/guide/07-temperature-humidite-et-climat/ma-region-mois-par-mois-le-calendrier-climatique/sources.md)
(section « Données climatiques ouvertes — Amérique latine »).

### Normales nationales, pays par pays

| Pays | Source | Licence | Commercial | Granularité / période | Format | Embarquable |
| --- | --- | --- | --- | --- | --- | --- |
| Colombie | IDEAM (datos.gov.co) | Loi 1712/2014, portail confirmé par fetch : réutilisation « pour toute activité commerciale ou non commerciale », attribution obligatoire | **Oui** | Réseau de stations (catalogue national IDEAM), CSV/JSON | CSV/JSON (Socrata) | **Oui** |
| Uruguay | INUMET (catalogodatos.gub.uy) | Licencia de Datos Abiertos - Uruguay, confirmée par fetch : vente, reproduction, distribution, intégration commerciale explicitement permises | **Oui** | 2 stations (Carrasco, Melilla) seulement à ce jour, quotidien | CSV/JSON/XLSX/XML | **Oui**, couverture très limitée |
| Argentine | SMN (smn.gob.ar) | CC BY 2.5 Argentine rapportée par plusieurs sources concordantes, **non confirmée par fetch direct** (403 systématique sur smn.gob.ar) | Probable, à revérifier | Stations, non détaillé (fetch bloqué) | Non vérifié | Partiel, à reconfirmer |
| Chili | DMC/Meteochile (climatologia.meteochile.gob.cl) | « Accès et usage public », attribution demandée ; **usage commercial non tranché explicitement** | Ambigu | Stations, normales 1991-2020 (rapporté), JSON/CSV | JSON/CSV | Partiel |
| Mexique | SMN/CONAGUA + datos.gob.mx (« Libre Uso MX ») | Cadre général datos.gob.mx permissif (commercial + attribution) mais **jeu SMN précis non localisé sur datos.gob.mx** (403 à la recherche) ; page SMN elle-même sans licence affichée | Cadre permissif mais lien non confirmé | >5 000 stations (~2 800 actives), normales 1981-2010 vues | Interface web, pas de CSV en masse trouvé | À reconfirmer |
| Pérou | SENAMHI (datosabiertos.gob.pe) | Page de métadonnées confirmée par fetch : **« License Not Specified »** malgré le nom « libre acceso » | **Non confirmée** | Non détaillée sur la page | Non détaillé | Non |
| Brésil | INMET — Normais Climatológicas 1991-2020 (portal.inmet.gov.br/normais) | **Aucune licence affichée** sur la page de téléchargement, confirmé par fetch | Non confirmée | Stations nationales, 1991-2020, variables complètes | Excel (.xlsx), cartes | À reconfirmer |
| Équateur | INAMHI (datosabiertos.gob.ec) | Licence CC BY rapportée par recherche pour la politique nationale, **non confirmée par fetch direct** (403 sur la page organisation INAMHI) | Non confirmé | Non vérifié | Non vérifié | À reconfirmer |
| République dominicaine | ONAMET/INDOMET (datos.gob.do) | Jeux rapportés par recherche (température, humidité, précipitations 2018-2025), **licence non confirmée** (erreurs serveur au fetch direct) | Non confirmé | Non vérifié | Non vérifié | À reconfirmer |
| Guatemala | INSIVUMEH | Aucun portail de données ouvertes identifié (page d'accueil confirmée par fetch, sans section données) | — | — | — | **Non** |
| Costa Rica | IMN — Atlas Climatológico | Aucune licence affichée ; période datée (1961-1980) | — | Grille GIS 1:1 600 000 | Images/GIS | **Non** |
| Cuba | INSMET | Aucun portail de données ouvertes identifié par la recherche | — | — | — | **Non** |
| Venezuela | INAMEH | Page accessible seulement via certificat SSL auto-signé (non sécurisé) ; aucune section données ouvertes | — | — | — | **Non** |
| Bolivie | SENAMHI | Aucune section données ouvertes ni licence sur la page d'accueil (confirmé par fetch) | — | — | — | **Non** |
| Paraguay | DMH/DINAC | Aucune section données ouvertes ni licence ; accès sur demande | — | — | — | **Non** |

### Portails régionaux et jeux dérivés complémentaires

| Source | Licence | Commercial | Remarque |
| --- | --- | --- | --- |
| CIIFEN (Guayaquil) | Non trouvée (non fetché directement) | Non confirmé | 7 bases grillées remises en 2023 à 6 pays andins, accès public annoncé depuis 2024 (rapporté par recherche) — inspiration seule |
| CRC-SAS / SISSA (Sud de l'Amérique du Sud) | Non trouvée (non fetché directement) | Non confirmé | Données grillées quotidiennes 2000-2019 pour la sécheresse (rapporté par recherche) — inspiration seule |
| TerraClimate (climatologylab.org) | Page consultée sans mention de licence ; CC0 rapporté par recherche, **non confirmé par fetch direct** | Non confirmé | Grille ~4 km, mensuel 1958–présent, netCDF — à revérifier avant embarquement |
| CRU TS (UEA / World Bank CCKP) | Fetch direct en échec (403) ; OGL/ODbL ou CC BY 4.0 selon la source de redistribution, **aucune confirmée** | Non confirmé | Moins prioritaire qu'AgERA5/ERA5-Land déjà confirmés en CC-BY |
| CHELSA climatologies, AgERA5, ERA5-Land | Déjà documentés ci-dessus (CC0 / CC-BY) | Oui | Couvrent l'Amérique latine comme le reste du monde — filet recommandé |

### Recommandation — Amérique latine

1. **Sources nationales réutilisables commercialement, confirmées par fetch** : **Colombie** (IDEAM
   via datos.gov.co, Loi 1712/2014) et **Uruguay** (INUMET, Licencia de Datos Abiertos), ce dernier
   avec seulement 2 stations pour l'instant — utilisable mais peu représentatif à ce stade.
2. **À revérifier avant de trancher** : **Argentine** (CC BY 2.5 AR probable mais smn.gob.ar bloque
   systématiquement le fetch automatisé), **Chili** (accès public confirmé mais usage commercial non
   tranché explicitement), **Mexique** (cadre légal `datos.gob.mx` permissif mais jeu SMN précis
   introuvable en fetch direct), **Équateur** et **République dominicaine** (portails qui rapportent
   des jeux mais bloquent la vérification directe).
3. **Aucune source nationale réutilisable identifiée** : Guatemala, Costa Rica, Cuba, Venezuela,
   Bolivie, Paraguay — pas de portail de données ouvertes exploitable trouvé. **Pérou** est un cas à
   part : un portail existe et se dit « libre accès », mais affiche explicitement « License Not
   Specified » — ne pas confondre accès public et licence de réutilisation. **Brésil** est le piège le
   plus notable : le jeu le plus riche et le mieux structuré de toute la région (Normais
   Climatológicas INMET 1991-2020, station par station) **n'affiche aucune licence** sur sa page de
   téléchargement.
4. **Filet recommandé pour les 11+ pays sans source nationale confirmée** : le même montage que pour
   l'Europe — **Köppen-Geiger Beck et al. 2023 (CC BY 4.0)** pour `climateZone`, et **AgERA5 ou
   ERA5-Land (Copernicus, CC-BY)** calculés une fois hors ligne pour les normales dérivées (Tn/Tx,
   jours de gel, degrés-jours base 10 °C, saisons utiles). Ne pas s'appuyer sur TerraClimate ou CRU TS
   tant que leur licence n'est pas confirmée par fetch direct — AgERA5/ERA5-Land suffisent et sont
   déjà vérifiés.
5. **Pièges identifiés** : portails qui bloquent systématiquement les agents automatisés (Argentine,
   Équateur, République dominicaine, Venezuela via certificat SSL) — à revisiter manuellement plutôt
   qu'à noter comme « non disponible » ; jeux nommés « libre acceso »/« datos abiertos » qui n'ont en
   réalité aucune licence attachée (Pérou, Brésil) ; portails régionaux (CIIFEN, CRC-SAS) présentés
   comme ouverts au public mais sans aucune condition de licence trouvée — à traiter comme inspiration
   seule, pas comme source embarquable.
