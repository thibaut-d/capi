# Villes de référence — calibration de la typologie climatique

Jeu de 50 villes (proche du « ≈45 » demandé, sur les 64 proposées) avec leurs données climatiques
chiffrées, pour vérifier où tombent naturellement les seuils entre les six zones du guide
([guide-plan.md § 2.7](guide-plan.md)) : méditerranéen nord, océanique doux, tempéré continental,
moyenne montagne, nordique continental, subarctique. Données brutes ville par ville :
[climate-reference-cities.csv](climate-reference-cities.csv).

## Méthode

- **Sources** : essentiellement des pages Wikipédia (EN, quelques pages FR pour les petites villes
  françaises) — chaque page a été ouverte par fetch direct avant d'en tirer un chiffre, jamais
  d'URL devinée. Les tableaux climatiques Wikipédia (« weatherbox ») citent eux-mêmes une source
  institutionnelle (Météo-France, DWD, Met Office, AEMET, KNMI, IRM, MET Norway, FMI, DMI, NOAA
  NCEI, ECCC, services météo tchèque/italien/croate…) : c'est cette source qui est indiquée dans
  la colonne « source » du CSV, avec la licence du texte Wikipédia (CC BY-SA 4.0) et, quand elle a
  pu être confirmée, celle des données sous-jacentes. Pour les grandes villes dont l'article
  Wikipédia dépasse la taille récupérable par un fetch, la section « Climate » a été extraite
  isolément via l'API MediaWiki (`action=parse&section=<n>`) plutôt que devinée.
- **Corrections faites en cours de collecte** : deux erreurs de lecture de tableau ont été
  détectées et corrigées par une seconde extraction ciblée avant tout calcul — Bordeaux et
  Biarritz affichaient d'abord des minimales de janvier très négatives (−3,7 °C, −2,6 °C), qui
  étaient en réalité des minimales **record** et non des minimales **moyennes** ; les vraies
  moyennes (3,7 °C et 5,0 °C) ont été revérifiées ligne par ligne dans le tableau. Une confusion
  similaire (jours de gel vs jours sans gel) a été corrigée pour Plymouth.
- **Deux familles de colonnes** :
  - **Mesurées** : latitude, altitude, sous-type Köppen, Tmin du mois le plus froid, Tn et Tx de
    juillet, ensoleillement annuel, pluie juin-août, et — seulement quand la page les donnait
    explicitement — jours de gel par an ou durée de la saison sans gel avec ses dates. Les
    tableaux climatiques Wikipédia ne publient ce dernier chiffre que pour une minorité de villes
    (essentiellement Amérique du Nord et Scandinavie ionisée par Met Norway/ECCC/NOAA) : sur les
    50 villes, seules 8 ont une saison sans gel ou un nombre de jours de gel mesuré et sourcé
    (Fairbanks, Winnipeg, Anchorage, Tromsø, Oslo, Madrid, Plymouth, Saint-Jacques-de-Compostelle,
    Split, Francfort). Pour les 42 autres, la case reste vide plutôt que d'afficher un chiffre
    inventé.
  - **Estimées, formule indiquée** : deux dérivés sont calculés pour les 50 villes à partir des
    deux points mesurés Tn(mois le plus froid) et Tn(juillet), par un modèle sinusoïdal simple
    calé creux en janvier / pic en juillet :
    `Tn(mois m) = Tn_moy + A·cos(2π(m−7)/12)`, avec `Tn_moy = (Tn_froid + Tn_juillet)/2` et
    `A = (Tn_juillet − Tn_froid)/2`. Le **nombre de mois avec Tn≥12 °C** compte les mois où cette
    courbe dépasse 12 °C. Le **GDD base 10 (avril-octobre)** applique le même modèle à la
    température moyenne, avec Tmoy(juillet) mesurée (ou dérivée `(Tn+Tx)/2` quand seule la
    moyenne ou seuls les extrêmes étaient publiés) et une hypothèse **documentée et uniforme**
    Tmoy(mois froid) = Tn(mois froid) + 5 °C (amplitude diurne hivernale type) ; GDD =
    Σ(avr→oct) max(0, Tmoy(mois) − 10) × jours du mois.
  - **Volontairement abandonné** : une estimation sinusoïdale de la « période sans gel » à partir
    des deux mêmes points a été testée puis écartée — elle donne 365 jours pour la plupart des
    villes océaniques et méditerranéennes (le modèle ne voit que la moyenne mensuelle, pas les
    nuits ponctuellement froides), ce qui aurait été un chiffre trompeur affiché comme mesuré.
    Seules les 8 valeurs réellement publiées figurent dans le CSV pour cette colonne ; la Tmin du
    mois le plus froid sert de proxy robuste (disponible pour les 50 villes) pour le tri du
    tableau ci-dessous.
- **Cases vides** : latitude non trouvée dans la page ouverte pour Rome, Madrid, Split, Paris,
  Copenhague, Reykjavik ; ensoleillement annuel non publié pour Bologne, Le Puy-en-Velay,
  Aurillac, Copenhague ; Köppen non explicité par la page pour Gap, Épinal (Chambéry donne un
  Köppen ambigu, noté `Cfb?`).

## Tableau — trié par Tmin du mois le plus froid (proxy du risque de gel)

*(« Zone » = le groupe indiqué dans la demande initiale, pas une reclassification ; les écarts
entre ce groupe et les chiffres sont discutés plus bas.)*

| Ville | Pays | Zone (groupe initial) | Köppen | Tmin froid | Gel/an | Sans gel (mesuré) | Tn juil. | mois Tn≥12°C | GDD avr-oct | Institution source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Fairbanks | US(AK) | Subarctique | Dfb/Dfc | -22.4°C | — | 119 | 11.7°C | 0 | 521 | NOAA |
| Winnipeg | CA | Nordique continental | Dfb | -21.2°C | — | 122 | 13.2°C | 1 | 763 | Environment and Climate Change Canada (1991-2020) |
| Whitehorse | CA | Subarctique | Dfc | -18.9°C | — | — | 8.5°C | 0 | 298 | Environment and Climate Change Canada |
| Montréal | CA | Nordique continental | Dfa/Dfb | -13.5°C | — | — | 16.7°C | 3 | 1206 | Environment and Climate Change Canada (1991-2020) |
| Rovaniemi | FI | Subarctique | Dfc | -13.5°C | — | — | 11.8°C | 0 | 447 | FMI (1991-2020) |
| Minneapolis | US | Nordique continental | Dfa | -12.9°C | — | — | 18.5°C | 3 | 1465 | NOAA (1991-2020) |
| Anchorage | US(AK) | Subarctique | Dfc/Dsb | -11.7°C | — | 101 | 11.6°C | 0 | 746 | NOAA |
| Toronto | CA | Nordique continental | Dfa | -6.7°C | — | — | 18.1°C | 3 | 1477 | Environment Canada (1991-2020) |
| Helsinki | FI | Nordique continental | Dfb | -6.3°C | — | — | 14.5°C | 3 | 878 | FMI (1991-2020) |
| Tromsø | NO | Subarctique | Dfc | -5.6°C | — | 138 | 9°C | 0 | 190 | MET Norway |
| Oslo | NO | Nordique continental | Dfb/Cfb | -4.7°C | — | 176 | 12.5°C | 1 | 828 | MET Norway (Seklima) |
| Gap | FR | Moyenne montagne | (non explicite) | -4.6°C | — | — | 11.4°C | 0 | 1084 | voir CSV |
| Innsbruck | AT | Moyenne montagne | Dfb | -4°C | — | — | 13.9°C | 3 | 1185 | ZAMG |
| Varsovie | PL | Nordique continental | Dfb/Cfb | -4°C | — | — | 14.5°C | 3 | 1144 | IMGW |
| Stockholm | SE | Nordique continental | Dfb | -2.9°C | — | — | 14.8°C | 3 | 1117 | SMHI (1991-2020) |
| Budapest | HU | Tempéré continental | Cfa/Dfa | -2.5°C | — | — | 16.7°C | 3 | 1662 | NOAA/NCEI |
| Berlin | DE | Tempéré continental | Cfb/Dfb | -2.2°C | — | — | 14°C | 3 | 1201 | DWD |
| Munich | DE | Tempéré continental | Cfb/Dfb | -1.8°C | — | — | 14.7°C | 3 | 1270 | DWD |
| Reykjavik | IS | Subarctique | Cfc | -1.7°C | — | — | 9.1°C | 0 | 113 | Icelandic Met Office |
| Le Puy-en-Velay | FR | Moyenne montagne | Cfa | -1.4°C | — | — | 12.4°C | 1 | 1208 | Météo-France |
| Épinal | FR | Moyenne montagne | (non explicite) | -0.9°C | — | — | 13.1°C | 3 | 1200 | Météo-France |
| Chambéry | FR | Moyenne montagne | Cfb? | -0.7°C | — | — | 15°C | 3 | 1587 | Météo-France (1991-2020) |
| Bologne | IT | Méditerranéen nord | Cfa | -0.5°C | — | — | 19.1°C | 5 | 2229 | stations locales (voir note) |
| Prague | CZ | Tempéré continental | Cfb/Dfb | -0.5°C | — | — | 16.6°C | 5 | 1630 | Czech Hydrometeorological Institute |
| Milan | IT | Tempéré continental | Cfa | -0.4°C | — | — | 19.5°C | 5 | 2210 | NOAA NCEI / ISPRA |
| Aurillac | FR | Moyenne montagne | Cfb | -0.4°C | — | — | 13.5°C | 3 | 1315 | Météo-France |
| Strasbourg | FR | Tempéré continental | Cfb/Cfa | -0.2°C | — | — | 14.9°C | 3 | 1489 | Météociel/Infoclimat |
| Francfort | DE | Tempéré continental | Cfb | 0.5°C | 64.1 | — | 14.8°C | 3 | 1491 | DWD |
| Clermont-Ferrand | FR | Moyenne montagne | Cfb | 0.6°C | — | — | 14.5°C | 3 | 1529 | Météo-France (1991-2020) |
| Copenhague | DK | Nordique continental | Cfb | 0.7°C | — | — | 14.3°C | 3 | 1140 | DMI (1981-2010) |
| Amsterdam | NL | Océanique doux | Cfb | 1°C | — | — | 13.5°C | 3 | 1114 | KNMI (1991-2020) |
| Lyon | FR | Tempéré continental | Cfa | 1.1°C | — | — | 17°C | 5 | 1874 | Météociel/NOAA |
| Inverness | UK | Subarctique | Cfb | 1.3°C | — | — | 11.3°C | 0 | 661 | Met Office |
| Bruxelles | BE | Océanique doux | Cfb | 1.4°C | — | — | 14.1°C | 3 | 1241 | IRM/RMI |
| Madrid | ES | Méditerranéen nord | BSk | 3°C | 12.7 | — | 19.5°C | 5 | 2552 | AEMET (1991-2020) |
| Paris | FR | Tempéré continental | Cfb | 3.2°C | — | — | 16.2°C | 5 | 1708 | Météo-France (1991-2020) |
| Rome | IT | Méditerranéen nord | Csa | 3.4°C | — | — | 19.2°C | 5 | 2399 | NOAA NCEI |
| Plymouth | UK | Océanique doux | Cfb | 3.5°C | 13 | — | 13.2°C | 3 | 1025 | Met Office |
| Marseille | FR | Méditerranéen nord | Csa | 3.7°C | — | — | 19.7°C | 5 | 2431 | Météo-France (1991-2020) |
| Bordeaux | FR | Océanique doux | Cfb/Cfa | 3.7°C | — | — | 16.2°C | 5 | 1848 | Météo-France (1991-2020) |
| Dublin | IE | Océanique doux | Cfb | 4.1°C | — | — | 13.5°C | 3 | 1071 | Met Éireann |
| Brest | FR | Océanique doux | Cfb | 4.6°C | — | — | 13.1°C | 3 | 1121 | Météociel / Infoclimat |
| Biarritz | FR | Océanique doux | Cfb | 5°C | — | — | 16.9°C | 5 | 1732 | Météo-France (1991-2020) |
| Londres | UK | Océanique doux | Cfb | 5°C | — | — | 13.2°C | 3 | 1395 | Met Office |
| Saint-Jacques-de-Compostelle | ES | Océanique doux | Cfb | 5.4°C | 13 | — | 14.4°C | 5 | 1596 | AEMET |
| Barcelone | ES | Méditerranéen nord | Csa | 5.5°C | — | — | 20.8°C | 7 | 2414 | AEMET (1991-2020) |
| Nice | FR | Méditerranéen nord | Csa | 5.8°C | — | — | 20.8°C | 7 | 2363 | Météo-France (1991-2020) |
| Split | HR | Méditerranéen nord | Csa/Cfa | 5.9°C | 4.8 | — | 22.8°C | 7 | 2819 | NOAA NCEI + DHMZ (Croatie) |
| Athènes | GR | Méditerranéen nord | Csa | 7.1°C | — | — | 23°C | 7 | 2994 | Observatoire national d'Athènes / HNMS |
| Palerme | IT | Méditerranéen nord | Csa | 8.9°C | — | — | 22.5°C | 9 | 2936 | Servizio Meteorologico (Aeronautica Militare) |

*(Note Bologne : les deux sources citées par Wikipédia pour cette ville sont des sites de
statistiques locales, pas une page institutionnelle directe ; à reconfirmer avant tout usage en
production — voir `zone_capi_remarque` dans le CSV.)*

## Ce que les chiffres montrent

**La Tmin du mois le plus froid ne sépare pas bien les zones.** Le classement ci-dessus est trié
par ce critère parce que c'est le seul disponible pour les 50 villes, mais il mélange largement les
groupes : Winnipeg (Nordique continental, −21,2 °C) est plus froid l'hiver que 5 des 7 villes du
groupe Subarctique (Rovaniemi −13,5 °C, Anchorage −11,7 °C, Tromsø −5,6 °C, Reykjavik −1,7 °C,
Inverness +1,3 °C). Le froid hivernal seul ne dit donc rien de la capacité à cultiver du piment —
c'est cohérent avec le postulat du guide (§ 2.7) qui met l'accent sur la saison chaude, pas sur
l'hiver.

**Le vrai séparateur, c'est l'été : Tn de juillet et mois à Tn≥12 °C.** Le nombre de mois où Tn
modélisé dépasse 12 °C forme des paliers nets :
- **0 mois** : Whitehorse, Rovaniemi, Anchorage, Tromsø, Reykjavik, Inverness — et **Gap**, malgré
  sa latitude méditerranéenne (735 m d'altitude en fond de vallée alpine annule l'effet de
  latitude). C'est le palier le plus bas.
- **1 mois** : Winnipeg, Oslo, Le Puy-en-Velay — le premier accroc au-dessus du plancher, disséminé
  entre les groupes Nordique et Montagne.
- **3 mois** : le gros de Montagne, Tempéré continental et Océanique doux (Innsbruck, Épinal,
  Aurillac, Clermont-Ferrand ; Berlin, Munich, Strasbourg, Francfort ; Amsterdam, Bruxelles,
  Plymouth, Dublin, Brest, Londres).
- **5 mois** : la frontière haute de Tempéré continental (Budapest, Prague, Milan, Lyon, Paris) se
  confond avec le bas de Méditerranéen (Madrid, Rome, Marseille, Bordeaux, Biarritz,
  Saint-Jacques) et avec Bologne — Köppen Cfa, classée « Méditerranéen » dans la demande initiale
  malgré son sous-type continental humide, mais dont les chiffres (GDD 2229, 5 mois ≥12 °C)
  confirment le rattachement.
- **7 à 9 mois** : le noyau chaud méditerranéen (Nice, Barcelone, Split, Athènes, Palerme).

**Le GDD (avril-octobre) confirme un vrai plancher entre Méditerranéen et tout le reste.** Les 9
villes du groupe Méditerranéen s'étalent de 2210 (Milan) à 2994 (Athènes) ; la ville non
méditerranéenne la plus « chaude » de l'échantillon est Lyon à 1874 — un écart net d'environ 350
points GDD qui sépare proprement le groupe Méditerranéen de tout le reste, **sauf Milan**, classée
« Tempéré continental » dans la demande initiale mais dont le GDD (2210) et les mois ≥12 °C (5)
tombent exactement dans la fourchette méditerranéenne : c'est le cas limite explicitement pointé
par l'énoncé (« Milan (Cfa) »), et les chiffres le confirment comme authentiquement ambigu, à la
différence de Bologne.

**Nordique continental et Subarctique se chevauchent sur le seuil GDD ~750-800**, pas sur la
température hivernale : Winnipeg (Nordique, GDD 763, 1 mois ≥12 °C, saison sans gel mesurée de 122
jours) et Anchorage (Subarctique, GDD 746, 0 mois ≥12 °C, saison sans gel mesurée de 101 jours)
sont presque à égalité de GDD malgré un hiver radicalement différent (−21,2 °C contre −11,7 °C).
Le nombre de mois ≥12 °C (1 contre 0) et la saison sans gel (122 j contre 101 j) sont les deux
indicateurs qui les séparent réellement, pas la Tmin.

**Villes ambiguës identifiées (détail et justification dans la colonne `zone_capi_remarque` du
CSV)** :
- **Milan** — chiffres méditerranéens, groupée Tempéré continental : cas limite confirmé.
- **Bologne** — Köppen Cfa (pas Csa) mais chiffres méditerranéens cohérents avec son groupe : pas
  d'ambiguïté de zone, juste une étiquette Köppen trompeuse.
- **Reykjavik et Inverness** — hivers doux (Köppen Cfc et Cfb, jamais de vrai froid continental),
  regroupées « Subarctique » dans la demande initiale sur la seule base de leur été frais (0 mois
  ≥12 °C) ; climatiquement plus proches d'un océanique très frais que d'un subarctique continental
  comme Rovaniemi ou Whitehorse.
- **Winnipeg** — voir le chevauchement GDD ci-dessus avec Anchorage.
- **Le Puy-en-Velay** — le plus frais du groupe Montagne en été (1 mois ≥12 °C, comme Winnipeg et
  Oslo), à un niveau plus proche du registre Nordique que du reste de son groupe (Innsbruck,
  Aurillac, Épinal, Clermont-Ferrand : tous à 3 mois) — pur effet d'altitude (744 m) sur une
  latitude pourtant méridionale.
- **Gap** — 0 mois ≥12 °C comme les villes subarctiques, malgré sa latitude méditerranéenne : même
  mécanisme qu'au Puy, amplifié par l'altitude (735 m) en fond de vallée alpine encaissée.

**Écarts intra-zone confirmés.** Le groupe Montagne s'étale de GDD 1084 (Gap) à 1587 (Chambéry) et
de 0 à 3 mois ≥12 °C : aussi large que l'écart entre deux zones voisines, ce qui confirme la note
déjà présente dans [2026-09-17-setup-input-and-derivation-design.md § 3.5](../superpowers/specs/2026-09-17-setup-input-and-derivation-design.md)
sur la nécessité de corriger par l'altitude station par station plutôt que par zone forfaitaire.

## Limites et données manquantes

- 42 villes sur 50 n'ont pas de jours de gel / saison sans gel mesurés dans la page Wikipédia
  ouverte — cette donnée existe presque systématiquement pour les stations Météo-France (fiches
  climatologiques) mais n'est pas toujours reprise dans le tableau Wikipédia de la ville ; l'obtenir
  pour les 42 villes restantes demanderait d'interroger les portails nationaux un par un (hors
  budget de cette passe : 30 WebSearch / 80 WebFetch, dont 75 déjà utilisés ici).
- GDD et « mois Tn≥12 °C » sont des **estimations** à partir de deux points mesurés (mois le plus
  froid, juillet), pas des moyennes mensuelles complètes — la formule est indiquée ci-dessus,
  volontairement simple et uniforme sur les 50 villes pour rester comparable, mais elle ne capture
  ni les asymétries printemps/automne des climats continentaux ni les écarts ville par ville dans
  l'amplitude diurne hivernale (hypothèse +5 °C appliquée partout).
- Latitude manquante pour Rome, Madrid, Split, Paris, Copenhague, Reykjavik (non trouvée dans la
  page ouverte, non recherchée ailleurs pour respecter le budget).
- Licence des données sous-jacentes non confirmée en détail pour Bologne (sites de statistiques
  locales italiennes) et pour les données SMHI (Suède, rapportées CC BY 4.0 mais non confirmées par
  fetch direct — cohérent avec le constat déjà fait dans
  [climate-data-notes.md](climate-data-notes.md)).

## Recalcul sur les douze moyennes mensuelles (2026-09-18)

Le modèle sinusoïdal à deux points surestimait la somme de chaleur des climats océaniques et
nordiques (il prolonge l'été symétriquement autour de juillet, alors que ces climats ont des
printemps froids) : jusqu'à −300 GDD pour Stockholm, Copenhague, Dublin, Anchorage. Les colonnes
`gdd_base10_avr_oct_12moyennes` et `mois_tn_sup_12C_12moyennes` du CSV sont désormais calculées
sur les **douze moyennes mensuelles** (Tmoy quand la page la donne, sinon (Tx + Tn)/2) lues dans
le tableau de normales de la page Wikipédia indiquée (`page_12moyennes`), 1991-2020 quand la page
propose plusieurs stations ; les anciennes valeurs sont conservées dans `gdd_modele_2points` et
`mois_modele_2points`. Formule : GDD10 = Σ(avril→octobre) max(0, Tmoy(mois) − 10) × jours du mois ;
mois Tn ≥ 12 = nombre de mois dont la Tn moyenne mesurée atteint 12 °C. Quatre villes ajoutées
(Bucarest, Kiev, Belgrade, Vienne) pour la vérification du sous-cas « chaud mais court ». Écarts
de station à noter : Gap (page EN, station de vallée : Tn juillet 13,8 contre 11,4 sur la page FR),
Londres (Heathrow 1991-2020 : 14,2 contre 13,2), Oslo (Blindern : 13,4 contre 12,5).

| Ville | GDD10 (2 points → 12 moyennes) | mois Tn ≥ 12 | Tn juil. | Tn mois froid | Cases | Page lue |
| --- | --- | --- | --- | --- | --- | --- |
| Reykjavik | 113 → **81** | 0 | 9.1 | -1.9 | E4 × H1 | Template:Reykjavík weatherbox |
| Tromso | 190 → **112** | 0 | 9 | -5.6 | E4 × H2 | Tromsø |
| Whitehorse | 298 → **313** | 0 | 8.5 | -18.9 | E4 × H2 | Template:Whitehorse weatherbox |
| Rovaniemi | 447 → **345** | 0 | 11.8 | -13.5 | E4 × H2 | Rovaniemi |
| Anchorage | 746 → **394** | 0 | 11.6 | -11.7 | E4 × H2 | Template:Anchorage weatherbox |
| Inverness | 661 → **512** | 0 | 11.3 | 1.3 | E4 × H1 | Inverness |
| Fairbanks | 521 → **533** | 0 | 11.7 | -27.3 | E4 × H2 | Fairbanks, Alaska |
| Helsinki | 878 → **693** | 2 | 14.5 | -6.3 | E3 × H2 | Helsinki |
| Oslo | 828 → **703** | 2 | 13.4 | -4.7 | E3 × H1 | Oslo |
| Dublin | 1071 → **806** | 2 | 13.5 | 4.1 | E3 × H1 | Dublin (Tmoy = (Tx+Tn)/2) |
| Stockholm | 1117 → **816** | 2 | 14.8 | -3.2 | E3 × H1 | Stockholm |
| Copenhague | 1140 → **852** | 2 | 14.3 | 0.7 | E3 × H1 | Copenhagen |
| Plymouth | 1025 → **870** | 2 | 13.2 | 3.9 | E3 × H1 | Plymouth |
| Winnipeg | 763 → **910** | 1 | 13.2 | -21.2 | E3 × H2 | Template:Winnipeg weatherbox |
| Brest | 1121 → **935** | 2 | 13.1 | 4.3 | E3 × H1 | Brest, France |
| Amsterdam | 1114 → **975** | 2 | 13.5 | 1 | E3 × H1 | Amsterdam |
| Épinal | 1200 → **1048** | 2 | 13.2 | -0.9 | E3 × H1 | Épinal |
| Bruxelles | 1241 → **1060** | 3 | 14.1 | 1.4 | E3 × H1 | Brussels |
| Le Puy-en-Velay | 1208 → **1061** | 2 | 12.4 | -1.4 | E3 × H1 | Le Puy-en-Velay |
| Varsovie | 1144 → **1067** | 3 | 14.5 | -4 | E3 × H1 | Warsaw |
| Berlin | 1201 → **1082** | 2 | 14 | -2.2 | E3 × H1 | Berlin |
| Munich | 1270 → **1106** | 3 | 14.7 | -1.8 | E3 × H1 | Munich |
| Londres | 1395 → **1131** | 3 | 14.2 | 2.7 | E3 × H1 | Template:London weatherbox |
| Innsbruck | 1185 → **1149** | 3 | 13.1 | -4.5 | E3 × H1 | Innsbruck |
| Aurillac | 1315 → **1177** | 2 | 13.5 | -0.4 | E3 × H1 | Aurillac |
| Kiev | — → **1288** | 3 | 16.7 | -5.5 | E2 × H2 | Kyiv |
| Montréal | 1206 → **1306** | 3 | 17.9 | -12.4 | E2 × H2 | Climate of Montreal |
| Francfort | 1491 → **1339** | 3 | 14.8 | 0.4 | E2 × H1 | Frankfurt |
| Strasbourg | 1489 → **1354** | 3 | 14.9 | -0.2 | E2 × H1 | Strasbourg |
| Gap | 1084 → **1369** | 2 | 13.8 | -1.4 | E2 × H1 | Gap, Hautes-Alpes |
| Clermont-Ferrand | 1529 → **1379** | 3 | 14.5 | 0.6 | E2 × H1 | Clermont-Ferrand |
| Minneapolis | 1465 → **1449** | 3 | 17.8 | -13.6 | E2 × H2 | FR Minneapolis |
| Prague | 1630 → **1455** | 4 | 16.6 | -0.5 | E2 × H1 | Prague |
| Chambéry | 1587 → **1464** | 3 | 15 | -0.7 | E2 × H1 | Chambéry |
| Toronto | 1477 → **1464** | 4 | 18.1 | -6.7 | E2 × H2 | Template:Toronto weatherbox |
| Saint-Jacques-de-Compostelle | 1596 → **1479** | 4 | 14.4 | 5.4 | E2 × H0 | Santiago de Compostela |
| Paris | 1708 → **1583** | 4 | 16 | 3.4 | E2 × H1 | Climate of Paris |
| Bucarest | — → **1599** | 3 | 15.6 | -5 | E2 × H1 | Bucharest |
| Budapest | 1662 → **1623** | 4 | 16.7 | -2.5 | E2 × H1 | Budapest |
| Biarritz | 1732 → **1660** | 4 | 16.9 | 4.9 | E2 × H1 | Biarritz |
| Lyon | 1874 → **1697** | 4 | 17 | 1.1 | E2 × H1 | Lyon |
| Bordeaux | 1848 → **1745** | 4 | 16.2 | 3.6 | E2 × H1 | Bordeaux |
| Vienne | — → **1748** | 5 | 17.7 | -0.1 | E2 × H1 | Vienna |
| Belgrade | — → **1932** | 5 | 18.4 | -0.7 | E2 × H1 | Belgrade |
| Milan | 2210 → **2106** | 5 | 19.3 | -0.4 | E1 × H1 | Template:Milan weatherbox |
| Bologne | 2229 → **2134** | 5 | 19.1 | -0.5 | E1 × H1 | Bologna |
| Nice | 2363 → **2159** | 6 | 20.8 | 5.8 | E1 × H0 | Nice |
| Madrid | 2552 → **2211** | 4 | 19.5 | 3 | E1 × H1 | Climate of Madrid |
| Marseille | 2431 → **2242** | 6 | 19.7 | 3.6 | E1 × H1 | Marseille |
| Barcelone | 2414 → **2266** | 6 | 20.8 | 5.5 | E1 × H0 | Barcelona |
| Rome | 2399 → **2370** | 6 | 19.3 | 3.2 | E1 × H1 | Rome |
| Split | 2819 → **2496** | 6 | 22.8 | 5.9 | E1 × H0 | Split, Croatia |
| Palerme | 2936 → **2722** | 8 | 22.5 | 8.9 | E1 × H0 | Palermo |
| Athènes | 2994 → **3034** | 8 | 24.2 | 7.1 | E1 × H0 | Athens |

Ce que le recalcul change : le trou entre E2 et E1 tient (Belgrade 1 932 → Milan 2 106) ; le seuil
E3/E2 à 1 250 fait basculer **Londres (1 131), Munich (1 106), Innsbruck (1 149) et Aurillac (1 177)
en E3** — cohérent avec la pratique (serre recommandée à Londres et en Bavière) ; Helsinki (693)
tombe sous 700 mais garde deux mois de nuits ≥ 12 °C et reste E3 par la règle « GDD ≥ 700 ou Tn
juillet ≥ 12 » ; Anchorage (394) rejoint franchement E4 ; Winnipeg monte à 910 (son été continental
court mais net) ; Gap monte à 1 369 mais avec des nuits à 13,8 °C reste une ville de montagne.
