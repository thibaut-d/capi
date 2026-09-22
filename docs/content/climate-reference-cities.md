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

## Extension au Canada et aux États-Unis (2026-09-18)

53 villes ajoutées, mêmes métriques, douze moyennes mensuelles des tableaux Wikipédia (normales
1991-2020 ECCC / NOAA, tables en °F converties). Elles testent la typologie hors d'Europe et font
apparaître des combinaisons que l'Europe ne montre pas.

| Ville | Pays | GDD10 | mois Tn ≥ 12 | Tn juil. | Tx juil. | Tn mois froid | Cases | Modificateurs | Zone | Remarque |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Yellowknife | CA | 474 | 1 | 12.6 | 21.5 | -29.4 | E4 × H2 | — | 9 Subarctique et subpolaire |  |
| St. John's | CA | 496 | 1 | 11.2 | 20.9 | -8.4 | E4 × H2 | — | 9 Subarctique et subpolaire |  |
| Calgary | CA | 562 | 0 | 10.2 | 23.5 | -13.5 | E4 × H2 | — | 9 Subarctique et subpolaire | E4 malgré 51° N : altitude 1 045 m, chinook |
| Thunder Bay | CA | 684 | 0 | 11 | 24.9 | -19.2 | E4 × H2 | — | 9 Subarctique et subpolaire | E4 limite |
| Edmonton | CA | 743 | 1 | 12.6 | 23.5 | -14.7 | E3 × H2 | nuits fraîches | 8 Nordique et continental frais |  |
| Regina | CA | 792 | 0 | 11.6 | 25.6 | -20 | E4 × H2 | — | 8 Nordique et continental frais | nuits < 12 °C |
| Victoria (BC) | CA | 796 | 1 | 11.9 | 20.6 | 3.6 | E4 × H1 | — | 5 Océanique frais | nuits fraîches, gel rare |
| Québec | CA | 850 | 2 | 13.5 | 25.9 | -17.7 | E3 × H2 | nuits fraîches | 8 Nordique et continental frais |  |
| Duluth | US | 856 | 2 | 14.4 | 24.5 | -14.6 | E3 × H2 | nuits fraîches | 8 Nordique et continental frais |  |
| Saskatoon | CA | 862 | 1 | 12.6 | 25.3 | -19 | E3 × H2 | nuits fraîches | 8 Nordique et continental frais |  |
| Halifax | CA | 886 | 2 | 14.2 | 24.2 | -10.1 | E3 × H2 | nuits fraîches | 8 Nordique et continental frais | maritime : hiver −10 mais été frais |
| Vancouver | CA | 941 | 2 | 13.9 | 22.4 | 1.2 | E3 × H1 | nuits fraîches | 5 Océanique frais |  |
| Kelowna | CA | 997 | 0 | 11.3 | 28.5 | -6.3 | E4 × H2 | — | 6 Moyenne montagne | vallée : journées chaudes, nuits 11 °C |
| Ottawa | CA | 1192 | 3 | 15.4 | 27 | -14.3 | E3 × H2 | — | 7 Continental à été chaud et court | GDD 1 192 : limite E3/E2, hiver −14 |
| Portland (ME) | US | 1201 | 3 | 16.2 | 26.4 | -9.1 | E3 × H2 | — | 8 Nordique et continental frais | E3 limite (1 201) |
| Spokane | US | 1205 | 2 | 14.2 | 29.1 | -4.3 | E3 × H1 | nuits fraîches | 6 Moyenne montagne | plateau sec, nuits 14 °C |
| San Francisco | US | 1205 | 4 | 12.4 | 19.1 | 8.1 | E3 × H0 | nuits fraîches | 5 Océanique frais | E3 × H0 : long mais frais, hivernage dehors possible — le cas extrême |
| Seattle | US | 1222 | 3 | 13.8 | 25.2 | 2.8 | E3 × H1 | nuits fraîches | 5 Océanique frais |  |
| Fargo | US | 1241 | 3 | 15.2 | 27.8 | -17.1 | E3 × H2 | — | 8 Nordique et continental frais | E3 limite (1 241), hiver −17 |
| Billings | US | 1297 | 2 | 15.2 | 30.7 | -7.8 | E2 × H2 | — | 7 Continental à été chaud et court |  |
| Buffalo | US | 1394 | 4 | 17.3 | 26.8 | -7.2 | E2 × H2 | — | 7 Continental à été chaud et court |  |
| Burlington (VT) | US | 1397 | 3 | 16.9 | 28 | -10.6 | E2 × H2 | — | 7 Continental à été chaud et court |  |
| Portland (OR) | US | 1501 | 4 | 14.7 | 27.7 | 2.3 | E2 × H1 | nuits fraîches | 3 Océanique à été doux |  |
| Milwaukee | US | 1501 | 4 | 18.2 | 27.7 | -8.2 | E2 × H2 | — | 7 Continental à été chaud et court |  |
| Boston | US | 1596 | 4 | 18.9 | 27.8 | -4.9 | E2 × H1 | — | 4 Tempéré de plaine | E2 haut × H1 |
| Detroit | US | 1611 | 4 | 18 | 28.7 | -7.1 | E2 × H2 | — | 7 Continental à été chaud et court |  |
| Pittsburgh | US | 1623 | 4 | 17.4 | 28.3 | -5.9 | E2 × H2 | — | 7 Continental à été chaud et court |  |
| Denver | US | 1709 | 3 | 16.6 | 33 | -6.3 | E2 × H2 | — | 7 Continental à été chaud et court | E2 × H2 à 1 600 m, journées chaudes |
| Cleveland | US | 1715 | 4 | 18.5 | 28.7 | -5.4 | E2 × H2 | — | 7 Continental à été chaud et court | E2 haut |
| Boise | US | 1726 | 3 | 16.6 | 33.7 | -3.7 | E2 × H1 | — | 4 Tempéré de plaine | variante sèche |
| Chicago | US | 1862 | 4 | 20.1 | 29.6 | -6.9 | E1 × H2 | — | 10 Continental à été chaud | E1 par les nuits (20 °C) malgré 1 862 |
| Omaha | US | 1972 | 4 | 20 | 31.2 | -9.3 | E1 × H2 | — | 10 Continental à été chaud |  |
| Salt Lake City | US | 2014 | 4 | 20.1 | 34.4 | -4.3 | E1 × H1 | — | 10 Continental à été chaud | E1 limite (2 014) × H1 limite (−4,3) |
| New York | US | 2037 | 5 | 21.2 | 29.4 | -2.3 | E1 × H1 | nuits chaudes | 2 Subtropical humide et méditerranéen intérieur | subtropical humide |
| Philadelphie | US | 2143 | 5 | 20.9 | 31 | -3.3 | E1 × H1 | — | 2 Subtropical humide et méditerranéen intérieur | subtropical humide |
| San Diego | US | 2175 | 9 | 18.9 | 24.1 | 9.9 | E1 × H0 | — | 1 Méditerranéen littoral |  |
| Albuquerque | US | 2271 | 4 | 19.2 | 32.9 | -3.1 | E1 × H1 | — | 2 Subtropical humide et méditerranéen intérieur | haute altitude sèche |
| Sacramento | US | 2314 | 4 | 15.1 | 33.7 | 3.6 | E1 × H1 | — | 2 Subtropical humide et méditerranéen intérieur | E1 par la somme de chaleur, nuits 15 °C : grande amplitude |
| Nashville | US | 2357 | 5 | 19.4 | 32.2 | -2.7 | E1 × H1 | — | 2 Subtropical humide et méditerranéen intérieur | subtropical chaud |
| Kansas City | US | 2363 | 5 | 22.2 | 32.3 | -5.4 | E1 × H2 | nuits chaudes | 10 Continental à été chaud |  |
| Los Angeles | US | 2371 | 7 | 18.2 | 27.8 | 9 | E1 × H0 | — | 1 Méditerranéen littoral |  |
| St. Louis | US | 2397 | 5 | 21.7 | 32 | -4.6 | E1 × H1 | nuits chaudes | 10 Continental à été chaud | H1 limite |
| Washington | US | 2470 | 5 | 22.4 | 32 | -1.1 | E1 × H1 | nuits chaudes | 2 Subtropical humide et méditerranéen intérieur | subtropical humide |
| Raleigh | US | 2546 | 5 | 21.2 | 32.7 | -0.1 | E1 × H1 | nuits chaudes | 2 Subtropical humide et méditerranéen intérieur | subtropical chaud |
| Charlotte | US | 2552 | 5 | 21.1 | 32.4 | -0.1 | E1 × H1 | nuits chaudes | 2 Subtropical humide et méditerranéen intérieur | subtropical chaud |
| Oklahoma City | US | 2562 | 5 | 21.3 | 33.9 | -2.8 | E1 × H1 | nuits chaudes | 2 Subtropical humide et méditerranéen intérieur | subtropical chaud, H1 |
| Atlanta | US | 2772 | 6 | 22.1 | 32.3 | 2 | E1 × H1 | nuits chaudes | 2 Subtropical humide et méditerranéen intérieur | subtropical chaud |
| Dallas | US | 3390 | 7 | 25.4 | 36.1 | 3.3 | E1 × H1 | nuits chaudes | hors périmètre | hors périmètre : subtropical chaud sans saison courte |
| La Nouvelle-Orléans | US | 3413 | 9 | 24.7 | 33 | 7.8 | E1 × H0 | nuits chaudes | hors périmètre | hors périmètre |
| Houston | US | 3484 | 9 | 24.8 | 33.8 | 7.8 | E1 × H0 | nuits chaudes | hors périmètre | hors périmètre |
| Miami | US | 3749 | 12 | 25.3 | 32.6 | 16.1 | E1 × H0 | nuits chaudes | hors périmètre | hors périmètre : tropical |
| Las Vegas | US | 3767 | 7 | 27.8 | 40.3 | 4.2 | E1 × H1 | nuits chaudes | hors périmètre | hors périmètre : désert |
| Phoenix | US | 4304 | 9 | 29.2 | 41.4 | 7.4 | E1 × H0 | nuits chaudes | hors périmètre | hors périmètre : désert |

Ce que l'Amérique du Nord ajoute :

- **Une combinaison absente d'Europe : été chaud × hiver rigoureux** (E1 × H2) — Chicago (nuits de
  juillet 20 °C, janvier −7), Kansas City (22 / −5), St. Louis, Omaha, Salt Lake City. Toute variété
  mûrit dehors, mais le plant se rentre obligatoirement en intérieur chauffé : c'est une **dixième
  zone, « continental à été chaud »**, qui n'a pas d'équivalent européen (au mieux le sud de l'Ukraine
  et le nord de la Bulgarie).
- **La nuit de juillet n'est pas un critère de case, c'est un modificateur.** Sacramento (GDD 2 314,
  nuits 15 °C) et Boise (1 726, nuits 16,6) ont des journées à 33 °C : la somme de chaleur suffit à
  tout faire mûrir, les nuits fraîches jouent sur la nouaison et la forme des fruits, pas sur la
  case. À l'inverse, Chicago atteint E1 par ses nuits à 20 °C malgré 1 862 GDD (avril froid). Règle
  révisée : E1 = GDD ≥ 2 000, ou GDD ≥ 1 800 avec Tn juillet ≥ 19 °C ; « nuits fraîches » = Tn
  juillet < 15 °C, « nuits chaudes » = ≥ 21 °C.
- **Le sous-cas « chaud mais court » est confirmé et peuplé** : Detroit, Cleveland, Milwaukee,
  Pittsburgh, Buffalo, Burlington, Billings, Denver (à 1 600 m), Ottawa (limite) — E2 × H2 partout.
- **San Francisco est le cas extrême du « long mais frais »** : E3 × H0 — jamais de gel, mais des
  nuits de juillet à 12,4 °C et 1 205 GDD ; le piment y est réputé difficile. La zone océanique
  fraîche admet donc un hiver H0.
- **Les Prairies et l'Est canadien** (Regina, Saskatoon, Edmonton, Winnipeg, Québec, Halifax,
  Fargo, Duluth, Portland ME) sont E3 × H2 sans les jours longs scandinaves : la zone 8 devient
  « nordique et continental frais ». Calgary (562, nuits 10 °C à 1 045 m), Thunder Bay, St. John's
  et Yellowknife sont E4.
- **Hors périmètre** (ni saison courte ni hiver) : Houston, La Nouvelle-Orléans, Miami, Dallas,
  Phoenix, Las Vegas ; le Sud-Est subtropical (Atlanta, Charlotte, Raleigh, Nashville, Oklahoma City)
  est E1 × H1 et rejoint la zone 2, dont le nom s'élargit à « subtropical humide ».

## Complément européen (2026-09-19)

49 villes ajoutées pour couvrir le Portugal, l'Espagne intérieure et du sud, l'Italie, les îles
britanniques du nord, l'Allemagne, les Alpes, la Baltique, les Balkans occidentaux, la Norvège
atlantique et le nord de la Scandinavie ; même méthode (douze moyennes mensuelles Wikipédia, normales
1991-2020, station indiquée).

| Ville | Pays | GDD10 | mois Tn ≥ 12 | Tn juil. | Tx juil. | Tn mois froid | Cases | Modificateurs | Zone | Remarque |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Trondheim | NO | 348 | 0 | 11.6 | 19.9 | -4.1 | E4 × H1 | — | 9 Subarctique et subpolaire |  |
| Luleå | SE | 434 | 1 | 12.4 | 20.5 | -13.4 | E4 × H2 | — | 9 Subarctique et subpolaire |  |
| Oulu | FI | 461 | 1 | 12.4 | 21.1 | -12.1 | E4 × H2 | — | 9 Subarctique et subpolaire |  |
| Bergen | NO | 549 | 2 | 12.4 | 19.6 | 0.1 | E4 × H1 | — | 9 Subarctique et subpolaire | E4 : subpolaire océanique |
| Édimbourg | UK | 573 | 0 | 11.6 | 19.3 | 1.6 | E4 × H1 | — | 9 Subarctique et subpolaire | E4 : subpolaire océanique, comme Inverness |
| Cork | IE | 579 | 0 | 11.7 | 18.6 | 3.2 | E4 × H1 | — | 9 Subarctique et subpolaire | E4 malgré 51° N et hiver doux |
| Belfast | UK | 622 | 0 | 11.6 | 19.7 | 2.1 | E4 × H1 | — | 9 Subarctique et subpolaire | E4 |
| Tallinn | EE | 638 | 2 | 13.1 | 22.2 | -6.2 | E3 × H2 | nuits fraîches | 8 Nordique et continental frais | E3 par les nuits (13,1) avec 638 |
| Manchester | UK | 748 | 2 | 12.5 | 20.6 | 1.7 | E3 × H1 | nuits fraîches | 5 Océanique frais | E3 limite (748) |
| Gdańsk | PL | 776 | 2 | 14.2 | 22.6 | -3.3 | E3 × H1 | nuits fraîches | 8 Nordique et continental frais |  |
| Vilnius | LT | 856 | 2 | 13.6 | 23.8 | -6 | E3 × H2 | nuits fraîches | 8 Nordique et continental frais |  |
| Malmö | SE | 867 | 2 | 13.7 | 22.7 | -1 | E3 × H1 | nuits fraîches | 8 Nordique et continental frais | E3 × H1 |
| Hambourg | DE | 910 | 2 | 13.3 | 23.2 | -0.5 | E3 × H1 | nuits fraîches | 5 Océanique frais |  |
| Riga | LV | 942 | 3 | 14.9 | 23.8 | -4.6 | E3 × H1 | nuits fraîches | 8 Nordique et continental frais |  |
| Luxembourg | LU | 969 | 2 | 13.8 | 23.9 | -1 | E3 × H1 | nuits fraîches | 8 Nordique et continental frais | E3 × H1 continental frais |
| Zurich | CH | 1002 | 3 | 14.4 | 24.3 | -1.4 | E3 × H1 | nuits fraîches | 6 Moyenne montagne | plateau suisse 556 m, E3 |
| Cracovie | PL | 1033 | 3 | 13.8 | 25.3 | -4.7 | E3 × H1 | nuits fraîches | 8 Nordique et continental frais | E3 × H1 limite |
| Dresde | DE | 1055 | 3 | 14.3 | 24.5 | -2 | E3 × H1 | nuits fraîches | 8 Nordique et continental frais | E3 × H1 continental frais |
| Cologne | DE | 1063 | 2 | 13.3 | 24.9 | 0 | E3 × H1 | nuits fraîches | 5 Océanique frais | E3 malgré un hiver doux |
| Lille | FR | 1115 | 3 | 14.2 | 23.7 | 1.7 | E3 × H1 | nuits fraîches | 5 Océanique frais |  |
| Stuttgart | DE | 1198 | 3 | 15 | 25.2 | -0.6 | E3 × H1 | — | 8 Nordique et continental frais | E3 limite (1 198) |
| Genève | CH | 1256 | 3 | 14.6 | 26.7 | -1.1 | E2 × H1 | nuits fraîches | 4 Tempéré de plaine | E2 limite (1 256) |
| Dijon | FR | 1324 | 3 | 14.9 | 26.7 | -0.2 | E2 × H1 | nuits fraîches | 4 Tempéré de plaine |  |
| Nantes | FR | 1348 | 3 | 14.3 | 25.1 | 3 | E2 × H1 | nuits fraîches | 3 Océanique à été doux |  |
| Graz | AT | 1415 | 3 | 15.1 | 25.9 | -2.8 | E2 × H1 | — | 4 Tempéré de plaine |  |
| Sofia | BG | 1443 | 3 | 15.3 | 27.8 | -3.9 | E2 × H1 | — | 4 Tempéré de plaine | 550 m |
| Ljubljana | SI | 1480 | 3 | 16 | 27.9 | -1.7 | E2 × H1 | — | 4 Tempéré de plaine |  |
| Bratislava | SK | 1485 | 3 | 16.2 | 28 | -2.8 | E2 × H1 | — | 4 Tempéré de plaine |  |
| Zagreb | HR | 1589 | 3 | 16.2 | 28.1 | -2 | E2 × H1 | — | 4 Tempéré de plaine |  |
| Valladolid | ES | 1642 | 3 | 14.4 | 30.9 | 0.7 | E2 × H1 | nuits fraîches | 4 Tempéré de plaine | variante sèche, nuits 14 °C, altitude 735 m |
| Porto | PT | 1686 | 6 | 15.5 | 24.3 | 6.4 | E2 × H0 | — | 3 Océanique à été doux | E2 × H0 : océanique à été doux sans gel, six mois de nuits ≥ 12 |
| Bilbao | ES | 1696 | 4 | 15.8 | 25.4 | 5.1 | E2 × H0 | — | 3 Océanique à été doux | E2 × H0 |
| Turin | IT | 1794 | 4 | 17.4 | 29 | -1.5 | E2 × H1 | — | 4 Tempéré de plaine | plaine du Pô ouest, E2 haut |
| Toulouse | FR | 1819 | 4 | 17 | 28.2 | 2.9 | E2 × H1 | — | 4 Tempéré de plaine | E2 haut (1 819), presque E1 |
| Bolzano | IT | 1876 | 5 | 17.1 | 29.8 | -2.7 | E2 × H1 | — | 4 Tempéré de plaine | vallée alpine chaude, E2 haut |
| Grenoble | FR | 1882 | 4 | 16.8 | 30.5 | -0.1 | E2 × H1 | — | 4 Tempéré de plaine | E2 haut, cuvette chaude |
| Venise | IT | 1951 | 5 | 19.2 | 28.5 | 0.1 | E1 × H1 | — | 2 Subtropical humide et méditerranéen intérieur | E1 par les nuits (19,2) avec 1 951 |
| Ajaccio | FR | 2037 | 5 | 17.7 | 28.6 | 4.3 | E1 × H1 | — | 2 Subtropical humide et méditerranéen intérieur | E1 × H1 limite (4,3) |
| Florence | IT | 2226 | 4 | 18.4 | 32.3 | 2.1 | E1 × H1 | — | 2 Subtropical humide et méditerranéen intérieur |  |
| Bari | IT | 2285 | 6 | 20 | 30.6 | 4.1 | E1 × H1 | — | 1 Méditerranéen littoral | H1 limite |
| Lisbonne | PT | 2289 | 7 | 18.2 | 28.2 | 8.6 | E1 × H0 | — | 1 Méditerranéen littoral | Csb : E1 × H0 à nuits 18 °C |
| Saragosse | ES | 2309 | 5 | 18.6 | 32.8 | 2.9 | E1 × H1 | — | 2 Subtropical humide et méditerranéen intérieur | sec, vent |
| Naples | IT | 2425 | 6 | 20.9 | 30.4 | 4.7 | E1 × H1 | — | 1 Méditerranéen littoral | H1 limite (4,7) : gel rare |
| Cagliari | IT | 2446 | 6 | 19.9 | 31.7 | 5.1 | E1 × H0 | — | 1 Méditerranéen littoral | H1 limite |
| Thessalonique | GR | 2575 | 6 | 21.8 | 32.3 | 3.4 | E1 × H1 | nuits chaudes | 2 Subtropical humide et méditerranéen intérieur |  |
| Palma | ES | 2608 | 8 | 22.4 | 29.7 | 8.4 | E1 × H0 | nuits chaudes | 1 Méditerranéen littoral |  |
| La Valette | MT | 2810 | 8 | 22.1 | 31.7 | 9.5 | E1 × H0 | nuits chaudes | hors périmètre | hors périmètre |
| Séville | ES | 2993 | 6 | 20.7 | 36.3 | 6 | E1 × H0 | — | 1 Méditerranéen littoral | très chaud, hors saison courte |
| Nicosie | CY | 3263 | 6 | 22.6 | 37.5 | 5.7 | E1 × H0 | nuits chaudes | hors périmètre | hors périmètre |

Ce que le complément européen montre :

- **Les îles britanniques du nord et la Norvège atlantique sont E4** : Édimbourg 573, Cork 579,
  Belfast 622, Bergen 549 (nuits 11,6-12,4 °C) — hiver doux mais été insuffisant, le même cas
  qu'Inverness et Reykjavik : piment en serre seulement. Manchester (748) est à la limite E3.
- **Règle E3/E4 précisée** : E4 = GDD10 < 700 **et** nuits de juillet < 13 °C ; Tallinn (638 mais
  13,1 °C) et Helsinki (693, 14,5 °C) restent E3.
- **Le « continental frais à hiver modéré »** (E3 × H1 sans humidité océanique) existe en Europe
  centrale : Dresde, Stuttgart, Cracovie, Luxembourg, Malmö, Gdańsk — la zone 8 « nordique et
  continental frais » les accueille, l'hiver H1 ou H2 changeant seulement la façon de rentrer.
- **La façade atlantique ibérique** donne E2 × H0 (Porto 1 686 avec six mois de nuits ≥ 12, Bilbao
  1 696) : océanique à été doux **sans gel**, hivernage dehors possible sous protection.
- **La plaine du Pô n'est pas homogène** : Turin 1 794 (E2, zone 4), Venise 1 951 mais nuits à 19,2
  (E1, zone 2), Bologne 2 134 (E1). Bolzano (vallée alpine) atteint 1 876.
- **Toulouse (1 819), Grenoble (1 882), Bolzano (1 876)** forment le haut de E2 en Europe de
  l'Ouest, juste sous le seuil E1 : tardives possibles les bonnes années.

## Hémisphère Sud (2026-09-19)

30 villes d'Australie, de Nouvelle-Zélande, du Chili, d'Argentine, d'Uruguay et d'Afrique du Sud,
avec **le calendrier inversé** : mois le plus chaud = janvier, somme de chaleur sur octobre-avril
(sept mois centrés sur l'été, comme avril-octobre au nord), mois le plus froid = juillet. Les
colonnes du CSV sont renommées en conséquence (`tn_mois_chaud_C`, `gdd_base10_ete_12moyennes`) et
une colonne `hemisphere` est ajoutée.

| Ville | Pays | GDD10 oct-avr | mois Tn ≥ 12 | Tn janv. | Tx janv. | Tn mois froid | Cases | Modificateurs | Zone | Remarque |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ushuaia | AR | 0 | 0 | 5.4 | 13.6 | 0.1 | E4 × H1 | — | 9 Subarctique et subpolaire | E4 |
| Punta Arenas | CL | 30 | 0 | 5.9 | 16.3 | -1.5 | E4 × H1 | — | 9 Subarctique et subpolaire | E4 |
| Puerto Montt | CL | 479 | 0 | 9.2 | 20 | 3.5 | E4 × H1 | — | 9 Subarctique et subpolaire | E4 × H1 subpolaire océanique |
| Invercargill | NZ | 485 | 0 | 9.5 | 18.9 | 1.1 | E4 × H1 | — | 9 Subarctique et subpolaire | E4 × H1 : subpolaire océanique |
| Bariloche | AR | 508 | 0 | 7 | 23.2 | -1.6 | E4 × H1 | — | 9 Subarctique et subpolaire | E4 × H1 montagne |
| Queenstown (NZ) | NZ | 629 | 0 | 9.9 | 22 | -1.4 | E4 × H1 | — | 9 Subarctique et subpolaire | E4, nuits 9,9 |
| Dunedin | NZ | 703 | 0 | 11.6 | 18.9 | 3 | E3 × H1 | nuits fraîches | 5 Océanique frais | E3 limite (703) |
| Christchurch | NZ | 935 | 0 | 11.8 | 22.5 | 0.7 | E3 × H1 | nuits fraîches | 5 Océanique frais | E3 × H1, nuits 11,8 |
| Temuco | CL | 986 | 0 | 9.2 | 25 | 3.9 | E3 × H1 | nuits fraîches | 5 Océanique frais | E3 × H1 limite, nuits 9,2 : nouaison difficile |
| Concepción | CL | 1061 | 0 | 11.2 | 23 | 5.7 | E3 × H0 | nuits fraîches | 5 Océanique frais | E3 × H0 |
| Wellington | NZ | 1062 | 4 | 13.7 | 20.3 | 6.7 | E3 × H0 | nuits fraîches | 5 Océanique frais | E3 × H0 |
| Hobart | AU | 1169 | 2 | 12.6 | 23.1 | 4.4 | E3 × H1 | nuits fraîches | 5 Océanique frais | E3 × H1 limite |
| Ballarat | AU | 1176 | 0 | 11.6 | 26.2 | 3 | E3 × H1 | nuits fraîches | 5 Océanique frais | E3 × H1, 435 m, nuits 11,6 |
| Launceston | AU | 1246 | 2 | 12.6 | 24.8 | 2.5 | E3 × H1 | nuits fraîches | 5 Océanique frais | E3 limite (1 246) |
| Valparaíso | CL | 1327 | 4 | 13.6 | 21.9 | 8.1 | E2 × H0 | nuits fraîches | 3 Océanique à été doux | E2 × H0, nuits 13,6 |
| Canberra | AU | 1600 | 3 | 14 | 28.8 | 0.3 | E2 × H1 | nuits fraîches | 4 Tempéré de plaine | gelées fréquentes, nuits 14 °C |
| Auckland | NZ | 1670 | 6 | 16.1 | 23.9 | 7.7 | E2 × H0 | — | 3 Océanique à été doux | E2 × H0 |
| Johannesburg | ZA | 1770 | 5 | 14.9 | 25.5 | 3.5 | E2 × H1 | nuits fraîches | 4 Tempéré de plaine | 1 750 m, pluies d'été, nuits 14,9 |
| Melbourne | AU | 1795 | 5 | 15.6 | 26.6 | 7.3 | E2 × H0 | — | 3 Océanique à été doux | E2 × H0, nuits 15,6 |
| Santiago | CL | 1938 | 3 | 13.6 | 30.4 | 3.8 | E2 × H1 | nuits fraîches | 4 Tempéré de plaine | variante sèche, nuits fraîches (13,6) malgré 1 938 |
| Adélaïde | AU | 2088 | 6 | 16.8 | 28.6 | 7.4 | E1 × H0 | — | 1 Méditerranéen littoral |  |
| Le Cap | ZA | 2114 | 6 | 16.6 | 29 | 7.4 | E1 × H0 | — | 1 Méditerranéen littoral | nuits 16,6 : méditerranéen à nuits fraîches |
| Montevideo | UY | 2204 | 7 | 18.8 | 27.8 | 7.3 | E1 × H0 | — | 1 Méditerranéen littoral |  |
| Sydney | AU | 2443 | 8 | 20 | 27.7 | 8.5 | E1 × H0 | — | 1 Méditerranéen littoral |  |
| Buenos Aires | AR | 2460 | 7 | 20.2 | 30.1 | 7.5 | E1 × H0 | — | 1 Méditerranéen littoral |  |
| Córdoba (AR) | AR | 2538 | 7 | 18.9 | 31.2 | 5.5 | E1 × H0 | — | 1 Méditerranéen littoral | H0 limite (5,5) |
| Mendoza | AR | 2546 | 5 | 19.3 | 32.8 | 2 | E1 × H1 | — | 2 Subtropical humide et méditerranéen intérieur | sec, irrigué |
| Perth | AU | 2548 | 6 | 18.1 | 31.4 | 8.1 | E1 × H0 | — | 1 Méditerranéen littoral |  |
| Durban | ZA | 2758 | 10 | 21.3 | 28 | 10.8 | E1 × H0 | nuits chaudes | hors périmètre | hors périmètre : subtropical humide chaud |
| Brisbane | AU | 3014 | 9 | 21.7 | 30.4 | 10.5 | E1 × H0 | nuits chaudes | hors périmètre | hors périmètre : subtropical |

Ce que l'hémisphère Sud montre :

- **Le Sud tempéré est océanique et doux l'hiver** : presque tout est H0 ou H1. Le piment peut
  souvent rester dehors l'hiver (Melbourne, Auckland, Valparaíso, Le Cap), mais l'été manque de
  nuits chaudes : Christchurch, Ballarat, Temuco, Concepción ont des nuits de janvier à 9-12 °C — le
  « long mais frais » de Brest et de San Francisco, avec des hivers encore plus doux.
- **La zone 9 a une variante sans hiver rigoureux** : Puerto Montt (479 GDD, jamais de vrai gel),
  Invercargill, Queenstown, Bariloche, Punta Arenas, Ushuaia — été insuffisant, piment en serre,
  comme Bergen ou Cork.
- **Santiago et Johannesburg** sont E2 avec des nuits fraîches (13,6 et 14,9 °C) malgré une forte
  somme de chaleur : le modificateur « nuits fraîches » fait son travail (fruits déformés, choisir
  des variétés tolérantes), la case reste E2. Mendoza, Córdoba, Montevideo, Buenos Aires, Sydney,
  Perth, Adélaïde sont E1 ; Brisbane et Durban hors périmètre (subtropical humide chaud).
- **Aucune combinaison nouvelle** : les dix zones absorbent l'hémisphère Sud. Ce qui change est le
  calendrier, pas la typologie.

## Japon (2026-09-19) — test hors marché

Le Japon n'est pas un marché de l'app (langues fr/en/de/es/it), mais c'est un grand pays du piment
(shishito, togarashi, culture de plein champ et de serre) et un climat de mousson que ni l'Europe
ni l'Amérique ne montrent : 13 villes pour tester la typologie.

| Ville | GDD10 avr-oct | mois Tn ≥ 12 | Tn mois chaud | Tx | Tn mois froid | Cases | Modificateurs | Zone | Remarque |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Kushiro | 735 | 3 | 15.7 (Aug) | 21.5 | -9.8 | E3 × H2 | — | 8 Nordique et continental frais | brouillard estival, E3 × H2 |
| Sapporo | 1352 | 4 | 19.1 (Aug) | 26.4 | -6.4 | E2 × H2 | — | 7 Continental à été chaud et court | Hokkaido : E2 × H2, nuits 19 en août |
| Morioka | 1566 | 4 | 19.8 (Aug) | 28.4 | -5.2 | E2 × H2 | — | 7 Continental à été chaud et court |  |
| Sendai | 1830 | 4 | 21.6 (Aug) | 28.2 | -1.3 | E1 × H1 | nuits chaudes | 2 Subtropical humide et méditerranéen intérieur | E1 par les nuits (21,6) avec 1 830 |
| Nagano | 1916 | 4 | 21.5 (Aug) | 31.1 | -3.9 | E1 × H1 | nuits chaudes | 2 Subtropical humide et méditerranéen intérieur | 418 m, E1 × H1 |
| Niigata | 2130 | 6 | 23.3 (Aug) | 30.8 | -0.1 | E1 × H1 | nuits chaudes | 2 Subtropical humide et méditerranéen intérieur | neige l'hiver, été chaud |
| Tokyo | 2416 | 6 | 23.5 (Aug) | 31.3 | 1.2 | E1 × H1 | nuits chaudes | 2 Subtropical humide et méditerranéen intérieur | nuits d'août 23,5 : au-delà du seuil de stérilité du pollen |
| Nagoya | 2609 | 6 | 24.7 (Aug) | 33.2 | 1.1 | E1 × H1 | nuits chaudes, nuits > 24 °C : pollen | 2 Subtropical humide et méditerranéen intérieur | nuits 24,7 |
| Hiroshima | 2658 | 6 | 25.1 (Aug) | 32.8 | 1.6 | E1 × H1 | nuits chaudes, nuits > 24 °C : pollen | 2 Subtropical humide et méditerranéen intérieur | nuits 25,1 |
| Fukuoka | 2716 | 6 | 25.4 (Aug) | 32.5 | 3.9 | E1 × H1 | nuits chaudes, nuits > 24 °C : pollen | 2 Subtropical humide et méditerranéen intérieur | nuits 25,4 |
| Osaka | 2765 | 6 | 25.8 (Aug) | 33.7 | 3 | E1 × H1 | nuits chaudes, nuits > 24 °C : pollen | 2 Subtropical humide et méditerranéen intérieur | nuits 25,8 |
| Kagoshima | 2967 | 8 | 26 (Aug) | 32.7 | 4.9 | E1 × H1 | nuits chaudes, nuits > 24 °C : pollen | 2 Subtropical humide et méditerranéen intérieur | nuits 26, H0 limite |
| Naha | 3500 | 12 | 27 (Jul) | 31.9 | 14.9 | E1 × H0 | nuits chaudes, nuits > 24 °C : pollen | hors périmètre | hors périmètre : subtropical / tropical |

Ce que le Japon montre :

- **La typologie tient** : Hokkaido (Sapporo, Morioka) tombe en zone 7 « continental à été chaud
  et court », comme Montréal ; Kushiro (brouillard) en zone 8 ; tout le Honshu central et
  méridional en zone 2, comme New York ou Atlanta.
- **Le mois le plus chaud est août**, pas juillet : la règle « Tn du mois le plus chaud » (et non
  « Tn de juillet ») est nécessaire, et la formulation de la grille est corrigée en conséquence.
- **Les nuits chaudes dominent** : Tokyo 23,5 °C, Osaka 25,8, Kagoshima 26 en août — au-delà du
  seuil de 24 °C la nuit où le pollen devient stérile (Ontario). Au Japon comme dans le Sud-Est
  américain, la contrainte d'été n'est pas le manque de chaleur mais l'excès nocturne et l'humidité
  de la saison des pluies (tsuyu, juin-juillet) ; le modificateur « nuits > 24 °C » est ajouté.

## Reste du monde (2026-09-19)

98 villes de Russie, d'Asie centrale, du Proche-Orient, d'Afrique, d'Asie du Sud et de l'Est, d'Asie
du Sud-Est, d'Amérique latine et du Pacifique, avec les **précipitations** cette fois (pluie annuelle,
pluie de la saison chaude, mois secs < 30 mm), pour couvrir le monde entier — moins dense là où le
piment pousse tout seul, comme demandé. Bangalore (modèle EN « Bengaluru Weather box »), Chennai (Wikipédia FR, normales IMD 1991-2020 —
la page EN n'a plus de tableau) et Singapour (modèle EN) ont été complétées le 2026-09-19 :
Chennai et Singapour sont E0 (zone 11) ; Bangalore, à 920 m sur le Deccan, n'est jamais froide
(16 °C) ni très chaude (22 °C la nuit) — variante chaude du tropical d'altitude (zone 14), le climat
idéal du piment. Nouvelles colonnes du CSV : `gdd_annuel`, `mois_tn_sup_18C`,
`pluie_annuelle_mm`, `pluie_ete_mm`, `mois_secs_lt30mm`, `cases`, `modificateurs`.

| Ville | Pays | GDD été / an | mois Tn ≥ 12 / ≥ 18 | Tn chaud | Tn froid | Tx max | P an / été (mm) | Cases | Modificateurs | Zone |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Alger | DZ | 2560 / 3005 | 6 / 2 | 20.4 | 5.5 | 32.9 | 601 / 197 | E1 × H0 | — | 1 Méditerranéen littoral |
| Jérusalem | IL | 2690 / 3066 | 8 / 4 | 20.2 | 6.7 | 30.3 | 526 / 40 | E1 × H0 | — | 1 Méditerranéen littoral |
| Izmir | TR | 2881 / 3103 | 6 / 4 | 23.7 | 6 | 33.8 | 731 / 187 | E1 × H0 | nuits chaudes | 1 Méditerranéen littoral |
| Casablanca | MA | 2405 / 3149 | 8 / 4 | 21 | 8.9 | 26.7 | 408 / 108 | E1 × H0 | nuits chaudes | 1 Méditerranéen littoral |
| Tunis | TN | 2991 / 3599 | 8 / 4 | 22.9 | 8.1 | 34.5 | 486 / 205 | E1 × H0 | nuits chaudes | 1 Méditerranéen littoral |
| Tel Aviv | IL | 3053 / 3786 | 8 / 5 | 23.7 | 9.6 | 30.2 | 583 / 55 | E1 × H0 | nuits chaudes | 1 Méditerranéen littoral |
| Beyrouth | LB | 3094 / 3981 | 10 / 6 | 24.8 | 11 | 30.7 | 729 / 108 | E1 × H0 | nuits > 24 °C | 1 Méditerranéen littoral |
| Krasnodar | RU | 1966 / 1966 | 5 / 2 | 19.4 | -1.9 | 31.4 | 731 / 413 | E1 × H1 | — | 2 Subtropical humide et méditerranéen intérieur — E1 × H1 |
| Istanbul | TR | 1945 / 1996 | 6 / 2 | 21.2 | 3.5 | 28.2 | 865 / 386 | E1 × H1 | nuits chaudes | 2 Subtropical humide et méditerranéen intérieur |
| Tbilissi | GE | 2107 / 2107 | 5 / 2 | 20.4 | -0.6 | 31.9 | 512 / 393 | E1 × H1 | — | 2 Subtropical humide et méditerranéen intérieur |
| Busan | KR | 2257 / 2314 | 6 / 4 | 23.7 | -0.1 | 29.5 | 1577 / 1319 | E1 × H1 | nuits chaudes, mousson / été très humide | 2 Subtropical humide et méditerranéen intérieur |
| Tachkent | UZ | 2555 / 2562 | 5 / 3 | 20.1 | -1.3 | 35.9 | 458 / 155 | E1 × H1 | — | 2 Subtropical humide et méditerranéen intérieur |
| Chengdu | CN | 2573 / 2738 | 7 / 4 | 22.5 | 3.3 | 30.6 | 911 / 843 | E1 × H1 | nuits chaudes, mousson / été très humide | 2 Subtropical humide et méditerranéen intérieur |
| Shanghai | CN | 2909 / 3060 | 7 / 4 | 26.2 | 2.9 | 33.2 | 1337 / 990 | E1 × H1 | nuits > 24 °C, mousson / été très humide | 2 Subtropical humide et méditerranéen intérieur |
| Wuhan | CN | 2978 / 3088 | 7 / 5 | 26.2 | 1 | 33.2 | 1310 / 1011 | E1 × H1 | nuits > 24 °C, mousson / été très humide | 2 Subtropical humide et méditerranéen intérieur |
| Katmandou | NP | 2782 / 3395 | 7 / 4 | 20.3 | 2.8 | 29.5 | 1502 / 1411 | E1 × H1 | mousson / été très humide | 2 Subtropical humide et méditerranéen intérieur — 1 300 m, mousson, hiver frais |
| Porto Alegre | BR | 2702 / 3589 | 9 / 4 | 20.7 | 10.4 | 31 | 1498 / 824 | E1 × H0 | mousson / été très humide | 2 Subtropical humide et méditerranéen intérieur — subtropical à hiver frais |
| Ankara | TR | 1857 / 1857 | 4 / 0 | 17.4 | -2.2 | 31 | 414 / 216 | E2 × H1 | — | 4 Tempéré de plaine |
| Harbin | CN | 1480 / 1480 | 3 / 1 | 19.3 | -22.4 | 28.2 | 539 / 498 | E2 × H2 | — | 7 Continental à été chaud et court — E2 × H2, −22 |
| Ürümqi | CN | 1699 / 1699 | 5 / 1 | 19.3 | -15.7 | 30.1 | 348 / 248 | E2 × H2 | — | 7 Continental à été chaud et court — E2 × H2 aride |
| Shenyang | CN | 1761 / 1761 | 4 / 2 | 20.6 | -17 | 29.5 | 687 / 620 | E2 × H2 | — | 7 Continental à été chaud et court — E2 × H2 |
| Almaty | KZ | 1763 / 1763 | 4 / 1 | 18.6 | -8.1 | 30.5 | 673 / 424 | E2 × H2 | — | 7 Continental à été chaud et court — E2 × H2, piémont |
| Irkoutsk | RU | 682 / 682 | 1 / 0 | 13.5 | -21.4 | 25.7 | 477 / 403 | E3 × H2 | nuits fraîches | 8 Nordique et continental frais — E3 par les nuits (13,5) |
| Oulan-Bator | MN | 688 / 688 | 1 / 0 | 13.5 | -25.6 | 25.2 | 273 / 254 | E3 × H2 | nuits fraîches, aride | 8 Nordique et continental frais — désert froid, −26 en janvier |
| Iekaterinbourg | RU | 755 / 755 | 3 / 0 | 14.4 | -15.5 | 24.3 | 535 / 405 | E3 × H2 | nuits fraîches | 8 Nordique et continental frais |
| Moscou | RU | 780 / 780 | 2 / 0 | 13.5 | -12.3 | 23.1 | — / — | E3 × H2 | nuits fraîches | 8 Nordique et continental frais |
| Novossibirsk | RU | 804 / 804 | 1 / 0 | 13.9 | -21.2 | 25.4 | 469 / 331 | E3 × H2 | nuits fraîches | 8 Nordique et continental frais |
| Saint-Pétersbourg | RU | 813 / 813 | 3 / 0 | 15.3 | -7.6 | 23.3 | 670 / 445 | E3 × H2 | — | 8 Nordique et continental frais |
| Vladivostok | RU | 864 / 864 | 3 / 0 | 17.9 | -15 | 23.3 | 860 / 750 | E3 × H2 | — | 8 Nordique et continental frais — brouillard, mousson |
| Kazan | RU | 1025 / 1025 | 3 / 0 | 15.8 | -12.8 | 25.8 | 566 / 350 | E3 × H2 | — | 8 Nordique et continental frais |
| La Paz | BO | 0 / 0 | 0 / 0 | 4.2 | -4.1 | 17 | 603 / 525 | E4 × H1 | — | 9 Subarctique et subpolaire — El Alto, 4 000 m : E4 |
| Erzurum | TR | 865 / 865 | 0 / 0 | 10 | -15.9 | 28.5 | 396 / 278 | E3 × H2 | nuits fraîches | 9 Subarctique et subpolaire — 1 900 m |
| Lhassa | CN | 964 / 964 | 0 / 0 | 11.7 | -7.1 | 23.9 | 473 / 465 | E3 × H2 | nuits fraîches | 9 Subarctique et subpolaire — 3 650 m |
| Séoul | KR | 2193 / 2193 | 5 / 3 | 22.9 | -5.5 | 30 | 1418 / 1262 | E1 × H2 | nuits chaudes, mousson / été très humide | 10 Continental à été chaud — E1 × H2, mousson |
| Erevan | AM | 2223 / 2223 | 4 / 2 | 19.1 | -7.8 | 34.5 | 363 / 215 | E1 × H2 | — | 10 Continental à été chaud — E1 × H2 aride : continental à été chaud sec |
| Pékin | CN | 2396 / 2396 | 5 / 3 | 22.6 | -7.1 | 32 | 586 / 551 | E1 × H2 | nuits chaudes | 10 Continental à été chaud — E1 × H2, sec l'hiver |
| Dakar | SN | 3478 / 5501 | 12 / 12 | 25.5 | 18 | 31.3 | 393 / 390 | E0 × H0 | nuits > 24 °C, aride | 11 Tropical de plaine |
| La Havane | CU | 3575 / 5563 | 12 / 12 | 24.5 | 19.3 | 32.4 | 1242 / 933 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 Tropical de plaine |
| Rio de Janeiro | BR | 3558 / 5584 | 12 / 12 | 24.4 | 18.7 | 32.2 | 1069 / 817 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 Tropical de plaine |
| Kinshasa | CD | 3419 / 5649 | 12 / 12 | 22.7 | 19.7 | 32.7 | 1482 / 1275 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 Tropical de plaine |
| Honolulu | US | 3587 / 5696 | 12 / 12 | 24.2 | 19.3 | 31.6 | 416 / 148 | E0 × H0 | nuits > 24 °C | 11 Tropical de plaine — tropical sec |
| Recife | BR | 3576 / 5846 | 12 / 12 | 23.3 | 20.7 | 31 | 2156 / 853 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 Tropical de plaine |
| Dar es Salaam | TZ | 3684 / 5930 | 12 / 12 | 24.9 | 19.1 | 32.8 | 1117 / 860 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 Tropical de plaine |
| Abidjan | CI | 3604 / 5975 | 12 / 12 | 24.9 | 22.1 | 32.4 | 1691 / 764 | E0 × H0 | nuits > 24 °C | 11 Tropical de plaine |
| Papeete | PF | 3603 / 6042 | 12 / 12 | 23.4 | 21.1 | 31.9 | 2075 / 1651 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 Tropical de plaine |
| Panama | PA | 3690 / 6254 | 12 / 12 | 22.9 | 21.4 | 33.4 | 1959 / 1525 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 Tropical de plaine |
| Manaus | BR | 3785 / 6352 | 12 / 12 | 24.6 | 23.6 | 34.1 | 2362 / 998 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 Tropical de plaine |
| Lagos | NG | 3887 / 6439 | 12 / 12 | 26.1 | 23.8 | 32.2 | 1703 / 516 | E0 × H0 | nuits > 24 °C | 11 Tropical de plaine |
| Accra | GH | 3944 / 6487 | 12 / 12 | 25.4 | 22.9 | 33 | 799 / 331 | E0 × H0 | nuits > 24 °C | 11 Tropical de plaine |
| Kuala Lumpur | MY | 3858 / 6497 | 12 / 12 | 25 | 23.8 | 33.7 | 2847 / 1521 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 Tropical de plaine |
| Colombo | LK | 3901 / 6549 | 12 / 12 | 26.2 | 23.1 | 32 | 2397 / 1621 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 Tropical de plaine |
| Hô Chi Minh-Ville | VN | 3986 / 6650 | 12 / 12 | 26.4 | 23.1 | 34.9 | 1970 / 1763 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 Tropical de plaine |
| Jakarta | ID | 3956 / 6651 | 12 / 12 | 25.8 | 25.2 | 33.4 | 1933 / 650 | E0 × H0 | nuits > 24 °C | 11 Tropical de plaine |
| Manille | PH | 4111 / 6793 | 12 / 12 | 27 | 23.9 | 33.8 | 2243 / 1961 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 Tropical de plaine |
| Bangkok | TH | 4160 / 6919 | 12 / 12 | 27.2 | 23.2 | 35.7 | 1702 / 1550 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 Tropical de plaine |
| Canton | CN | 3539 / 4541 | 10 / 7 | 25.8 | 10.6 | 33.3 | 1950 / 1671 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 Subtropical chaud à hiver doux |
| Monterrey | MX | 3553 / 4711 | 10 / 7 | 23.5 | 10 | 36.1 | 677 / 546 | E1 × H0 | nuits chaudes | 12 Subtropical chaud à hiver doux |
| Asunción | PY | 3337 / 4740 | 12 / 7 | 23.1 | 13.6 | 34 | 1462 / 1091 | E1 × H0 | nuits chaudes, mousson / été très humide | 12 Subtropical chaud à hiver doux |
| Taipei | TW | 3604 / 4879 | 12 / 8 | 26.6 | 14.2 | 34.8 | 1901 / 1411 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 Subtropical chaud à hiver doux |
| Hong Kong | HK | 3634 / 4949 | 12 / 8 | 26.9 | 14.6 | 31.6 | 2431 / 2216 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 Subtropical chaud à hiver doux |
| Hanoï | VN | 3682 / 4991 | 12 / 9 | 26.6 | 13.8 | 34.9 | 1600 / 1444 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 Subtropical chaud à hiver doux |
| Nouméa | NC | 3247 / 4994 | 12 / 10 | 24 | 17.5 | 29.9 | 1004 / 660 | E1 × H0 | nuits > 24 °C | 12 Subtropical chaud à hiver doux |
| Santa Cruz (BO) | BO | 2895 / 5411 | 12 / 9 | 22.8 | 16.1 | 31.7 | 1151 / 542 | E1 × H0 | nuits chaudes | 12 Subtropical chaud à hiver doux |
| Lahore | PK | 4326 / 5434 | 9 / 7 | 27.4 | 7.6 | 38.9 | 674 / 576 | E1 × H0 | nuits > 24 °C, chaleur extrême | 12 Subtropical chaud à hiver doux — idem |
| Delhi | IN | 4356 / 5563 | 9 / 7 | 27.7 | 7.5 | 39.9 | 774 / 703 | E1 × H0 | nuits > 24 °C, chaleur extrême | 12 Subtropical chaud à hiver doux — hiver 7 °C, été 40 °C, mousson |
| Dacca | BD | 3995 / 5830 | 12 / 9 | 26.5 | 13.3 | 33.9 | 1990 / 1882 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 Subtropical chaud à hiver doux |
| Chiang Mai | TH | 3780 / 5902 | 12 / 9 | 24.5 | 15.7 | 36.7 | 1139 / 1043 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 Subtropical chaud à hiver doux |
| Mérida (MX) | MX | 3986 / 6248 | 12 / 9 | 22.8 | 16.9 | 36.7 | 997 / 822 | E1 × H0 | nuits chaudes, mousson / été très humide | 12 Subtropical chaud à hiver doux |
| Calcutta | IN | 4248 / 6303 | 12 / 10 | 27.1 | 14.3 | 35.5 | 1813 / 1699 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 Subtropical chaud à hiver doux |
| Yangon | MM | 3823 / 6335 | 12 / 10 | 24 | 16.6 | 37.7 | 2841 / 2757 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 Subtropical chaud à hiver doux |
| Mumbai | IN | 4002 / 6458 | 12 / 11 | 27 | 16.9 | 34.1 | 2502 / 2489 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 Subtropical chaud à hiver doux |
| Téhéran | IR | 3067 / 3112 | 6 / 4 | 25.1 | 0.8 | 35.3 | 300 / 86 | E1 × H1 | nuits > 24 °C | 13 Aride et désertique — aride, 1 200 m, hiver frais |
| Lima | PE | 2557 / 3824 | 12 / 5 | 21 | 15.3 | 28 | 6 / 2 | E1 × H0 | nuits chaudes, aride | 13 Aride et désertique — aride frais : brouillard, 6 mm de pluie, jamais chaud |
| Marrakech | MA | 3162 / 3896 | 7 / 3 | 21.1 | 5.9 | 37.7 | 221 / 81 | E1 × H0 | nuits chaudes, aride | 13 Aride et désertique |
| Le Caire | EG | 3551 / 4585 | 9 / 6 | 24.3 | 10.1 | 35 | 25 / 2 | E1 × H0 | nuits > 24 °C, aride | 13 Aride et désertique |
| Riyad | SA | 4958 / 6146 | 9 / 7 | 29.5 | 7.2 | 43.6 | 100 / 31 | E1 × H0 | nuits > 24 °C, chaleur extrême, aride | 13 Aride et désertique |
| Karachi | PK | 4356 / 6247 | 12 / 8 | 28.6 | 12 | 35.7 | 318 / 292 | E1 × H0 | nuits > 24 °C, aride | 13 Aride et désertique |
| Dubaï | AE | 4751 / 6291 | 12 / 9 | 30.4 | 14.3 | 42.1 | 95 / 10 | E1 × H0 | nuits > 24 °C, chaleur extrême, aride | 13 Aride et désertique |
| Cusco | PE | 574 / 1254 | 0 / 0 | 8 | 1.2 | 22.3 | 728 / 134 | E4 × H1 | — | 14 Tropical d'altitude — 3 400 m, gel possible |
| Bogota | CO | 853 / 1432 | 0 / 0 | 9.6 | 6.4 | 20.2 | 877 / 541 | T × H0 | nuits fraîches | 14 Tropical d'altitude — nuits 9 °C toute l'année : nouaison difficile |
| Quito | EC | 917 / 1509 | 0 / 0 | 9 | 8.1 | 21.6 | 1100 / 565 | T × H0 | nuits fraîches | 14 Tropical d'altitude — idem |
| Kunming | CN | 1951 / 2216 | 7 / 0 | 17.6 | 4 | 25.4 | 991 / 892 | E2 × H1 | mousson / été très humide | 14 Tropical d'altitude — printemps éternel mais hiver à 4 °C |
| Addis-Abeba | ET | 1561 / 2583 | 2 / 0 | 12.2 | 7.5 | 25.8 | 1056 / 931 | T × H0 | nuits fraîches, mousson / été très humide | 14 Tropical d'altitude — 2 350 m, nuits 7-12 |
| Curitiba | BR | 2081 / 2830 | 7 / 0 | 17.8 | 9.3 | 27.2 | 1631 / 1093 | T × H0 | mousson / été très humide | 14 Tropical d'altitude — 900 m |
| Mexico | MX | 1962 / 2948 | 6 / 0 | 13.8 | 8.5 | 27.5 | 847 / 795 | T × H0 | nuits fraîches | 14 Tropical d'altitude — 2 250 m, nuits 8-14 |
| Harare | ZW | 1433 / 3067 | 7 / 0 | 15.8 | 6.5 | 28.8 | 841 / 99 | T × H0 | — | 14 Tropical d'altitude — normales 1961-1990 |
| Antananarivo | MG | 2422 / 3499 | 9 / 0 | 17.5 | 10.7 | 27.1 | 1171 / 1132 | T × H0 | mousson / été très humide | 14 Tropical d'altitude |
| Nairobi | KE | 2238 / 3571 | 11 / 0 | 15.4 | 11.9 | 28 | 749 / 565 | T × H0 | — | 14 Tropical d'altitude — printemps éternel |
| Windhoek | NA | 2655 / 3601 | 8 / 0 | 17.2 | 6.2 | 31.3 | 378 / 372 | T × H0 | — | 14 Tropical d'altitude — semi-aride d'altitude |
| Guatemala | GT | 2259 / 3623 | 12 / 0 | 17.1 | 13.4 | 28.4 | 1354 / 1308 | T × H0 | mousson / été très humide | 14 Tropical d'altitude |
| São Paulo | BR | 2522 / 3712 | 12 / 4 | 19.6 | 12.8 | 29 | 1594 / 1316 | E1 × H0 | mousson / été très humide | 14 Tropical d'altitude — 800 m |
| Guadalajara | MX | 2674 / 4014 | 9 / 0 | 17.2 | 10.6 | 31.9 | 1013 / 958 | T × H0 | mousson / été très humide | 14 Tropical d'altitude |
| Brasília | BR | 2366 / 4147 | 12 / 6 | 18.5 | 13.9 | 29.1 | 1479 / 373 | E1 × H0 | — | 14 Tropical d'altitude — 1 100 m, saison sèche |
| Lusaka | ZM | 2309 / 4208 | 10 / 2 | 18.3 | 10.5 | 31.5 | 757 / 35 | E1 × H0 | — | 14 Tropical d'altitude |
| Kampala | UG | 2537 / 4238 | 12 / 0 | 17.5 | 16 | 28.6 | 1204 / 763 | T × H0 | — | 14 Tropical d'altitude — équateur à 1 200 m |
| Oaxaca | MX | 2900 / 4564 | 9 / 0 | 16.7 | 10.3 | 34.9 | 853 / 811 | T × H0 | mousson / été très humide | 14 Tropical d'altitude |
| San José (CR) | CR | 2687 / 4598 | 12 / 12 | 19.2 | 18.3 | 30.3 | 1971 / 1772 | E0 × H0 | mousson / été très humide | 14 Tropical d'altitude — 1 100 m, tropical doux |
| Medellín | CO | 2837 / 4766 | 12 / 1 | 18 | 17.4 | 28.7 | 2238 / 1126 | E1 × H0 | mousson / été très humide | 14 Tropical d'altitude — printemps éternel |

Ce que le reste du monde impose à la typologie ([climate-zones.md](climate-zones.md) v4) :

- **Deux cas d'été nouveaux.** E0 « tropical de plaine » : aucun mois où la nuit descend sous
  18 °C (Bangkok, Lagos, Manaus, La Havane, Honolulu) — pas de saison thermique, la saison est
  celle des pluies, le piment pousse toute l'année et vit plusieurs ans. T « tropical d'altitude » :
  jamais de gel mais jamais chaud (Bogotá : nuits à 6-10 °C toute l'année, Mexico 8-14, Nairobi
  12-15, São Paulo 13-20) — croissance continue mais lente, nouaison difficile quand les nuits
  restent sous 12 °C ; c'est le berceau des *Capsicum* et l'un des climats **difficiles** du monde.
- **Un axe eau.** L'aridité (pluie annuelle < 300 mm ou ≥ 9 mois secs : Riyad, Dubaï, Le Caire,
  Marrakech, Téhéran, Karachi, Lima, Phoenix) et la mousson (≥ 800 mm sur la saison chaude : Mumbai,
  Dacca, Hong Kong, Séoul, Katmandou, Kinshasa) ne changent pas la case thermique mais changent tous
  les conseils d'arrosage, de substrat et de maladies : modificateurs « aride » et « mousson ».
- **La chaleur extrême** (Tx ≥ 38 °C : Delhi, Lahore, Riyad, Dubaï, Phoenix, Las Vegas) s'ajoute aux
  nuits > 24 °C comme modificateur : ombrage et calendrier décalé (culture d'hiver).
- **Quatre zones de plus** (11 à 14) : tropical de plaine, subtropical chaud à hiver doux (Canton,
  Hong Kong, Taipei, Hanoï, Mumbai, Delhi, Monterrey, Asunción — été à nuits > 24 °C, hiver à 10-17 °C
  sans gel), aride et désertique, tropical d'altitude. Les dix premières zones absorbent le reste :
  Moscou, Kazan, Novossibirsk, Vladivostok en 8 ; Harbin, Shenyang, Almaty, Ürümqi en 7 ; Pékin, Séoul,
  Erevan en 10 ; Istanbul, Shanghai, Wuhan, Chengdu, Busan, Krasnodar, Tbilissi en 2 ; Tel Aviv,
  Beyrouth, Tunis, Alger, Casablanca, Izmir en 1 ; Erzurum, Lhassa, La Paz en 9.

| Ville | Pays | GDD été / an | mois Tn ≥ 12 / ≥ 18 | Tn chaud | Tn froid | Tx max | P an / été (mm) | Cases | Modificateurs | Zone |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bangalore | IN | 3279 / 5331 | 12 / 9 | 22.1 | 16.1 | 34.1 | 1078 / 974 | E1 × H0 | nuits chaudes, mousson / été très humide | 14 Tropical d'altitude — plateau du Deccan à 920 m : jamais froid (16 °C), jamais très chaud (22 °C) — variante chaude du tropical d'altitude, le climat idéal du piment |
| Chennai | IN | 4486 / 7019 | 12 / 12 | 28.2 | 21.5 | 37.3 | 1377 / 797 | E0 × H0 | nuits > 24 °C | 11 Tropical de plaine — tropical côtier, mousson du nord-est en automne (normales IMD 1991-2020 via Wikipédia FR) |
| Singapour | SG | 3898 / 6492 | 12 / 12 | 25.7 | 24.3 | 32.4 | 2113 / 1051 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 Tropical de plaine — équatorial, 2 100 mm sans mois sec |

## Amérique centrale et du Sud : densification (2026-09-19)

56 villes de plus, du nord du Mexique à la Patagonie, pour l'étude détaillée de l'Amérique latine
(marché hispanophone et lusophone, berceau des *Capsicum*) — 356 villes de référence au total.

| Ville | Pays | GDD été / an | mois Tn ≥ 12 / ≥ 18 | Tn chaud | Tn froid | Tx max | P an (mm) / mois secs | Cases | Modificateurs | Zone |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Rosario | AR | 2436 / 2821 | 7 / 1 | 18.7 | 4.9 | 30.9 | 1054 / 2 | E1 × H1 | mousson / été très humide | 1 Méditerranéen littoral — E1 × H1 limite (4,9) |
| Tijuana | MX | 2155 / 2857 | 6 / 0 | 17.5 | 6.9 | 28.1 | 231 / 7 | E1 × H0 | aride | 1 Méditerranéen littoral — méditerranéen sec (231 mm) |
| Neuquén | AR | 2024 / 2075 | 3 / 0 | 15.9 | 0.5 | 32.1 | 212 / 11 | E1 × H1 | aride | 2 Subtropical humide et méditerranéen intérieur — aride (212 mm), E1 × H1 |
| Salta | AR | 2118 / 2511 | 7 / 0 | 16.8 | 2.9 | 28.4 | 738 / 6 | E1 × H1 | — | 2 Subtropical humide et méditerranéen intérieur — 1 200 m, E1 × H1 |
| Tarija | BO | 2148 / 2903 | 5 / 0 | 14.7 | 2.5 | 27.5 | 584 / 6 | E1 × H1 | nuits fraîches | 2 Subtropical humide et méditerranéen intérieur — 1 850 m, hiver frais : E1 × H1 |
| Tucumán | AR | 2799 / 3556 | 7 / 4 | 20.3 | 6.9 | 31.3 | 1010 / 5 | E1 × H0 | mousson / été très humide | 2 Subtropical humide et méditerranéen intérieur — subtropical à hiver frais |
| Florianópolis | BR | 2856 / 4058 | 12 / 6 | 21.7 | 12.9 | 29.5 | 1766 / 0 | T × H0 | nuits chaudes, mousson / été très humide | 2 Subtropical humide et méditerranéen intérieur (chaude) — E1 × H0-H1 (12,9), subtropical humide |
| Mar del Plata | AR | 1529 / 1584 | 4 / 0 | 14.5 | 3.2 | 26.4 | 946 / 0 | E2 × H1 | nuits fraîches | 3 Océanique à été doux — océanique à été doux |
| Caxias do Sul | BR | 1951 / 2455 | 7 / 0 | 17.4 | 8.7 | 26.6 | 1803 / 0 | T × H0 | mousson / été très humide | 4 Tempéré de plaine (douce) — 800 m, E2 × H0 (8,7), 1 800 mm : le sud du Brésil à hiver frais |
| Osorno | CL | 742 / 742 | 0 / 0 | 8.7 | 3.2 | 23.1 | 1236 / 0 | T × H1 | nuits fraîches, gel occasionnel | 5 Océanique frais (fraîche) — E3 × H1 océanique frais, 1 236 mm |
| Comodoro Rivadavia | AR | 1381 / 1387 | 3 / 0 | 13.5 | 2.7 | 26.3 | 258 / 9 | E2 × H1 | nuits fraîches, aride | 5 Océanique frais — Patagonie côtière, venteuse, aride |
| Bucaramanga | CO | 2758 / 4769 | 12 / 12 | 19.7 | 19 | 28.7 | 1276 / 0 | E0 × H0 | — | 11 Tropical de plaine |
| Cali | CO | 2987 / 5082 | 12 / 12 | 19.3 | 18.5 | 31.1 | 876 / 1 | E0 × H0 | — | 11 Tropical de plaine |
| Veracruz | MX | 3675 / 5615 | 12 / 12 | 24.8 | 18.4 | 31.4 | 1564 / 3 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 Tropical de plaine |
| Salvador | BR | 3500 / 5678 | 12 / 12 | 24.1 | 21 | 31.1 | 1833 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 Tropical de plaine |
| San Pedro Sula | HN | 3684 / 5852 | 12 / 12 | 23.8 | 19.8 | 35.2 | 1173 / 0 | E0 × H0 | nuits chaudes | 11 Tropical de plaine |
| Guayaquil | EC | 3423 / 5988 | 12 / 12 | 22.9 | 20.3 | 32.2 | 1186 / 6 | E0 × H0 | nuits chaudes | 11 Tropical de plaine |
| Belém | BR | 3629 / 6139 | 12 / 12 | 23.4 | 22.8 | 33.2 | 3308 / 0 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 Tropical de plaine |
| Cayenne | GF | 3650 / 6169 | 12 / 12 | 23.8 | 22.4 | 32.5 | 3488 / 0 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 Tropical de plaine — 3 500 mm |
| Iquitos | PE | 3620 / 6205 | 12 / 12 | 22.4 | 21.5 | 32.7 | 2915 / 0 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 Tropical de plaine |
| Cancún | MX | 3969 / 6213 | 12 / 12 | 24.6 | 19.3 | 34.2 | 1295 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 Tropical de plaine |
| Fortaleza | BR | 3677 / 6217 | 12 / 12 | 24.9 | 22.8 | 31.7 | 1584 / 4 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 Tropical de plaine |
| Saint-Domingue | DO | 3813 / 6247 | 12 / 12 | 24.3 | 21.2 | 32.4 | 1482 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 Tropical de plaine |
| San Juan | PR | 3868 / 6269 | 12 / 12 | 25.4 | 22.1 | 31.8 | 1520 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 Tropical de plaine |
| Port-au-Prince | HT | 3847 / 6287 | 12 / 12 | 23.3 | 20.6 | 34.4 | 1295 / 1 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 Tropical de plaine |
| Managua | NI | 3830 / 6394 | 12 / 12 | 23.7 | 21.2 | 35.1 | 1149 / 5 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 Tropical de plaine |
| Kingston | JM | 4011 / 6579 | 12 / 12 | 26 | 22.8 | 33.1 | 874 / 4 | E0 × H0 | nuits > 24 °C | 11 Tropical de plaine |
| Maracaibo | VE | 4060 / 6672 | 12 / 12 | 25.9 | 23.1 | 35.1 | 649 / 3 | E0 × H0 | nuits > 24 °C | 11 Tropical de plaine |
| Barranquilla | CO | 4228 / 7079 | 12 / 12 | 25.1 | 23.8 | 33.5 | 920 / 4 | E0 × H0 | nuits > 24 °C | 11 Tropical de plaine |
| Posadas | AR | 3166 / 4396 | 11 / 5 | 22.1 | 11.8 | 33 | 1873 / 0 | E1 × H0 | nuits chaudes, mousson / été très humide | 12 Subtropical chaud à hiver doux — Misiones, subtropical humide chaud |
| Campo Grande | BR | 3114 / 4833 | 12 / 8 | 21.2 | 15.3 | 31.3 | 1455 / 0 | T × H0 | nuits chaudes, mousson / été très humide | 12 Subtropical chaud à hiver doux (chaude) — Cerrado (normales 1981-2010) |
| San Salvador | SV | 3069 / 5125 | 12 / 10 | 20.9 | 17.5 | 33.2 | 1782 / 4 | T × H0 | mousson / été très humide | 12 Subtropical chaud à hiver doux (chaude) |
| Goiânia | BR | 3054 / 5285 | 12 / 8 | 20.3 | 14.8 | 34 | 1611 / 3 | T × H0 | — | 12 Subtropical chaud à hiver doux (chaude) — Cerrado, saison sèche |
| Tuxtla Gutiérrez | MX | 3625 / 5772 | 12 / 9 | 21.9 | 16.2 | 35.6 | 955 / 6 | T × H0 | nuits chaudes, mousson / été très humide | 12 Subtropical chaud à hiver doux (chaude) — dépression chaude du Chiapas |
| Cuiabá | BR | 3408 / 6024 | 12 / 11 | 23.8 | 17.1 | 35.6 | 1516 / 3 | E1 × H0 | nuits chaudes | 12 Subtropical chaud à hiver doux — Pantanal, 36 °C |
| Chihuahua | MX | 2954 / 3462 | 6 / 3 | 20.1 | 2.8 | 34.8 | 370 / 8 | E1 × H1 | — | 13 Aride et désertique — désert d'altitude (1 400 m), hiver H1 |
| Hermosillo | MX | 4336 / 5724 | 9 / 6 | 26.2 | 9.8 | 41.9 | 345 / 9 | E1 × H0 | nuits > 24 °C, chaleur extrême, aride | 13 Aride et désertique — désert de Sonora, 42 °C |
| Huancayo | PE | 325 / 778 | 0 / 0 | 6.7 | 0.1 | 21.4 | 660 / 4 | T × H1 | nuits fraîches, gel occasionnel | 14 Tropical d'altitude (fraîche) — 3 300 m, T fraîche avec gel, 325 GDD d'été |
| Pasto | CO | 654 / 1119 | 0 / 0 | 10 | 9.1 | 18 | 827 / 1 | T × H0 | nuits fraîches | 14 Tropical d'altitude (fraîche) — 2 500 m, T fraîche : nuits 9-10 toute l'année |
| Toluca | MX | 1055 / 1247 | 0 / 0 | 8.8 | -0.4 | 25 | 981 / 5 | E3 × H1 | nuits fraîches, mousson / été très humide | 14 Tropical d'altitude — 2 680 m, T fraîche avec gel : le chile manzano |
| La Serena | CL | 1278 / 1620 | 4 / 0 | 14.3 | 7.4 | 21.5 | 83 / 12 | T × H0 | nuits fraîches, aride | 14 Tropical d'altitude (douce) — côte à courant froid, aride (83 mm), T fraîche |
| Arequipa | PE | 1051 / 1638 | 0 / 0 | 8.7 | 5.2 | 24.7 | 95 / 11 | T × H0 | nuits fraîches, aride | 14 Tropical d'altitude (fraîche) — 2 335 m, T fraîche et aride (95 mm) : le rocoto d'Arequipa sous irrigation |
| Quetzaltenango | GT | 1192 / 1754 | 0 / 0 | 9.3 | 2.3 | 25.5 | 802 / 5 | T × H1 | nuits fraîches, gel occasionnel | 14 Tropical d'altitude (fraîche) — 2 330 m, T fraîche avec gel |
| Sucre | BO | 892 / 1817 | 0 / 0 | 10.6 | 4.1 | 23.2 | 646 / 6 | T × H1 | nuits fraîches, gel occasionnel | 14 Tropical d'altitude (fraîche) — 2 800 m |
| San Cristóbal de las Casas | MX | 1406 / 1989 | 0 / 0 | 11.9 | 5.1 | 24 | 1145 / 4 | T × H0 | nuits fraîches, mousson / été très humide | 14 Tropical d'altitude (fraîche) — 2 100 m, T fraîche |
| Cuenca (EC) | EC | 1348 / 2095 | 0 / 0 | 11.4 | 9 | 22.2 | 876 / 2 | T × H0 | nuits fraîches | 14 Tropical d'altitude (fraîche) — 2 550 m, T fraîche |
| Antofagasta | CL | 1759 / 2451 | 11 / 0 | 17.4 | 11.7 | 23.6 | 4 / 12 | T × H0 | aride | 14 Tropical d'altitude (douce) — désert côtier (4 mm), T douce |
| Cochabamba | BO | 1259 / 2610 | 3 / 0 | 12.4 | 1.9 | 27.8 | 470 / 7 | E2 × H1 | nuits fraîches | 14 Tropical d'altitude — 2 550 m, T fraîche, sec |
| Puebla | MX | 1956 / 2825 | 3 / 0 | 12.8 | 5.3 | 28.5 | 1045 / 6 | E2 × H0 | nuits fraîches, mousson / été très humide | 14 Tropical d'altitude — 2 135 m, T fraîche |
| Querétaro | MX | 2259 / 3238 | 6 / 0 | 14.6 | 7.1 | 30.7 | 528 / 6 | E1 × H0 | nuits fraîches | 14 Tropical d'altitude — Bajío, 1 820 m, T douce |
| Mérida (VE) | VE | 2189 / 3629 | 12 / 0 | 17 | 14.9 | 27.1 | 1536 / 0 | T × H0 | mousson / été très humide | 14 Tropical d'altitude (douce) — 1 600 m, T douce |
| León (MX) | MX | 2601 / 3802 | 7 / 0 | 16.8 | 8.3 | 32.1 | 730 / 7 | E1 × H0 | — | 14 Tropical d'altitude — Bajío, 1 800 m, T douce |
| Trujillo (PE) | PE | 2496 / 3880 | 12 / 4 | 20.4 | 15.2 | 28.2 | 22 / 12 | T × H0 | aride | 14 Tropical d'altitude (chaude) — côte à courant froid, aride (22 mm), T chaude — l'ají amarillo irrigué |
| Belo Horizonte | BR | 2810 / 4403 | 12 / 7 | 20.2 | 15.2 | 29.1 | 1578 / 4 | T × H0 | mousson / été très humide | 14 Tropical d'altitude (chaude) — 850 m, T chaude |
| Tegucigalpa | HN | 2934 / 4604 | 12 / 2 | 18.3 | 13.9 | 31.1 | 818 / 4 | T × H0 | — | 14 Tropical d'altitude (chaude) — 990 m, T chaude |
| Caracas | VE | 3005 / 4899 | 12 / 10 | 21.2 | 17.3 | 29.4 | 1104 / 1 | T × H0 | nuits chaudes | 14 Tropical d'altitude (chaude) — 900 m, T chaude (nuits 17-21) |

Ce que l'Amérique latine impose :

- **La case T est redéfinie** : le critère « jamais moins de 6 °C » excluait à tort Toluca, Puebla,
  Quetzaltenango, Huancayo, Cochabamba, Cuenca, Pasto — des hautes terres tropicales où il gèle
  parfois mais où il n'y a pas de saison thermique. Nouvelle règle : **amplitude annuelle des
  moyennes < 8 °C, jamais de vraie chaleur (Tn du mois chaud ≤ 22 °C), gel rare (Tn du mois froid ≥
  0), pas tropical de plaine (moins de 12 mois à Tn ≥ 18)**. Modificateur « gel occasionnel » sous
  5 °C. Trois variantes par la nuit du mois chaud : fraîche (< 14 °C : Toluca, Pasto, Huancayo,
  Arequipa, Puebla, Cuenca), douce (14-18 : León, Querétaro, Mérida VE, Antofagasta), chaude (18-22 :
  Caracas, Tegucigalpa, Belo Horizonte, Trujillo, Bangalore).
- **Les côtes à courant froid** (Lima, Trujillo, Antofagasta, La Serena) sont T avec le modificateur
  aride : sans saison, sans chaleur, sans pluie — l'ají amarillo et le rocoto d'Arequipa y sont
  irrigués. La zone 14 s'élargit en « tropical d'altitude et côtes sans saison ».
- **Le Bajío mexicain** (León, Querétaro, 1 800 m) et le Cerrado (Goiânia, Brasília) sont les grands
  bassins de production : T douce ou subtropical chaud à saison sèche marquée (6-7 mois secs).
- **Le cône Sud tempéré** se range sans nouvelle zone : Rosario et Buenos Aires en 1 (limite H1),
  Mar del Plata en 3, Caxias do Sul en 4 (hiver à 8,7 °C), Osorno et Comodoro Rivadavia en 5,
  Neuquén en 2 aride ; Tucumán, Salta, Posadas, Florianópolis en 2 ou 12.


## Bassins de production (2026-09-19)

71 villes représentatives des bassins commerciaux du piment (remarque préfixée « BASSIN DE
PRODUCTION » dans le CSV), choisies d'après FAOSTAT et les statistiques nationales, classées par la
même grille — 427 villes au total. Tableau, particularités des bassins et conclusions dans
[pepper-production-regions.md](pepper-production-regions.md). Répartition : zone 2 : 14 ; 12 : 15 ;
13 : 13 ; 11 : 7 ; 14 : 6 ; 4 : 5 ; 1 : 4 ; 10 : 3 ; 7 : 2 ; 3, 5 : 1. Corrections manuelles après
lecture : Almería et Murcia gardées en 13 (littoral méditerranéen aride, la serre y est la règle) ;
Zacatecas et San Luis Potosí en 14 par amplitude faible malgré des gelées d'hiver réelles ; Oxnard
en 14 (côte sans saison à 34° N) ; Toowoomba en 1. Neuf bassins sans tableau Wikipedia (Guntur,
Warangal, Mirpur Khas, Garut, Berastagi, Kalocsa, Hosaena, Tzaneen) remplacés par la ville voisine
ou laissés à documenter (Berastagi, Kalocsa).


## Marché, passionnés, consommation, défis (2026-09-19)

Après les bassins de production, quatre autres familles de lieux « intéressants » manquaient à
l'inventaire. 120 villes ajoutées, **547 villes de référence** au total, chacune préfixée dans la
remarque du CSV par sa famille :

- **MARCHÉ** (34) : densification du premier marché de l'app, francophone — 21 villes françaises
  de plus (Rennes → Perpignan), Wallonie et Flandre, Suisse romande et alémanique (Lausanne, Berne,
  Bâle, Lugano, Sion), Québec régional (Sherbrooke, Trois-Rivières, Saguenay, Rimouski) et
  l'Acadie (Moncton).
- **PASSIONNÉS** (22) : là où vivent les communautés de cultivateurs amateurs recensées dans
  [creators-catalogue.md](creators-catalogue.md) — Angleterre (Bristol, Devon-Dorset, Midlands,
  Yorkshire, Norwich), Écosse, pays de Galles, Allemagne (Leipzig, Nuremberg, Hanovre, Fribourg,
  Augsbourg pour Chilihead77), Pologne, Tchéquie, Autriche, Finlande (Tampere), Suède
  (Göteborg), Danemark (Aarhus), Pays-Bas, La Réunion (Passion Piment), Canaries (Semillas La
  Palma) ; Maquiné (Chilli Brothers, Rio Grande do Sul) sans tableau climatique.
- **CONSOMMATION** (24) : les régions où le piment est un légume quotidien et qui n'étaient pas
  encore là — Thimphou (Bhoutan, record de consommation par tête), Guiyang, Chongqing, Nanning,
  Xi'an, Kochi (Kerala), Trinidad, Barbade, Maurice, Cap-Vert, Cameroun (Yaoundé, Douala), Mali,
  Burkina, Cambodge, Laos, Taïwan du Sud, Visayas, Surabaya, San Antonio, Tucson (chiltepín),
  Santa Fe, Antigua Guatemala.
- **DÉFI** (40) : les cas extrêmes qui testent la grille — chaleur du Golfe et du Sahel (Koweït,
  Bagdad, Bassorah, Doha, Mascate, Jacobabad, Assouan, Khartoum, Niamey, Djibouti, Ahvaz, Yuma),
  froid et nuit polaire (Iakoutsk, Norilsk, Mourmansk, Iqaluit, Nuuk, Astana, Tchita), îles sans
  été ou sans saison (Tórshavn, Lerwick, Stanley, Açores, Madère, Bermudes), altitude continentale
  ou tropicale (Kaboul, Leh, Sanaa, Asmara, Flagstaff, Xining, Shimla), mousson extrême
  (Cherrapunji), désert brumeux (Walvis Bay), Pacifique et océan Indien (Suva, Port Moresby,
  Malé), Caspienne et Levant (Bakou, Amman), Est européen (Minsk, Kharkiv, Odessa).

| Famille | Ville | Pays | Alt. | GDD été | Tn chaud | Tx chaud | Tn froid | P an / mois secs | Cases | Modificateurs | Zone | Pourquoi |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MARCHÉ | Rennes | FR | 40 | 1253 | 13.8 (Aug) | 24.7 | 2.9 | 691 / 0 | E2 × H1 | nuits fraîches | 4 (limite) | Bretagne intérieure, marché francophone |
| MARCHÉ | Caen | FR | 25 | 1027 | 13.3 (Aug) | 23.2 | 2.8 | 740 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Normandie, marché francophone |
| MARCHÉ | Rouen | FR | 30 | 999 | 13.1 (Aug) | 23.4 | 1.6 | 847 / 0 | E3 × H1 | nuits fraîches | 5 | Normandie, vallée de Seine |
| MARCHÉ | Amiens | FR | 30 | 1070 | 13.4 (Jul) | 23.9 | 1.6 | 647 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Picardie |
| MARCHÉ | Reims | FR | 85 | 1085 | 13 (Jul) | 25.2 | 0.6 | 602 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Champagne |
| MARCHÉ | Metz | FR | 170 | 1217 | 14.4 (Jul) | 25.8 | 0 | 714 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Lorraine |
| MARCHÉ | Nancy | FR | 210 | 1189 | 14.2 (Jul) | 25.8 | -0.2 | 746 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Lorraine |
| MARCHÉ | Besançon | FR | 310 | 1272 | 14.7 (Jul) | 25.7 | 0.1 | 1157 / 0 | E2 × H1 | nuits fraîches | 3 (limite) | Franche-Comté (Le blog à Dupdup, Haute-Saône) |
| MARCHÉ | Orléans | FR | 110 | 1232 | 13.6 (Jul) | 25.8 | 1.3 | 635 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Val de Loire |
| MARCHÉ | Tours | FR | 55 | 1339 | 14.4 (Jul) | 25.9 | 2.3 | 678 / 0 | E2 × H1 | nuits fraîches | 4 (limite) | Val de Loire |
| MARCHÉ | Angers | FR | 50 | 1363 | 14.3 (Jul) | 25.8 | 2.9 | 709 / 0 | E2 × H1 | nuits fraîches | 4 | Anjou |
| MARCHÉ | Poitiers | FR | 120 | 1305 | 13.8 (Jul) | 26.1 | 1.5 | 695 / 0 | E2 × H1 | nuits fraîches | 4 (limite) | Poitou |
| MARCHÉ | Limoges | FR | 300 | 1232 | 14.8 (Aug) | 24.4 | 1.7 | 1018 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Limousin, plateau humide |
| MARCHÉ | Saint-Étienne | FR | 520 | 1355 | 14.4 (Jul) | 26.9 | 0.2 | 728 / 0 | E2 × H1 | nuits fraîches | 4 | Loire, 520 m |
| MARCHÉ | Annecy | FR | 450 | 1293 | 14.4 (Jul) | 26.5 | -1.4 | 1211 / 0 | E2 × H1 | nuits fraîches | 3 (limite) | Savoie, lac |
| MARCHÉ | Valence | FR | 125 | 1733 | 15.9 (Jul) | 29.4 | 1 | 874 / 0 | E2 × H1 | — | 4 | Vallée du Rhône, mistral |
| MARCHÉ | Avignon | FR | 25 | 2095 | 18 (Jul) | 31.5 | 1.9 | 649 / 1 | E1 × H1 | — | 2 | Provence intérieure, mistral |
| MARCHÉ | Nîmes | FR | 40 | 2183 | 18.9 (Jul) | 31.5 | 3.2 | 734 / 0 | E1 × H1 | — | 2 | Languedoc |
| MARCHÉ | Montpellier | FR | 30 | 2101 | 19.3 (Jul) | 29.5 | 3.3 | 639 / 1 | E1 × H1 | — | 2 | Languedoc littoral |
| MARCHÉ | Perpignan | FR | 40 | 2174 | 19.7 (Jul) | 29.5 | 4.8 | 578 / 3 | E1 × H1 | — | 2 | Roussillon, tramontane |
| MARCHÉ | Pau | FR | 200 | 1620 | 15.8 (Jul) | 25.9 | 2.4 | 1094 / 0 | E2 × H1 | — | 3 | Béarn, piémont pyrénéen (Espelette proche) |
| MARCHÉ | Liège | BE | 65 | 1149 | 14.5 (Jul) | 24.1 | 1.1 | 854 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Wallonie |
| MARCHÉ | Namur | BE | 80 | 959 | 13 (Jul) | 23.7 | 0.2 | 820 / 0 | E3 × H1 | nuits fraîches | 5 | Wallonie |
| MARCHÉ | Anvers | BE | 8 | 1094 | 14.2 (Jul) | 23.6 | 1.2 | 853 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Flandre |
| MARCHÉ | Lausanne | CH | 495 | 1284 | 16.2 (Jul) | 25 | 0.7 | 1132 / 0 | E2 × H1 | — | 4 (limite) | Léman, Suisse romande |
| MARCHÉ | Berne | CH | 540 | 962 | 13 (Jul) | 24.6 | -2.9 | 1022 / 0 | E3 × H1 | nuits fraîches | 5 | Plateau suisse |
| MARCHÉ | Bâle | CH | 260 | 1333 | 15 (Jul) | 26 | 1 | 842 / 0 | E2 × H1 | — | 3 (limite) | Fossé rhénan, le plus chaud de Suisse |
| MARCHÉ | Lugano | CH | 270 | 1678 | 18 (Jul) | 27.3 | 1.2 | 1567 / 0 | E2 × H1 | mousson / été très humide | 4 | Tessin, sud des Alpes |
| MARCHÉ | Sion | CH | 490 | 1302 | 14.5 (Jul) | 27.4 | -3 | 583 / 0 | E2 × H1 | nuits fraîches | 4 (limite) | Valais, vallée sèche intra-alpine |
| MARCHÉ | Sherbrooke | CA | 150 | 758 | 11.7 (Jul) | 24.6 | -17.9 | 1100 / 0 | E3 × H2 | nuits fraîches | 8 | Estrie, Québec |
| MARCHÉ | Trois-Rivières | CA | 50 | 1133 | 16.7 (Jul) | 25.1 | -14.1 | 1101 / 0 | E3 × H2 | — | 8 (limite) | Mauricie, Québec |
| MARCHÉ | Saguenay | CA | 150 | 770 | 12.9 (Jul) | 24.5 | -20.4 | 928 / 0 | E3 × H2 | nuits fraîches | 8 | Saguenay–Lac-Saint-Jean |
| MARCHÉ | Rimouski | CA | 30 | 788 | 13.7 (Jul) | 23.5 | -14.6 | 965 / 0 | E3 × H2 | nuits fraîches | 8 | Bas-Saint-Laurent |
| MARCHÉ | Moncton | CA | 70 | 910 | 13.7 (Jul) | 25.3 | -13.1 | 1124 / 0 | E3 × H2 | nuits fraîches | 8 | Acadie, Nouveau-Brunswick |
| PASSIONNÉS | Bristol | UK | 11 | 907 | 13.4 (Jul) | 21.7 | 2.4 | 820 / 0 | E3 × H1 | nuits fraîches | 5 | Clifton Chilli Club, 789 K abonnés |
| PASSIONNÉS | Exeter | UK | 30 | 843 | 12.1 (Jul) | 21.8 | 2.4 | 830 / 0 | E3 × H1 | nuits fraîches | 5 | Devon-Dorset : South Devon Chilli Farm, Sea Spring Seeds (Dorset Naga) |
| PASSIONNÉS | Birmingham | UK | 140 | 748 | 12.1 (Jul) | 21.5 | 1.6 | 809 / 0 | E3 × H1 | nuits fraîches | 5 | Midlands, marché anglais |
| PASSIONNÉS | Leeds | UK | 60 | 524 | 10.5 (Aug) | 19.9 | 0.2 | 660 / 0 | E4 × H1 | nuits fraîches | 9 | Yorkshire, marché anglais |
| PASSIONNÉS | Glasgow | UK | 20 | 640 | 12.1 (Jul) | 19.8 | 2.1 | 1263 / 0 | E4 × H1 | nuits fraîches, jours longs | 9 | Écosse de l'Ouest, marché |
| PASSIONNÉS | Cardiff | UK | 10 | 922 | 13.1 (Jul) | 21.8 | 2.5 | 1203 / 0 | E3 × H1 | nuits fraîches | 5 | Pays de Galles (Welsh Dragon Chilli) |
| PASSIONNÉS | Norwich | UK | 10 | 840 | 12.7 (Jul) | 21.7 | 1.7 | 684 / 0 | E3 × H1 | nuits fraîches | 5 | East Anglia, le plus sec et ensoleillé du Royaume-Uni |
| PASSIONNÉS | Leipzig | DE | 115 | 1064 | 14.1 (Jul) | 25 | -1.8 | 532 / 1 | E3 × H1 | nuits fraîches | 5 (limite) | Saxe, marché allemand |
| PASSIONNÉS | Nuremberg | DE | 310 | 1045 | 13.3 (Jul) | 25.1 | -2.5 | 600 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Franconie |
| PASSIONNÉS | Hanovre | DE | 55 | 978 | 13.3 (Jul) | 23.9 | -0.5 | 627 / 0 | E3 × H1 | nuits fraîches | 5 | Basse-Saxe |
| PASSIONNÉS | Fribourg-en-Brisgau | DE | 280 | 1400 | 15.2 (Jul) | 26.4 | 0.2 | 878 / 0 | E2 × H1 | — | 3 | la ville la plus chaude d'Allemagne |
| PASSIONNÉS | Augsbourg | DE | 490 | 905 | 12.2 (Jul) | 24.2 | -3.2 | 750 / 0 | E3 × H1 | nuits fraîches | 5 | Bavière (Chilihead77 à Egenhofen), plateau |
| PASSIONNÉS | Wrocław | PL | 120 | 1088 | 13.9 (Jul) | 25.6 | -3.3 | 541 / 3 | E3 × H1 | nuits fraîches | 5 (limite) | Silésie, marché polonais |
| PASSIONNÉS | Brno | CZ | 240 | 1268 | 14.9 (Jul) | 26.5 | -3.5 | 513 / 3 | E2 × H1 | nuits fraîches | 4 (limite) | Moravie |
| PASSIONNÉS | Salzbourg | AT | 425 | 1128 | 13.8 (Jul) | 24.3 | -3.6 | 1194 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Alpes du Nord, pluies |
| PASSIONNÉS | Tampere | FI | 90 | 559 | 12.2 (Jul) | 22.5 | -9.1 | 582 / 1 | E4 × H2 | nuits fraîches, jours longs | 9 | Chilifoorumi, deuxième ville finlandaise |
| PASSIONNÉS | Göteborg | SE | 10 | 861 | 14.5 (Jul) | 22.5 | -1.6 | 912 / 0 | E3 × H1 | nuits fraîches, jours longs | 5 | Suède de l'Ouest |
| PASSIONNÉS | Aarhus | DK | 10 | 696 | 12.5 (Aug) | 21 | -0.9 | 674 / 0 | E4 × H1 | nuits fraîches, jours longs | 9 | Jutland (Chili Klaus) |
| PASSIONNÉS | Utrecht | NL | 5 | 953 | 13 (Jul) | 23.1 | 0.7 | 850 / 0 | E3 × H1 | nuits fraîches | 5 | Pays-Bas intérieur |
| PASSIONNÉS | Saint-Denis (Réunion) | RE | 20 | 3351 | 23.7 (Feb) | 30.3 | 18.2 | 1530 / 0 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 | Passion Piment, plein air tropical |
| PASSIONNÉS | Las Palmas | ES | 10 | 2753 | 21.9 (Aug) | 27.8 | 15.2 | — / — | T × H0 | nuits chaudes | 14 | Canaries (Semillas La Palma), sans saison |
| CONSOMMATION | Thimphou | BT | 2320 | 1970 | 16.5 (Jul) | 27 | -2.2 | 609 / 6 | E2 × H1 | altitude | 4 | Bhoutan : le piment comme légume (ema datshi), record de consommation par tête |
| CONSOMMATION | Guiyang | CN | 1100 | 2063 | 20.2 (Jul) | 27.7 | 1.9 | 1128 / 3 | E1 × H1 | mousson / été très humide, altitude | 2 | Guizhou, cuisine acide-pimentée |
| CONSOMMATION | Chongqing | CN | 260 | 3008 | 25.4 (Jul) | 33.7 | 6.4 | 1152 / 3 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | hot pot, cuisine du Sichuan |
| CONSOMMATION | Nanning | CN | 75 | 3456 | 25.2 (Jul) | 32.8 | 10 | 1286 / 0 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | Guangxi, subtropical |
| CONSOMMATION | Xi'an | CN | 400 | 2311 | 21.7 (Jul) | 32.8 | -4.4 | 672 / 5 | E1 × H1 | nuits chaudes | 2 | Shaanxi, huile pimentée |
| CONSOMMATION | Kochi | IN | 5 | 3772 | 24.7 (Apr) | 34.4 | 20.6 | 2954 / 2 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Kerala, côte de Malabar, mousson |
| CONSOMMATION | Port of Spain | TT | 10 | 3904 | 24.3 (May) | 32.7 | 22.1 | 1801 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Trinidad : Moruga Scorpion, pimento, culture C. chinense |
| CONSOMMATION | Bridgetown | BB | 10 | 3785 | 25.2 (Jun) | 30.7 | 23 | 1260 / 0 | E0 × H0 | nuits > 24 °C | 11 | Barbade, Bajan pepper sauce |
| CONSOMMATION | Port-Louis | MU | 10 | 3573 | 24.1 (Jan) | 31.5 | 19.1 | 711 / 6 | E0 × H0 | nuits > 24 °C | 11 | Maurice, piment confit |
| CONSOMMATION | Praia | CV | 30 | 3474 | 24.4 (Sep) | 30.8 | 19.5 | 177 / 10 | E0 × H0 | nuits > 24 °C, aride | 11 | Cap-Vert, tropical aride |
| CONSOMMATION | Yaoundé | CM | 750 | 2986 | 19.8 (Feb) | 31.7 | 18.9 | 1508 / 2 | E0 × H0 | mousson / été très humide, altitude | 11 | Cameroun (16 kha de sec), plateau |
| CONSOMMATION | Douala | CM | 13 | 3588 | 24.4 (Jan) | 32.8 | 23.3 | 3604 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Cameroun, côte très humide |
| CONSOMMATION | Bamako | ML | 350 | 3984 | 25.2 (May) | 37.9 | 16.8 | 947 / 6 | E1 × H0 | nuits > 24 °C, chaleur extrême, mousson / été très humide | 12 | Mali, sahélien |
| CONSOMMATION | Ouagadougou | BF | 300 | 4217 | 27.4 (Apr) | 40 | 17.1 | 818 / 5 | E1 × H0 | nuits > 24 °C, chaleur extrême | 12 | Burkina, sahélien |
| CONSOMMATION | Phnom Penh | KH | 12 | 4034 | 25.6 (May) | 34.8 | 21.8 | 1412 / 2 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Cambodge (14 kha de sec) |
| CONSOMMATION | Vientiane | LA | 170 | 3866 | 25.4 (Jun) | 32.6 | 18.2 | 1660 / 4 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Laos (11 kha), jeow |
| CONSOMMATION | Kaohsiung | TW | 10 | 3856 | 26.7 (Jul) | 32.7 | 16.2 | 1968 / 4 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | Taïwan du Sud |
| CONSOMMATION | Cebu | PH | 20 | 3989 | 26 (May) | 32.8 | 24 | 1685 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Visayas, siling labuyo |
| CONSOMMATION | Surabaya | ID | 5 | 3822 | 25.4 (Nov) | 33.5 | 22.8 | 2125 / 1 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Java-Est, sambal |
| CONSOMMATION | San Antonio | US | 200 | 3399 | 23.8 (Aug) | 35.6 | 5 | 822 / 0 | E1 × H1 | nuits chaudes | 2 | Tex-Mex |
| CONSOMMATION | Tucson | US | 730 | 3594 | 24.6 (Jul) | 37.9 | 4.7 | 269 / 9 | E1 × H1 | nuits > 24 °C, chaleur extrême, aride, altitude | 13 | Sonora, chiltepín sauvage, mousson d'été |
| CONSOMMATION | Santa Fe | US | 2130 | 1300 | 12.8 (Jul) | 29.9 | -8 | 325 / 8 | E2 × H2 | nuits fraîches, altitude | 7 (limite) | cuisine du Nouveau-Mexique à 2 130 m |
| CONSOMMATION | Antigua Guatemala | GT | 1530 | 1926 | 15.3 (Jun) | 23.6 | 10.8 | 1065 / 6 | T × H0 | mousson / été très humide, altitude | 14 | hautes terres mayas |
| DÉFI | Koweït | KW | 10 | 5069 | 30.4 (Jul) | 46.6 | 7.6 | 116 / 11 | E1 × H0 | nuits > 24 °C, chaleur extrême, aride | 13 | chaleur extrême du Golfe |
| DÉFI | Bagdad | IQ | 34 | 4397 | 26.9 (Jul) | 44.7 | 4.7 | 125 / 12 | E1 × H1 | nuits > 24 °C, chaleur extrême, aride | 13 | Mésopotamie, 44 °C, hiver frais |
| DÉFI | Bassorah | IQ | 5 | 5146 | 30.7 (Jul) | 47 | 8.3 | 131 / 12 | E1 × H0 | nuits > 24 °C, chaleur extrême, aride | 13 | chaleur et humidité du Chatt-el-Arab |
| DÉFI | Doha | QA | 10 | 5109 | 32.1 (Jul) | 42.4 | 14.8 | 77 / 12 | E1 × H0 | nuits > 24 °C, chaleur extrême, aride | 13 | Golfe, nuits à 30 °C |
| DÉFI | Mascate | OM | 10 | 4693 | 30.4 (Jun) | 39.4 | 16.7 | 73 / 12 | E1 × H0 | nuits > 24 °C, chaleur extrême, aride | 13 | Oman, chaleur humide |
| DÉFI | Jacobabad | PK | 55 | 4925 | 30 (Jun) | 44.3 | 8.1 | 222 / 9 | E1 × H0 | nuits > 24 °C, chaleur extrême, aride | 13 | une des villes les plus chaudes du monde |
| DÉFI | Assouan | EG | 195 | 4790 | 27.9 (Aug) | 41.9 | 10 | 2 / 12 | E1 × H0 | nuits > 24 °C, chaleur extrême, aride | 13 | Haute-Égypte, hyperaride |
| DÉFI | Khartoum | SD | 380 | 4955 | 28.2 (Jun) | 41.5 | 16.1 | 120 / 11 | E1 × H0 | nuits > 24 °C, chaleur extrême, aride | 13 | Soudan, désert chaud à pluies d'été |
| DÉFI | Niamey | NE | 210 | 4587 | 28.3 (May) | 40.7 | 16.9 | 554 / 8 | E1 × H0 | nuits > 24 °C, chaleur extrême | 12 | Niger (14 kha), sahélien chaud |
| DÉFI | Djibouti | DJ | 10 | 4854 | 31.4 (Jul) | 42.1 | 21.8 | 157 / 12 | E0 × H0 | nuits > 24 °C, chaleur extrême, aride | 11 | désert côtier chaud et humide |
| DÉFI | Ahvaz | IR | 20 | 5002 | 30.1 (Jul) | 46.7 | 8 | 219 / 9 | E1 × H0 | nuits > 24 °C, chaleur extrême, aride | 13 | Khouzistan, records de chaleur |
| DÉFI | Yuma | US | 40 | 4244 | 28.4 (Aug) | 41.3 | 8.2 | 83 / 12 | E1 × H0 | nuits > 24 °C, chaleur extrême, aride | 13 | la ville la plus ensoleillée, maraîchage d'hiver |
| DÉFI | Iakoutsk | RU | 100 | 691 | 13.1 (Jul) | 25.8 | -39.8 | 235 / 8 | E3 × H2 | nuits fraîches, aride, jours longs | 8 | −40 °C l'hiver, été chaud et court, jours longs |
| DÉFI | Norilsk | RU | 90 | 192 | 10.7 (Jul) | 19 | -30 | 467 / 2 | E4 × H2 | nuits fraîches, jours longs | 9 | arctique industriel |
| DÉFI | Mourmansk | RU | 50 | 146 | 9.6 (Jul) | 17.7 | -12.7 | 529 / 3 | E4 × H2 | nuits fraîches, jours longs | 9 | arctique océanique |
| DÉFI | Iqaluit | CA | 30 | 0 | 4.2 (Jul) | 12 | -31 | 361 / 7 | E4 × H2 | nuits fraîches, jours longs | 9 | Nunavut, serres communautaires |
| DÉFI | Nuuk | GL | 20 | 0 | 4.5 (Aug) | 10.2 | -10.9 | 848 / 0 | E4 × H2 | nuits fraîches, jours longs | 9 | Groenland |
| DÉFI | Astana | KZ | 350 | 1116 | 14.9 (Jul) | 26.6 | -18.7 | 337 / 8 | E3 × H2 | nuits fraîches | 8 (limite) | steppe : −15 °C l'hiver, été chaud |
| DÉFI | Tchita | RU | 680 | 718 | 12.7 (Jul) | 26.7 | -30.4 | 341 / 8 | E3 × H2 | nuits fraîches, altitude | 8 | Transbaïkalie, continental extrême |
| DÉFI | Tórshavn | FO | 30 | 62 | 9.3 (Aug) | 13.3 | 1.6 | 1399 / 0 | E4 x H1 | nuits fraîches, jours longs, gel occasionnel | 9 | Féroé : jamais chaud, jamais froid |
| DÉFI | Lerwick | UK | 10 | 191 | 10.5 (Aug) | 14.7 | 1.8 | 1252 / 0 | E4 × H1 | nuits fraîches, jours longs | 9 | Shetland, vent et fraîcheur |
| DÉFI | Stanley | FK | 10 | 0 | 5.4 (Feb) | 14 | -1.2 | 543 / 0 | E4 × H1 | nuits fraîches | 9 | Malouines, subpolaire venteux |
| DÉFI | Ponta Delgada | PT | 30 | 2133 | 19.9 (Aug) | 26 | 12.1 | 988 / 1 | E1 × H0 | — | 14 | Açores, océanique subtropical sans saison |
| DÉFI | Funchal | PT | 25 | 2445 | 20.7 (Aug) | 26.8 | 13.9 | 574 / 5 | T × H0 | — | 14 | Madère, éternel printemps |
| DÉFI | Hamilton (Bermudes) | BM | 10 | 3142 | 25.2 (Aug) | 30.1 | 15.4 | 1454 / 0 | E1 × H0 | nuits > 24 °C | 12 | Bermudes, océanique subtropical |
| DÉFI | Kaboul | AF | 1790 | 2023 | 17.7 (Jul) | 32.1 | -5.5 | 346 / 8 | E1 × H2 | altitude | 10 | 1 790 m, continental sec : hiver −7, été 32 |
| DÉFI | Leh | IN | 3500 | 1258 | 15.9 (Jul) | 28.5 | -13.1 | 106 / 12 | E2 × H2 | aride, altitude | 7 (limite) | Ladakh, 3 500 m, désert froid, serres solaires |
| DÉFI | Sanaa | YE | 2250 | 1722 | 13.4 (Jul) | 26.6 | 3 | 265 / 9 | T × H1 | nuits fraîches, aride, altitude, gel occasionnel | 14 | 2 250 m sous les tropiques, aride |
| DÉFI | Asmara | ER | 2325 | 1381 | 10.8 (Jul) | 21.6 | 4.3 | 519 / 7 | T × H1 | nuits fraîches, altitude, gel occasionnel | 14 | 2 325 m, printemps perpétuel semi-aride |
| DÉFI | Flagstaff | US | 2100 | 885 | 10.8 (Jul) | 27.8 | -8.4 | 521 / 3 | E3 × H2 | nuits fraîches, altitude | 6 | 2 100 m, gelées jusqu'en juin |
| DÉFI | Xining | CN | 2275 | 742 | 11.6 (Jul) | 25.1 | -14.6 | 418 / 7 | E3 × H2 | nuits fraîches, altitude | 6 | Qinghai, 2 275 m, continental |
| DÉFI | Shimla | IN | 2200 | 1519 | 15.1 (Jun) | 23.8 | 1.7 | 1487 / 2 | E2 × H1 | mousson / été très humide, altitude | 3 | Himalaya, 2 200 m, mousson |
| DÉFI | Cherrapunji | IN | 1300 | 2199 | 18.2 (Aug) | 23.6 | 6.6 | 11176 / 2 | E1 × H0 | mousson / été très humide, altitude | 14 | 11 000 mm de pluie par an |
| DÉFI | Walvis Bay | NA | 5 | 1341 | 15.5 (Feb) | 20.3 | 10.1 | 13 / 12 | T × H0 | aride | 14 | Namib : désert côtier brumeux et frais |
| DÉFI | Suva | FJ | 5 | 3658 | 24.6 (Jan) | 31.1 | 21.3 | 2992 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Fidji, tropical très humide |
| DÉFI | Port Moresby | PG | 35 | 3691 | 23.7 (Jan) | 32.1 | 22.4 | 899 / 5 | E0 × H0 | nuits chaudes | 11 | Papouasie, tropical à saison sèche |
| DÉFI | Malé | MV | 2 | 4032 | 27.1 (Apr) | 31.9 | 25.5 | 1983 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | atoll, sans terre |
| DÉFI | Bakou | AZ | -20 | 2279 | 22.9 (Jul) | 30.5 | 2.7 | 274 / 7 | E1 × H1 | nuits chaudes, aride | 13 | Caspienne, semi-aride venteux |
| DÉFI | Amman | JO | 800 | 2810 | 20.8 (Jul) | 32.7 | 4.2 | 233 / 8 | E1 × H1 | aride, altitude | 13 | plateau semi-aride à 800 m |
| DÉFI | Minsk | BY | 220 | 936 | 14.4 (Jul) | 24.3 | -6.3 | 686 / 0 | E3 × H2 | nuits fraîches | 8 | Biélorussie, marché russophone |
| DÉFI | Kharkiv | UA | 150 | 1358 | 16.6 (Jul) | 27.4 | -6.8 | 519 / 0 | E2 × H2 | — | 7 | Ukraine de l'Est, continental |
| DÉFI | Odessa | UA | 40 | 1634 | 19.1 (Jul) | 27.9 | -2.7 | 470 / 1 | E2 × H1 | — | 4 | mer Noire, steppe |

Corrections manuelles après lecture : Tórshavn en 9 (amplitude 7 °C mais 62 GDD — la case T exige
désormais Tn du mois chaud ≥ 12 °C) ; Cherrapunji et Ponta Delgada en 14 (subtropical d'altitude à
mousson extrême, côte sans saison) ; Tchita en 8 (continental extrême, pas une montagne) ; Djibouti
reste en 11 (E0 aride à 31 °C la nuit). Répartition des 120 : zone 5 : 25 ; 11 : 16 ; 13 : 13 ;
4 : 12 ; 9 : 11 ; 8 : 9 ; 14 : 8 ; 2, 12 : 7 ; 3 : 6 ; 7 : 3 ; 6 : 2 ; 10 : 1.

### Ce que ces 120 villes apprennent

1. **Le nord et l'est de la France sont à la limite E2/E3.** Caen, Rouen, Amiens, Reims, Metz,
   Nancy, Orléans, Limoges tombent en E3 (1 000-1 230 GDD, nuits 13-15 °C) — zone 5 — quand
   Paris, Rennes, Tours, Angers, Poitiers, Saint-Étienne passent E2 de justesse (1 250-1 360).
   Le seuil 1 250 coupe le premier marché de l'app en deux à 100 GDD près : le guide doit traiter
   les zones 4 et 5 comme un continuum (« saison courte » vs « saison courte et fraîche ») et
   l'app doit afficher la marge (« E3 limite E2 ») plutôt qu'un verdict sec. Sur douze moyennes
   mensuelles, l'incertitude est de l'ordre de ±100 GDD.
2. **La zone 5 a une variante continentale** qui n'est pas océanique : Metz, Nancy, Reims,
   Leipzig, Nuremberg, Wrocław, Augsbourg, Salzbourg, Berne — E3 × H1, mêmes sommes (950-1 220
   GDD) que Caen ou Bristol, mais journées à 25-26 °C, nuits 12-14 °C, hivers à −2/−4 °C et
   moins d'humidité. Même case, mêmes gestes (abri passif, précoces), mais plus de soleil et de
   contraste jour-nuit : à nommer dans le brief comme la « variante continentale sèche » de la
   zone 4.
3. **Le Québec régional est en zone 8, pas 7** : Sherbrooke, Saguenay, Rimouski, Moncton ont des
   nuits de juillet à 12-14 °C et 760-910 GDD (E3 × H2), Trois-Rivières 1 133. Seuls Montréal et
   Ottawa sont « chaud mais court ». Pour les Québécois hors Montréal, le modèle est finlandais
   (serre, précoces), pas ontarien.
4. **Le Royaume-Uni du Nord est en E4** : Leeds (524 GDD, nuits 10,5 °C) et Glasgow (640) sont
   subpolaires par la somme, comme Aarhus (696) — à la limite E3/E4 pour Aarhus, franc pour Leeds
   (station probablement en hauteur : à vérifier avec HadUK-Grid). Bristol, Cardiff, Norwich,
   Exeter restent E3 avec 840-920 GDD : l'Angleterre du Sud est un pays de tunnel, le Nord un pays
   de serre.
5. **Le pays qui mange le plus de piment a un climat de zone 4** : Thimphou (2 320 m) fait 1 970 GDD
   avec des nuits de 16,5 °C et un hiver à −2 °C — comme Lyon ou Genève. La culture du piment-légume
   y est une culture d'été de plein champ, séchée sur les toits : l'exemple que la zone 4 « fait »
   du piment sans serre quand le ciel est clair.
6. **Le Golfe est hors de tout calendrier d'été** : Koweït, Bassorah, Doha, Mascate, Ahvaz ont des
   nuits de mois chaud à 30-32 °C et des maxima à 42-47 °C ; seule la fenêtre d'hiver (nuits 8-17 °C)
   est cultivable, en plein air ou sous ombrière — le calendrier de la zone 13 « culture d'hiver »
   s'y applique sans exception, et il rejoint celui de la zone 12 sahélienne (Bamako, Ouagadougou,
   Niamey : saison sèche fraîche de novembre à février).
7. **Les cas polaires sont tous « intérieur ou serre »** : Iqaluit et Nuuk ont 0 GDD, Norilsk 192,
   Mourmansk 146, Tórshavn 62, Lerwick 191, Stanley 0 — aucune culture dehors, même en pot ;
   Iakoutsk (691 GDD, nuits 13 °C, jours de 20 h, −40 °C l'hiver) et Astana (1 116) sont des cas de
   serre d'été à démarrage intérieur, comme Rovaniemi.
8. **Les côtes sans saison sont plus nombreuses que prévu** : Las Palmas, Funchal, Ponta Delgada,
   Walvis Bay rejoignent Lima, La Serena, Antofagasta, Oxnard dans la case T — jamais froid,
   jamais chaud, croissance continue, nouaison lente ; le brief de la zone 14 doit les citer comme
   variante « côte » à part entière (poivron sans chaleur, C. pubescens et C. baccatum à l'aise).
9. **Trois altitudes continentales sans case propre** : Kaboul (E1 × H2 à 1 790 m : zone 10 avec
   modificateur altitude), Leh (E2 × H2 à 3 500 m, désert froid : zone 7, serres solaires
   passives du Ladakh), Santa Fe (E2 × H2 à 2 130 m, nuits 13 °C). La grille les absorbe avec le
   modificateur altitude ; leur point commun est le gel radiatif jusque tard et l'air sec.


## Toutes les capitales (2026-09-19)

Vérification demandée : l'inventaire contient-il au moins la capitale de chaque pays ? Contrôle
contre la liste des 194 États indépendants ou membres de l'ONU (jeu de données
[mledoze/countries](https://github.com/mledoze/countries), ODbL, capitales et codes ISO) : 66
capitales manquaient, presque toutes de petits États insulaires, d'Afrique centrale et
occidentale, des Balkans, d'Asie centrale et du Golfe ; plus 7 capitales officielles que
l'inventaire remplaçait par la capitale économique (Abuja, Pretoria, Dodoma, Yamoussoukro, Rabat,
Abou Dabi, Islamabad). **70 villes ajoutées, préfixe CAPITALE — 617 villes de référence.** Trois
capitales sans tableau climatique sur Wikipédia sont couvertes par une ville équivalente :
Porto-Novo (Cotonou, 30 km), Yaren (Nauru : atoll équatorial comme Tarawa et Majuro), Naypyidaw
(Magway, même zone sèche centrale) ; le Vatican est Rome. Scripts versionnés :
`scripts/climate-city-classify.mjs` (lecture des tableaux Wikipédia et classement) et
`scripts/climate-city-append.mjs` (ajout au CSV avec corrections manuelles).

| Ville | Pays | Alt. | GDD été | Tn chaud | Tx chaud | Tn froid | P an / mois secs | Cases | Modificateurs | Zone | Pays |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Luanda | AO | 6 | 3634 | 25.3 (Mar) | 31 | 19.4 | 405 / 6 | E0 × H0 | nuits > 24 °C | 11 | Angola |
| Tirana | AL | 110 | 2345 | 18.3 (Jul) | 32.2 | 2.2 | 1152 / 0 | E1 × H1 | — | 2 | Albanie |
| Andorre-la-Vieille | AD | 1023 | 901 | 11.4 (Jul) | 26.2 | -2.5 | 813 / 0 | E3 × H1 | nuits fraîches, altitude | 6 | Andorre, 1 023 m |
| Saint John's (AG) | AG | 10 | 3776 | 25.5 (Aug) | 31.2 | 22.2 | 1049 / 0 | E0 × H0 | nuits > 24 °C | 11 | Antigua-et-Barbuda |
| Gitega | BI | 1700 | 2471 | 16.5 (Apr) | 26.4 | 15.3 | 1259 / 1 | T × H0 | mousson / été très humide, altitude | 14 | Burundi, 1 700 m |
| Bujumbura | BI | 780 | 2942 | 19.5 (Oct) | 29.7 | 17.1 | 922 / 3 | T × H0 | altitude | 14 | Burundi, ancienne capitale, lac Tanganyika |
| Cotonou | BJ | 5 | 3710 | 26.8 (Mar) | 32.3 | 24.1 | 1341 / 2 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Bénin, capitale économique |
| Manama | BH | 5 | 4723 | 31.5 (Aug) | 39.6 | 14.5 | 94 / 12 | E1 × H0 | nuits > 24 °C, chaleur extrême, aride | 13 | Bahreïn, Golfe |
| Nassau | BS | 5 | 3735 | 25 (Jul) | 32.7 | 18.2 | 1425 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Bahamas |
| Sarajevo | BA | 550 | 1400 | 14.3 (Aug) | 28.3 | -2.9 | 949 / 0 | E2 × H1 | nuits fraîches | 4 | Bosnie (24 kt de piment sec), vallée à 550 m |
| Belmopan | BZ | 75 | 3815 | 23.8 (Jun) | 32.7 | 19.1 | 1930 / 0 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 | Belize |
| Bandar Seri Begawan | BN | 10 | 3800 | 22.8 (Apr) | 34.5 | 22.1 | 3071 / 0 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 | Brunei |
| Gaborone | BW | 1010 | 3105 | 19.9 (Jan) | 32.6 | 4.3 | 488 / 6 | E1 × H1 | altitude | 2 | Botswana, semi-aride à 1 000 m |
| Bangui | CF | 370 | 3338 | 22.6 (Mar) | 34.7 | 18.2 | 1459 / 2 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 | Centrafrique |
| Brazzaville | CG | 320 | 3456 | 22.9 (Mar) | 32.5 | 19.5 | 1495 / 3 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 | Congo |
| Moroni | KM | 10 | 3471 | 23.4 (Jan) | 30.4 | 18.4 | 2700 / 0 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 | Comores |
| Roseau | DM | 10 | 3800 | 24.5 (Jun) | 31.8 | 21.6 | 1760 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Dominique |
| Palikir | FM | 50 | 3464 | 23.9 (Feb) | 30 | 21.7 | 4778 / 0 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 | Micronésie (Pohnpei) |
| Libreville | GA | 10 | 3463 | 23.9 (Jan) | 30.6 | 21.7 | 2740 / 3 | E0 × H0 | nuits chaudes | 11 | Gabon, équateur |
| Conakry | GN | 10 | 3619 | 24.6 (Apr) | 32.3 | 22.3 | 3730 / 5 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Guinée (88 kha de piment), côte à 3 800 mm |
| Banjul | GM | 5 | 3740 | 24.1 (Oct) | 33.6 | 18.3 | 909 / 7 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Gambie |
| Bissau | GW | 10 | 3788 | 23.5 (Oct) | 32.3 | 18.3 | 1532 / 7 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 | Guinée-Bissau |
| Malabo | GQ | 20 | 3384 | 24.1 (Mar) | 31.3 | 22.7 | 1869 / 1 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Guinée équatoriale (Bioko) |
| Saint George's | GD | 10 | 3840 | 25.4 (May) | 30.8 | 23.3 | 1152 / 1 | E0 × H0 | nuits > 24 °C | 11 | Grenade |
| Georgetown | GY | 0 | 3669 | 22.8 (May) | 30.9 | 21.1 | 2639 / 0 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 | Guyana (wiri wiri) |
| Bichkek | KG | 800 | 1944 | 18.4 (Jul) | 32.4 | -7.1 | 447 / 4 | E2 × H2 | altitude | 7 | Kirghizistan, 800 m, continental |
| Tarawa | KI | 3 | 3926 | 25.5 (May) | 30.8 | 25.1 | 2053 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Kiribati, atoll équatorial |
| Basseterre | KN | 10 | 3911 | 25.7 (Aug) | 31.2 | 22.8 | 900 / 0 | E0 × H0 | nuits > 24 °C | 11 | Saint-Christophe-et-Niévès |
| Monrovia | LR | 10 | 3445 | 23.9 (Mar) | 31.9 | 22.8 | 4561 / 1 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 | Liberia, 5 000 mm |
| Tripoli | LY | 10 | 3234 | 23 (Aug) | 34 | 9.2 | 318 / 7 | E1 × H0 | nuits chaudes | 1 | Libye |
| Castries | LC | 10 | 3843 | 25.3 (Jun) | 30.8 | 23 | 1829 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Sainte-Lucie |
| Vaduz | LI | 455 | 1161 | 14.6 (Jul) | 24.9 | -2 | 940 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Liechtenstein, vallée du Rhin |
| Maseru | LS | 1600 | 1907 | 14.7 (Jan) | 28.3 | -1 | 786 / 5 | E2 × H1 | nuits fraîches, altitude | 4 | Lesotho, 1 600 m, gel d'hiver |
| Monaco | MC | 50 | 2119 | 21.4 (Aug) | 26.9 | 7.4 | 744 / 2 | E1 × H0 | nuits chaudes | 1 | Monaco (≈ Nice) |
| Chișinău | MD | 85 | 1587 | 17.9 (Jul) | 28.4 | -4.2 | 555 / 0 | E2 × H1 | — | 4 | Moldavie, continental |
| Majuro | MH | 3 | 3852 | 25.8 (May) | 30.2 | 25.6 | 3334 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Îles Marshall, atoll |
| Skopje | MK | 240 | 1887 | 16.3 (Jul) | 32 | -3.3 | 484 / 1 | E2 × H1 | — | 4 | Macédoine du Nord (236 kt de poivron) |
| Podgorica | ME | 40 | 2646 | 21.8 (Aug) | 34.5 | 2.2 | 1693 / 0 | E1 × H1 | nuits chaudes | 2 | Monténégro, la capitale la plus chaude des Balkans |
| Maputo | MZ | 50 | 3233 | 22.9 (Feb) | 31.4 | 14.1 | 842 / 3 | E1 × H0 | nuits chaudes | 12 | Mozambique, piri-piri |
| Nouakchott | MR | 5 | 3803 | 24.5 (Sep) | 34.6 | 14.5 | 113 / 10 | E1 × H0 | nuits > 24 °C, aride | 13 | Mauritanie, désert côtier |
| Islamabad | PK | 540 | 3785 | 24.9 (Jul) | 35.4 | 3.6 | 1261 / 2 | E1 × H1 | nuits > 24 °C, chaleur extrême, mousson / été très humide | 2 | Pakistan, piémont himalayen, mousson |
| Koror | PW | 10 | 3785 | 25.1 (Oct) | 30.6 | 24.5 | 3750 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Palaos (Ngerulmud) |
| Pyongyang | KP | 30 | 1945 | 21.5 (Aug) | 29.6 | -9.8 | 936 / 4 | E1 × H2 | nuits chaudes | 10 | Corée du Nord (25 kha de piment) |
| Kigali | RW | 1500 | 2477 | 16.6 (May) | 26.3 | 15.4 | 953 / 2 | T × H0 | altitude | 14 | Rwanda, 1 500 m, akabanga |
| Honiara | SB | 10 | 3687 | 23.5 (Jan) | 31.6 | 22 | 1961 / 0 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 | Îles Salomon |
| Freetown | SL | 25 | 3665 | 24.8 (Apr) | 31.2 | 23 | 4433 / 3 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Sierra Leone (19 kha), 3 000 mm |
| Saint-Marin | SM | 650 | 1673 | 19.7 (Jul) | 27.4 | 2.1 | 750 / 0 | E2 × H1 | altitude | 4 | Saint-Marin, 650 m |
| Mogadiscio | SO | 10 | 3634 | 25.6 (Apr) | 32.2 | 23 | 429 / 5 | E0 × H0 | nuits > 24 °C | 11 | Somalie, côte semi-aride équatoriale |
| Djouba | SS | 550 | 3722 | 25.6 (Mar) | 38.9 | 21.1 | 1075 / 3 | E0 × H0 | nuits > 24 °C, chaleur extrême | 11 | Soudan du Sud |
| São Tomé | ST | 10 | 3215 | 22.6 (Mar) | 30.2 | 20.4 | 885 / 4 | E0 × H0 | nuits chaudes | 11 | São Tomé-et-Príncipe |
| Paramaribo | SR | 3 | 3913 | 25.1 (Sep) | 32 | 23.2 | 2136 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Suriname (Madame Jeanette) |
| Mbabane | SZ | 1240 | 1949 | 15.3 (Jan) | 25.6 | 5.7 | 1040 / 4 | T × H0 | mousson / été très humide, altitude | 14 | Eswatini (Lobamba), 1 240 m |
| Victoria (Seychelles) | SC | 10 | 3741 | 25.9 (May) | 30.9 | 24.3 | 2454 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Seychelles |
| Damas | SY | 680 | 2562 | 18.6 (Jul) | 37.8 | 0.8 | 125 / 12 | E1 × H1 | aride, altitude | 13 | Syrie (Alep = Halaby), semi-aride à 680 m |
| N'Djaména | TD | 300 | 4430 | 27 (May) | 41.2 | 14.8 | 510 / 8 | E1 × H0 | nuits > 24 °C, chaleur extrême | 12 | Tchad, sahélien |
| Lomé | TG | 10 | 3744 | 25.9 (Mar) | 33.4 | 23.4 | 830 / 4 | E0 × H0 | nuits > 24 °C | 11 | Togo (8,5 kha de sec) |
| Douchanbé | TJ | 800 | 2457 | 18.9 (Jul) | 36.4 | -0.9 | 618 / 5 | E1 × H1 | altitude | 2 | Tadjikistan, 800 m, continental sec |
| Achgabat | TM | 220 | 3195 | 24.5 (Jul) | 38.4 | -0.1 | 208 / 10 | E1 × H1 | nuits > 24 °C, chaleur extrême, aride | 13 | Turkménistan, désert continental |
| Dili | TL | 10 | 3769 | 24.2 (Dec) | 32 | 21.1 | 779 / 6 | E0 × H0 | nuits > 24 °C | 11 | Timor oriental |
| Nuku'alofa | TO | 5 | 3278 | 23.7 (Feb) | 29.9 | 18.1 | 1721 / 0 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 | Tonga |
| Funafuti | TV | 2 | 3866 | 25.9 (Jun) | 30.6 | 25.3 | 3514 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Tuvalu, atoll |
| Kingstown | VC | 10 | 3476 | 25.6 (Sep) | 27.7 | 23.7 | 1142 / 0 | E0 × H0 | nuits > 24 °C | 11 | Saint-Vincent-et-les-Grenadines |
| Port-Vila | VU | 10 | 3279 | 23 (Feb) | 31.2 | 18 | 2339 / 0 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 | Vanuatu |
| Apia | WS | 5 | 3720 | 24.6 (Feb) | 30.8 | 23.4 | 3090 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Samoa |
| Abuja | NG | 480 | 3601 | 24.4 (Apr) | 35.6 | 17.7 | 1421 / 5 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | Nigeria, capitale (Lagos = capitale économique) |
| Pretoria | ZA | 1340 | 2519 | 18 (Jan) | 29 | 4.6 | 662 / 5 | E1 × H1 | altitude | 2 | Afrique du Sud, capitale administrative, 1 340 m |
| Dodoma | TZ | 1120 | 2996 | 19.3 (Jan) | 29.7 | 14.2 | 595 / 7 | T × H0 | altitude | 14 | Tanzanie, capitale, plateau semi-aride |
| Yamoussoukro | CI | 210 | 3313 | 21.8 (Mar) | 35.5 | 18.9 | 1174 / 2 | E0 × H0 | nuits chaudes | 11 | Côte d'Ivoire, capitale (27 kha de piment sec) |
| Rabat | MA | 50 | 2213 | 18.3 (Aug) | 27.8 | 7.2 | 522 / 5 | E1 × H0 | — | 1 | Maroc, capitale |
| Abou Dabi | AE | 10 | 4821 | 30.2 (Aug) | 43.4 | 13.8 | 50 / 12 | E1 × H0 | nuits > 24 °C, chaleur extrême, aride | 13 | Émirats, capitale |

Corrections manuelles : Sarajevo (vallée continentale à 550 m) et Maseru (1 600 m, comme
Johannesburg) en zone 4 plutôt que 3. Répartition : zone 11 : 39 ; 2 : 6 ; 4 et 13 et 14 : 5 ;
1 et 12 : 3 ; 5, 6, 7, 10 : 1.

Ce que ces capitales apprennent : (1) **39 des 70 sont en zone 11** — les petits États insulaires
(Caraïbes, Pacifique, océan Indien) et l'Afrique équatoriale sont tous E0, avec des nuits à
22-26 °C toute l'année et souvent plus de 2 000 mm (Palikir 4 778, Monrovia 4 561, Freetown
4 433, Conakry 3 730) : la contrainte est l'humidité, pas la chaleur. (2) Les capitales
d'altitude d'Afrique de l'Est et australe (Gitega 1 700 m, Kigali 1 500, Bujumbura 780, Dodoma
1 120, Mbabane 1 240) sont toutes en case T, Bujumbura et Dodoma en variante chaude. (3) L'Asie
centrale se range sans surprise : Bichkek en 7 (chaud mais court, 1 944 GDD à la limite de E1),
Douchanbé en 2, Achgabat en 13 ; Pyongyang en 10 comme Séoul. (4) Les micro-États européens
suivent leur vallée : Vaduz en 5, Andorre-la-Vieille en 6 (1 023 m, nuits 11 °C), Saint-Marin en 4,
Monaco en 1. (5) Le Golfe se confirme : Manama et Abou Dabi ont des nuits d'août à 30-31 °C.


## Toutes les grandes villes non capitales (2026-09-19)

Vérification demandée : les grandes villes non capitales (New York, Marseille…) sont-elles là ?
Contrôle contre GeoNames `cities15000` (CC BY 4.0) : seuil de 300 000 habitants dans les pays de
marché (Europe de l'Ouest et du Nord, Amérique du Nord, Australie, Nouvelle-Zélande, Japon, Corée,
Pologne, Tchéquie) et de 1,5 million ailleurs, 332 manquantes dont beaucoup de banlieues et
d'arrondissements (Brooklyn, Iztapalapa, Mississauga, Pudong, arrondissements de Tokyo…) écartés
au profit de villes climatiquement distinctes ; liste complétée à la main par les villes moyennes
qui comptent pour le marché (France, Allemagne, Royaume-Uni, Italie, Espagne, Canada, États-Unis)
et par les villes qui ancrent un climat (Darwin, Alice Springs, Baguio, Da Lat, Ooty, Gilgit,
Tamanrasset, Salalah, Davos, Briançon…). **433 villes ajoutées, préfixe GRANDE VILLE — 1 050
villes de référence.** Six sans tableau climatique : Dalian, Sokoto, Enugu, Charleston, Porto
Velho, Akureyri.

Corrections manuelles après lecture (23) : Vichy et Linz en 4 (intérieur continental, pas
océanique) ; Darjeeling en 6 (E2 à 2 045 m sous 2 400 mm) ; Ooty en 14 (T fraîche à 2 240 m) ;
Dehradun, Pokhara, Jacksonville, Orlando, Tampa, Austin, Resistencia, Salto, Nelspruit en 12
(E1 × H0 à mousson ou hiver frais que la règle « nuits ≥ 24 ou hiver ≥ 10 » rangeait à tort en
littoral méditerranéen) ; Ndola, Bulawayo, Aguascalientes, Abha en 14 (plateaux à amplitude
8-9,4 : limite T) ; Messine, Héraklion, Patras, Haïfa en 1 (littoral méditerranéen chaud, pas
« subtropical à hiver doux ») ; Djeddah en 13 et Djibouti corrigée de 11 en 13 (E0 par les nuits,
mais désert : tout dépend de l'eau) ; Eureka en 9 (côte brumeuse, 650 GDD).

Répartition des 433 : zone 2 : 71 ; 5 : 64 ; 12 : 49 ; 4 : 39 ; 11 : 36 ; 14 : 33 ; 13 : 26 ;
7 : 25 ; 8, 9 : 19 ; 1 : 16 ; 6 : 14 ; 3, 10 : 11.

### Ce que ces 433 villes apprennent

1. **La France se coupe en deux le long d'une diagonale Cherbourg-Belfort.** Au nord et à l'est
   (Le Havre, Troyes, Lorient, Quimper, Saint-Brieuc, Cherbourg, Dunkerque, Calais, Valenciennes,
   Charleville, Nevers, Chartres, Belfort) : zone 5. Au sud et au centre (Le Mans, Mulhouse, La
   Rochelle, Bourges, Colmar, Mâcon, Vichy, Montluçon, Périgueux, Agen, Albi, Carcassonne,
   Angoulême, Auxerre) : zone 4. Puis Béziers et Arles en 2, Toulon et Bastia en 1, Tarbes en 3,
   Rodez et Briançon en 6. Avec les 21 villes de la passe « marché », la France a maintenant
   70 villes de référence : assez pour une carte par département.
2. **L'Allemagne est un pays de zones 5 et 8**, pas 4 : seules Mannheim et Karlsruhe (fossé
   rhénan) atteignent la zone 4 ; Dortmund, Brême, Münster, Kiel, Rostock, Magdebourg, Erfurt,
   Ratisbonne, Wurtzbourg, Kassel, Sarrebruck, Bielefeld, Düsseldorf sont en 5 (E3 × H1,
   950-1 200 GDD). Cela explique la culture allemande du piment sous serre et en intérieur
   (Hot-Pain, Chilihead77) : dehors, l'été ne suffit pas.
3. **Le Royaume-Uni au sud de Sheffield est en 5** (Southampton, Brighton, Reading, Oxford,
   Cambridge, Liverpool, Hull, York, Swansea, Coventry, Nottingham), **au nord en 9** (Leicester
   par sa station, Newcastle, Aberdeen, Dundee : 450-640 GDD).
4. **Les États-Unis intérieurs sont en 7** (Columbus, Des Moines, Madison, Grand Rapids, Albany,
   Hartford, Providence, Colorado Springs) ou en 10 (Indianapolis, Wichita) ; le Sud en 2
   (Memphis, Louisville, Tulsa, Richmond, Little Rock, Baltimore, Virginia Beach, Lubbock,
   Amarillo) ; la Floride en 12 ; l'Ouest montagneux en 6 (Rapid City, Cheyenne, Helena, Missoula,
   Bozeman, Bend) ou 13 (El Paso, Palm Springs, Bakersfield).
5. **La Chine se lit du sud au nord** : Fujian et Guangdong en 12 (Xiamen, Fuzhou, Shenzhen) ;
   Yangzi en 2 avec nuits > 24 °C et mousson (Hangzhou, Nankin, Ningbo, Nanchang, Hefei) ; plaine
   du Nord en 10 (Tianjin, Shijiazhuang, Taiyuan) ; Mandchourie et Mongolie-Intérieure en 7
   (Changchun, Jilin, Hohhot, Baotou, Yinchuan, Lanzhou). Le Japon hors Hokkaido est en 2 (Kyoto,
   Kumamoto, Okayama, Kanazawa, Nagasaki…), Akita en 4, Asahikawa en 8. La Corée se partage entre
   2 (Daegu, Gwangju, Jeonju, Jeju) et 10 (Daejeon, Cheongju, Wonju, Chuncheon).
6. **La plaine du Gange est la zone 12 la plus dure** : Jaipur, Kanpur, Lucknow, Ludhiana, Bhopal,
   Nagpur (43 °C) cumulent chaleur extrême, mousson et un hiver à 6-9 °C — trois contraintes, une
   seule fenêtre (octobre-mars).
7. **Les plateaux africains sont la case T par défaut** : 33 villes en zone 14 dont Lubumbashi,
   Goma, Bukavu, Kisumu, Eldoret, Arusha, Mwanza, Mekele, Bahir Dar, Jimma, Bamenda, Huambo,
   Lubango, Antsirabe, Gulu, Mbarara, Hargeisa — de l'Éthiopie à l'Angola, à 1 100-2 250 m, avec
   une saison des pluies et des nuits de 12 à 19 °C. C'est le climat de centaines de millions de
   personnes, et celui où le piment se cultive à longueur d'année sans serre.
8. **Le Moyen-Orient d'altitude est continental et sec** : Mashhad, Ispahan, Chiraz, Tabriz,
   Quetta, Gilgit, Gaziantep, Diyarbakır, Konya, Kayseri, Van — E1 × H1-H2 avec 130-600 mm : été
   irrigué comme à Delicias, hiver à −2/−10 °C. Zones 2, 10 ou 13 selon l'eau et le froid.
9. **Les côtes sans saison tempérées** se confirment (Gqeberha, Santa Barbara, Iquique) et les
   hautes terres tropicales d'Asie rejoignent la case T : Baguio (1 500 m, 3 800 mm), Da Lat,
   Nuwara Eliya, Ooty, Mount Hagen.

<details>
<summary>Tableau des 433 villes</summary>

| Ville | Pays | Alt. | GDD été | Tn chaud | Tx chaud | Tn froid | P an / mois secs | Cases | Modificateurs | Zone | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tianjin | CN | 11 | 2458 | 23.6 (Jul) | 31.6 | -6.5 | 521 / 6 | E1 × H2 | nuits chaudes | 10 | port du Nord, 14 M |
| Hangzhou | CN | 12 | 2933 | 25.6 (Jul) | 34 | 2.2 | 1492 / 0 | E1 × H1 | nuits > 24 °C, mousson / été très humide | 2 | delta du Yangzi, 12 M |
| Nankin | CN | 22 | 2777 | 25.1 (Jul) | 32.4 | 0 | 1144 / 0 | E1 × H1 | nuits > 24 °C, mousson / été très humide | 2 | Yangzi, un des « quatre fours » de Chine |
| Jinan | CN | 32 | 2561 | 23.3 (Jul) | 32 | -4.6 | 670 / 6 | E1 × H1 | nuits chaudes | 2 | Shandong |
| Qingdao | CN | 16 | 2105 | 23.4 (Aug) | 28.7 | -2.4 | 686 / 4 | E1 × H1 | nuits chaudes | 2 | Shandong, côte |
| Xiamen | CN | 12 | 3246 | 25.6 (Jul) | 32.5 | 10.5 | 1301 / 0 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | Fujian, côte subtropicale |
| Fuzhou | CN | 14 | 3256 | 26 (Jul) | 34.6 | 8.8 | 1442 / 0 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | Fujian |
| Taiyuan | CN | 795 | 1837 | 19.1 (Jul) | 30.3 | -10.2 | 431 / 7 | E1 × H2 | altitude | 10 | Shanxi, 800 m, plateau de lœss |
| Lanzhou | CN | 1521 | 1717 | 17.9 (Jul) | 30.2 | -8.4 | 309 / 7 | E2 × H2 | altitude | 7 | Gansu, 1 520 m, aride |
| Hohhot | CN | 1051 | 1477 | 17.4 (Jul) | 29.1 | -15.3 | 411 / 7 | E2 × H2 | altitude | 7 | Mongolie-Intérieure, 1 050 m |
| Ningbo | CN | 15 | 2918 | 25.8 (Jul) | 33.9 | 2.9 | 1528 / 0 | E1 × H1 | nuits > 24 °C, mousson / été très humide | 2 | Zhejiang, côte |
| Nanchang | CN | 20 | 3140 | 26.4 (Jul) | 33.7 | 3.5 | 1704 / 0 | E1 × H1 | nuits > 24 °C, mousson / été très humide | 2 | Jiangxi, « four » |
| Hefei | CN | 24 | 2835 | 25.4 (Jul) | 32.6 | -0.1 | 1043 / 0 | E1 × H1 | nuits > 24 °C | 2 | Anhui |
| Shijiazhuang | CN | 77 | 2598 | 23.5 (Jul) | 32.5 | -5.2 | 531 / 7 | E1 × H2 | nuits chaudes | 10 | Hebei |
| Wenzhou | CN | 10 | 3012 | 25.6 (Jul) | 33.3 | 5.9 | 1736 / 0 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | Zhejiang, côte |
| Yinchuan | CN | 1117 | 1766 | 18.6 (Jul) | 30.6 | -12.1 | 194 / 10 | E2 × H2 | aride, altitude | 7 | Ningxia, 1 100 m, aride irrigué |
| Baotou | CN | 1064 | 1593 | 18.2 (Jul) | 30.2 | -16 | 307 / 8 | E2 × H2 | altitude | 7 | Mongolie-Intérieure, steppe |
| Guilin | CN | 141 | 3188 | 25.2 (Jul) | 32.8 | 6.1 | 1988 / 0 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | Guangxi, karst humide |
| Jilin | CN | 188 | 1441 | 18.9 (Jul) | 28.1 | -20.8 | 688 / 5 | E2 × H2 | — | 7 | Mandchourie, −20 °C |
| Shenzhen | CN | 4 | 3640 | 26.6 (Jul) | 32.3 | 13 | 1933 / 1 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | delta des Perles, 17 M |
| Changchun | CN | 206 | 1532 | 19.7 (Jul) | 28.1 | -18.6 | 634 / 7 | E2 × H2 | — | 7 | Jilin, Mandchourie |
| Ahmedabad | IN | 56 | 4474 | 27.7 (Jun) | 39 | 12.4 | 784 / 8 | E1 × H0 | nuits > 24 °C, chaleur extrême | 12 | Gujarat, chaleur extrême |
| Surat | IN | 20 | 4169 | 27.4 (May) | 35.7 | 15.2 | 1243 / 7 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | Gujarat, côte |
| Pune | IN | 554 | 3585 | 23.1 (Jun) | 32 | 11.2 | 841 / 7 | E1 × H0 | nuits chaudes | 12 | Deccan à 560 m |
| Jaipur | IN | 435 | 4343 | 27.9 (Jun) | 39.7 | 8.4 | 600 / 8 | E1 × H0 | nuits > 24 °C, chaleur extrême | 12 | Rajasthan, semi-aride |
| Kanpur | IN | 137 | 4239 | 27.4 (Jun) | 39.2 | 8 | 851 / 7 | E1 × H0 | nuits > 24 °C, chaleur extrême | 12 | plaine du Gange |
| Lucknow | IN | 126 | 4254 | 26.7 (Jun) | 38.3 | 7.8 | 861 / 8 | E1 × H0 | nuits > 24 °C, chaleur extrême | 12 | plaine du Gange |
| Nagpur | IN | 319 | 4272 | 28.1 (May) | 43.1 | 13.2 | 1151 / 7 | E1 × H0 | nuits > 24 °C, chaleur extrême, mousson / été très humide | 12 | centre de l'Inde, 45 °C |
| Coimbatore | IN | 411 | 3851 | 24.1 (Apr) | 36.4 | 19.2 | 618 / 5 | E0 × H0 | nuits > 24 °C | 11 | Tamil Nadu, 410 m, doux |
| Vadodara | IN | 46 | 4411 | 27.6 (Jun) | 37.3 | 13.2 | 1002 / 8 | E1 × H0 | nuits > 24 °C, chaleur extrême, mousson / été très humide | 12 | Gujarat |
| Bhopal | IN | 523 | 3996 | 26.6 (May) | 41.1 | 10.6 | 1101 / 7 | E1 × H0 | nuits > 24 °C, chaleur extrême, mousson / été très humide | 12 | Madhya Pradesh, 520 m |
| Patna | IN | 53 | 4233 | 26.7 (Jun) | 36.4 | 9.2 | 1079 / 6 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | Bihar, Gange |
| Ludhiana | IN | 256 | 4012 | 26.3 (Jul) | 34.4 | 5.7 | 752 / 7 | E1 × H0 | nuits > 24 °C, chaleur extrême | 12 | Pendjab, hiver frais, été 45 °C |
| Visakhapatnam | IN | 24 | 4122 | 27.8 (May) | 33.3 | 20.5 | 1113 / 5 | E0 × H0 | nuits > 24 °C | 11 | côte d'Andhra |
| Amritsar | IN | 244 | 3981 | 25.7 (Jul) | 35 | 3.8 | 689 / 6 | E1 × H1 | nuits > 24 °C, chaleur extrême | 2 | Pendjab, hiver à 4 °C |
| Dehradun | IN | 664 | 3482 | 23.6 (Jul) | 30.6 | 6.6 | 2162 / 2 | E1 × H0 | nuits chaudes, mousson / été très humide, altitude | 12 | piémont himalayen, 640 m |
| Ooty | IN | 2242 | 1150 | 11.8 (May) | 22.8 | 6.5 | 1157 / 3 | T x H0 | nuits fraîches, altitude | 14 (limite) | Nilgiris, 2 240 m, tropical d'altitude |
| Darjeeling | IN | 2045 | 1530 | 13.5 (Aug) | 19.9 | 1.7 | 2373 / 5 | E2 × H1 | nuits fraîches, mousson / été très humide, altitude | 6 | 2 000 m, mousson |
| Peshawar | PK | 340 | 4040 | 26.8 (Jul) | 37.4 | 4.6 | 541 / 5 | E1 × H1 | nuits > 24 °C, chaleur extrême | 2 | Khyber, hiver frais |
| Faisalabad | PK | 186 | 4281 | 27.3 (Jul) | 37.3 | 4.7 | 403 / 8 | E1 × H1 | nuits > 24 °C, chaleur extrême | 2 | Pendjab pakistanais, 47 °C |
| Multan | PK | 126 | 4635 | 29.2 (Jul) | 39 | 5.7 | 231 / 9 | E1 × H0 | nuits > 24 °C, chaleur extrême, aride | 13 | Pendjab sud, chaleur extrême |
| Quetta | PK | 1683 | 2882 | 21.6 (Jul) | 36.8 | -1.9 | 300 / 7 | E1 × H1 | nuits chaudes, altitude | 2 | Baloutchistan, 1 680 m, continental sec |
| Gilgit | PK | 1467 | 2549 | 18.2 (Jul) | 36.2 | -2.7 | 133 / 12 | E1 × H1 | aride, altitude | 13 | Karakoram, 1 500 m |
| Chittagong | BD | 10 | 3916 | 25.6 (Jun) | 31.8 | 14.2 | 2964 / 3 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | port, mousson |
| Sylhet | BD | 26 | 3706 | 25.3 (Jul) | 32.2 | 9.8 | 4003 / 3 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | 4 000 mm |
| Khulna | BD | 8 | 4062 | 26.4 (Jun) | 33.5 | 12.4 | 1808 / 2 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | delta |
| Kandy | LK | 500 | 3167 | 20 (Apr) | 30 | 18 | 1840 / 0 | E0 × H0 | mousson / été très humide | 11 | 500 m, doux |
| Nuwara Eliya | LK | 1868 | 1397 | 13.8 (Jun) | 19.2 | 10.2 | 1839 / 0 | T × H0 | nuits fraîches, mousson / été très humide, altitude | 14 | 1 870 m, tropical d'altitude frais |
| Pokhara | NP | 1008 | 3198 | 22.4 (Jul) | 30.4 | 7.1 | 3868 / 3 | E1 × H0 | nuits chaudes, mousson / été très humide, altitude | 12 | 800 m, 4 000 mm |
| Kyoto | JP | 50 | 2628 | 24.7 (Aug) | 33.7 | 1.5 | 1523 / 0 | E1 × H1 | nuits > 24 °C, mousson / été très humide | 2 | Kansai, Manganji et Fushimi |
| Kumamoto | JP | 9 | 2777 | 24.8 (Aug) | 33.3 | 1.6 | 2007 / 0 | E1 × H1 | nuits > 24 °C, mousson / été très humide | 2 | Kyushu |
| Okayama | JP | 5 | 2539 | 24.6 (Aug) | 33.3 | 0.1 | 1143 / 0 | E1 × H1 | nuits > 24 °C | 2 | mer intérieure, sec |
| Shizuoka | JP | 23 | 2578 | 24.2 (Aug) | 31.3 | 2.1 | 2327 / 0 | E1 × H1 | nuits > 24 °C, mousson / été très humide | 2 | Pacifique, doux |
| Kanazawa | JP | -1 | 2322 | 24.1 (Aug) | 31.3 | 1 | 2402 / 0 | E1 × H1 | nuits > 24 °C, mousson / été très humide | 2 | mer du Japon, neige |
| Utsunomiya | JP | 137 | 2196 | 22.5 (Aug) | 30.9 | -2.2 | 1525 / 0 | E1 × H1 | nuits chaudes, mousson / été très humide | 2 | Tochigi, piment santaka |
| Matsuyama | JP | 28 | 2634 | 24.6 (Aug) | 32.6 | 2.6 | 1405 / 0 | E1 × H1 | nuits > 24 °C, mousson / été très humide | 2 | Shikoku |
| Nagasaki | JP | 15 | 2701 | 25.3 (Aug) | 31.9 | 4 | 1895 / 0 | E1 × H1 | nuits > 24 °C, mousson / été très humide | 2 | Kyushu ouest |
| Toyama | JP | 11 | 2249 | 23.2 (Aug) | 31.4 | 0.1 | 2374 / 0 | E1 × H1 | nuits chaudes, mousson / été très humide | 2 | mer du Japon |
| Miyazaki | JP | 11 | 2740 | 24.5 (Aug) | 31.6 | 3 | 2626 / 0 | E1 × H1 | nuits > 24 °C, mousson / été très humide | 2 | Kyushu sud, humide et chaud |
| Asahikawa | JP | 121 | 1152 | 16.9 (Aug) | 26.6 | -11.8 | 1105 / 0 | E3 × H2 | — | 8 (limite) | Hokkaido intérieur, −8 °C |
| Akita | JP | 14 | 1799 | 21.6 (Aug) | 29.2 | -2.1 | 1742 / 0 | E2 × H1 | nuits chaudes, mousson / été très humide | 4 | Tohoku, neige |
| Takamatsu | JP | 17 | 2683 | 25.1 (Aug) | 33 | 2.1 | 1150 / 0 | E1 × H1 | nuits > 24 °C | 2 | Shikoku, sec |
| Koriyama | JP | 236 | 1827 | 20.7 (Aug) | 29.4 | -2.5 | 1143 / 1 | E1 × H1 | — | 2 | Fukushima intérieur |
| Daegu | KR | 45 | 2416 | 23.1 (Aug) | 31.3 | -2.9 | 1081 / 4 | E1 × H1 | nuits chaudes, mousson / été très humide | 2 | la ville la plus chaude de Corée |
| Daejeon | KR | 58 | 2190 | 22.5 (Aug) | 30.3 | -5.5 | 1351 / 2 | E1 × H2 | nuits chaudes, mousson / été très humide | 10 | centre |
| Gwangju | KR | 47 | 2312 | 23.2 (Aug) | 30.9 | -2.7 | 1381 / 0 | E1 × H1 | nuits chaudes, mousson / été très humide | 2 | sud-ouest |
| Jeonju | KR | 44 | 2273 | 22.9 (Aug) | 31.3 | -4.3 | 1299 / 1 | E1 × H1 | nuits chaudes, mousson / été très humide | 2 | Jeolla |
| Jeju | KR | 19 | 2435 | 24.8 (Aug) | 30.1 | 3.7 | 1502 / 0 | E1 × H1 | nuits > 24 °C, mousson / été très humide | 2 | île subtropicale |
| Cheongju | KR | 49 | 2223 | 22.6 (Aug) | 30.6 | -5.8 | 1232 / 3 | E1 × H2 | nuits chaudes, mousson / été très humide | 10 | Chungbuk (Goesan) |
| Pohang | KR | 5 | 2288 | 23.3 (Aug) | 29.5 | -1.5 | 1192 / 1 | E1 × H1 | nuits chaudes, mousson / été très humide | 2 | côte est |
| Wonju | KR | 133 | 2034 | 21.5 (Aug) | 30.3 | -8 | 1299 / 3 | E1 × H2 | nuits chaudes, mousson / été très humide | 10 | Gangwon |
| Chuncheon | KR | 92 | 1957 | 21.3 (Jul) | 29.3 | -9.3 | 1341 / 3 | E1 × H2 | nuits chaudes, mousson / été très humide | 10 | Gangwon, −10 °C |
| Taichung | TW | 91 | 3627 | 25.5 (Jul) | 33.3 | 13.4 | 1763 / 2 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | centre-ouest |
| Tainan | TW | 26 | 3807 | 26.7 (Jul) | 33.1 | 14.5 | 1742 / 5 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | sud-ouest |
| Hualien | TW | 13 | 3499 | 25.6 (Jul) | 32.4 | 15.8 | 2031 / 0 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | côte est |
| Medan | ID | 26 | 3733 | 24.4 (May) | 32.8 | 23.4 | 2235 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Sumatra-Nord |
| Palembang | ID | 5 | 3585 | 24.2 (May) | 32.6 | 23 | 2661 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Sumatra-Sud |
| Semarang | ID | 18 | 3764 | 25.3 (May) | 32.9 | 23.3 | 2215 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Java-Centre |
| Makassar | ID | 6 | 3839 | 25.4 (May) | 32.4 | 24 | 3086 / 1 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Sulawesi |
| Denpasar | ID | 33 | 3805 | 25.3 (Nov) | 31.6 | 23.8 | 1742 / 2 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Bali |
| Yogyakarta | ID | 110 | 3538 | 23 (Apr) | 31.5 | 20.6 | 2157 / 2 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 | Java-Centre |
| Pontianak | ID | 2 | 3423 | 23.7 (May) | 32.4 | 23 | 2934 / 0 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 | équateur exact, Bornéo |
| Malang | ID | 452 | 2951 | 21.5 (Jan) | 27.1 | 18.7 | 2274 / 2 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 | Java-Est, 450 m |
| Davao | PH | 13 | 3953 | 25 (May) | 32.7 | 23.7 | 1836 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Mindanao |
| Baguio | PH | 1493 | 2133 | 16.5 (Jun) | 24.3 | 13 | 3824 / 2 | T × H0 | mousson / été très humide, altitude | 14 | 1 500 m, ville d'été des Philippines |
| Iloilo | PH | 8 | 3867 | 25.1 (May) | 33.1 | 22.7 | 1954 / 2 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Visayas |
| Haiphong | VN | 12 | 3539 | 25.9 (Jul) | 32.1 | 14.2 | 1679 / 3 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | delta du fleuve Rouge |
| Da Nang | VN | 11 | 3859 | 26 (Jun) | 34.5 | 19.3 | 2209 / 2 | E0 × H0 | nuits > 24 °C | 11 | centre |
| Hué | VN | 8 | 3792 | 25.3 (Jun) | 34.7 | 17.5 | 2926 / 0 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | centre, 3 000 mm |
| Da Lat | VN | 1483 | 1889 | 16.4 (Jun) | 23.6 | 11.7 | 1809 / 2 | T × H0 | mousson / été très humide, altitude | 14 | 1 500 m, hauts plateaux |
| Khon Kaen | TH | 167 | 3903 | 25.1 (May) | 34.9 | 18.1 | 1231 / 4 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Isan |
| Phuket | TH | 28 | 3958 | 26.3 (Apr) | 34.2 | 24.9 | 2272 / 1 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Andaman |
| Mandalay | MM | 83 | 4404 | 26.3 (Jun) | 35.6 | 14.2 | 894 / 4 | E1 × H0 | nuits > 24 °C, chaleur extrême | 12 | zone sèche |
| Kota Kinabalu | MY | 5 | 3797 | 24.7 (May) | 33.1 | 23.5 | 2718 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Sabah |
| Ibadan | NG | 181 | 3524 | 24.1 (Mar) | 34.8 | 22.2 | 1449 / 2 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | forêt-savane |
| Port Harcourt | NG | 16 | 3570 | 23.5 (Mar) | 33.2 | 21.3 | 2287 / 2 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 | delta du Niger |
| Kaduna | NG | 626 | 3459 | 23.1 (Apr) | 36.1 | 15.2 | 1325 / 5 | E1 × H0 | nuits chaudes, mousson / été très humide, altitude | 12 | savane, piment |
| Maiduguri | NG | 325 | 4299 | 26.6 (May) | 40.1 | 13 | 699 / 7 | E1 × H0 | nuits > 24 °C, chaleur extrême | 12 | sahélien |
| Lubumbashi | CD | 1260 | 2412 | 16 (Jan) | 26 | 8 | 1238 / 5 | T × H0 | mousson / été très humide, altitude | 14 | 1 260 m, Katanga |
| Kisangani | CD | 400 | 3209 | 21 (Jan) | 31 | 19 | 1704 / 0 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 | équateur, forêt |
| Goma | CD | 1518 | 2113 | 14.7 (Apr) | 25.4 | 13.1 | 1192 / 1 | T × H0 | nuits fraîches, altitude | 14 | 1 500 m, Kivu |
| Bukavu | CD | 1631 | 2196 | 15.7 (May) | 24.9 | 13.8 | 1317 / 2 | T × H0 | mousson / été très humide, altitude | 14 | 1 500 m, Kivu |
| Mombasa | KE | 20 | 3738 | 24.8 (Mar) | 33.3 | 20.9 | 1073 / 1 | E0 × H0 | nuits > 24 °C | 11 | côte |
| Kisumu | KE | 1174 | 2980 | 19.1 (Apr) | 28.3 | 17.6 | 1388 / 0 | T × H0 | altitude | 14 | lac Victoria, 1 130 m |
| Eldoret | KE | 2095 | 1485 | 12 (Oct) | 23.1 | 9.9 | 1103 / 1 | T × H0 | nuits fraîches, mousson / été très humide, altitude | 14 | 2 100 m |
| Arusha | TZ | 1415 | 1818 | 13 (Apr) | 25 | 8 | 1180 / 3 | T × H0 | nuits fraîches, altitude | 14 | 1 400 m |
| Mwanza | TZ | 1144 | 2774 | 18.4 (Apr) | 28.5 | 15.6 | 1115 / 3 | T × H0 | altitude | 14 | lac Victoria |
| Zanzibar | TZ | 14 | 3771 | 24.5 (Jan) | 32.6 | 21 | 1650 / 0 | E0 × H0 | nuits > 24 °C | 11 | île |
| Dire Dawa | ET | 1204 | 3726 | 22.6 (Jun) | 35.6 | 14.6 | 792 / 4 | E1 × H0 | nuits chaudes, altitude | 12 | 1 200 m, chaud |
| Mekele | ET | 2250 | 1831 | 13.4 (May) | 26.8 | 8.9 | 601 / 7 | T × H0 | nuits fraîches, altitude | 14 | 2 250 m, Tigré |
| Bahir Dar | ET | 1799 | 2252 | 15.4 (May) | 29.2 | 8.8 | 1428 / 6 | T × H0 | mousson / été très humide, altitude | 14 | 1 800 m, lac Tana |
| Jimma | ET | 1719 | 2148 | 13.8 (Aug) | 25 | 7.7 | 1543 / 0 | T × H0 | nuits fraîches, mousson / été très humide, altitude | 14 | 1 780 m, humide |
| Fès | MA | 410 | 2539 | 18.3 (Aug) | 35.1 | 3.7 | 488 / 4 | E1 × H1 | — | 2 | intérieur, continental |
| Tanger | MA | 20 | 2247 | 19.1 (Aug) | 28.6 | 8.8 | 736 / 4 | E1 × H0 | — | 1 | détroit |
| Oujda | MA | 549 | 2575 | 19.4 (Aug) | 34.8 | 4.3 | 271 / 8 | E1 × H1 | aride | 13 | est, semi-aride |
| Oran | DZ | 118 | 2620 | 21 (Aug) | 32.4 | 5.4 | 355 / 5 | E1 × H0 | nuits chaudes | 1 | côte ouest |
| Constantine | DZ | 574 | 2380 | 18.5 (Aug) | 34.6 | 2.3 | 502 / 3 | E1 × H1 | — | 2 | 600 m |
| Tamanrasset | DZ | 1320 | 3679 | 23.4 (Jul) | 36.1 | 4.9 | 58 / 12 | E1 × H1 | nuits chaudes, aride, altitude | 13 | Hoggar, 1 320 m, désert |
| Sfax | TN | 8 | 3024 | 23.3 (Aug) | 33.4 | 6.8 | 217 / 11 | E1 × H0 | nuits chaudes, aride | 13 | côte sèche |
| Louxor | EG | 89 | 4526 | 25.7 (Jul) | 41.4 | 7.1 | 8 / 12 | E1 × H0 | nuits > 24 °C, chaleur extrême, aride | 13 | Haute-Égypte |
| Tamale | GH | 196 | 3674 | 26.2 (Mar) | 38.9 | 19.5 | 1074 / 4 | E0 × H0 | nuits > 24 °C, chaleur extrême, mousson / été très humide | 11 | savane nord |
| Saint-Louis (SN) | SN | 8 | 3711 | 25.1 (Aug) | 32.1 | 16.1 | 272 / 9 | E1 × H0 | nuits > 24 °C, aride | 13 | nord, côte |
| Tombouctou | ML | 274 | 4747 | 27.3 (Jun) | 41.6 | 13 | 183 / 10 | E1 × H0 | nuits > 24 °C, chaleur extrême, aride | 13 | Sahara |
| Garoua | CM | 199 | 3963 | 26.4 (Apr) | 39.5 | 17.3 | 997 / 5 | E1 × H0 | nuits > 24 °C, chaleur extrême, mousson / été très humide | 12 | nord, savane |
| Bamenda | CM | 1258 | 2099 | 16.7 (Apr) | 25.6 | 13.1 | 2260 / 3 | T × H0 | mousson / été très humide, altitude | 14 | 1 260 m |
| Huambo | AO | 1716 | 2105 | 14.4 (Jan) | 24.9 | 7.8 | 1398 / 5 | T × H0 | nuits fraîches, mousson / été très humide, altitude | 14 | 1 700 m |
| Lubango | AO | 1760 | 1972 | 13.4 (Sep) | 28.2 | 7.9 | 909 / 5 | T × H0 | nuits fraîches, mousson / été très humide, altitude | 14 | 1 760 m |
| Beira | MZ | 6 | 3580 | 24.6 (Jan) | 31.4 | 16.9 | 1594 / 1 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | côte, cyclones |
| Nampula | MZ | 431 | 3342 | 22.5 (Jan) | 31.2 | 16.6 | 1072 / 6 | E1 × H0 | nuits chaudes, mousson / été très humide | 12 | nord |
| Ndola | ZM | 1307 | 2718 | 17.5 (Nov) | 30.7 | 6.1 | 1128 / 7 | E1 × H0 | mousson / été très humide, altitude | 14 | Copperbelt, 1 270 m |
| Bulawayo | ZW | 1348 | 2336 | 16.5 (Jan) | 27.7 | 7.2 | 575 / 5 | E1 × H0 | altitude | 14 | 1 350 m, sec |
| Toamasina | MG | 12 | 3358 | 23.2 (Jan) | 30.7 | 17.3 | 3198 / 0 | E1 × H0 | nuits chaudes, mousson / été très humide | 12 | côte est humide |
| Antsirabe | MG | 1513 | 2043 | 15.3 (Jan) | 24.9 | 6.7 | 1247 / 5 | T × H0 | mousson / été très humide, altitude | 14 | 1 500 m, frais |
| Gulu | UG | 1104 | 2717 | 18 (Mar) | 30.7 | 16.3 | 1539 / 2 | T × H0 | mousson / été très humide, altitude | 14 | nord |
| Mbarara | UG | 1422 | 2419 | 17.2 (Feb) | 28.1 | 15.8 | 773 / 2 | T × H0 | altitude | 14 | 1 400 m |
| Hargeisa | SO | 1330 | 2944 | 17.7 (May) | 30.5 | 11.6 | 412 / 5 | T × H0 | altitude | 14 | 1 330 m, semi-aride |
| Port-Soudan | SD | 10 | 4858 | 30.5 (Aug) | 42.7 | 19.2 | 81 / 12 | E0 × H0 | nuits > 24 °C, chaleur extrême, aride | 11 | mer Rouge |
| Gqeberha (Port Elizabeth) | ZA | 61 | 2071 | 17.6 (Feb) | 26.1 | 7.9 | 591 / 0 | T × H0 | — | 14 | côte sud |
| Bloemfontein | ZA | 1396 | 2167 | 15.1 (Jan) | 30.8 | -2.3 | 535 / 5 | E1 × H1 | altitude | 2 | 1 400 m, gel |
| Kimberley | ZA | 1224 | 2640 | 17.3 (Jan) | 32.7 | 1.4 | 404 / 5 | E1 × H1 | altitude | 2 | 1 200 m, semi-aride |
| Nelspruit | ZA | 660 | 2636 | 19 (Jan) | 29 | 6 | 767 / 5 | E1 × H0 | altitude | 12 | Lowveld, subtropical |
| Djeddah | SA | 7 | 4566 | 28.6 (Aug) | 38.7 | 18.8 | 60 / 12 | E0 × H0 | nuits > 24 °C, chaleur extrême, aride | 13 | mer Rouge, humide |
| Abha | SA | 2228 | 2550 | 17.8 (Jul) | 31 | 7.9 | 295 / 7 | E1 × H0 | aride, altitude | 14 | 2 270 m, Asir, pluies d'été |
| Médine | SA | 620 | 5186 | 30.5 (Aug) | 43.8 | 12.1 | 60 / 12 | E1 × H0 | nuits > 24 °C, chaleur extrême, aride, altitude | 13 | désert |
| Aden | YE | 7 | 4485 | 28.8 (Jun) | 36.6 | 22.6 | 37 / 12 | E0 × H0 | nuits > 24 °C, aride | 11 | côte torride |
| Salalah | OM | 13 | 3756 | 27.6 (Jun) | 31.9 | 19.3 | 99 / 12 | E0 × H0 | nuits > 24 °C, aride | 11 | mousson khareef |
| Mossoul | IQ | 228 | 3826 | 25.4 (Jul) | 43.4 | 2.6 | 357 / 6 | E1 × H1 | nuits > 24 °C, chaleur extrême | 2 | nord |
| Erbil | IQ | 429 | 3842 | 26.5 (Jul) | 42.4 | 2.9 | 420 / 6 | E1 × H1 | nuits > 24 °C, chaleur extrême | 2 | Kurdistan |
| Mashhad | IR | 980 | 2617 | 20.9 (Jul) | 35.3 | -1.8 | 246 / 8 | E1 × H1 | aride, altitude | 13 | 980 m, continental |
| Ispahan | IR | 1578 | 3002 | 21.7 (Jul) | 37.6 | -2.8 | 186 / 10 | E1 × H1 | nuits chaudes, aride, altitude | 13 | 1 580 m, aride |
| Tabriz | IR | 1396 | 2223 | 20.1 (Jul) | 33.6 | -5.3 | 259 / 9 | E1 × H2 | aride, altitude | 10 | 1 350 m, hiver froid |
| Chiraz | IR | 1545 | 3217 | 20.6 (Jul) | 38.7 | -0.2 | 324 / 7 | E1 × H1 | chaleur extrême, altitude | 2 | 1 500 m |
| Bandar Abbas | IR | 9 | 4631 | 30.7 (Jul) | 38.4 | 12 | 170 / 9 | E1 × H0 | nuits > 24 °C, chaleur extrême, aride | 13 | Golfe, humide |
| Rasht | IR | 4 | 2419 | 21.8 (Jul) | 30.5 | 3.8 | 1383 / 0 | E1 × H1 | nuits chaudes | 2 | Caspienne, humide |
| Alep | SY | 401 | 3147 | 22.8 (Jul) | 36.8 | 2.4 | 314 / 7 | E1 × H1 | nuits chaudes | 2 | piment d'Alep (Halaby) |
| Bursa | TR | 155 | 2165 | 18.7 (Aug) | 31.7 | 1.7 | 719 / 2 | E1 × H1 | — | 2 | kapya |
| Gaziantep | TR | 842 | 2676 | 22.1 (Jul) | 36 | 0.4 | 602 / 4 | E1 × H1 | nuits chaudes, altitude | 2 | 29 % du piment séché turc |
| Diyarbakır | TR | 674 | 2848 | 21.7 (Jul) | 38.9 | -2 | 499 / 4 | E1 × H1 | nuits chaudes, chaleur extrême, altitude | 2 | sud-est, 40 °C |
| Konya | TR | 1030 | 1783 | 17.2 (Aug) | 30.9 | -3.9 | 325 / 7 | E2 × H1 | altitude | 4 | plateau anatolien, 1 000 m |
| Trabzon | TR | 39 | 2022 | 21.2 (Aug) | 28.1 | 4.6 | 902 / 0 | E1 × H1 | nuits chaudes | 2 | mer Noire, humide |
| Kayseri | TR | 1054 | 1557 | 13.5 (Jul) | 31.3 | -5.4 | 408 / 4 | E2 × H2 | nuits fraîches, altitude | 7 | 1 050 m, continental |
| Van | TR | 1708 | 1480 | 16.2 (Aug) | 28.8 | -6 | 410 / 4 | E2 × H2 | altitude | 7 | 1 730 m, lac |
| Haïfa | IL | 101 | 3191 | 25.1 (Aug) | 31.6 | 10 | 542 / 7 | E1 × H0 | nuits > 24 °C | 1 | côte |
| Eilat | IL | 63 | 4344 | 27.4 (Aug) | 40 | 10.4 | 24 / 12 | E1 × H0 | nuits > 24 °C, chaleur extrême, aride | 13 | désert, mer Rouge |
| Aqaba | JO | 46 | 4402 | 26.7 (Aug) | 41.1 | 9.6 | 29 / 12 | E1 × H0 | nuits > 24 °C, chaleur extrême, aride | 13 | mer Rouge |
| Jacksonville | US | 5 | 3193 | 22.7 (Aug) | 32.6 | 5.8 | 1356 / 0 | E1 × H0 | nuits chaudes, mousson / été très humide | 12 | Floride nord |
| Austin | US | 149 | 3469 | 23.9 (Aug) | 36.6 | 5.4 | 921 / 0 | E1 × H0 | nuits chaudes | 12 | Texas central |
| Columbus (OH) | US | 235 | 1874 | 18.6 (Jul) | 29.7 | -5.6 | 1056 / 0 | E2 × H2 | — | 7 | Midwest |
| Indianapolis | US | 218 | 1930 | 19.1 (Jul) | 29.6 | -6.2 | 1108 / 0 | E1 × H2 | — | 10 | Midwest |
| El Paso | US | 1133 | 3174 | 22.8 (Jul) | 35.4 | 1.3 | 223 / 9 | E1 × H1 | nuits chaudes, aride, altitude | 13 | désert de Chihuahua |
| Memphis | US | 78 | 2901 | 23.1 (Jul) | 33.3 | 0.7 | 1395 / 0 | E1 × H1 | nuits chaudes | 2 | Mississippi |
| Louisville | US | 142 | 2462 | 21.6 (Jul) | 31.7 | -2.3 | 1228 / 0 | E1 × H1 | nuits chaudes | 2 | Ohio |
| Colorado Springs | US | 1832 | 1377 | 14.6 (Jul) | 30.3 | -7.5 | 404 / 6 | E2 × H2 | nuits fraîches, altitude | 7 | 1 830 m |
| Virginia Beach | US | 3 | 2603 | 22.7 (Jul) | 31.9 | 0.9 | 1249 / 0 | E1 × H1 | nuits chaudes | 2 | côte atlantique |
| Tampa | US | 1 | 3639 | 24.9 (Aug) | 32.9 | 11.6 | 1257 / 0 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | Floride ouest |
| Tulsa | US | 220 | 2733 | 22.8 (Jul) | 34.2 | -2.2 | 1040 / 0 | E1 × H1 | nuits chaudes | 2 | plaines |
| Wichita | US | 396 | 2418 | 21.3 (Jul) | 33.7 | -5.3 | 871 / 1 | E1 × H2 | nuits chaudes | 10 | plaines |
| Orlando | US | 30 | 3439 | 23.2 (Aug) | 33.1 | 9.7 | 1307 / 0 | E1 × H0 | nuits chaudes, mousson / été très humide | 12 | Floride centrale |
| Cincinnati | US | 191 | 1975 | 18.8 (Jul) | 30 | -4.9 | 1150 / 0 | E2 × H1 | — | 4 | Ohio |
| Reno | US | 1373 | 1796 | 15.8 (Jul) | 34.4 | -3.5 | 187 / 11 | E2 × H1 | aride, altitude | 4 | 1 370 m, désert froid |
| Richmond | US | 64 | 2350 | 20.7 (Jul) | 31.9 | -1.8 | 1156 / 0 | E1 × H1 | — | 2 | Virginie |
| Little Rock | US | 102 | 2688 | 21.8 (Jul) | 33.2 | -0.6 | 1281 / 0 | E1 × H1 | nuits chaudes | 2 | Sud |
| Des Moines | US | 266 | 1790 | 19.1 (Jul) | 29.8 | -10.1 | 928 / 1 | E2 × H2 | — | 7 | Corn Belt |
| Madison | US | 267 | 1356 | 16.4 (Jul) | 27.8 | -11.2 | 943 / 0 | E2 × H2 | — | 7 | Wisconsin |
| Grand Rapids | US | 195 | 1480 | 16.9 (Jul) | 28.4 | -7.4 | 1001 / 0 | E2 × H2 | — | 7 | Michigan |
| Albany | US | 45 | 1488 | 16.9 (Jul) | 28.8 | -8.9 | 1033 / 0 | E2 × H2 | — | 7 | État de New York |
| Hartford | US | 18 | 1592 | 17.4 (Jul) | 29.6 | -7.3 | 1195 / 0 | E2 × H2 | — | 7 | Nouvelle-Angleterre |
| Providence | US | 2 | 1612 | 18.4 (Jul) | 28.7 | -5.5 | 1208 / 0 | E2 × H2 | — | 7 | Nouvelle-Angleterre |
| Sioux Falls | US | 448 | 1518 | 17.4 (Jul) | 29.6 | -13.1 | 707 / 3 | E2 × H2 | — | 7 | Dakota |
| Rapid City | US | 988 | 1246 | 14.7 (Jul) | 30.2 | -10.7 | 443 / 5 | E3 × H2 | nuits fraîches, altitude | 6 (limite) | Black Hills |
| Cheyenne | US | 1856 | 1076 | 13.4 (Jul) | 28.9 | -7.7 | 391 / 6 | E3 × H2 | nuits fraîches, altitude | 6 (limite) | 1 850 m |
| Helena | US | 1237 | 1089 | 12.8 (Jul) | 30.1 | -10.3 | 290 / 10 | E3 × H2 | nuits fraîches, aride, altitude | 6 (limite) | Montana |
| Missoula | US | 978 | 951 | 10.8 (Jul) | 29.7 | -7.9 | 358 / 9 | E3 × H2 | nuits fraîches, aride, altitude | 6 | Rocheuses |
| Bozeman | US | 1468 | 835 | 10.9 (Jul) | 27.8 | -9.7 | 509 / 3 | E3 × H2 | nuits fraîches, altitude | 6 | 1 460 m |
| Bend | US | 1106 | 845 | 9.2 (Jul) | 28.8 | -4.8 | 268 / 9 | E3 × H1 | nuits fraîches, aride, altitude | 6 | Oregon sec, 1 100 m |
| Eugene | US | 131 | 1187 | 10.9 (Jul) | 28.9 | 1.3 | 1037 / 2 | E3 × H1 | nuits fraîches | 5 (limite) | Willamette |
| Eureka | US | 12 | 650 | 11.7 (Aug) | 17.8 | 4.4 | 1026 / 4 | E4 × H1 | nuits fraîches | 9 | côte brumeuse |
| Santa Barbara | US | 15 | 1887 | 15.7 (Aug) | 25.4 | 7.8 | 482 / 7 | T × H0 | — | 14 | côte |
| Palm Springs | US | 146 | 4170 | 26.6 (Aug) | 42.3 | 7.9 | 117 / 12 | E1 × H0 | nuits > 24 °C, chaleur extrême, aride | 13 | désert |
| Juneau | US | 17 | 302 | 10.1 (Jul) | 17.8 | -4.6 | 1702 / 0 | E4 × H1 | nuits fraîches, mousson / été très humide, jours longs | 9 | Alaska côtier |
| Bakersfield | US | 123 | 3013 | 21.8 (Jul) | 36.8 | 4.2 | 162 / 11 | E1 × H1 | nuits chaudes, aride | 13 | vallée de San Joaquin |
| Lubbock | US | 976 | 2642 | 20.6 (Jul) | 34.1 | -2.7 | 466 / 5 | E1 × H1 | altitude | 2 | Panhandle, 980 m |
| Amarillo | US | 1118 | 2350 | 19.1 (Jul) | 33.8 | -3.9 | 499 / 4 | E1 × H1 | altitude | 2 | Panhandle |
| Baltimore | US | 10 | 2109 | 19.8 (Jul) | 31.6 | -3.7 | 1143 / 0 | E1 × H1 | — | 2 | Chesapeake |
| London (ON) | CA | 252 | 1216 | 15.3 (Jul) | 26.6 | -9.1 | 1012 / 0 | E3 × H2 | — | 8 (limite) | sud-ouest ontarien |
| Kitchener | CA | 336 | 1069 | 13.7 (Jul) | 26.6 | -10.3 | 851 / 0 | E3 × H2 | nuits fraîches | 8 (limite) | Ontario |
| Windsor (ON) | CA | 190 | 1565 | 18 (Jul) | 28.3 | -7.1 | 954 / 0 | E2 × H2 | — | 7 | le plus chaud du Canada |
| Sudbury | CA | 266 | 877 | 13.4 (Jul) | 25 | -17.5 | 912 / 0 | E3 × H2 | nuits fraîches | 8 | Bouclier |
| Kamloops | CA | 414 | 1306 | 14.5 (Jul) | 29.3 | -5.7 | 278 / 10 | E2 × H2 | nuits fraîches, aride | 7 (limite) | vallée sèche |
| Prince George | CA | 578 | 473 | 9.1 (Jul) | 22.6 | -11.7 | 590 / 1 | E4 × H2 | nuits fraîches | 9 | nord de la C.-B. |
| Lethbridge | CA | 907 | 788 | 10.5 (Jul) | 26.3 | -12.1 | 373 / 7 | E3 × H2 | nuits fraîches, altitude | 6 | chinook, 930 m |
| Fredericton | CA | 110 | 932 | 13.4 (Jul) | 25.9 | -14.6 | 1095 / 0 | E3 × H2 | nuits fraîches | 8 | Nouveau-Brunswick |
| Charlottetown | CA | 14 | 785 | 14.1 (Jul) | 23.3 | -12.1 | 1158 / 0 | E3 × H2 | nuits fraîches | 8 | Île-du-Prince-Édouard |
| Saint John (NB) | CA | 30 | 662 | 11.6 (Jul) | 23 | -13.2 | 1271 / 0 | E4 × H2 | nuits fraîches | 9 | Fundy, brumeux |
| Ciudad Juárez | MX | 1124 | 3181 | 22.7 (Jul) | 36.3 | 1.1 | 218 / 9 | E1 × H1 | nuits chaudes, aride, altitude | 13 | désert de Chihuahua |
| Torreón | MX | 1124 | 3406 | 20.8 (Jun) | 35.4 | 6.8 | 206 / 11 | E1 × H0 | aride, altitude | 13 | Comarca Lagunera, chile |
| Mexicali | MX | 4 | 4268 | 27.3 (Aug) | 43.1 | 7.2 | 70 / 12 | E1 × H0 | nuits > 24 °C, chaleur extrême, aride | 13 | 50 °C |
| Acapulco | MX | 10 | 3920 | 25.1 (Jun) | 32.1 | 23.2 | 1435 / 6 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Pacifique |
| Morelia | MX | 1917 | 2096 | 13.4 (Jun) | 28.4 | 5.2 | 804 / 6 | T × H0 | nuits fraîches, altitude | 14 | 1 900 m |
| Aguascalientes | MX | 1885 | 2519 | 16.7 (Jun) | 30.2 | 5.8 | 546 / 7 | E1 × H0 | altitude | 14 | 1 880 m |
| Durango | MX | 1880 | 2335 | 15.2 (Jun) | 31.8 | 2.1 | 530 / 7 | E1 × H1 | altitude | 2 | 1 880 m, chile seco |
| Villahermosa | MX | 10 | 3996 | 23.9 (Jun) | 34.6 | 19.3 | 1094 / 2 | E0 × H0 | nuits chaudes | 11 | Tabasco, 2 000 mm |
| Saltillo | MX | 1578 | 2474 | 16.9 (Jul) | 29.4 | 4.9 | 326 / 8 | E1 × H1 | altitude | 2 | 1 600 m, sec |
| Mazatlán | MX | 1 | 3732 | 25.5 (Jul) | 32.8 | 14.9 | 800 / 6 | E1 × H0 | nuits > 24 °C | 12 | Pacifique |
| Valencia (VE) | VE | 547 | 3316 | 22.4 (May) | 32.5 | 20 | 1405 / 1 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 | 500 m |
| Teresina | BR | 87 | 3929 | 23.7 (Nov) | 36.4 | 20.8 | 1329 / 5 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 | la plus chaude du Brésil |
| Natal | BR | 32 | 3656 | 24.7 (Dec) |  | 21 | 1691 / 3 | E0 × H0 | nuits > 24 °C | 11 | Nordeste, alizés |
| Vitória | BR | 16 | 3376 | 24.4 (Feb) | 32 | 19.6 | 1384 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | côte |
| Londrina | BR | 605 | 2907 | 20.2 (Jan) | 30 | 11.7 | 1583 / 0 | T × H0 | mousson / été très humide, altitude | 14 | Paraná, 600 m |
| Ribeirão Preto | BR | 554 | 3090 | 19.7 (Jan) | 30 | 12.8 | 1396 / 3 | T × H0 | mousson / été très humide | 14 | São Paulo intérieur |
| Uberlândia | BR | 867 | 2850 | 19.6 (Jan) | 29.4 | 13.9 | 1606 / 3 | T × H0 | mousson / été très humide, altitude | 14 | Minas, 870 m |
| Palmas | BR | 271 | 3540 | 23.4 (Sep) | 37.3 | 19.6 | 1750 / 3 | E0 × H0 | nuits chaudes, mousson / été très humide | 11 | Cerrado chaud |
| Bahía Blanca | AR | 20 | 2002 | 16.3 (Jan) | 31.2 | 2.4 | 639 / 0 | E1 × H1 | — | 2 | pampa sud, vent |
| Resistencia | AR | 45 | 3058 | 21.2 (Jan) | 33.4 | 9.4 | 1393 / 1 | E1 × H0 | nuits chaudes, mousson / été très humide | 12 | Chaco, 45 °C |
| Río Gallegos | AR | 1 | 329 | 7.4 (Jan) | 20 | -2.3 | 277 / 11 | E4 × H1 | nuits fraîches, aride | 9 | Patagonie sud |
| Iquique | CL | 15 | 2149 | 18.9 (Jan) | 25.4 | 13.9 | 1 / 12 | T × H0 | aride | 14 | désert côtier |
| Ciudad del Este | PY | 197 | 3110 | 21.4 (Jan) | 32.5 | 11.4 | 1855 / 0 | E1 × H0 | nuits chaudes, mousson / été très humide | 12 | Paraná |
| Salto (UY) | UY | 52 | 2630 | 19.1 (Jan) | 32.2 | 7.1 | 1386 / 0 | E1 × H0 | mousson / été très humide | 12 | nord chaud |
| Dortmund | DE | 96 | 904 | 13 (Jul) | 22 | -1 | 865 / 0 | E3 × H1 | nuits fraîches | 5 | Ruhr |
| Brême | DE | 17 | 923 | 12.9 (Jul) | 23.6 | -0.5 | 670 / 0 | E3 × H1 | nuits fraîches | 5 | nord |
| Münster | DE | 64 | 987 | 13.4 (Jul) | 24.2 | 0 | 736 / 0 | E3 × H1 | nuits fraîches | 5 | Westphalie |
| Mannheim | DE | 100 | 1320 | 14.6 (Jul) | 26.7 | 0.2 | 640 / 0 | E2 × H1 | nuits fraîches | 4 (limite) | fossé rhénan, chaud |
| Karlsruhe | DE | 118 | 1333 | 15 (Jul) | 27 | -0.3 | 750 / 0 | E2 × H1 | — | 4 (limite) | la plus chaude d'Allemagne avec Fribourg |
| Kiel | DE | 7 | 821 | 13.1 (Aug) | 22.1 | -0.4 | 756 / 0 | E3 × H1 | nuits fraîches | 5 | Baltique |
| Rostock | DE | 18 | 944 | 15 (Jul) | 22 | -0.2 | 614 / 0 | E3 × H1 | — | 5 | Baltique |
| Magdebourg | DE | 47 | 1054 | 13.6 (Jul) | 25 | -1.4 | 515 / 2 | E3 × H1 | nuits fraîches | 5 (limite) | sec, Elbe |
| Erfurt | DE | 194 | 895 | 12.8 (Jul) | 23.6 | -2.5 | 535 / 2 | E3 × H1 | nuits fraîches | 5 | Thuringe |
| Ratisbonne | DE | 341 | 1045 | 13.4 (Jul) | 26.1 | -2.9 | 657 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Danube |
| Wurtzbourg | DE | 204 | 1112 | 14.1 (Jul) | 25.5 | -1.4 | 574 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Franconie viticole |
| Kassel | DE | 164 | 905 | 13.3 (Jul) | 23.6 | -1.6 | 707 / 0 | E3 × H1 | nuits fraîches | 5 | Hesse nord |
| Sarrebruck | DE | 195 | 966 | 13.4 (Jul) | 24.2 | -1 | 861 / 0 | E3 × H1 | nuits fraîches | 5 | Sarre |
| Bielefeld | DE | 111 | 932 | 12 (Aug) | 24 | -0.2 | 867 / 0 | E3 × H1 | nuits fraîches | 5 | Westphalie |
| Düsseldorf | DE | 42 | 1131 | 14 (Jul) | 24.7 | 0.5 | 751 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Rhin |
| Sheffield | UK | 75 | 791 | 12.8 (Jul) | 21.4 | 2.2 | 832 / 0 | E3 × H1 | nuits fraîches | 5 | Pennines |
| Liverpool | UK | 30 | 803 | 13.5 (Jul) | 20 | 2.7 | 825 / 0 | E3 × H1 | nuits fraîches | 5 | Mersey |
| Leicester | UK | 65 | 638 | 10.8 (Jul) | 21.6 | 0.5 | 685 / 0 | E4 × H1 | nuits fraîches | 9 | Midlands |
| Coventry | UK | 89 | 827 | 12.6 (Jul) | 22 | 1.8 | 698 / 0 | E3 × H1 | nuits fraîches | 5 | Midlands |
| Nottingham | UK | 46 | 772 | 12.4 (Jul) | 21.5 | 1.7 | 716 / 0 | E3 × H1 | nuits fraîches | 5 | Midlands |
| Reading | UK | 51 | 917 | 12.9 (Jul) | 22.7 | 2.1 | 658 / 0 | E3 × H1 | nuits fraîches | 5 | Tamise |
| Hull | UK | 8 | 846 | 12.7 (Jul) | 22 | 2.1 | 693 / 0 | E3 × H1 | nuits fraîches | 5 | Humber |
| Newcastle | UK | 54 | 588 | 11.3 (Jul) | 20.2 | 1.3 | 676 / 0 | E4 × H1 | nuits fraîches | 9 | Tyne |
| Aberdeen | UK | 13 | 450 | 11 (Jul) | 18.5 | 0.9 | 833 / 0 | E4 × H1 | nuits fraîches, jours longs | 9 | Écosse nord-est |
| Southampton | UK | 19 | 1076 | 14 (Aug) | 22.5 | 3 | 819 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | côte sud |
| Brighton | UK | 29 | 923 | 13.3 (Jul) | 21.2 | 3.1 | 681 / 0 | E3 × H1 | nuits fraîches | 5 | côte sud |
| York | UK | 17 | 735 | 12.1 (Jul) | 21.4 | 1.2 | 634 / 0 | E3 × H1 | nuits fraîches | 5 | Yorkshire |
| Oxford | UK | 72 | 956 | 13.1 (Jul) | 23.1 | 2.3 | 682 / 0 | E3 × H1 | nuits fraîches | 5 | Tamise |
| Cambridge | UK | 12 | 932 | 12.6 (Jul) | 23.3 | 1.7 | 569 / 0 | E3 × H1 | nuits fraîches | 5 | le plus sec du pays |
| Swansea | UK | 18 | 892 | 14.2 (Aug) | 19.7 | 4.1 | 1022 / 0 | E3 × H1 | nuits fraîches | 5 | Galles |
| Dundee | UK | 77 | 521 | 11 (Jul) | 19.4 | 0.7 | 749 / 0 | E4 × H1 | nuits fraîches, jours longs | 9 | Écosse est |
| Le Havre | FR | 5 | 1091 | 15.6 (Aug) | 21.2 | 3.9 | 790 / 0 | E3 × H1 | — | 5 (limite) | estuaire |
| Toulon | FR | 12 | 2272 | 20.2 (Aug) | 29.8 | 6.3 | 633 / 3 | E1 × H0 | — | 1 | Var, littoral |
| Le Mans | FR | 65 | 1363 | 14.6 (Jul) | 26 | 2.2 | 693 / 0 | E2 × H1 | nuits fraîches | 4 | Sarthe |
| Mulhouse | FR | 238 | 1272 | 14.2 (Jul) | 26.4 | -0.8 | 764 / 0 | E2 × H1 | nuits fraîches | 4 (limite) | Alsace sud |
| La Rochelle | FR | 13 | 1528 | 16.4 (Jul) | 24.6 | 4.1 | 754 / 0 | E2 × H1 | — | 4 | Atlantique |
| Troyes | FR | 106 | 1183 | 13.4 (Jul) | 26.2 | 0.3 | 645 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Champagne sud |
| Bourges | FR | 144 | 1376 | 14.8 (Jul) | 26.2 | 1.4 | 743 / 0 | E2 × H1 | nuits fraîches | 4 | centre |
| Lorient | FR | 10 | 1112 | 13.6 (Jul) | 22.5 | 3.8 | 943 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Bretagne sud |
| Quimper | FR | 13 | 1051 | 13.6 (Jul) | 21.8 | 4.1 | 1214 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Finistère |
| Saint-Brieuc | FR | 96 | 935 | 13.2 (Aug) | 21.6 | 3.6 | 757 / 0 | E3 × H1 | nuits fraîches | 5 | Côtes-d'Armor |
| Cherbourg | FR | 6 | 837 | 13.4 (Aug) | 20.2 | 3.6 | 940 / 0 | E3 × H1 | nuits fraîches | 5 | Cotentin |
| Dunkerque | FR | 5 | 1113 | 15.8 (Aug) | 21.7 | 3.4 | 691 / 0 | E3 × H1 | — | 5 (limite) | mer du Nord |
| Colmar | FR | 193 | 1336 | 14.4 (Jul) | 26.7 | -0.8 | 595 / 0 | E2 × H1 | nuits fraîches | 4 (limite) | la plus sèche de France |
| Belfort | FR | 362 | 1058 | 13.8 (Jul) | 24.5 | -1.5 | 1122 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | trouée |
| Mâcon | FR | 208 | 1507 | 15.9 (Jul) | 27.1 | 0.7 | 834 / 0 | E2 × H1 | — | 4 | Saône |
| Vichy | FR | 266 | 1290 | 13.6 (Jul) | 26.8 | -0.1 | 769 / 0 | E2 × H1 | nuits fraîches | 4 (limite) | Allier |
| Montluçon | FR | 208 | 1351 | 13.8 (Jul) | 27.4 | 0.1 | 637 / 0 | E2 × H1 | nuits fraîches | 4 | Allier |
| Périgueux | FR | 101 | 1422 | 14.3 (Jul) | 27 | 1.1 | 870 / 0 | E2 × H1 | nuits fraîches | 4 | Dordogne |
| Agen | FR | 57 | 1718 | 15.7 (Jul) | 28 | 2.3 | 708 / 0 | E2 × H1 | — | 4 | Garonne |
| Rodez | FR | 627 | 1147 | 13.4 (Jul) | 25.7 | -0.5 | 869 / 0 | E3 × H1 | nuits fraîches, altitude | 6 (limite) | Aveyron, 630 m |
| Albi | FR | 177 | 1761 | 16.1 (Jul) | 28.8 | 1.7 | 734 / 0 | E2 × H1 | — | 4 | Tarn |
| Tarbes | FR | 316 | 1425 | 15.1 (Jul) | 25.2 | 1.1 | 1081 / 0 | E2 × H1 | — | 3 | piémont |
| Carcassonne | FR | 113 | 1868 | 17.3 (Jul) | 28.8 | 3.5 | 665 / 0 | E2 × H1 | — | 4 | Aude |
| Béziers | FR | 66 | 2089 | 17.9 (Jul) | 30.9 | 3.6 | 585 / 3 | E1 × H1 | — | 2 | Hérault |
| Arles | FR | 24 | 2036 | 18 (Jul) | 29.8 | 3.4 | 570 / 3 | E1 × H1 | — | 2 | Camargue |
| Briançon | FR | 1326 | 751 | 10.5 (Jul) | 24.8 | -5 | 759 / 0 | E3 × H1 | nuits fraîches, altitude | 6 | 1 326 m, la plus haute ville de France |
| Bastia | FR | 1 | 2171 | 19.8 (Aug) | 29.8 | 5.1 | 817 / 2 | E1 × H0 | — | 1 | Corse nord |
| Angoulême | FR | 105 | 1577 | 15.3 (Jul) | 27.2 | 2.5 | 815 / 0 | E2 × H1 | — | 4 | Charente |
| Auxerre | FR | 120 | 1348 | 14.6 (Jul) | 26.4 | 1.3 | 685 / 0 | E2 × H1 | nuits fraîches | 4 (limite) | Yonne |
| Nevers | FR | 192 | 1180 | 13.1 (Jul) | 26 | 0.2 | 784 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Nièvre |
| Chartres | FR | 158 | 1162 | 13.5 (Jul) | 25.2 | 1.5 | 606 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Beauce |
| Calais | FR | 6 | 947 | 13.6 (Aug) | 22.2 | 2.7 | 737 / 0 | E3 × H1 | nuits fraîches | 5 | Manche |
| Valenciennes | FR | 29 | 1067 | 13.5 (Jul) | 24 | 1.3 | 694 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Nord |
| Charleville-Mézières | FR | 151 | 886 | 11.8 (Jul) | 24.1 | -0.6 | 928 / 0 | E3 × H1 | nuits fraîches | 5 | Ardennes |
| Gênes | IT | 19 | 2272 | 21.8 (Aug) | 28.3 | 6 | 1040 / 1 | E1 × H0 | nuits chaudes | 1 | Ligurie |
| Catane | IT | 7 | 2997 | 22.3 (Aug) | 35.5 | 6.3 | 484 / 5 | E1 × H0 | nuits chaudes | 1 | Sicile est |
| Trieste | IT | 2 | 2189 | 21.2 (Aug) | 29.1 | 4.2 | 950 / 0 | E1 × H1 | nuits chaudes | 2 | bora |
| Vérone | IT | 59 | 2061 | 18.9 (Jul) | 30.4 | -0.5 | 831 / 0 | E1 × H1 | — | 2 | Vénétie |
| Parme | IT | 57 | 2168 | 19.1 (Jul) | 31.6 | -0.4 | 774 / 1 | E1 × H1 | — | 2 | Émilie |
| Pérouse | IT | 493 | 1905 | 17 (Aug) | 30.9 | 1 | 805 / 0 | E2 × H1 | — | 4 | Ombrie, 490 m |
| Ancône | IT | 16 | 2355 | 21.8 (Aug) | 29.6 | 4.4 | 709 / 0 | E1 × H1 | nuits chaudes | 2 | Adriatique |
| Pescara | IT | 4 | 1957 | 18.6 (Jul) | 28.4 | 3.6 | 685 / 0 | E2 × H1 | — | 4 | Abruzzes côte |
| Reggio de Calabre | IT | 31 | 2590 | 22.2 (Aug) | 31.1 | 8.4 | 547 / 4 | E1 × H0 | nuits chaudes | 1 | détroit |
| Trente | IT | 194 | 1770 | 17.4 (Jul) | 29.4 | -2.1 | 936 / 0 | E2 × H1 | — | 4 | Alpes |
| Aoste | IT | 583 | 1532 | 15.5 (Jul) | 28.8 | -3.4 | 414 / 6 | E2 × H1 | — | 4 | 580 m |
| L'Aquila | IT | 714 | 1483 | 14.2 (Jul) | 29 | -1.8 | 702 / 0 | E2 × H1 | nuits fraîches, altitude | 4 | 720 m, Apennin |
| Lecce | IT | 49 | 2312 | 19 (Aug) | 32.2 | 3.6 | 639 / 3 | E1 × H1 | — | 2 | Pouilles |
| Sassari | IT | 225 | 1915 | 18.9 (Aug) | 27.8 | 6 | 696 / 3 | E2 × H0 | — | 3 | Sardaigne |
| Messine | IT | 3 | 2777 | 24.7 (Aug) | 31.4 | 9.7 | 949 / 2 | E1 × H0 | nuits > 24 °C | 1 | Sicile |
| Malaga | ES | 22 | 2654 | 22 (Aug) | 31.5 | 7.9 | 506 / 5 | E1 × H0 | nuits chaudes | 1 | Costa del Sol |
| Alicante | ES | 18 | 2620 | 21.8 (Aug) | 31.1 | 6.7 | 285 / 9 | E1 × H0 | nuits chaudes, aride | 13 | Levant sec |
| Cordoue | ES | 117 | 2831 | 19.6 (Aug) | 37 | 3.7 | 573 / 3 | E1 × H1 | — | 2 | la plus chaude d'Europe |
| Grenade (ES) | ES | 689 | 2208 | 17.7 (Jul) | 34.2 | 1.2 | 353 / 4 | E1 × H1 | altitude | 2 | 680 m |
| Badajoz | ES | 192 | 2538 | 17.7 (Aug) | 35 | 3.6 | 429 / 4 | E1 × H1 | — | 2 | Estrémadure |
| Salamanque | ES | 698 | 1462 | 12.5 (Jul) | 30.6 | -0.8 | 355 / 6 | E2 × H1 | nuits fraîches, altitude | 4 | 800 m, meseta |
| Burgos | ES | 863 | 1143 | 11.8 (Aug) | 28 | -0.6 | 546 / 2 | E3 × H1 | nuits fraîches, altitude | 6 (limite) | 860 m, froid |
| Vitoria | ES | 525 | 1152 | 12.5 (Aug) | 25.9 | 1.1 | 749 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Álava |
| Saint-Sébastien | ES | 10 | 1800 | 17.8 (Aug) | 25.9 | 5.4 | 1747 / 0 | E2 × H0 | — | 3 | Cantabrique |
| Oviedo | ES | 237 | 1332 | 15 (Aug) | 23.7 | 4.7 | 1028 / 0 | E2 × H1 | — | 4 (limite) | Asturies |
| Santander | ES | 1 | 1586 | 17.8 (Aug) | 23.3 | 7.7 | 1074 / 0 | E2 × H0 | — | 3 | Cantabrique |
| Vigo | ES | 86 | 1537 | 15 (Aug) | 25.2 | 5.6 | 1695 / 0 | E2 × H0 | — | 3 | Galice sud |
| Santa Cruz de Tenerife | ES | 10 | 2879 | 22.3 (Aug) | 29.3 | 15.4 | 220 / 8 | E1 × H0 | nuits chaudes, aride | 13 | Canaries |
| Faro | PT | 24 | 2427 | 19.9 (Aug) | 29.2 | 8.3 | 455 / 5 | E1 × H0 | — | 1 | Algarve |
| Coimbra | PT | 59 | 1964 | 16 (Aug) | 28.6 | 5.2 | 866 / 3 | E2 × H0 | — | 3 | centre |
| Braga | PT | 190 | 1733 | 14.9 (Jul) | 27.8 | 4.3 | 1449 / 1 | E2 × H1 | nuits fraîches | 4 | nord humide |
| Évora | PT | 242 | 2268 | 16 (Aug) | 33.5 | 4.5 | 596 / 3 | E1 × H1 | — | 2 | Alentejo |
| Łódź | PL | 214 | 997 | 13.6 (Jul) | 24.9 | -4 | 578 / 0 | E3 × H1 | nuits fraîches | 5 | centre |
| Poznań | PL | 69 | 1058 | 14.1 (Jul) | 25.2 | -2.9 | 549 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | ouest |
| Szczecin | PL | 149 | 984 | 13.8 (Jul) | 24.3 | -1.8 | 567 / 0 | E3 × H1 | nuits fraîches | 5 | Baltique |
| Lublin | PL | 184 | 957 | 13.6 (Jul) | 24.5 | -4.9 | 601 / 0 | E3 × H1 | nuits fraîches | 5 | est |
| Białystok | PL | 135 | 859 | 12.6 (Jul) | 24.3 | -5.4 | 610 / 0 | E3 × H2 | nuits fraîches | 8 | nord-est froid |
| Katowice | PL | 276 | 997 | 13.4 (Jul) | 24.9 | -4.3 | 723 / 0 | E3 × H1 | nuits fraîches | 5 | Silésie |
| Rzeszów | PL | 209 | 1036 | 13.5 (Jul) | 25.6 | -4.7 | 652 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | sud-est |
| Eindhoven | NL | 22 | 1024 | 12.9 (Jul) | 24 | 0.3 | 750 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | sud |
| Groningue | NL | 16 | 831 | 12.2 (Jul) | 22.7 | -0.1 | 805 / 0 | E3 × H1 | nuits fraîches | 5 | nord |
| Maastricht | NL | 56 | 1039 | 13.8 (Jul) | 23.8 | 0.5 | 757 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Limbourg |
| Gand | BE | 10 | 1015 | 13.4 (Jul) | 23.4 | 1.1 | 876 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Flandre |
| Charleroi | BE | 136 | 993 | 13.4 (Jul) | 23.6 | 0.6 | 870 / 0 | E3 × H1 | nuits fraîches | 5 | Hainaut |
| Bruges | BE | 5 | 993 | 13.7 (Jul) | 22.5 | 1.4 | 869 / 0 | E3 × H1 | nuits fraîches | 5 | côte |
| Arlon | BE | 421 | 828 | 12.2 (Jul) | 23.3 | -1.5 | 1105 / 0 | E3 × H1 | nuits fraîches | 5 | Ardenne |
| Linz | AT | 266 | 1375 | 15.2 (Jul) | 25.2 | -1.8 | 840 / 0 | E2 × H1 | — | 4 | Danube |
| Klagenfurt | AT | 446 | 1266 | 13.9 (Jul) | 26.2 | -5.6 | 943 / 1 | E2 × H2 | nuits fraîches | 7 (limite) | Carinthie, brouillard |
| Coire | CH | 601 | 1109 | 14.3 (Jul) | 25.3 | -2.1 | 852 / 0 | E3 × H1 | nuits fraîches, altitude | 6 (limite) | Grisons |
| Davos | CH | 1560 | 197 | 7.7 (Aug) | 18.2 | -9 | 1046 / 0 | E4 × H2 | nuits fraîches, altitude | 9 | 1 560 m |
| Saint-Gall | CH | 670 | 788 | 13.6 (Jul) | 21.7 | -2.3 | 1433 / 0 | E3 × H1 | nuits fraîches, mousson / été très humide, altitude | 6 | 670 m, pluies |
| Lucerne | CH | 435 | 1079 | 14.6 (Jul) | 24.9 | -1.7 | 1291 / 0 | E3 × H1 | nuits fraîches, mousson / été très humide | 5 (limite) | lac |
| Turku | FI | 22 | 596 | 12.5 (Jul) | 22.6 | -7.1 | 684 / 0 | E4 × H2 | nuits fraîches, jours longs | 9 | sud-ouest |
| Jyväskylä | FI | 109 | 470 | 11.2 (Jul) | 22 | -11.5 | 623 / 0 | E4 × H2 | nuits fraîches, jours longs | 9 | centre |
| Kuopio | FI | 90 | 559 | 13.7 (Jul) | 21.8 | -11.8 | 619 / 1 | E3 × H2 | nuits fraîches, jours longs | 8 | lacs |
| Uppsala | SE | 20 | 642 | 12.5 (Jul) | 22.7 | -6.2 | 576 / 1 | E4 × H2 | nuits fraîches, jours longs | 9 | centre |
| Umeå | SE | 24 | 413 | 10.7 (Jul) | 20.8 | -11 | 635 / 0 | E4 × H2 | nuits fraîches, jours longs | 9 | nord |
| Kiruna | SE | 579 | 173 | 9.1 (Jul) | 18.5 | -16.8 | 493 / 5 | E4 × H2 | nuits fraîches, jours longs | 9 | Laponie |
| Stavanger | NO | 15 | 644 | 13 (Aug) | 20 | 0.5 | 1256 / 0 | E3 × H1 | nuits fraîches, jours longs | 5 | sud-ouest |
| Bodø | NO | 13 | 238 | 10.8 (Jul) | 16.9 | -3.2 | 1117 / 0 | E4 × H1 | nuits fraîches, jours longs | 9 | cercle polaire |
| Kristiansand | NO | 12 | 613 | 12 (Jul) | 21.1 | -2.9 | 1382 / 0 | E4 × H1 | nuits fraîches, jours longs | 9 | sud |
| Aalborg | DK | 10 | 726 | 13.2 (Jul) | 21.1 | -1.1 | 598 / 1 | E3 × H1 | nuits fraîches, jours longs | 5 | nord |
| Odense | DK | 17 | 834 | 13.6 (Aug) | 21.6 | 0.1 | 561 / 0 | E3 × H1 | nuits fraîches, jours longs | 5 | Fionie |
| Galway | IE | 10 | 702 | 12.9 (Jul) | 19.5 | 3.5 | 1156 / 0 | E3 × H1 | nuits fraîches | 5 | ouest |
| Limerick | IE | 7 | 723 | 12.6 (Jul) | 19.5 | 3.3 | 1020 / 0 | E3 × H1 | nuits fraîches | 5 | Shannon |
| Ostrava | CZ | 211 | 1104 | 13.9 (Jul) | 25.4 | -3.7 | 673 / 2 | E3 × H1 | nuits fraîches | 5 (limite) | Silésie |
| Plzeň | CZ | 310 | 877 | 11.5 (Jul) | 26.1 | -4.2 | 526 / 2 | E3 × H1 | nuits fraîches | 5 | ouest |
| Košice | SK | 205 | 1290 | 14.8 (Jul) | 26.6 | -4.8 | 613 / 3 | E2 × H1 | nuits fraîches | 4 (limite) | est |
| Debrecen | HU | 124 | 1538 | 16 (Jul) | 27.8 | -3.6 | 543 / 1 | E2 × H1 | — | 4 | grande plaine |
| Pécs | HU | 155 | 1565 | 16.5 (Jul) | 27.7 | -2.4 | 671 / 0 | E2 × H1 | — | 4 | sud, le plus chaud |
| Cluj | RO | 352 | 1168 | 14.2 (Jul) | 26.7 | -5.2 | 620 / 2 | E3 × H2 | nuits fraîches | 8 (limite) | Transylvanie |
| Timișoara | RO | 90 | 1654 | 16.3 (Jul) | 29.7 | -3 | 604 / 0 | E2 × H1 | — | 4 | Banat |
| Iași | RO | 95 | 1513 | 16.3 (Jul) | 29 | -5.1 | 548 / 2 | E2 × H2 | — | 7 | Moldavie roumaine |
| Constanța | RO | 25 | 1829 | 19.9 (Aug) | 27.9 | -1.2 | 467 / 1 | E1 × H1 | — | 2 | mer Noire |
| Varna | BG | 83 | 1771 | 19.2 (Aug) | 29.4 | -0.5 | 516 / 1 | E2 × H1 | — | 4 | mer Noire |
| Rijeka | HR | 12 | 2086 | 20 (Aug) | 30 | 3.3 | 1592 / 0 | E1 × H1 | — | 2 | Kvarner |
| Osijek | HR | 87 | 1446 | 14.8 (Jul) | 27.6 | -3.3 | 655 / 0 | E2 × H1 | nuits fraîches | 4 | Slavonie |
| Novi Sad | RS | 79 | 1675 | 16.1 (Jul) | 28.8 | -2.5 | 676 / 0 | E2 × H1 | — | 4 | Voïvodine |
| Niš | RS | 194 | 1984 | 17.2 (Jul) | 31.2 | -1.5 | 613 / 0 | E2 × H1 | — | 4 | sud |
| Héraklion | GR | 40 | 2767 | 25.1 (Aug) | 28.3 | 10.5 | 319 / 6 | E1 × H0 | nuits > 24 °C | 1 | Crète |
| Patras | GR | 10 | 2853 | 25.2 (Aug) | 31.5 | 9.4 | 686 / 4 | E1 × H0 | nuits > 24 °C | 1 | Péloponnèse |
| Ioannina | GR | 468 | 2015 | 15.3 (Aug) | 31 | 0.2 | 1089 / 0 | E1 × H1 | — | 2 | Épire, 480 m |
| Lviv | UA | 284 | 984 | 13.7 (Jul) | 24.7 | -5.7 | 769 / 0 | E3 × H2 | nuits fraîches | 8 | ouest |
| Dnipro | UA | 120 | 1480 | 17.1 (Jul) | 29.1 | -6.1 | 569 / 0 | E2 × H2 | — | 7 | steppe |
| Nijni Novgorod | RU | 120 | 909 | 15.1 (Jul) | 24.9 | -11.1 | 665 / 0 | E3 × H2 | jours longs | 8 | Volga |
| Samara | RU | 107 | 1257 | 16.8 (Jul) | 27.3 | -12.5 | 549 / 0 | E2 × H2 | — | 7 (limite) | Volga |
| Rostov-sur-le-Don | RU | 54 | 1658 | 17.9 (Jul) | 30.2 | -5.2 | 604 / 0 | E2 × H2 | — | 7 | sud |
| Oufa | RU | 158 | 939 | 13.5 (Jul) | 26 | -16.8 | 577 / 0 | E3 × H2 | nuits fraîches | 8 | Oural |
| Perm | RU | 149 | 670 | 13.2 (Jul) | 24 | -15.8 | 690 / 0 | E3 × H2 | nuits fraîches, jours longs | 8 | Oural |
| Volgograd | RU | 42 | 1698 | 19.5 (Jul) | 30.7 | -8.1 | 390 / 4 | E2 × H2 | — | 7 | steppe sèche |
| Voronej | RU | 148 | 1215 | 15.6 (Jul) | 27.2 | -8.5 | 572 / 0 | E3 × H2 | — | 8 (limite) | terres noires |
| Krasnoïarsk | RU | 182 | 691 | 13.7 (Jul) | 25.2 | -19.2 | 507 / 4 | E3 × H2 | nuits fraîches, jours longs | 8 | Sibérie |
| Omsk | RU | 90 | 859 | 14 (Jul) | 24.9 | -21 | 418 / 5 | E3 × H2 | nuits fraîches | 8 | Sibérie ouest |
| Tcheliabinsk | RU | 232 | 850 | 14.5 (Jul) | 25.2 | -19 | 430 / 6 | E3 × H2 | nuits fraîches, jours longs | 8 | Oural |
| Sotchi | RU | 28 | 1976 | 20.7 (Aug) | 28.6 | 3.7 | 1651 / 0 | E1 × H1 | — | 2 | subtropical humide |
| Kaliningrad | RU | 2 | 886 | 13.9 (Jul) | 23.5 | -3.5 | 816 / 0 | E3 × H1 | nuits fraîches | 5 | Baltique |
| Arkhangelsk | RU | 10 | 406 | 11.5 (Jul) | 22.1 | -15.2 | 636 / 0 | E4 × H2 | nuits fraîches, jours longs | 9 | mer Blanche |
| Ioujno-Sakhalinsk | RU | 48 | 571 | 13.5 (Aug) | 22.3 | -17.2 | 882 / 0 | E3 × H2 | nuits fraîches | 8 | Sakhaline |
| Petropavlovsk-Kamtchatski | RU | 166 | 229 | 11.1 (Aug) | 17.5 | -8.9 | 1178 / 0 | E4 × H2 | nuits fraîches | 9 | Kamtchatka |
| Astrakhan | RU | -12 | 1936 | 19.9 (Jul) | 32.6 | -6.5 | 231 / 12 | E1 × H2 | aride | 10 | delta de la Volga, sec |
| Chimkent | KZ | 520 | 2250 | 18.6 (Jul) | 34.1 | -4.8 | 614 / 4 | E1 × H1 | — | 2 | sud |
| Gold Coast | AU | 12 | 2897 | 21.9 (Jan) | 28.9 | 12 | 1259 / 0 | E1 × H0 | nuits chaudes | 12 | Queensland sud |
| Newcastle (AU) | AU | 48 | 2354 | 20.1 (Jan) | 25.7 | 9.4 | 1029 / 0 | E1 × H0 | — | 1 | NSW |
| Townsville | AU | 15 | 3650 | 24.7 (Jan) | 31.9 | 14 | 1096 / 6 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | tropical sec |
| Cairns | AU | 7 | 3598 | 24.1 (Feb) | 31.5 | 17.2 | 1958 / 2 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | tropical humide |
| Darwin | AU | 31 | 4011 | 25.5 (Dec) | 33 | 19.3 | 1832 / 5 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | mousson |
| Alice Springs | AU | 583 | 3425 | 22.3 (Jan) | 37.1 | 3.9 | 275 / 8 | E1 × H1 | nuits chaudes, aride | 13 | désert central |
| Geelong | AU | 23 | 1668 | 14.8 (Jan) | 26 | 6.4 | 509 / 2 | E2 × H0 | nuits fraîches | 3 | Victoria |
| Wollongong | AU | 29 | 2099 | 18.1 (Feb) | 25.8 | 8.4 | 1320 / 0 | E1 × H0 | — | 1 | NSW côte |
| Bendigo | AU | 221 | 1790 | 14.4 (Feb) | 29.6 | 2.7 | 505 / 1 | E2 × H1 | nuits fraîches | 4 | Victoria intérieur |
| Rockhampton | AU | 13 | 3401 | 22.7 (Jan) | 32.6 | 10.6 | 717 / 2 | E1 × H0 | nuits chaudes | 12 | tropique |
| Mackay | AU | 11 | 3278 | 23.2 (Feb) | 30.3 | 11.4 | 1550 / 1 | E1 × H0 | nuits chaudes, mousson / été très humide | 12 | canne |
| Mount Gambier | AU | 41 | 1372 | 12.3 (Feb) | 26 | 5.6 | 721 / 1 | E2 × H0 | nuits fraîches | 3 | sud frais |
| Albury | AU | 165 | 2087 | 16.7 (Jan) | 30.9 | 4.1 | 703 / 0 | E1 × H1 | — | 2 | Murray |
| Broome | AU | 10 | 4098 | 26.6 (Dec) | 33.9 | 13.7 | 630 / 8 | E1 × H0 | nuits > 24 °C | 12 | Kimberley |
| Kalgoorlie | AU | 387 | 2626 | 18.2 (Jan) | 33.6 | 5 | 264 / 11 | E1 × H1 | aride | 13 | désert |
| Tauranga | NZ | 18 | 1600 | 15.8 (Feb) | 24.4 | 6.3 | 1202 / 0 | E2 × H0 | — | 3 | Bay of Plenty |
| Napier | NZ | 6 | 1547 | 14.7 (Jan) | 24.7 | 4.8 | 790 / 0 | E2 × H1 | nuits fraîches | 4 | Hawke's Bay, sec |
| Nelson (NZ) | NZ | 11 | 1219 | 13.7 (Jan) | 22.5 | 2.6 | 976 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | le plus ensoleillé |
| Palmerston North | NZ | 34 | 1209 | 13.6 (Feb) | 23.2 | 4.7 | 983 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Manawatu |
| Whangarei | NZ | 7 | 1730 | 16.4 (Feb) | 24.7 | 8.1 | 1289 / 0 | E2 × H0 | — | 3 | Northland subtropical |
| Lae | PG | 44 | 3685 | 24.3 (Jan) | 31.5 | 22.3 | 4433 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | côte très humide |
| Mount Hagen | PG | 1728 | 1804 | 15 (Jan) | 22 | 14 | 2045 / 0 | T × H0 | mousson / été très humide, altitude | 14 | 1 700 m, hautes terres |
| George Town (Penang) | MY | 5 | 3830 | 25.3 (May) | 32.1 | 24.3 | 2331 / 0 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Penang |
| Birmingham (Alabama) | US | 190 | 2827 | 22.3 (Jul) | 32.8 | 1.6 | 1439 / 0 | E1 × H1 | nuits chaudes | 2 | Sud profond |
| Hamilton (Ontario) | CA | 100 | 1185 | 15.2 (Jul) | 26.6 | -9.2 | 902 / 0 | E3 × H2 | — | 8 (limite) | Niagara |
| Hamilton (Nouvelle-Zélande) | NZ | 40 | 1360 | 13.1 (Feb) | 25.1 | 3.8 | 1124 / 0 | E2 × H1 | nuits fraîches | 3 | Waikato |
| San Juan (Argentine) | AR | 650 | 2804 | 19.8 (Jan) | 35.1 | 0.3 | 91 / 12 | E1 × H1 | aride, altitude | 13 | aride, vignes |
| Valencia (Espagne) | ES | 15 | 2623 | 22.5 (Aug) | 30.6 | 7.5 | 459 / 3 | E1 × H0 | nuits chaudes | 1 | Levant |
| León (Espagne) | ES | 840 | 1164 | 12.3 (Aug) | 27.1 | -0.7 | 496 / 3 | E3 × H1 | nuits fraîches, altitude | 6 (limite) | 840 m, meseta nord |

</details>


## Densité dans les pays « fans de piment » (2026-09-19)

Question : les pays où la communauté des cultivateurs amateurs est la plus dense (Allemagne du
forum Hot-Pain, Royaume-Uni des chilli festivals, Pays-Bas, Hongrie, pays nordiques de Fatalii
et de Chilifoorumi, Tchéquie, Thaïlande) ont-ils assez de villes de référence ? Bilan avant cette
passe : Allemagne 27, Royaume-Uni 30, Pays-Bas 6, Hongrie 4, Finlande 7, Suède 7, Norvège 7,
Danemark 4, Tchéquie 4, Thaïlande 5. **79 villes ajoutées — 1 129 villes de référence** ; après :
Allemagne 49, Royaume-Uni 56, Pays-Bas 9, Hongrie 9, Finlande 11, Suède 13, Norvège 8, Danemark 6,
Tchéquie 7, Thaïlande 10. Choix : les climats *extrêmes* de chaque pays plutôt que les banlieues —
Allgäu et Haute-Franconie (Kempten, Hof : la « Sibérie bavaroise »), Forêt-Noire, lac de
Constance, vallées viticoles du Rhin et de la Moselle, Lusace ; Cornouailles, Scilly, île de Wight,
Jersey, île de Man, Hébrides, Orcades, Caithness, Highlands, Irlande du Nord ; Gotland, Bornholm,
Jämtland, Carélie. Six sans tableau : Mayence, Siegen, Sylt, Middelbourg, Zwolle, Ålesund.

| Ville | Pays | Alt. | GDD été | Tn chaud | Tx chaud | Tn froid | P an / mois secs | Cases | Modificateurs | Zone | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Kempten | DE | 674 | 763 | 12 (Jul) | 23.2 | -4.6 | 1224 / 0 | E3 × H1 | nuits fraîches, altitude | 6 | Allgäu, la région la plus froide d'Allemagne habitée |
| Garmisch-Partenkirchen | DE | 708 | 730 | 11.2 (Jul) | 23.4 | -5.8 | 1373 / 0 | E3 × H2 | nuits fraîches, mousson / été très humide, altitude | 6 (limite) | Alpes bavaroises |
| Passau | DE | 312 | 984 | 13.6 (Jul) | 24 | -3.7 | 876 / 0 | E3 × H1 | nuits fraîches | 5 | Basse-Bavière, Danube |
| Bayreuth | DE | 340 | 885 | 11.1 (Jul) | 25 | -4.4 | 597 / 0 | E3 × H1 | nuits fraîches | 5 | Haute-Franconie, froide |
| Hof | DE | 495 | 724 | 12 (Jul) | 22.4 | -3.8 | 713 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | « Sibérie bavaroise » |
| Ulm | DE | 478 | 895 | 13.2 (Jul) | 23.3 | -3 | 733 / 0 | E3 × H1 | nuits fraîches | 5 | plateau souabe |
| Constance | DE | 405 | 1149 | 15 (Jul) | 25.7 | -1 | 834 / 0 | E3 × H1 | — | 5 (limite) | lac de Constance, microclimat doux |
| Heidelberg | DE | 114 | 1351 | 15.7 (Jul) | 26 | 0 | 724 / 0 | E2 × H1 | — | 4 | fossé rhénan |
| Trèves | DE | 137 | 1027 | 13.7 (Jul) | 25.2 | -0.4 | 745 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Moselle, vignes |
| Coblence | DE | 65 | 1103 | 13.8 (Jul) | 25.2 | -0.3 | 637 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | confluent Rhin-Moselle |
| Aix-la-Chapelle | DE | 173 | 1012 | 14.4 (Jul) | 23.7 | 0.8 | 810 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Eifel, océanique |
| Osnabrück | DE | 63 | 978 | 13.6 (Jul) | 23.7 | -0.3 | 865 / 0 | E3 × H1 | nuits fraîches | 5 | Basse-Saxe ouest |
| Oldenbourg | DE | 7 | 1045 | 13.4 (Jul) | 23.2 | -0.3 | 813 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | plaine du Nord |
| Lunebourg | DE | 17 | 809 | 12.3 (Jul) | 21.9 | -2.2 | 610 / 0 | E3 × H1 | nuits fraîches | 5 | lande |
| Brunswick | DE | 75 | 975 | 13.6 (Jul) | 23.9 | -0.7 | 615 / 0 | E3 × H1 | nuits fraîches | 5 | Basse-Saxe est |
| Göttingen | DE | 150 | 880 | 11.9 (Jul) | 24 | -1.4 | 621 / 0 | E3 × H1 | nuits fraîches | 5 | Basse-Saxe sud |
| Schwerin | DE | 38 | 923 | 13.8 (Jul) | 23.3 | -1.1 | 633 / 0 | E3 × H1 | nuits fraîches | 5 | Mecklembourg |
| Chemnitz | DE | 300 | 889 | 13.6 (Aug) | 23.2 | -2.3 | 733 / 0 | E3 × H1 | nuits fraîches | 5 | Saxe, Erzgebirge |
| Halle | DE | 88 | 1064 | 14.1 (Jul) | 25 | -1.8 | 532 / 1 | E3 × H1 | nuits fraîches | 5 (limite) | Saxe-Anhalt, sec |
| Cottbus | DE | 75 | 1107 | 13.8 (Jul) | 25.6 | -2.1 | 566 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Lusace, continental |
| Görlitz | DE | 200 | 984 | 13.4 (Jul) | 24.2 | -2.8 | 646 / 0 | E3 × H1 | nuits fraîches | 5 | frontière polonaise |
| Freudenstadt | DE | 728 | 635 | 11.9 (Jul) | 21.5 | -2.9 | 1548 / 0 | E4 × H1 | nuits fraîches, altitude | 6 (limite) | Forêt-Noire |
| Stoke-on-Trent | UK | 120 | 637 | 11.8 (Jul) | 20.2 | 1.4 | 828 / 0 | E4 × H1 | nuits fraîches | 9 (limite) | Midlands nord |
| Middlesbrough | UK | 15 | 595 | 10.9 (Jul) | 20.6 | 1 | 596 / 0 | E4 × H1 | nuits fraîches | 9 | Tees |
| Carlisle | UK | 20 | 628 | 11.9 (Jul) | 19.8 | 1.8 | 919 / 0 | E4 × H1 | nuits fraîches | 9 (limite) | Cumbria |
| Blackpool | UK | 10 | 742 | 13 (Aug) | 19.5 | 2.2 | 887 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | côte du Lancashire |
| Chester | UK | 25 | 757 | 12.1 (Jul) | 21.1 | 1.8 | 729 / 0 | E3 × H1 | nuits fraîches | 5 (limite) | Cheshire |
| Shrewsbury | UK | 70 | 683 | 11.5 (Jul) | 21.1 | 1.2 | 683 / 0 | E4 × H1 | nuits fraîches | 9 (limite) | Shropshire |
| Gloucester | UK | 15 | 969 | 13.4 (Jul) | 23.2 | 2.3 | 867 / 0 | E3 × H1 | nuits fraîches | 5 | Severn |
| Bournemouth | UK | 10 | 855 | 12.1 (Jul) | 22.2 | 1.6 | 877 / 0 | E3 × H1 | nuits fraîches | 5 | côte du Dorset |
| Portsmouth | UK | 5 | 972 | 13.7 (Aug) | 21.8 | 2.7 | 768 / 0 | E3 × H1 | nuits fraîches | 5 | côte sud |
| Margate | UK | 10 | 840 | 13.7 (Aug) | 21.9 | 1.9 | 613 / 0 | E3 × H1 | nuits fraîches | 5 | Kent, le plus ensoleillé |
| Ipswich | UK | 10 | 873 | 12.3 (Jul) | 23.2 | 0.8 | 568 / 0 | E3 × H1 | nuits fraîches | 5 | Suffolk |
| Peterborough | UK | 10 | 809 | 12.3 (Jul) | 22.1 | 1.4 | 614 / 0 | E3 × H1 | nuits fraîches | 5 | Fens |
| Lincoln | UK | 20 | 803 | 12.7 (Jul) | 21.6 | 1.6 | 615 / 0 | E3 × H1 | nuits fraîches | 5 | Lincolnshire |
| Milton Keynes | UK | 80 | 812 | 12 (Aug) | 22.1 | 1.5 | 653 / 0 | E3 × H1 | nuits fraîches | 5 | Buckinghamshire |
| Torquay | UK | 10 | 932 | 13.6 (Jul) | 21.1 | 4 | 1079 / 0 | E3 × H1 | nuits fraîches | 5 | Riviera anglaise |
| Penzance | UK | 10 | 806 | 13.1 (Aug) | 20.1 | 4.4 | 1094 / 0 | E3 × H1 | nuits fraîches | 5 | Cornouailles, presque sans gel |
| Îles Scilly | UK | 10 | 892 | 14.3 (Aug) | 19.7 | 6.3 | 879 / 0 | E3 × H0 | nuits fraîches | 5 | le climat le plus doux du Royaume-Uni |
| Newport (Île de Wight) | UK | 20 | 897 | 15.1 (Aug) | 19.9 | 4.3 | 725 / 0 | E3 × H1 | — | 5 | île de Wight |
| Saint-Hélier | JE | 10 | 956 | 14.3 (Aug) | 20.6 | 3.8 | 866 / 0 | E3 × H1 | nuits fraîches | 5 | Jersey, îles Anglo-Normandes |
| Douglas (Man) | IM | 10 | 650 | 12.7 (Aug) | 18.2 | 3.9 | 883 / 0 | E4 × H1 | nuits fraîches | 9 (limite) | île de Man |
| Stornoway | UK | 10 | 343 | 11 (Aug) | 16.4 | 2.4 | 1236 / 0 | E4 × H1 | nuits fraîches, jours longs | 9 | Hébrides |
| Kirkwall | UK | 10 | 298 | 10.5 (Aug) | 16.2 | 2.1 | 1049 / 0 | E4 × H1 | nuits fraîches, jours longs | 9 | Orcades |
| Fort William | UK | 10 | 454 | 10.8 (Jul) | 18.5 | 1 | 1504 / 0 | E4 × H1 | nuits fraîches, jours longs | 9 | Highlands ouest, 2 000 mm |
| Perth (Écosse) | UK | 20 | 576 | 11.2 (Jul) | 20.1 | 0.5 | 865 / 0 | E4 × H1 | nuits fraîches, jours longs | 9 | Écosse centrale |
| Wick | UK | 10 | 288 | 10.4 (Aug) | 16.3 | 1.4 | 793 / 0 | E4 × H1 | nuits fraîches, jours longs | 9 | nord de l'Écosse |
| Aberystwyth | UK | 10 | 663 | 11.7 (Jul) | 19.9 | 2.1 | 1242 / 0 | E4 × H1 | nuits fraîches | 9 (limite) | côte galloise |
| Derry | UK | 10 | 594 | 11.7 (Jul) | 18.9 | 2.5 | 861 / 0 | E4 × H1 | nuits fraîches | 9 | Irlande du Nord ouest |
| Armagh | UK | 60 | 625 | 11.8 (Jul) | 19.7 | 2 | 824 / 0 | E4 × H1 | nuits fraîches | 9 (limite) | Irlande du Nord |
| Enschede | NL | 40 | 901 | 12.1 (Jul) | 23.6 | -0.2 | 784 / 0 | E3 × H1 | nuits fraîches | 5 | Twente, est |
| Arnhem | NL | 20 | 926 | 12.6 (Jul) | 23.4 | 0 | 868 / 0 | E3 × H1 | nuits fraîches | 5 | Gueldre |
| Leeuwarden | NL | 2 | 831 | 12.9 (Jul) | 21.4 | 0.3 | 829 / 0 | E3 × H1 | nuits fraîches | 5 | Frise |
| Miskolc | HU | 130 | 1433 | 16 (Jul) | 28.1 | -3.9 | 644 / 1 | E2 × H1 | — | 4 | nord-est hongrois |
| Győr | HU | 115 | 1458 | 15.6 (Jul) | 28.2 | -2.7 | 570 / 1 | E2 × H1 | — | 4 | nord-ouest |
| Kecskemét | HU | 120 | 1535 | 15.7 (Jul) | 28.4 | -3.3 | 540 / 2 | E2 × H1 | — | 4 | grande plaine, paprika |
| Nyíregyháza | HU | 115 | 1452 | 15.6 (Jul) | 27.8 | -3.6 | 546 / 2 | E2 × H1 | — | 4 | est |
| Szombathely | HU | 215 | 1326 | 14.8 (Jul) | 27.3 | -3.1 | 613 / 2 | E2 × H1 | nuits fraîches | 4 (limite) | ouest, piémont alpin |
| Lahti | FI | 100 | 517 | 11.7 (Jul) | 23.1 | -9.8 | 638 / 1 | E4 × H2 | nuits fraîches, jours longs | 9 | sud finlandais |
| Joensuu | FI | 80 | 513 | 12.5 (Jul) | 21.9 | -12.2 | 616 / 0 | E4 × H2 | nuits fraîches, jours longs | 9 | Carélie |
| Vaasa | FI | 5 | 477 | 12 (Jul) | 21.1 | -9.1 | 512 / 3 | E4 × H2 | nuits fraîches, jours longs | 9 | côte ouest, ensoleillée |
| Lappeenranta | FI | 100 | 599 | 13.2 (Jul) | 22.4 | -9.6 | 611 / 1 | E3 × H2 | nuits fraîches, jours longs | 8 (limite) | sud-est |
| Linköping | SE | 50 | 693 | 12 (Jul) | 22.9 | -4.7 | 605 / 2 | E4 × H1 | nuits fraîches, jours longs | 9 (limite) | Östergötland |
| Örebro | SE | 30 | 748 | 12.3 (Jul) | 23.5 | -5 | 678 / 0 | E3 × H1 | nuits fraîches, jours longs | 5 (limite) | centre |
| Karlstad | SE | 50 | 565 | 11.5 (Jul) | 22 | -6 | 700 / 0 | E4 × H2 | nuits fraîches, jours longs | 9 | Värmland, le plus ensoleillé |
| Sundsvall | SE | 10 | 510 | 11.7 (Jul) | 21.7 | -10.4 | 601 / 1 | E4 × H2 | nuits fraîches, jours longs | 9 | Norrland côtier |
| Visby | SE | 20 | 681 | 13.2 (Jul) | 21.6 | -2.6 | 533 / 3 | E3 × H1 | nuits fraîches, jours longs | 5 (limite) | Gotland |
| Östersund | SE | 310 | 366 | 11.1 (Jul) | 19.5 | -8.8 | 534 / 3 | E4 × H2 | nuits fraîches, jours longs | 9 | Jämtland, intérieur |
| Lillehammer | NO | 180 | 443 | 11.3 (Jul) | 21.9 | -8.7 | 716 / 0 | E4 × H2 | nuits fraîches, jours longs | 9 | vallée intérieure |
| Esbjerg | DK | 10 | 683 | 12.5 (Jul) | 20.4 | -0.2 | 822 / 0 | E4 × H1 | nuits fraîches, jours longs | 9 (limite) | Jutland ouest |
| Rønne | DK | 10 | 800 | 14.9 (Aug) | 21 | -0.2 | 489 / 1 | E3 × H1 | nuits fraîches, jours longs | 5 | Bornholm |
| Olomouc | CZ | 220 | 1180 | 14 (Jul) | 26.3 | -4.3 | 532 / 4 | E3 × H1 | nuits fraîches | 5 (limite) | Moravie |
| České Budějovice | CZ | 385 | 1018 | 13.2 (Jul) | 26 | -3.5 | 659 / 3 | E3 × H1 | nuits fraîches | 5 (limite) | Bohême du Sud |
| Liberec | CZ | 375 | 843 | 12 (Jul) | 23.6 | -3.9 | 846 / 0 | E3 × H1 | nuits fraîches | 5 | Bohême du Nord, montagnes |
| Udon Thani | TH | 180 | 3936 | 25.1 (Jun) | 33.6 | 16.7 | 1445 / 4 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | Isan nord |
| Nakhon Ratchasima | TH | 190 | 3992 | 25.4 (May) | 35.4 | 19.2 | 1123 / 4 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | Isan, bassin de piment oiseau |
| Hat Yai | TH | 10 | 3739 | 24.1 (May) | 34.1 | 22 | 1756 / 1 | E0 × H0 | nuits > 24 °C | 11 | sud, très humide |
| Chiang Rai | TH | 390 | 3594 | 24 (Jun) | 32.5 | 13.8 | 1723 / 3 | E1 × H0 | nuits > 24 °C, mousson / été très humide | 12 | nord, hiver frais |
| Sukhothai | TH | 50 | 4127 | 24.9 (Jun) | 33.8 | 18.2 | 1298 / 5 | E0 × H0 | nuits > 24 °C, mousson / été très humide | 11 | C. annuum et poivron « au frais » |

Correction manuelle : Freudenstadt (Forêt-Noire, 730 m, 635 GDD) en 6 plutôt que 9. Le CSV marque
désormais aussi la limite E3/E4 (600-760 GDD).

### Ce que la densification apprend

1. **L'Allemagne entière tient dans trois cases.** Zone 4 : seulement le fossé rhénan (Mannheim,
   Karlsruhe, Heidelberg, Fribourg). Zone 5 : tout le reste des plaines et collines, de Passau à
   Schwerin, avec 720-1 150 GDD et des nuits de juillet à 11-15 °C — Hof, Bayreuth, Lunebourg et
   Göttingen sont sous 900 GDD. Zone 6 : Allgäu, Alpes, Forêt-Noire. Il n'y a pas de zone 8 en
   Allemagne hors Berlin-Dresde-Stuttgart (H2 par leur station). Pour le guide : l'Allemagne est
   « le pays de la zone 5 », et le brief de la zone 5 doit parler allemand autant qu'anglais.
2. **Le Royaume-Uni se lit en trois bandes** : la côte sud et le sud-ouest en 5 avec un hiver
   presque sans gel (Torquay, Penzance, Scilly : Tn froid 4-6 °C — hivernage dehors possible,
   mais 800-930 GDD seulement, le plant survit sans mûrir) ; les Midlands, le Nord et le pays de
   Galles à la limite E3/E4 (Stoke, Shrewsbury, Carlisle, Middlesbrough, Aberystwyth : 595-683
   GDD) ; l'Écosse et l'Ulster en 9 franc (Stornoway 343, Kirkwall 298, Wick 288 GDD : rien
   dehors). Margate, « la plus ensoleillée », ne dépasse pas 840 GDD : au Royaume-Uni la serre
   n'est pas une option mais la règle, ce que confirment Sea Spring Seeds et South Devon Chilli
   Farm (tunnels).
3. **La Hongrie est homogène** : Miskolc, Győr, Kecskemét, Nyíregyháza, Szombathely comme Budapest
   et Szeged, 1 330-1 540 GDD, nuits 15-16 °C, hivers à −3/−4 °C — la « variante continentale
   sèche » de la zone 4 sur tout le pays, d'où le paprika.
4. **Les pays nordiques se coupent au cercle de 700 GDD** : Örebro, Visby, Rønne, Lappeenranta
   passent E3 (600-800) ; Lahti, Joensuu, Vaasa, Karlstad, Sundsvall, Östersund, Lillehammer
   restent E4 (370-570) — tous avec des jours de 18-20 h. Le modèle Fatalii (serre non chauffée +
   démarrage intérieur) est le seul qui vaille des deux côtés de la ligne.
5. **La Thaïlande hors Bangkok** : l'Isan et le Nord (Udon Thani, Chiang Rai) ont un hiver à
   14-17 °C la nuit — zone 12 à saison fraîche, celle des poivrons et *C. annuum* « au frais » de
   Sukhothai et Chiang Mai signalés par le STDF.


## Sélectionneurs et cultivateurs reconnus (2026-09-19)

11 villes ajoutées au plus près des obtenteurs et semenciers dont la localisation a été vérifiée
(préfixe SÉLECTIONNEURS) : Rock Hill (Fort Mill, PuckerButt), Weymouth (Sea Spring, Dorset),
Salisbury (Simpson's, Wiltshire), El Cajon (Refining Fire, Lakeside), Friedrichshafen (Kressbronn,
Pepperworld), Trenton (Cross Country, Hunterdon ; Rutgers), Foix (Kokopelli, Le Mas-d'Azil), Baton
Rouge (Zydeco Farms, Woodville ; Avery Island), Springfield MO (Baker Creek, Mansfield), Tezpur (bhut
jolokia), College Station (Texas A&M) — 1 147 villes. Baton Rouge et College Station rangées en 12
(golfe du Mexique) plutôt qu'en 1. Lecture et conséquences dans
[breeders-geography-notes.md](breeders-geography-notes.md).


## Normales quotidiennes Météo-France pour les 76 villes françaises (2026-09-19)

Le seuil E2/E3 (1 250 GDD) coupait le premier marché de l'app à ± 100 GDD près sur des moyennes
mensuelles Wikipédia. Recalcul sur les **données quotidiennes** de Météo-France (« Données
climatologiques de base - quotidiennes », data.gouv.fr, Licence Ouverte 2.0 — réutilisation
commerciale permise) par `scripts/meteofrance-normals.mjs` (depuis le 2026-09-22 : `tools/refs`,
`pnpm --filter @capi/refs normals:fr`, voir la section du même jour) : une station par ville (la station
synoptique ou la plus complète du nom), 1991-2020, GDD10 avril-octobre sommé jour par jour sur la
moyenne quotidienne, jours de gel, dates moyennes de dernière gelée de printemps et de première
gelée d'automne (TN ≤ 0 °C), jours sans gel. Résultats dans
[climate-normals-fr.json](climate-normals-fr.json) (précurseur de `refs/climate/fr.json`) ; le CSV
reçoit les colonnes `gdd_base10_ete_quotidien` et `station_normales` et ses colonnes de gel
(jours, jours sans gel, dernière, première) sont maintenant **mesurées** pour toutes les villes
françaises. Trois villes sans station complète : Gap (Tallard, 593 m, à 12 km : −1 °C à
appliquer), Briançon (Le Monêtier, 1 459 m, à 13 km : +0,8 °C), Périgueux (Bergerac, même plaine).

| Ville | Zone CSV | GDD Wikipédia (mensuel) | GDD MF quotidien | GDD MF mensuel | Case CSV → quotidien | Tn mois chaud | Gel (j/an) | Dernière → première gelée (sans gel) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Briançon | Moyenne montagne | 751 | **617** | 545 | E3 → E4 ⚠ | 7.7 | 180.3 | 31 mai → 17 sept. (109 j) |
| Le Puy-en-Velay | Moyenne montagne | 1061 | **841** | 755 | — → E3 | 10.9 | 104.1 | 13 mai → 9 oct. (150 j) |
| Saint-Brieuc | Océanique frais | 935 | **898** | 858 | E3 → E3 | 13.2 | 16.9 | 11 mars → 2 déc. (265 j) |
| Brest | Océanique doux | 935 | **910** | 874 | — → E3 | 13.2 | 14.4 | 13 mars → 30 nov. (263 j) |
| Charleville-Mézières | Océanique frais | 886 | **955** | 871 | E3 → E3 | 11.8 | 79.8 | 7 mai → 13 oct. (160 j) |
| Calais | Océanique frais | 947 | **986** | 939 | E3 → E3 | 15.3 | 19 | 26 févr. → 3 déc. (281 j) |
| Rouen | Océanique frais | 999 | **1008** | 940 | E3 → E3 | 13.1 | 41.6 | 7 avr. → 14 nov. (221 j) |
| Caen | Océanique frais | 1027 | **1015** | 969 | E3 → E3 | 13.3 | 28.7 | 3 avr. → 20 nov. (231 j) |
| Quimper | Océanique frais | 1051 | **1015** | 981 | E3 → E3 | 13.6 | 15.6 | 12 mars → 3 déc. (266 j) |
| Le Havre | Océanique frais | 1091 | **1031** | 985 | E3 → E3 | 14.7 | 21.1 | 13 mars → 30 nov. (263 j) |
| Aurillac | Moyenne montagne | 1177 | **1050** | 967 | — → E3 | 12.5 | 70.6 | 26 avr. → 18 oct. (176 j) |
| Cherbourg | Océanique frais | 837 | **1055** | 1025 | E3 → E3 | 15.1 | 4.9 | 8 févr. → 11 déc. (306 j) |
| Amiens | Océanique frais | 1070 | **1075** | 1006 | E3 → E3 | 13.4 | 44.8 | 12 avr. → 6 nov. (208 j) |
| Dunkerque | Océanique frais | 1113 | **1088** | 1048 | E3 → E3 | 15.8 | 17.2 | 21 févr. → 6 déc. (288 j) |
| Belfort | Océanique frais | 1058 | **1095** | 992 | E3 → E3 | 13.9 | 70.5 | 10 avr. → 1 nov. (205 j) |
| Lorient | Océanique frais | 1112 | **1100** | 1067 | E3 → E3 | 13.6 | 22.4 | 28 mars → 28 nov. (245 j) |
| Épinal | Moyenne montagne | 1048 | **1106** | 1015 | — → E3 | 13.2 | 77.6 | 27 avr. → 22 oct. (178 j) |
| Valenciennes | Océanique frais | 1067 | **1106** | 1029 | E3 → E3 | 13.5 | 46.5 | 16 avr. → 4 nov. (202 j) |
| Reims | Océanique frais | 1085 | **1118** | 1040 | E3 → E3 | 13 | 60.2 | 18 avr. → 28 oct. (193 j) |
| Lille | Océanique frais | 1115 | **1130** | 1066 | — → E3 | 14.2 | 37.1 | 2 avr. → 13 nov. (226 j) |
| Nancy | Océanique frais | 1189 | **1135** | 1038 | E3 → E3 | 13.8 | 62.7 | 16 avr. → 1 nov. (199 j) |
| Chartres | Océanique frais | 1162 | **1177** | 1111 | E3 → E3 | 13.5 | 45.1 | 15 avr. → 7 nov. (205 j) |
| Rodez | Moyenne montagne | 1147 | **1208** | 1135 | E3 → E3 | 13.4 | 66.5 | 22 avr. → 24 oct. (185 j) |
| Rennes | Tempéré de plaine | 1253 | **1219** | 1182 | E2 → E3 ⚠ | 13.8 | 30.1 | 28 mars → 17 nov. (234 j) |
| Metz | Océanique frais | 1217 | **1233** | 1155 | E3 → E3 | 14.4 | 60.9 | 13 avr. → 2 nov. (203 j) |
| Nevers | Océanique frais | 1180 | **1233** | 1162 | E3 → E3 | 13.1 | 67.3 | 25 avr. → 18 oct. (176 j) |
| Troyes | Océanique frais | 1183 | **1236** | 1166 | E3 → E3 | 13.4 | 62 | 22 avr. → 27 oct. (189 j) |
| Limoges | Océanique frais | 1232 | **1240** | 1169 | E3 → E3 | 14.8 | 34.9 | 27 mars → 16 nov. (234 j) |
| Orléans | Océanique frais | 1232 | **1246** | 1186 | E3 → E3 | 13.6 | 48.6 | 12 avr. → 7 nov. (209 j) |
| Mulhouse | Tempéré de plaine | 1272 | **1273** | 1194 | E2 → E2 | 14.1 | 68.4 | 18 avr. → 25 oct. (191 j) |
| Besançon | Océanique à été doux | 1272 | **1287** | 1215 | E2 → E2 | 14.7 | 57.8 | 10 avr. → 6 nov. (210 j) |
| Auxerre | Tempéré de plaine | 1348 | **1294** | 1223 | E2 → E2 | 14.5 | 49.4 | 5 avr. → 6 nov. (215 j) |
| Vichy | Tempéré de plaine | 1290 | **1296** | 1226 | E2 → E2 | 13.6 | 69.6 | 22 avr. → 25 oct. (186 j) |
| Annecy | Océanique à été doux | 1293 | **1305** | 1236 | E2 → E2 | 14.4 | 74.6 | 12 avr. → 4 nov. (207 j) |
| Nantes | Océanique à été doux | 1348 | **1316** | 1286 | — → E2 | 14.3 | 29.1 | 31 mars → 19 nov. (233 j) |
| Tours | Tempéré de plaine | 1339 | **1326** | 1278 | E2 → E2 | 14.4 | 36.3 | 4 avr. → 12 nov. (222 j) |
| Poitiers | Tempéré de plaine | 1305 | **1331** | 1283 | E2 → E2 | 13.8 | 45.5 | 11 avr. → 4 nov. (207 j) |
| Colmar | Tempéré de plaine | 1336 | **1334** | 1263 | E2 → E2 | 14.1 | 67.7 | 11 avr. → 24 oct. (196 j) |
| Angers | Tempéré de plaine | 1363 | **1336** | 1299 | E2 → E2 | 14.3 | 31.6 | 28 mars → 16 nov. (233 j) |
| Gap | Moyenne montagne | 1369 | **1342** | 1273 | — → E2 | 12.5 | 116.4 | 28 avr. → 14 oct. (170 j) |
| Dijon | Tempéré de plaine | 1324 | **1344** | 1280 | — → E2 | 14.9 | 61.5 | 10 avr. → 2 nov. (206 j) |
| Foix | Tempéré de plaine | 1375 | **1354** | 1309 | E2 → E2 | 14.6 | 49.1 | 8 avr. → 8 nov. (215 j) |
| Strasbourg | Tempéré continental | 1354 | **1363** | 1295 | — → E2 | 14.9 | 59.5 | 8 avr. → 31 oct. (206 j) |
| Grenoble | Tempéré de plaine | 1882 | **1365** | 1300 | — → E2 | 14.2 | 66.3 | 15 avr. → 3 nov. (202 j) |
| Le Mans | Tempéré de plaine | 1363 | **1373** | 1333 | E2 → E2 | 14.6 | 39.8 | 13 avr. → 3 nov. (204 j) |
| Saint-Étienne | Tempéré de plaine | 1355 | **1374** | 1306 | E2 → E2 | 14.4 | 59.7 | 14 avr. → 5 nov. (205 j) |
| Tarbes | Océanique à été doux | 1425 | **1389** | 1349 | E2 → E2 | 15.1 | 38.7 | 8 avr. → 12 nov. (219 j) |
| Bourges | Tempéré de plaine | 1376 | **1390** | 1340 | E2 → E2 | 14.8 | 44.8 | 7 avr. → 10 nov. (217 j) |
| Clermont-Ferrand | Moyenne montagne | 1379 | **1397** | 1340 | — → E2 | 14.5 | 55.7 | 16 avr. → 28 oct. (196 j) |
| Chambéry | Moyenne montagne | 1464 | **1440** | 1397 | — → E2 | 15 | 65.5 | 8 avr. → 6 nov. (212 j) |
| Paris | Tempéré continental | 1583 | **1463** | 1430 | — → E2 | 16.2 | 20.8 | 24 févr. → 1 déc. (281 j) |
| Mâcon | Tempéré de plaine | 1507 | **1487** | 1441 | E2 → E2 | 15.9 | 46.6 | 26 mars → 5 nov. (224 j) |
| Montluçon | Tempéré de plaine | 1351 | **1489** | 1442 | E2 → E2 | 15.3 | 48.4 | 6 avr. → 8 nov. (215 j) |
| La Rochelle | Tempéré de plaine | 1528 | **1517** | 1507 | E2 → E2 | 16.9 | 16.8 | 22 févr. → 1 déc. (283 j) |
| Pau | Océanique à été doux | 1620 | **1542** | 1518 | E2 → E2 | 15.8 | 28.9 | 12 mars → 20 nov. (252 j) |
| Périgueux | Tempéré de plaine | 1422 | **1545** | 1517 | E2 → E2 | 14.6 | 50.1 | 10 avr. → 2 nov. (205 j) |
| Angoulême | Tempéré de plaine | 1577 | **1605** | 1585 | E2 → E2 | 15.6 | 29.3 | 15 mars → 14 nov. (244 j) |
| Biarritz | Océanique doux | 1660 | **1610** | 1601 | — → E2 | 17.2 | 15.1 | 20 févr. → 27 nov. (281 j) |
| Agen | Tempéré de plaine | 1718 | **1650** | 1629 | E2 → E2 | 15.7 | 35 | 31 mars → 12 nov. (226 j) |
| Bordeaux | Océanique doux | 1745 | **1672** | 1657 | — → E2 | 16.3 | 23.3 | 6 mars → 25 nov. (264 j) |
| Lyon | Tempéré continental | 1697 | **1692** | 1659 | — → E2 | 17 | 42.4 | 23 mars → 16 nov. (239 j) |
| Albi | Tempéré de plaine | 1761 | **1709** | 1684 | E2 → E2 | 16.1 | 38.5 | 31 mars → 13 nov. (227 j) |
| Toulouse | Tempéré de plaine | 1819 | **1779** | 1761 | — → E2 | 17.1 | 26.6 | 7 mars → 22 nov. (259 j) |
| Carcassonne | Tempéré de plaine | 1868 | **1788** | 1773 | E2 → E2 | 17.3 | 20.5 | 8 mars → 23 nov. (260 j) |
| Avignon | Subtropical humide et méditerranéen intérieur | 2095 | **1838** | 1822 | E1 → E2 ⚠ | 15.7 | 54.4 | 2 avr. → 7 nov. (219 j) |
| Valence | Tempéré de plaine | 1733 | **1877** | 1863 | E2 → E2 | 17.6 | 24.1 | 12 mars → 30 nov. (263 j) |
| Arles | Subtropical humide et méditerranéen intérieur | 2036 | **1979** | 1974 | E1 → E2 ⚠ | 18 | 19.3 | 3 mars → 1 déc. (273 j) |
| Béziers | Subtropical humide et méditerranéen intérieur | 2089 | **2049** | 2045 | E1 → E1 | 17.9 | 22 | 5 mars → 18 nov. (258 j) |
| Ajaccio | Subtropical humide et méditerranéen intérieur | 2037 | **2053** | 2052 | — → E1 | 18.1 | 7.2 | 24 févr. → 13 déc. (292 j) |
| Montpellier | Subtropical humide et méditerranéen intérieur | 2101 | **2083** | 2080 | E1 → E1 | 19.3 | 21.4 | 20 févr. → 1 déc. (284 j) |
| Nîmes | Subtropical humide et méditerranéen intérieur | 2183 | **2102** | 2097 | E1 → E1 | 18.9 | 20 | 2 mars → 2 déc. (275 j) |
| Perpignan | Subtropical humide et méditerranéen intérieur | 2174 | **2143** | 2140 | E1 → E1 | 19.7 | 9.1 | 13 févr. → 5 déc. (295 j) |
| Nice | Méditerranéen nord | 2159 | **2150** | 2149 | — → E1 | 21.1 | 1.1 | 10 févr. → 24 déc. (317 j) |
| Bastia | Méditerranéen littoral | 2171 | **2162** | 2161 | E1 → E1 | 19.8 | 1.8 | 13 févr. → 22 déc. (312 j) |
| Toulon | Méditerranéen littoral | 2272 | **2173** | 2173 | E1 → E1 | 20.2 | 1.8 | 9 févr. → 15 déc. (309 j) |
| Marseille | Méditerranéen nord | 2242 | **2200** | 2197 | — → E1 | 19.7 | 20.3 | 21 févr. → 4 déc. (286 j) |

### Ce que le recalcul montre

1. **La méthode mensuelle sous-estime de 3 à 9 %** : sur la même station, le GDD sommé jour par
   jour dépasse le GDD des moyennes mensuelles de 35 à 110 unités (Caen 1 015 contre 969, Le Puy
   841 contre 755) — la courbure des mois de printemps et d'automne, où des jours à 12 °C comptent
   alors que la moyenne du mois est sous 10. Les valeurs Wikipédia (mensuelles) tombent en général
   *entre* les deux, parce que leurs stations ou leurs périodes diffèrent. Conséquence : les
   seuils du § 2 de [climate-zones.md](climate-zones.md) sont calibrés sur des GDD mensuels ; avec
   des GDD quotidiens, la case E2 commence plutôt vers **1 300** et la case E1 vers **2 050**.
2. **Les cases tiennent.** Sur 76 villes, aucune ne change de case au-delà de la marge attendue :
   Rennes passe sous 1 250 en quotidien (1 219) comme Orléans, Limoges, Metz, Nevers, Troyes restent
   juste dessous (1 230-1 246) — la **bande 1 150-1 350** contient douze villes françaises, et
   c'est elle que l'app doit afficher comme « limite ». Arles (1 979) et Avignon (1 838, station
   rurale de Cabrières) sortent de E1 en quotidien : le Rhône aval est E1 *limite*, pas franc.
   Grenoble : 1 882 sur Wikipédia (station urbaine) contre 1 365 à Saint-Geoirs (aéroport à
   376 m, 40 km) — l'écart intra-agglomération vaut une case entière.
3. **Le gel est maintenant mesuré**, et il raconte autre chose que la chaleur : Cherbourg (5 jours
   de gel, 306 jours sans gel) et Brest (14 j, 263 j) ont la saison la plus longue du pays avec la
   somme de chaleur la plus faible — « long mais frais » chiffré ; Clermont-Ferrand (56 j, dernière
   gelée le 16 avril, 196 j sans gel), Nevers (25 avril, 176 j), Charleville (7 mai, 160 j), Le Puy
   (13 mai, 150 j), Gap-Tallard (28 avril, 170 j), Briançon-Monêtier (31 mai, 109 j) donnent les
   dates de plantation que le guide ne nomme jamais par un mois mais que l'app calcule ; Paris
   (281 j sans gel) est plus proche de Bordeaux (264) que de Reims (193).
4. **Le pipeline est prêt** : le même script produit, pour toute ville française, les grandeurs
   canoniques du moteur (spec dérivation § 3.5) depuis une source commercialement réutilisable ;
   reste à l'étendre au DWD (Allemagne), à HadUK-Grid (Royaume-Uni) et aux fichiers ECCC pour
   trancher Leeds, Glasgow et le Québec régional de la même façon.


## Normales quotidiennes DWD pour les 52 villes allemandes (2026-09-19)

Même exercice pour l'Allemagne avec les observations quotidiennes du DWD (opendata.dwd.de,
`climate/daily/kl/historical`, CC BY 4.0 / GeoNutzV) par `scripts/dwd-normals.mjs` (depuis le
2026-09-22 : `tools/refs`, `pnpm --filter @capi/refs normals:de`) : station
nommée ou la plus proche couvrant 1991-2020 dans un rayon de 30 km. Résultats dans
[climate-normals-de.json](climate-normals-de.json) ; CSV mis à jour (gel mesuré, GDD quotidien,
station) ; Mayence, Siegen et List (Sylt), sans tableau Wikipédia, entrent dans l'inventaire
directement depuis le DWD — **1 150 villes**. Coblence et Friedrichshafen : aucune station de
température à moins de 35 km sur la période (Friedrichshafen 01490 ne mesure que le vent ;
Constance sert de référence au Bodensee).

| Ville | Station (alt., distance) | GDD DWD quotidien | GDD DWD mensuel | Cases | Tn mois chaud | Tn mois froid | Gel (j/an) | Dernière → première gelée (sans gel) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Aix-la-Chapelle | Heinsberg-Schleiden (57 m, 29 km) | **1134** | 1053 | E3 × H1 | 13.5 | 0.7 | 52.4 | 15 avr. → 8 nov. (207 j) |
| Augsbourg | Augsburg (462 m, 7 km) | **987** | 905 | E3 × H1 | 12.2 | -3.2 | 104.2 | 27 avr. → 18 oct. (174 j) |
| Bayreuth | Heinersreuth-Vollhof (350 m, 5 km) | **975** | 897 | E3 × H1 | 12 | -3 | 102.3 | 1 mai → 13 oct. (165 j) |
| Berlin | Berlin-Tempelhof (48 m, 6 km) | **1273** | 1175 | E3 × H1 | 15.1 | -1.4 | 69.3 | 6 avr. → 4 nov. (212 j) |
| Bielefeld | Salzuflen, Bad (135 m, 18 km) | **1025** | 922 | E3 × H1 | 13.4 | -0.2 | 59.1 | 21 avr. → 3 nov. (197 j) |
| Brunswick | Braunschweig (81 m, 6 km) | **1077** | 976 | E3 × H1 | 13.6 | -0.7 | 65 | 17 avr. → 31 oct. (197 j) |
| Brême | Bremen (4 m, 4 km) | **1014** | 922 | E3 × H1 | 12.9 | -0.5 | 66.3 | 26 avr. → 28 oct. (185 j) |
| Chemnitz | Chemnitz (416 m, 5 km) | **996** | 887 | E3 × H1 | 13.6 | -2.3 | 84 | 18 avr. → 31 oct. (196 j) |
| Cologne | Köln/Bonn (91 m, 16 km) | **1152** | 1065 | E3 × H1 | 13.3 | 0 | 62.2 | 26 avr. → 27 oct. (184 j) |
| Constance | Konstanz (428 m, 5 km) | **1241** | 1147 | E3 × H1 | 15 | -1 | 67.5 | 7 avr. → 13 nov. (219 j) |
| Cottbus | Cottbus (69 m, 2 km) | **1218** | 1108 | E3 × H1 | 13.8 | -2.1 | 85.8 | 22 avr. → 20 oct. (181 j) |
| Dortmund | Essen-Bredeney (150 m, 37 km) | **1117** | 1025 | E3 × H1 | 14.3 | 0.6 | 46.8 | 3 avr. → 10 nov. (221 j) |
| Dresde | Dresden-Klotzsche (228 m, 9 km) | **1166** | 1054 | E3 × H1 | 14.3 | -2 | 78.1 | 16 avr. → 29 oct. (196 j) |
| Düsseldorf | Düsseldorf (37 m, 7 km) | **1204** | 1129 | E3 × H1 | 14 | 0.5 | 53.1 | 17 avr. → 3 nov. (200 j) |
| Erfurt | Erfurt-Weimar (317 m, 5 km) | **989** | 895 | E3 × H1 | 12.8 | -2.5 | 89.6 | 24 avr. → 22 oct. (181 j) |
| Francfort | Frankfurt/Main (100 m, 15 km) | **1339** | 1267 | E2 × H1 | 14.8 | -0.5 | 65.8 | 16 avr. → 1 nov. (199 j) |
| Freudenstadt | Freudenstadt (797 m, 1 km) | **747** | 635 | E4 × H1 | 11.9 | -2.9 | 105.8 | 29 avr. → 22 oct. (176 j) |
| Fribourg-en-Brisgau | Freiburg (237 m, 4 km) | **1415** | 1348 | E2 × H1 | 15.2 | -0.2 | 64.3 | 5 avr. → 8 nov. (217 j) |
| Garmisch-Partenkirchen | Garmisch-Partenkirchen (719 m, 3 km) | **812** | 728 | E3 × H2 | 11.2 | -5.8 | 134 | 28 avr. → 16 oct. (171 j) |
| Görlitz | Görlitz (239 m, 3 km) | **1087** | 985 | E3 × H1 | 13.4 | -2.8 | 87.3 | 19 avr. → 23 oct. (188 j) |
| Göttingen | Göttingen (167 m, 4 km) | **971** | 880 | E3 × H1 | 11.9 | -1.4 | 77.3 | 30 avr. → 19 oct. (172 j) |
| Halle | Leipzig/Halle (131 m, 19 km) | **1164** | 1062 | E3 × H1 | 14.1 | -1.8 | 77 | 15 avr. → 27 oct. (195 j) |
| Hambourg | Hamburg-Fuhlsbüttel (11 m, 9 km) | **999** | 911 | E3 × H1 | 13.3 | -0.5 | 67.1 | 25 avr. → 28 oct. (186 j) |
| Hanovre | Hannover (55 m, 11 km) | **1070** | 972 | E3 × H1 | 13.3 | -0.5 | 65.9 | 22 avr. → 29 oct. (190 j) |
| Heidelberg | Mannheim (98 m, 14 km) | **1388** | 1322 | E2 × H1 | 14.6 | -0.7 | 66.4 | 14 avr. → 3 nov. (204 j) |
| Hof | Hof (565 m, 3 km) | **811** | 722 | E3 × H1 | 12 | -3.8 | 110.5 | 29 avr. → 18 oct. (173 j) |
| Karlsruhe | Waghäusel-Kirrlach (105 m, 28 km) | **1420** | 1355 | E2 × H1 | 15.3 | -0.4 | 61.7 | 12 avr. → 4 nov. (206 j) |
| Kassel | Wesertal-Lippoldsberg (167 m, 34 km) | **953** | 872 | E3 × H1 | 12.9 | -1.2 | 76 | 25 avr. → 27 oct. (184 j) |
| Kempten | Kempten (705 m, 2 km) | **851** | 763 | E3 × H1 | 12 | -4.6 | 118.1 | 30 avr. → 17 oct. (170 j) |
| Kiel | Kiel-Holtenau (28 m, 6 km) | **884** | 823 | E3 × H1 | 13 | -0.3 | 58.7 | 27 avr. → 6 nov. (193 j) |
| Leipzig | Leipzig-Holzhausen (138 m, 6 km) | **1194** | 1089 | E3 × H1 | 14.2 | -1.4 | 71.2 | 14 avr. → 30 oct. (199 j) |
| List (Sylt) | List auf Sylt (25 m, 0 km) | **872** | 820 | E3 × H1 | 15.1 | 0.5 | 42.9 | 20 mars → 23 nov. (248 j) |
| Lunebourg | Boizenburg (45 m, 24 km) | **1012** | 929 | E3 × H1 | 13.3 | -1 | 69.6 | 18 avr. → 4 nov. (200 j) |
| Magdebourg | Magdeburg (79 m, 4 km) | **1156** | 1054 | E3 × H1 | 13.6 | -1.4 | 73.7 | 16 avr. → 29 oct. (196 j) |
| Mannheim | Mannheim (98 m, 7 km) | **1388** | 1322 | E2 × H1 | 14.6 | -0.7 | 66.4 | 14 avr. → 3 nov. (204 j) |
| Mayence | Mainz-Lerchenberg (ZDF) (199 m, 6 km) | **1327** | 1267 | E2 × H1 | 15.3 | 0 | 53.7 | 3 avr. → 7 nov. (218 j) |
| Munich | München-Stadt (515 m, 4 km) | **1218** | 1105 | E3 × H1 | 14.7 | -1.8 | 75 | 6 avr. → 7 nov. (215 j) |
| Münster | Münster/Osnabrück (48 m, 20 km) | **1085** | 990 | E3 × H1 | 13.4 | 0 | 62.3 | 24 avr. → 31 oct. (190 j) |
| Nuremberg | Nürnberg (314 m, 6 km) | **1142** | 1046 | E3 × H1 | 13.3 | -2.5 | 92.4 | 29 avr. → 17 oct. (171 j) |
| Oldenbourg | Friesoythe-Altenoythe (6 m, 22 km) | **1009** | 924 | E3 × H1 | 13.3 | 0.2 | 55.3 | 22 avr. → 6 nov. (198 j) |
| Osnabrück | Alfhausen (64 m, 25 km) | **993** | 900 | E3 × H1 | 12.7 | -0.1 | 63 | 20 avr. → 31 oct. (194 j) |
| Passau | Aldersbach-Kramersepp (374 m, 29 km) | **1138** | 1053 | E3 × H1 | 13.1 | -3.6 | 98.2 | 18 avr. → 22 oct. (187 j) |
| Ratisbonne | Regensburg (365 m, 3 km) | **1135** | 1048 | E3 × H1 | 13.4 | -2.9 | 93.3 | 23 avr. → 21 oct. (181 j) |
| Rostock | Rostock-Warnemünde (5 m, 11 km) | **1002** | 939 | E3 × H1 | 15 | -0.2 | 48.6 | 26 mars → 21 nov. (240 j) |
| Sarrebruck | Saarbrücken-Ensheim (319 m, 9 km) | **1069** | 966 | E3 × H1 | 13.4 | -1 | 72.1 | 13 avr. → 28 oct. (199 j) |
| Schwerin | Schwerin (59 m, 2 km) | **1004** | 921 | E3 × H1 | 13.8 | -1.1 | 67.2 | 13 avr. → 6 nov. (207 j) |
| Siegen | Dillenburg (314 m, 23 km) | **898** | 819 | E3 × H1 | 11.6 | -2.3 | 94.8 | 2 mai → 17 oct. (168 j) |
| Stuttgart | Stuttgart (Schnarrenberg) (314 m, 6 km) | **1288** | 1201 | E3 × H1 | 15 | -0.6 | 62.3 | 6 avr. → 5 nov. (213 j) |
| Trèves | Trier-Petrisberg (261 m, 1 km) | **1124** | 1027 | E3 × H1 | 13.8 | -0.4 | 63.7 | 12 avr. → 3 nov. (205 j) |
| Ulm | Merklingen (687 m, 21 km) | **787** | 699 | E4 × H1 | 11.4 | -3.8 | 116.9 | 1 mai → 18 oct. (170 j) |
| Wurtzbourg | Würzburg (268 m, 3 km) | **1205** | 1108 | E3 × H1 | 14.1 | -1.4 | 73.4 | 16 avr. → 31 oct. (198 j) |

### Ce que le DWD montre

1. **Berlin, Dresde, Stuttgart et Munich ne sont pas en zone 8.** Sur 1991-2020 leur mois le
   plus froid est à −0,6/−2 °C la nuit (H1, pas H2) et leur somme de chaleur reste en E3 sur la
   méthode mensuelle (Berlin 1 175, Stuttgart 1 201, Munich 1 105, Dresde 1 054) : E3 × H1 =
   **zone 5, variante continentale** — reclassées dans le CSV. L'Allemagne n'a **aucune** ville
   en zone 8 ; seuls Garmisch (−5,8 °C) atteint H2 et Kempten (−4,6) s'en approche, tous deux en
   zone 6. La zone 8 reste scandinave, balte, polonaise et canadienne.
2. **Le fossé rhénan est confirmé comme la seule zone 4 allemande**, et elle est plus large que
   prévu : Karlsruhe (Waghäusel) 1 355, Fribourg 1 348, Mannheim-Heidelberg 1 322, Francfort et
   Mayence 1 267 en GDD mensuel — cinq villes en E2, toutes sur le Rhin ou le Main. Le reste du
   pays est entre 700 (Ulm-Merklingen à 687 m) et 1 200.
3. **Le gel allemand est plus long et plus tardif que le français** à latitude égale : dernière
   gelée moyenne le 16 avril à Francfort, le 25 avril à Hambourg, le 29 avril à Nuremberg, le
   1er mai à Bayreuth et Ulm, le 2 mai à Siegen — contre le 24 février à Paris, le 6 mars à
   Bordeaux, le 7 avril à Rouen. Jours sans gel : 165-220 en Allemagne (Rostock 240, Sylt 248
   par la mer) contre 190-320 en France. C'est la mesure de « l'Allemagne, pays de la zone 5 ».
4. **La mer Baltique est le climat allemand le plus doux en gel et le plus pauvre en chaleur**
   (Rostock : 49 jours de gel, 240 sans gel, 1 002 GDD ; Kiel 884 GDD) — l'équivalent de la
   Bretagne, la lumière en moins.
5. **Même écart quotidien / mensuel qu'en France** (+7 à +12 % ici, le printemps allemand étant
   plus contrasté) : les seuils restent calibrés en mensuel.


## Pipelines de normales portés dans `tools/refs` (2026-09-22)

Les deux scripts historiques (`scripts/meteofrance-normals.mjs`, `scripts/dwd-normals.mjs` et leur
cœur `scripts/lib/climate-normals.mjs`) sont retirés ; leur comportement vit désormais, testé, dans
`tools/refs/src/climate/` : `normals.ts` (cœur pur, sans E/S), `sources/meteofrance.ts` et
`sources/dwd.ts` (lecture des fichiers, choix de la station), `normals-cli.ts` (`pnpm --filter
@capi/refs normals:fr|normals:de`, listes de villes dans `tools/refs/data/normals-cities-*.json`).
Les listes de villes sont reconstituées depuis les sorties du 2026-09-19 : FR = département +
nom exact de la station ; DE = nom exact de la station + coordonnées de la **ville** selon GeoNames
(`cities15000.txt`, CC BY 4.0 ; List (Sylt) dans `cities500.txt`).

Preuve d'équivalence, régénération complète des deux pays sur les caches locaux : **toutes les
valeurs numériques sont identiques** (DE : 3 829 valeurs sur 51 villes ; FR : 5 779 valeurs sur
76 villes). Deux écarts, expliqués et assumés :

1. **DE, `distanceKm`** : 14 villes bougent de ± 1-2 km (les coordonnées GeoNames diffèrent
   légèrement de celles saisies le 2026-09-19 ; List (Sylt) 0 → 2 km, la ville n'était pas
   distinguée de sa station). Aucune station ne change.
2. **FR, dates de gelées** : l'ancien script français tronquait le jour moyen de l'année
   (`Date.UTC` avec un jour fractionnaire) alors que le cœur partagé — déjà utilisé pour
   l'Allemagne — l'arrondit. 80 dates sur 152 avancent d'**exactement un jour** (Nice : première
   gelée 24 → 25 déc. ; Bordeaux : 6 → 7 mars et 25 → 26 nov.). `frostFreeDays`, calculé sur les
   moyennes non arrondies, ne bouge pas. Le CSV suit (`derniere_gelee_moyenne`,
   `premiere_gelee_moyenne` de 60 villes françaises) ; les tableaux des deux sections du
   2026-09-19 ci-dessus gardent les dates tronquées de l'époque. La clé `rrAprSep` du fichier
   français devient `rrWarmHalf` (même somme avril-septembre, nom valable dans les deux
   hémisphères), comme en Allemagne.

## Normales Met Office (Royaume-Uni) pour 22 des 58 villes britanniques (2026-09-22)

**Source.** Les « historic station data » du Met Office
([index](https://www.metoffice.gov.uk/research/climate/maps-and-data/historic-station-data),
fichiers `…/pub/data/weather/uk/climate/stationdata/<station>data.txt`) : **37 stations**, séries
**mensuelles** (moyenne des maxima `tmax`, des minima `tmin`, jours de gel sous abri `af`, pluie
`rain`, ensoleillement ignoré), sous **Open Government Licence v3.0** — réutilisation commerciale
permise avec la mention « Contains public sector information licensed under the Open Government
Licence v3.0 » (Met Office). Les 37 fichiers ont été ouverts (HTTP 200) et mis en cache dans `tmp-uk/`.
Pipeline : `tools/refs` (`pnpm --filter @capi/refs normals:uk`, `sources/metoffice.ts`,
cœur `normals-monthly.ts`, liste `data/normals-cities-uk.json`) →
[climate-normals-uk.json](climate-normals-uk.json) (`resolution: monthly`) → `refs/climate/uk.json`.

**Méthode.** Pour chaque ville, coordonnées GeoNames (`cities500.txt`, CC BY 4.0), station la plus
proche à **30 km au plus** (distance orthodromique) comptant **au moins 20 années complètes**
(12 mois avec `tmax` et `tmin`) dans 1991-2020 ; sinon la ville est marquée `missing` avec la raison,
on ne force pas. Moyennes mensuelles TN/TX sur tous les mois disponibles, TM = (TN + TX) / 2, GDD10
avril-octobre par la méthode du CSV (douze moyennes × jours du mois), jours de gel = somme des douze
moyennes mensuelles de `af`. Une valeur estimée (`*`) est gardée, un mois `---` est ignoré.

**Ce que la résolution mensuelle ne permet pas.** Pas de GDD sur moyennes quotidiennes
(`gddSummerDaily`, `gddYearDaily`), pas de dates moyennes de dernière et première gelée, pas de jours
sans gel (`null` dans le fichier ; colonnes `jours_sans_gel_mesures`, `derniere_gelee_moyenne`,
`premiere_gelee_moyenne`, `gdd_base10_ete_quotidien` du CSV vides pour le Royaume-Uni). Le +7 à
+12 % quotidien / mensuel observé en France et en Allemagne ne peut pas être vérifié ici ; les seuils
restent ceux du mensuel, donc directement comparables aux tableaux Wikipédia du 2026-09-19.

| Ville | Station (alt., distance, années complètes) | GDD mensuel | Cases | Tn mois chaud | Tx mois chaud | Tn mois froid | Gel (j/an) | Pluie (mm/an) | CSV avant (GDD / Tn chaud) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Armagh | Armagh (62 m, 1 km, 30 a) | 627 | E4 × H1 | 11.7 (juil.) | 19.7 | 2 | 34.6 | 825 | 625 / 11.8 |
| Bournemouth | Hurn (10 m, 7 km, 30 a) | 853 | E3 × H1 | 12.2 (juil.) | 22.3 | 1.6 | 56.2 | 878 | 855 / 12.1 |
| Cambridge | Cambridge NIAB (26 m, 5 km, 30 a) | 916 | E3 × H1 | 12.6 (août) | 22.9 | 1.8 | 39.7 | 563 | 932 / 12.6 |
| Cardiff | Cardiff Bute Park (9 m, 1 km, 30 a) | 913 | E3 × H1 | 13.1 (juil.) | 21.8 | 2.5 | 34 | 1201 | 922 / 13.1 |
| Carlisle | Newton Rigg (169 m, 27 km, 30 a) | 482 | E4 × H1 | 10.6 (juil.) | 19.5 | 0.7 | 59.2 | 981 | 628 / 11.9 |
| Dundee | Leuchars (10 m, 12 km, 30 a) | 501 | E4 × H1 | 10.9 (juil.) | 19.3 | 0.7 | 55.5 | 714 | 521 / 11 |
| Glasgow | Paisley (32 m, 11 km, 20 a — 1991-2010, site fermé en 2011) | 639 | E4 × H1 | 12.1 (juil.) | 19.7 | 1.5 | 35.3 | 1229 | 640 / 12.1 |
| Gloucester | Ross-On-Wye (67 m, 24 km, 30 a) | 879 | E3 × H1 | 12.6 (juil.) | 22.3 | 2.1 | 38.9 | 768 | 969 / 13.4 |
| Leeds | Bradford (134 m, 15 km, 30 a) | 662 | E4 × H1 | 12.2 (juil.) | 20.4 | 1.8 | 38 | 890 | 524 / 10.5 |
| Leicester | Sutton Bonington (48 m, 23 km, 30 a) | 803 | E3 × H1 | 12.1 (août) | 21.7 | 1.9 | 42.4 | 631 | 638 / 10.8 |
| Lerwick | Lerwick (82 m, 3 km, 30 a) | 192 | E4 × H1 | 10.5 (août) | 14.7 | 1.8 | 29 | 1254 | 191 / 10.5 |
| Lincoln | Waddington (68 m, 6 km, 30 a) | 804 | E3 × H1 | 12.7 (juil.) | 21.6 | 1.6 | 35.2 | 616 | 803 / 12.7 |
| Londres | Heathrow (25 m, 23 km, 30 a) | 1135 | E3 × H1 | 14.2 (juil.) | 23.9 | 2.6 | 27 | 616 | 1131 / 13.2 |
| Margate | Manston (49 m, 5 km, 28 a) | 967 | E3 × H1 | 14 (août) | 22.2 | 2.4 | 21.5 | 615 | 840 / 13.7 |
| Newcastle | Durham (102 m, 23 km, 30 a) | 588 | E4 × H1 | 11.3 (juil.) | 20.3 | 1.3 | 46.9 | 681 | 588 / 11.3 |
| Nottingham | Sutton Bonington (48 m, 15 km, 30 a) | 803 | E3 × H1 | 12.1 (août) | 21.7 | 1.9 | 42.4 | 631 | 772 / 12.4 |
| Oxford | Oxford (63 m, 1 km, 30 a) | 958 | E3 × H1 | 13.1 (juil.) | 23 | 2.3 | 33.9 | 681 | 956 / 13.1 |
| Penzance | Camborne (87 m, 19 km, 30 a) | 763 | E3 × H1 | 13.4 (août) | 19 | 4.6 | 7.4 | 1076 | 806 / 13.1 |
| Sheffield | Sheffield (131 m, 2 km, 30 a) | 789 | E3 × H1 | 12.8 (juil.) | 21.3 | 2.2 | 28.2 | 834 | 791 / 12.8 |
| Shrewsbury | Shawbury (72 m, 11 km, 30 a) | 685 | E4 × H1 | 11.5 (juil.) | 21.1 | 1.2 | 55.6 | 683 | 683 / 11.5 |
| Stornoway | Stornoway (15 m, 4 km, 30 a) | 340 | E4 × H1 | 11 (août) | 16.4 | 2.4 | 22.2 | 1236 | 343 / 11 |
| Wick | Wick Airport (36 m, 2 km, 28 a) | 292 | E4 × H1 | 10.4 (août) | 16.3 | 1.3 | 39.6 | 793 | 288 / 10.4 |

Les cases sont celles de `classify()` (`tools/refs/src/climate/classify.ts`) appliqué aux douze
moyennes mesurées ; les GDD recalculés sur les moyennes arrondies à 0,1 °C diffèrent de ≤ 3 de la
colonne (Leeds 665, Glasgow 640, Margate 969 dans le CSV).

**36 villes sans station OGL** (rayon de 30 km, 20 années complètes) : Plymouth (Chivenor 80 km),
Inverness (Nairn 27 km mais 19 années, fermée en 2014), Édimbourg (Leuchars 52 km), Manchester
(Ringway 14 km mais 13 années, fermée en 2004), Belfast (Armagh 54 km), Bristol (Cardiff 41 km),
Exeter (Chivenor 59 km), Birmingham (Sutton Bonington 59 km), Norwich (Lowestoft 33 km, 14 années),
Liverpool (Ringway 47 km), Coventry (Sutton Bonington 51 km), Reading (Heathrow 36 km), Hull
(Waddington 65 km), Aberdeen (Braemar 80 km), Southampton (station Southampton à 1 km mais 9 années,
fermée en 2000), Brighton (Eastbourne 31 km), York (Bradford 48 km), Swansea (Cardiff 54 km),
Stoke-on-Trent (Ringway 40 km), Middlesbrough (Durham 31 km), Blackpool (Ringway 72 km), Chester
(Ringway 45 km), Portsmouth (Southampton 25 km, 9 années), Ipswich (Lowestoft 61 km), Peterborough
(Cambridge 44 km), Milton Keynes (Oxford 47 km), Torquay (Chivenor 82 km), Îles Scilly (Camborne
78 km), Newport (Île de Wight) (Southampton 23 km, 9 années), Kirkwall (Wick 59 km), Fort William
(Dunstaffnage 45 km), Perth (Leuchars 35 km), Aberystwyth (Cwmystwyth 20 km mais 14 années, fermée
en 2011), Derry (Ballypatrick 76 km), Weymouth (Yeovilton 45 km), Salisbury (Hurn 32 km). Ces villes
gardent leurs valeurs Wikipédia (Met Office cité par la page, CC BY-SA) : l'inventaire OGL est trop
clairsemé pour faire mieux ; HadUK-Grid (compte CEDA) reste la voie pour les couvrir.

### Ce que le Met Office tranche

1. **Leeds reste en zone 9, mais à la limite E3/E4.** Bradford (134 m, 15 km) mesure 662 GDD
   mensuels et des nuits de juillet à 12,2 °C, contre 524 et 10,5 °C dans le tableau Wikipédia de
   l'aéroport de Leeds Bradford (≈ 210 m). La station « peut-être en hauteur » du 2026-09-18 l'était :
   +138 GDD à 75 m plus bas. Sous 700 GDD et sous 13 °C de nuit, le cas reste E4 — à 38 GDD du
   seuil, et le centre de Leeds (50 m) est sans doute au-dessus. CSV mis à jour sur Bradford
   (Tn/Tx/Tmoy du mois chaud, Tn du mois froid 1,8 au lieu de 0,2, gel 38 j/an, GDD 665) ; la zone
   n'est pas changée, la marge doit être affichée.
2. **Glasgow reste en zone 9, confirmé.** Paisley (11 km) donne exactement les 640 GDD et 12,1 °C
   de nuit de la page Wikipédia (même station) ; E4 × H1 sans discussion. Le site a fermé en
   mars 2011 : les 20 années complètes sont 1991-2010, et le mois froid ressort à 1,5 °C
   (2,1 sur la page Wikipédia, qui annonce 1991-2020). CSV mis à jour (Tn froid, gel
   35,3 j/an, Tx 19,7).
3. **Midlands : Nottingham confirmé E3, Shrewsbury confirmé E4, Leicester probablement E3,
   Birmingham et Coventry indécidables.** Sutton Bonington (48 m, 15 km de Nottingham, 23 km de
   Leicester) mesure 803 GDD : Nottingham (772 sur Wikipédia) reste en zone 5 à + 31 GDD, écart sous
   le seuil de mise à jour ; Leicester (638 sur Newtown Linford, en zone 9) serait E3 sur la même
   station, mais à 23 km on ne tranche pas dans le CSV — la ville reste en 9 avec la remarque
   « limite ». Shawbury (11 km) redonne les 683 GDD de Shrewsbury : E4, zone 9, à 17 GDD du seuil.
   Birmingham (Sutton Bonington 59 km) et Coventry (51 km) n'ont aucune station OGL utilisable.
4. **Le reste confirme Wikipédia à ≤ 20 GDD et ≤ 0,3 °C** pour les stations à moins de 15 km
   (Cardiff, Sheffield, Oxford, Cambridge, Lincoln, Bournemouth, Lerwick, Stornoway, Wick, Armagh,
   Dundee) : les tableaux Wikipédia citaient déjà ces stations Met Office. Deux exceptions à plus de
   15 km, non reportées : Gloucester (Ross-on-Wye 879 contre 969 « Gloucester/Cheltenham ») et
   Carlisle (Newton Rigg, 169 m, 482 contre 628) — des stations différentes, pas une correction.
5. **Margate** est la seule autre ville mise à jour : Manston (5 km) mesure 967 GDD et 18,1 °C de
   moyenne en août contre 840 et 17,5 sur la page — même zone 5, mais le Kent est plus chaud que la
   page ne le disait.

**Cellules du CSV modifiées** (règle : station ≤ 15 km et zone changée ou écart > 0,5 °C /
> 50 GDD ; colonnes `tn_mois_chaud_C`, `tx_mois_chaud_C`, `tmoy_mois_chaud_C`,
`tmin_moyen_mois_froid_C`, `jours_de_gel_par_an`, `gdd_base10_ete_12moyennes`, `source`,
`station_normales`, `licence` ; zone, cases et modificateurs inchangés pour les trois) : Leeds
(9 cellules), Glasgow (6), Margate (9). `mois_le_plus_froid` n'a pas été touché (Leeds : janvier
mesuré, février sur la page ; Glasgow : décembre mesuré, janvier sur la page). Aucune zone ne change.


## Normales ECCC (Canada) pour 33 des 35 villes canadiennes (2026-09-22)

**Source.** Les données climatiques quotidiennes d'Environnement et Changement climatique Canada
(climate.weather.gc.ca, `bulk_data_e.html?format=csv&stationID=…&Year=…&timeframe=2`, un CSV par
station et par année : Max Temp, Min Temp, Mean Temp, Total Precip ; vide = manquant, drapeau `M` =
manquant, `E` = estimé, gardé) et l'inventaire des stations (`Station Inventory EN.csv`, 8 637
stations, colonnes DLY First/Last Year), sous **Licence du gouvernement ouvert – Canada** —
réutilisation commerciale permise avec la mention « Contains information licensed under the Open
Government Licence – Canada » (Environnement et Changement climatique Canada). 1 367 fichiers
(Station ID × année) téléchargés séquentiellement, tous HTTP 200 et CSV valides (aucun échec après
reprise), cache `tmp-eccc/<Climate ID>/`. Pipeline : `tools/refs` (`pnpm --filter @capi/refs
normals:ca`, `sources/eccc.ts`, cœur `normals.ts` — le même que la France et l'Allemagne, liste
`data/normals-cities-ca.json`) → [climate-normals-ca.json](climate-normals-ca.json)
(`resolution: daily`) → `refs/climate/ca.json`.

**Regroupement par site.** Une station physique change de Station ID quand son instrumentation
change ; l'inventaire 2026-08-31 ne contient aucun Climate ID à deux Station ID, mais les aéroports
passés en AWOS vers 2011-2013 ont reçu un **nouveau Climate ID au même endroit** (Toronto Pearson :
6158733 jusqu'en 2013, 6158731 ensuite ; Montréal-Trudeau 7025250 → 7025251 ; Calgary 3031093 →
3031092…). Le pipeline regroupe par Climate ID puis fusionne les successeurs (≤ 1,5 km, périodes
quotidiennes contiguës à ± 1 an — `mergeSuccessors()`) ; les journées des Station ID sont fusionnées
par date (doublon → la ligne la plus complète). L'`id` du JSON joint les Climate ID par « + ».

**Méthode.** Coordonnées GeoNames de la ville (`cities15000.txt`, Iqaluit dans `cities500.txt`,
CC BY 4.0 ; altitude = colonne `dem`), sites à **30 km au plus** classés par distance pénalisée de
l'écart d'altitude (1 km par 10 m, comme le DWD), couverture DLY ≥ 20 années selon l'inventaire,
puis **complétude vérifiée sur les données** : le premier site dans l'ordre qui atteint **20 années
complètes** (≥ 330 jours de TN et de TM) est retenu, les sites écartés sont consignés dans `note`.
**Règle aéroport** (revue du 2026-09-22) : quand une station urbaine et une station d'aéroport à
≤ 15 km ont toutes deux ≥ 20 années complètes et diffèrent de plus de 100 GDD mensuels, on retient
**l'aéroport** — valeur conservatrice pour un jardin ou un balcon hors du centre, cohérente avec les
1 100 autres villes du CSV (boîtes Wikipédia = surtout aéroports) — et la remarque note l'îlot de
chaleur urbain avec les valeurs du centre. Appliquée à Winnipeg (The Forks 1 138 contre Winnipeg A CS
899) et Hamilton (RBG 1 297 contre Hamilton A 1 193) ; non applicable ailleurs : Montréal (McTavish
1 346 contre Trudeau 1 266 à 13 km : 80 GDD), Ottawa (CDA 1 244 contre l'aéroport 1 190 : 54),
Québec (Lauzon 886 contre Jean Lesage 918 : 32), Toronto (Pearson à 19 km).
Mêmes grandeurs que Météo-France et le DWD : moyennes mensuelles TN/TX/TM/RR sur toutes les journées,
GDD10 avril-octobre sur moyennes quotidiennes et sur les douze moyennes (méthode du CSV), jours de
gel, dates moyennes de dernière et première gelée (TN ≤ 0 °C), jours sans gel, sur les seules
années complètes.

| Ville | Site ECCC (Climate ID, alt., distance, années complètes) | GDD quotidien | GDD mensuel | Cases | Tn mois chaud | Tn mois froid | Gel (j/an) | Dernière → première gelée (sans gel) | CSV avant (GDD / Tn chaud) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Calgary | CALGARY INT'L A (3031093+3031092, 1084.1 m, 8 km, 28 a) | **675** | 561 | E4 × H2 | 10.2 (juil.) | -12.9 | 190.6 | 20 mai → 20 sept. (123 j) | 562 / 10.2 |
| Charlottetown | CHARLOTTETOWN A (8300300+8300301, 48.8 m, 6 km, 30 a) | **905** | 824 | E3 × H2 | 14.4 (juil.) | -11.5 | 157.8 | 20 mai → 17 oct. (150 j) | 785 / 14.1 |
| Edmonton | EDMONTON BLATCHFORD (3012209, 671 m, 4 km, 24 a) | **837** | 740 | E3 × H2 | 12.7 (juil.) | -14.3 | 178.2 | 6 mai → 28 sept. (145 j) | 743 / 12.6 |
| Halifax | SHEARWATER A (8205090+8205092, 44 m, 6 km, 28 a) | **928** | 856 | E3 × H2 | 14.7 (août) | -8.3 | 130.5 | 30 avr. → 30 oct. (184 j) | 886 / 14.2 |
| Hamilton (Ontario) | HAMILTON A (6153194+6153193, 237.7 m, 11 km, 30 a) | **1281** | 1193 | E3 × H2 | 15.3 (juil.) | -9.3 | 137.4 | 3 mai → 15 oct. (165 j) | 1185 / 15.2 |
| Iqaluit | IQALUIT A (2402590+2402591, 33.5 m, 2 km, 23 a) | **30** | 0 | E4 × H2 | 4.4 (juil.) | -30.9 | 256.4 | 17 juin → 4 sept. (79 j) | 0 / 4.2 |
| Kamloops | KAMLOOPS A (1163780+1163781, 345.3 m, 9 km, 29 a) | **1374** | 1306 | E2 × H2 | 14.4 (juil.) | -5.6 | 115.9 | 24 avr. → 11 oct. (171 j) | 1306 / 14.5 |
| Kelowna | KELOWNA A (1123970+1123965+1123939, 429.5 m, 11 km, 21 a) | **1050** | 1033 | E3 × H2 | 11.4 (juil.) | -6 | 148.5 | 13 mai → 30 sept. (140 j) | 997 / 11.3 |
| Kitchener | ROSEVILLE (6147188, 328 m, 9 km, 25 a) | **1198** | 1153 | E3 × H2 | 14.8 (juil.) | -9.8 | 145.6 | 10 mai → 9 oct. (152 j) | 1069 / 13.7 |
| Leamington | KINGSVILLE MOE (6134190, 200 m, 6 km, 20 a) | **1554** | 1544 | E2 × H2 | 18.7 (juil.) | -6.6 | 111.7 | 23 avr. → 27 oct. (187 j) | 1443 / 18 |
| Lethbridge | LETHBRIDGE CDA (3033890, 910 m, 3 km, 22 a) | **930** | 849 | E3 × H2 | 11.6 (juil.) | -11.3 | 161.4 | 13 mai → 25 sept. (135 j) | 788 / 10.5 |
| Moncton | MONCTON A (8103200+8103201, 70.7 m, 9 km, 30 a) | **937** | 847 | E3 × H2 | 13.3 (juil.) | -13.3 | 169.3 | 20 mai → 3 oct. (136 j) | 910 / 13.7 |
| Montréal | MCTAVISH (7025280+7024745, 72.8 m, 1 km, 22 a) | **1419** | 1346 | E2 × H2 | 17.7 (juil.) | -11.7 | 130.2 | 21 avr. → 28 oct. (190 j) | 1306 / 16.7 |
| Ottawa | OTTAWA CDA (6105976, 79.2 m, 4 km, 29 a) | **1315** | 1244 | E3 × H2 | 16 (juil.) | -13.6 | 147.4 | 30 avr. → 9 oct. (162 j) | 1192 / 15.4 |
| Prince George | PRINCE GEORGE STP (1096468, 579 m, 4 km, 26 a) | **671** | 637 | E4 × H2 | 10.4 (juil.) | -10.4 | 170.2 | 15 mai → 22 sept. (130 j) | 473 / 9.1 |
| Québec | LAUZON (7024254, 69 m, 9 km, 20 a) | **935** | 886 | E3 × H2 | 13.7 (juil.) | -16.7 | 179.5 | 18 mai → 27 sept. (132 j) | 850 / 13.5 |
| Regina | REGINA RCS (4016699, 577.3 m, 4 km, 20 a) | **889** | 790 | E3 × H2 | 11.7 (juil.) | -19.2 | 203.5 | 24 mai → 17 sept. (116 j) | 792 / 11.6 |
| Rimouski | RIMOUSKI (7056480, 35.7 m, 0 km, 21 a) | **836** | 792 | E3 × H2 | 13.7 (juil.) | -14.6 | 164.1 | 9 mai → 16 oct. (159 j) | 788 / 13.7 |
| Saguenay | JONQUIERE (7063370, 135.62 m, 6 km, 23 a) | **828** | 773 | E3 × H2 | 13.1 (juil.) | -19.4 | 176.3 | 21 mai → 2 oct. (134 j) | 770 / 12.9 |
| Saint John (NB) | SAINT JOHN A (8104900+8104901, 108.8 m, 14 km, 30 a) | **731** | 669 | E4 × H2 | 11.6 (juil.) | -13.2 | 170.2 | 23 mai → 26 sept. (126 j) | 662 / 11.6 |
| Saskatoon | SASKATOON DIEFENBAKER INT'L A (4057120, 504.1 m, 5 km, 21 a) | **820** | 713 | E3 × H2 | 11.3 (juil.) | -21.2 | 202.1 | 21 mai → 15 sept. (118 j) | 862 / 12.6 |
| Sherbrooke | LENNOXVILLE (7024280, 181 m, 7 km, 28 a) | **1034** | 983 | E3 × H2 | 13.7 (juil.) | -14.9 | 164.9 | 14 mai → 1 oct. (139 j) | 758 / 11.7 |
| St. John's | ST JOHN'S A (8403506+8403505, 140.5 m, 7 km, 28 a) | **575** | 494 | E4 × H2 | 12.1 (août) | -8.2 | 166.2 | 29 mai → 19 oct. (143 j) | 496 / 11.2 |
| Sudbury | SUDBURY A (6068150+6068153, 348.39 m, 21 km, 28 a) | **969** | 881 | E3 × H2 | 13.3 (juil.) | -17.4 | 177 | 16 mai → 2 oct. (139 j) | 877 / 13.4 |
| Thunder Bay | THUNDER BAY AWOS (6048264+6048260, 199.3 m, 5 km, 21 a) | **748** | 689 | E4 × H2 | 11.2 (juil.) | -19.4 | 201.3 | 29 mai → 17 sept. (111 j) | 684 / 11 |
| Toronto | TORONTO NORTH YORK (615S001, 187 m, 10 km, 25 a) | **1410** | 1321 | E2 × H2 | 16.1 (juil.) | -8.6 | 138.4 | 5 mai → 13 oct. (161 j) | 1464 / 18.1 |
| Trois-Rivières | TROIS-RIVIERES (7018562, 6 m, 2 km, 24 a) | **1171** | 1124 | E3 × H2 | 16.7 (juil.) | -14.4 | 144.2 | 25 avr. → 24 oct. (182 j) | 1133 / 16.7 |
| Vancouver | VANCOUVER HARBOUR CS (1108446, 2.5 m, 6 km, 28 a) | **1122** | 1096 | E3 × H1 | 14.9 (juil.) | 3.1 | 16 | 20 févr. → 24 nov. (277 j) | 941 / 13.9 |
| Victoria (BC) | VICTORIA GONZALES CS (1018611, 61.04 m, 4 km, 24 a) | **822** | 796 | E3 × H1 | 12.1 (août) | 3.5 | 10.9 | 16 févr. → 2 déc. (289 j) | 796 / 11.9 |
| Whitehorse | WHITEHORSE A (2101300+2101303, 706.2 m, 1 km, 26 a) | **364** | 318 | E4 × H2 | 8.7 (juil.) | -19.1 | 213.3 | 1 juin → 1 sept. (93 j) | 313 / 8.5 |
| Windsor (ON) | WINDSOR A (6139525+6139527+6139530, 189.6 m, 5 km, 29 a) | **1644** | 1562 | E2 × H2 | 17.9 (juil.) | -7.1 | 115.5 | 17 avr. → 31 oct. (197 j) | 1565 / 18 |
| Winnipeg | WINNIPEG A CS (5023224+502S001, 238.7 m, 8 km, 24 a) | **1000** | 899 | E3 × H2 | 13.1 (juil.) | -21.4 | 191.5 | 24 mai → 24 sept. (123 j) | 910 / 13.2 |
| Yellowknife | YELLOWKNIFE A (2204100+2204101, 205.7 m, 4 km, 28 a) | **536** | 475 | E4 × H2 | 12.7 (juil.) | -29.1 | 221.7 | 24 mai → 21 sept. (120 j) | 474 / 12.6 |

Les cases sont celles de `classify()` sur les douze moyennes mesurées (GDD recalculés sur les
moyennes arrondies à 0,1 °C, ≤ 3 d'écart avec la colonne). Sites écartés parce qu'incomplets sur
les données (moins de 20 années complètes malgré l'inventaire) : Toronto (station Toronto 6158350,
4 km, 12 années), Whitehorse Riverdale (13), Vancouver Hillcrest (0), Calgary Int'l CS (19),
Saskatoon Water TP (16) et SRC (10), Beauport (9, Québec), Kelowna Quails Gate (8), Moncton
8103100 (18), Iqaluit UA (9).

**2 villes sans site** : London (ON) — London Int'l Airport (8,5 km) n'a que 11 années complètes
1991-2020, Dorchester 0, St Thomas 16 ; Fredericton — Fredericton A (13 km) 19 années (1991-2012,
une année trouée), Fredericton CDA CS 18, Aquatic Centre 11, Mactaquac 14. Elles gardent leurs
valeurs Wikipédia (`missing` avec la raison dans le JSON) ; Fredericton A donne à titre indicatif
910 GDD mensuels / 974 quotidiens, Tn juillet 13,3 °C, E3 × H2 (zone 8 confirmée, non reporté).

### Ce que l'ECCC tranche

1. **Le Québec régional reste en zone 8, confirmé sur mesures quotidiennes.** Sherbrooke (Lennoxville,
   7 km : 983 GDD mensuels, 1 034 quotidiens, Tn juillet 13,7 °C — la page Wikipédia donnait 758 sur
   des normales 1981-2010 de l'aéroport), Québec (Lauzon, 9 km : 886 ; Jean Lesage à 13 km donne
   917 sur 25 années, même verdict), Saguenay (Jonquière 773), Rimouski (792), tous E3 × H2 avec
   130-160 jours sans gel (dernière gelée 9-21 mai). Trois-Rivières (1 124 mensuel, 1 171 quotidien,
   Tn juillet 16,7 °C) est le plus chaud et reste E3 à 126 GDD du seuil : « limite E2/E3 »
   maintenu. Montréal (McTavish, centre-ville, 1 346 / 1 419, dernière gelée le 21 avril, 190 jours
   sans gel) est E2 × H2 = zone 7 « chaud mais court » ; le CSV portait encore l'ancien libellé
   « Nordique continental », harmonisé.
2. **Les Prairies restent en zone 8, Calgary en 9 ; Saskatoon est à la limite.** Regina RCS (790,
   Tn juillet 11,7 °C, 116 jours sans gel, 24 mai → 17 sept.), Edmonton Blatchford (740, 145 j),
   Lethbridge CDA (849), Winnipeg (voir 3) sont E3 × H2 ; Calgary Int'l (561 à 1 084 m, 123 j) est
   E4 × H2 = zone 9 comme avant. Saskatoon Diefenbaker (713 mensuel, 820 quotidien, 1991-2012 —
   la station a fermé en 2012) est E3 à **13 GDD** du seuil E4 : la page Wikipédia (SRC, 862) le
   surestimait ; zone 8 gardée, marge à afficher.
3. **Winnipeg : la station la plus proche est un cas d'îlot urbain.** The Forks (1,4 km, centre-ville
   au confluent, 1999-2020, 21 années complètes) mesure 1 138 GDD mensuels, Tn juillet 16,5 °C et Tn
   janvier −17,9 °C ; l'aéroport (Winnipeg A CS, 8,4 km, 24 années) donne 899, 13,1 °C et −21,4 °C —
   les valeurs de la page Wikipédia (910 / 13,2). Même case E3 × H2 et même zone 8 ; par la règle
   aéroport le CSV et le JSON portent **Winnipeg A CS** (première version du jour : The Forks), la
   remarque garde les 240 GDD d'écart entre le centre et la banlieue.
4. **Ottawa reste en zone 7, à la limite ; Hamilton reste en 8 par la règle aéroport.** Ottawa CDA
   (4 km : 1 244 mensuel, 1 315 quotidien) est E3 à 6 GDD du seuil, l'aéroport (10 km : 1 189 /
   1 264) à 60 : la case mesurée E3 × H2 est celle du CSV, la zone 7 décidée le 2026-09-18 (« limite
   E3/E2 ») est gardée — la règle appliquée ici est de ne changer la zone que si les cases mesurées
   changent. Hamilton RBG (7 km, 102 m, au bord du lac, 20 années complètes : 1 297 mensuel, 1 372
   quotidien) est E2 × H2 à 47 GDD du seuil ; Hamilton A (11 km, 238 m, 30 années complètes : 1 193 /
   1 281, Tn juillet 15,3 °C, 165 jours sans gel) est E3 × H2 : l'aéroport est retenu (écart de
   104 GDD), zone 8 avec la remarque « limite E2/E3 » et les valeurs du lac (première version du
   jour : RBG, zone 7).
5. **Toronto : North York (10 km, 187 m) donne 1 321 GDD et 16,1 °C de nuit**, contre 1 464 et
   18,1 °C sur la page (Pearson, 19 km, hors rayon de mise à jour ; la station du centre-ville
   6158350 n'a que 12 années complètes). E2 × H2 = zone 7 des deux côtés ; le CSV passe sur North
   York avec l'ancien libellé harmonisé.
6. **Côte ouest confirmée** : Vancouver Harbour (1 096 GDD, 277 jours sans gel, 16 jours de gel par
   an, dernière gelée le 20 février) et Victoria Gonzales (796, 289 j, 11 jours de gel) sont E3 × H1 =
   zone 5 ; Kamloops (1 306, E2 × H2) reste 7 ; Kelowna A (1 033, Tn 11,4 °C, 345 mm) est E3 × H2 —
   la règle donnerait 8 à 430 m, le placement délibéré en 6 « plateaux secs à nuits fraîches »
   est gardé (zone et remarque non touchées, écarts sous les seuils). Prince George STP (637 contre
   473 sur la page — station en ville à 579 m contre l'aéroport à 691 m) reste E4, à 63 GDD du seuil.
7. **Edmonton** : cases inchangées (E3 × H2, 746 GDD) ; à 610-670 m la règle « altitude ≥ 600 m »
   donnerait la zone 6, la zone 8 est gardée (cases identiques) — l'altitude des villes de plaine
   canadiennes est une question de règle, pas de mesure, à trancher dans climate-zones.md.
8. **Écart quotidien / mensuel** : +3 à +20 % (Calgary 675 contre 561, Saskatoon 820 contre 713,
   St. John's 575 contre 494 : printemps et automne courts et contrastés), plus qu'en Europe ; les
   seuils restent calibrés en mensuel.

**Cellules du CSV modifiées** (règle : site ≤ 15 km et zone changée ou écart > 0,5 °C sur Tn/Tx/Tmoy
du mois chaud ou Tn du mois froid, ou > 50 GDD ; colonnes du brief seulement, `zone_capi_remarque`
reçoit une phrase ajoutée) : 21 villes, 357 cellules — Montréal, Toronto, Winnipeg, Whitehorse,
Vancouver, Calgary, Regina, Saskatoon, Ottawa, Québec, Halifax, St. John's, Leamington, Sherbrooke,
Saguenay, Moncton, Kitchener, Prince George, Lethbridge, Charlottetown, Hamilton ; puis, en revue,
Winnipeg et Hamilton réécrites sur l'aéroport (règle aéroport, 32 cellules, Hamilton 7 → 8).
Zones changées au bilan : Montréal, Toronto (« Nordique continental » → 7), Winnipeg (→ 8),
Whitehorse (« Subarctique » → 9) : libellés anciens harmonisés, zones de climate-zones.md inchangées ;
aucune zone ne change sur mesure.
Non modifiées (écarts sous les seuils) : Victoria, Yellowknife, Thunder Bay, Kelowna, Trois-Rivières,
Rimouski, Iqaluit, Windsor, Kamloops, Saint John, Edmonton ; Sudbury (21 km) hors rayon.

**Revue aéroport-d'abord (2026-09-22, après le pilote GHCN-Daily).** La règle des 100 GDD est remplacée :
si un site d'aéroport à ≤ 15 km a ≥ 20 années complètes, il est la référence quelle que soit la station
la plus proche et quel que soit l'écart (nom ECCC en « A », « INT'L A », « INTL », « AWOS », ou site installé sur
l'aéroport : Edmonton Blatchford = City Centre Airport, Regina RCS sur Regina Int'l). Vérification sur
les 33 sites (`tmp/ca-airport-check.mts`, 4 sites d'aéroport téléchargés en plus) : **sept villes
changent de site**, six sur les valeurs de leur page Wikipédia — Montréal → Trudeau Intl A
(13 km, 29 années : 1 266 GDD, Tn juillet 16,7 °C, Tn janvier −13,4 °C, 28 avr. → 18 oct., 173 j ;
McTavish 1 346), Vancouver → Vancouver Int'l A (7 km, 30 années : 951, 14,0, 1,2, 235 j sans gel ;
Harbour CS 1 096), Ottawa → Macdonald-Cartier Int'l A (10 km, 29 années : 1 190, 15,4, −14,5 ; CDA
1 244), Québec → Jean Lesage Intl (701S001, station de l'aéroport sans « A » dans son nom, 13 km,
25 années : 917, 13,9, −16,3, 150 j sans gel ; Lauzon 886 — la page disait 850), Saguenay → Bagotville A (11 km, 29 années : 769, 12,9, −20,4 ; Jonquière 773), Kitchener →
Waterloo Wellington A (11 km, 30 années : 1 069, 13,7, −10,3 ; Roseville 1 153), Prince George →
Prince George A (6 km, 691 m, 26 années : 468, 9,1, −11,7 ; STP 637). Aucune zone ne change (Ottawa
reste 7 sur cases inchangées E3 × H2, à 60 GDD du seuil ; Montréal 7, Vancouver 5, Québec, Saguenay et
Kitchener 8, Prince George 9). Pas de changement : Toronto Island A n'a que 19 années, St-Hubert 13,
Québec Intl A 7 (7016294+7016293), Lethbridge A 16, Namao 18 ; Winnipeg et Hamilton restent sur leur
aéroport. CSV : sept lignes réécrites sur l'aéroport (97 cellules, remarque avec les valeurs du site
urbain), `climate-normals-ca.json` et `ca.json` régénérés.

## Filet mondial GHCN-Daily — pilote États-Unis : 102 villes sur 102 (2026-09-22)

**Source.** GHCN-Daily (Global Historical Climatology Network – Daily, NOAA NCEI,
www.ncei.noaa.gov/pub/data/ghcn/daily/) : `ghcnd-stations.txt` (132 503 stations, largeur fixe,
readme § IV), `ghcnd-inventory.txt` (782 644 lignes station × élément, première et dernière année,
readme § VII) et un CSV compressé par station (`by_station/<ID>.csv.gz`, une ligne par élément et
par jour : ID, date, élément, valeur en dixièmes, drapeaux M/Q/S, heure d'observation —
`readme-by_station.txt`, éléments et drapeaux au § III du readme). Données de la NOAA, œuvre du
gouvernement des États-Unis distribuée sans restriction d'usage (le readme, version 3.34, ne pose
aucune condition ; il demande de citer Menne et al. 2012, doi:10.1175/JTECH-D-11-00103.1, et la
version du jeu, doi:10.7289/V5D21VHZ) — mention « NOAA NCEI, GHCN-Daily ». C'est le **filet
mondial** : toute ville du CSV sans source nationale (fr/de/uk/ca), un pays à la fois, avec une
station à 30 km au plus et 20 années complètes ; ERA5-Land ne servira qu'aux villes sans station.
Pipeline : `tools/refs` (`pnpm --filter @capi/refs normals:ghcn -- --country US`, `sources/ghcn.ts`,
`sources/geonames.ts`, `normals-ghcn.ts`, cœur `normals.ts` — le même que la France, l'Allemagne
et le Canada, liste `data/normals-cities-ghcn.json` par pays) →
[climate-normals-ghcn.json](climate-normals-ghcn.json) (`resolution: daily`, `country` sur chaque
ville) → `refs/climate/ghcn.json`. 164 fichiers téléchargés séquentiellement (153 pour la
sélection, 11 de contexte ; 201 Mo, cache `tmp-ghcn/`), tous valides, **0 échec**.

**Lecture des données.** TN = TMIN, TX = TMAX, RR = PRCP ; **TM = (TMIN + TMAX) / 2**, TAVG n'est
pas utilisé en voie quotidienne (la voie synoptique du 2026-09-22, plus bas, s'en sert) : aux États-Unis il ne couvre que quelques années par station (Chicago O'Hare :
1998-2005), c'est une moyenne horaire à 2400 UTC (source « S ») et les normales NOAA comme ce
CSV définissent la moyenne par (max + min) / 2. Une valeur dont `Q_FLAG` n'est pas vide (échec
d'un contrôle qualité) ou égale à -9999 est manquante ; la trace de pluie (`T`) vaut 0.

**Méthode.** Coordonnées GeoNames de la ville (`cities15000.txt`, CC BY 4.0 ; nom du CSV, nom
alternatif pour les noms français — « Philadelphie » —, code d'État entre parenthèses ou latitude
du CSV pour les homonymes, la plus peuplée sinon ; altitude = `dem`), stations à **30 km au
plus** dont TMIN et TMAX couvrent ensemble ≥ 20 années 1991-2020 selon l'inventaire, classées par
distance pénalisée de l'écart d'altitude (1 km par 10 m), quatre au plus, plus la meilleure station
d'aéroport à ≤ 15 km si aucune n'y figure ; puis **complétude vérifiée sur les données** : la
première dans l'ordre avec **20 années complètes** (≥ 330 jours de TN et de TM) est retenue, les
stations écartées sont consignées dans `note`. **Règle aéroport-d'abord** (revue du 2026-09-22, remplace
la règle des 100 GDD du pilote) : si une station d'aéroport à ≤ 15 km a ≥ 20 années complètes, elle est
la référence, quelle que soit la station la plus proche et quel que soit l'écart — cohérence avec les
boîtes Wikipédia des 1 000 autres villes du CSV (surtout des aéroports), valeur conservatrice pour un
jardin hors du centre ; sinon la station complète la plus proche (pénalité d'altitude inchangée, qui ne
fait jamais passer une station coopérative devant un tel aéroport). L'aéroport est reconnu (1) à son nom
(AP, INTL — ou INT tronqué —, FLD, AIRFIELD, RGNL, MUNI, AFB, NAS, ASOS…), (2) au préfixe d'identifiant
`USW` (stations de première classe : « BUFFALO », « DULUTH », « DENVER-STAPLETON »), (3) hors des
États-Unis à un identifiant OMM non vide ; les aéroports nommés passent avant les première classe au
nom nu, qui peuvent être des postes de centre-ville (Central Park, Camp Mabry, Maryland Science Center,
Sacramento 5 ESE), et chaque rang par distance pénalisée. Un cas à la main : Oklahoma City (Will Rogers
World, nom tronqué sans « AP », retenu devant Wiley Post AP). 34 villes ont ainsi leur aéroport devant
une station plus proche ; la note nomme celle-ci. Écarts notables entre le centre et l'aéroport (valeurs
du centre dans la remarque du CSV) : Baltimore (Science Center 2 507 GDD contre BWI 2 100), Santa Barbara
(ville 1 837 contre Muni AP 1 568), Sacramento (5 ESE 2 558 contre AP 2 303), Austin (Camp Mabry 3 468
contre Bergstrom 3 312), Philadelphie (Franklin Inst. 2 344 contre Intl AP 2 186), Minneapolis (Lower St
Anthony Falls 1 561 contre Crystal AP 1 426), Denver (Wheat Ridge 1 345 contre Stapleton 1 480 ; Water
Dept, 2,3 km, 19 années, 1 680), Rock Hill (Winthrop 2 672 contre York Co AP 2 558), Pittsburgh
(McKeesport 1 603 contre Allegheny Co AP 1 727), et dans l'autre sens New York (Central Park 2 020
contre LaGuardia 2 137), Albuquerque (Valley 2 084 contre Intl AP 2 297), Indianapolis (SE Side 1 718
contre Eagle Creek 1 911) ; faibles : Duluth (Superior 860 contre 864), Cincinnati (Cheviot 1 966 contre
Lunken 1 969), Madison (47), Portland (OR) (44), Billings (45), Rapid City (57), Grand Junction (89),
Baton Rouge (68), Nouvelle-Orléans (67), Miami (96), Honolulu (91).
Mêmes grandeurs que Météo-France, le DWD et l'ECCC. **Règle d'égalité** (revue des lots mondiaux,
2026-09-22) : la case E se lit sur le GDD recalculé à partir des douze moyennes arrondies du CSV
(`classify()`), mais quand ce GDD et le `gddSummerMonthly` du pipeline (moyennes non arrondies) tombent de
part et d'autre d'un seuil (700, 1 250, 1 800, 2 000), **la valeur du pipeline tranche** ; contrôlé sur les
323 villes GHCN : un seul cas, Örebro (696 arrondi, 700 pipeline → E3, zone 8) ; les autres villes à
≤ 5 GDD d'un seuil (Seattle 1 247, Launceston 1 249 / 1 246, Belgrade 1 996 / 1 995, Helsinki 709 / 704,
San Francisco 1 251 / 1 258) ne changent pas de case.

| Ville | Station GHCN (ID, alt., distance, années complètes) | GDD quotidien | GDD mensuel | Cases | Tn mois chaud | Tn mois froid | Gel (j/an) | Dernière → première gelée (sans gel) | CSV avant (GDD / Tn chaud) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Albany | ALBANY INTL AP (USW00014735, 85.3 m, 11 km, 30 a) | **1532** | 1436 | E2 × H2 | 16.9 (juil.) | -8.9 | 135.9 | 1 mai → 12 oct. (164 j) | 1488 / 16.9 |
| Albuquerque | ALBUQUERQUE INTL AP (USW00023050, 1618.5 m, 6 km, 30 a) | **2321** | 2297 | E1 × H1 | 19.3 (juil.) | -3.1 | 93 | 9 avr. → 4 nov. (209 j) | 2271 / 19.2 |
| Amarillo | AMARILLO (USW00023047, 1128.7 m, 11 km, 30 a) | **2318** | 2276 | E1 × H1 | 18.8 (juil.) | -4.3 | 108 | 16 avr. → 23 oct. (189 j) | 2350 / 19.1 |
| Atlanta | ATLANTA HARTSFIELD-JACKSON INT (USW00013874, 308.2 m, 14 km, 30 a) | **2743** | 2738 | E1 × H1 | 22 (juil.) | 1.9 | 35.7 | 16 mars → 17 nov. (247 j) | 2772 / 22.1 |
| Austin | AUSTIN BERGSTROM INTL AP (USW00013904, 146.6 m, 11 km, 23 a) | **3315** | 3312 | E1 × H1 | 22.6 (juil.) | 3.1 | 35.7 | 18 mars → 15 nov. (242 j) | 3469 / 23.9 |
| Bakersfield | BAKERSFIELD AP (USW00023155, 149.4 m, 8 km, 30 a) | **2980** | 2980 | E1 × H1 | 21.5 (juil.) | 3.9 | 9.9 | 1 févr. → 9 déc. (311 j) | 3013 / 21.8 |
| Baltimore | BALTIMORE-WASHINGTON INTL AP (USW00093721, 42.1 m, 14 km, 30 a) | **2133** | 2100 | E1 × H1 | 20 (juil.) | -3.5 | 93.4 | 9 avr. → 30 oct. (205 j) | 2109 / 19.8 |
| Bangor | BANGOR INTL AP (USW00014606, 44.8 m, 4 km, 30 a) | **1171** | 1106 | E3 × H2 | 14.6 (juil.) | -13 | 160.6 | 10 mai → 5 oct. (148 j) | 1118 / 14.8 |
| Baton Rouge | BATON ROUGE METRO AP (USW00013970, 20.4 m, 11 km, 30 a) | **3201** | 3200 | E1 × H0 | 23.2 (juil.) | 5.3 | 18.4 | 20 févr. → 26 nov. (279 j) | 3203 / 23.2 |
| Bend | BEND (USC00350694, 1115.6 m, 2 km, 27 a) | **906** | 815 | E3 × H1 | 9.2 (juil.) | -4.8 | 164.2 | 11 juin → 19 sept. (100 j) | 845 / 9.2 |
| Billings | BILLINGS INTL AP (USW00024033, 1094.2 m, 4 km, 30 a) | **1420** | 1302 | E2 × H2 | 15.2 (juil.) | -7.8 | 141.7 | 5 mai → 7 oct. (155 j) | 1297 / 15.2 |
| Birmingham (Alabama) | BIRMINGHAM AP (USW00013876, 187.8 m, 7 km, 30 a) | **2805** | 2801 | E1 × H1 | 22 (juil.) | 1.4 | 47 | 25 mars → 12 nov. (232 j) | 2827 / 22.3 |
| Boise | BOISE AIR TERMINAL (USW00024131, 860.5 m, 6 km, 30 a) | **1779** | 1696 | E2 × H1 | 16.4 (juil.) | -3.8 | 108.2 | 1 mai → 17 oct. (169 j) | 1726 / 16.6 |
| Boston | BOSTON (USW00014739, 3.4 m, 4 km, 30 a) | **1679** | 1615 | E2 × H1 | 19 (juil.) | -4.8 | 91.8 | 3 avr. → 10 nov. (221 j) | 1596 / 18.9 |
| Bozeman | BOZEMAN MONTANA STATE UNIV (USC00241044, 1497.5 m, 2 km, 29 a) | **1000** | 900 | E3 × H2 | 11.1 (juil.) | -9.7 | 178 | 27 mai → 21 sept. (118 j) | 835 / 10.9 |
| Buffalo | BUFFALO (USW00014733, 240.8 m, 13 km, 30 a) | **1491** | 1403 | E2 × H2 | 17.3 (juil.) | -7.2 | 124 | 23 avr. → 23 oct. (183 j) | 1394 / 17.3 |
| Burlington (VT) | BURLINGTON INTL AP (USW00014742, 101.2 m, 5 km, 30 a) | **1412** | 1316 | E2 × H2 | 16.3 (juil.) | -11.2 | 145 | 3 mai → 9 oct. (159 j) | 1397 / 16.9 |
| Charlotte | CHARLOTTE DOUGLAS AP (USW00013881, 222.5 m, 10 km, 30 a) | **2551** | 2543 | E1 × H1 | 21 (juil.) | -0.1 | 58.4 | 29 mars → 2 nov. (218 j) | 2552 / 21.1 |
| Cheyenne | CHEYENNE (USW00024018, 1887.6 m, 2 km, 30 a) | **1175** | 1061 | E3 × H2 | 13.2 (juil.) | -7.9 | 170.6 | 16 mai → 30 sept. (137 j) | 1076 / 13.4 |
| Chicago | CHICAGO MIDWAY AP (USW00014819, 185.9 m, 11 km, 23 a) | **1926** | 1834 | E1 × H2 | 20 (juil.) | -6.8 | 106 | 10 avr. → 28 oct. (201 j) | 1862 / 20.1 |
| Cincinnati | CINCINNATI MUNI AP LUNKEN FLD (USW00093812, 144.8 m, 9 km, 30 a) | **2002** | 1969 | E2 × H1 | 18.6 (juil.) | -4.6 | 101.7 | 16 avr. → 24 oct. (191 j) | 1975 / 18.8 |
| Cleveland | CLEVELAND BURKE LAKEFRONT AP (USW00004853, 177.4 m, 4 km, 21 a) | **1853** | 1779 | E2 × H1 | 20.2 (juil.) | -4.8 | 91.6 | 6 avr. → 16 nov. (224 j) | 1715 / 18.5 |
| College Station | COLLEGE STN EASTERWOOD FLD (USW00003904, 96 m, 5 km, 30 a) | **3395** | 3398 | E1 × H0 | 23.8 (juil.) | 5.1 | 16.1 | 22 févr. → 28 nov. (279 j) | 3402 / 23.8 |
| Colorado Springs | COLORADO SPRINGS MUNI AP (USW00093037, 1884.3 m, 12 km, 30 a) | **1434** | 1307 | E2 × H2 | 14.3 (juil.) | -7.8 | 160 | 7 mai → 3 oct. (149 j) | 1377 / 14.6 |
| Columbus (OH) | JOHN GLENN INTL AP (USW00014821, 246.9 m, 11 km, 30 a) | **1966** | 1902 | E2 × H2 | 18.8 (juil.) | -5.3 | 103.4 | 18 avr. → 26 oct. (191 j) | 1874 / 18.6 |
| Dallas | DALLAS FAA AP (USW00013960, 147.5 m, 7 km, 30 a) | **3374** | 3373 | E1 × H1 | 25.4 (juil.) | 3.3 | 23 | 24 févr. → 25 nov. (274 j) | 3390 / 25.4 |
| Denver | DENVER-STAPLETON (USW00023062, 1611.2 m, 10 km, 30 a) | **1599** | 1480 | E2 × H2 | 15.4 (juil.) | -7.7 | 155.6 | 7 mai → 6 oct. (152 j) | 1709 / 16.6 |
| Des Moines | DES MOINES INTL AP (USW00014933, 286.2 m, 8 km, 30 a) | **1923** | 1823 | E1 × H2 | 19.4 (juil.) | -9.8 | 128.1 | 18 avr. → 18 oct. (183 j) | 1790 / 19.1 |
| Detroit | DETROIT CITY AP (USW00014822, 189.9 m, 9 km, 28 a) | **1735** | 1653 | E2 × H2 | 18.7 (juil.) | -6.4 | 111.1 | 18 avr. → 30 oct. (195 j) | 1611 / 18 |
| Duluth | DULUTH (USW00014913, 470 m, 10 km, 30 a) | **955** | 864 | E3 × H2 | 13.5 (juil.) | -16.4 | 176.8 | 14 mai → 30 sept. (139 j) | 856 / 14.4 |
| El Cajon | SAN DIEGO MONTGOMERY FLD (USW00003131, 127.4 m, 16 km, 22 a) | **2181** | 2177 | E1 × H0 | 18.7 (août) | 7.5 | 0.1 | 16 janv. → aucune en automne, gel d'hiver seulement (—) | 2433 / 18.2 |
| El Paso | EL PASO INTL AP (USW00023044, 1202.1 m, 12 km, 30 a) | **3145** | 3142 | E1 × H1 | 22.4 (juil.) | 0.9 | 41.9 | 7 mars → 15 nov. (253 j) | 3174 / 22.8 |
| Eugene | EUGENE-MAHLON SWEET FLD (USW00024221, 109.1 m, 14 km, 30 a) | **1223** | 1172 | E3 × H1 | 11 (juil.) | 1.5 | 51.9 | 14 avr. → 22 oct. (191 j) | 1187 / 10.9 |
| Eureka | EUREKA WFO WOODLEY IS (USW00024213, 6.1 m, 1 km, 30 a) | **730** | 712 | T × H1 | 12 (août) | 4.7 | 7.7 | 18 févr. → 3 déc. (288 j) | 650 / 11.7 |
| Fargo | FARGO HECTOR INTL AP (USW00014914, 272.8 m, 5 km, 30 a) | **1354** | 1259 | E2 × H2 | 15.4 (juil.) | -17.5 | 172.6 | 9 mai → 3 oct. (147 j) | 1241 / 15.2 |
| Flagstaff | FLAGSTAFF AP (USW00003103, 2133.3 m, 6 km, 30 a) | **946** | 886 | E3 × H2 | 10.7 (juil.) | -8.3 | 201.8 | 5 juin → 25 sept. (112 j) | 885 / 10.8 |
| Fort Myers | FT MYERS PAGE FLD AP (USW00012835, 4 m, 5 km, 30 a) | **3607** | 3634 | E1 × H0 | 24.1 (août) | 12.5 | 0.2 | 15 janv. → aucune en automne, gel d'hiver seulement (—) | 3622 / 23.9 |
| Fresno | FRESNO YOSEMITE INTL (USW00093193, 101.8 m, 6 km, 30 a) | **2907** | 2906 | E1 × H1 | 20.3 (juil.) | 3.9 | 10.7 | 29 janv. → 5 déc. (310 j) | 2884 / 20.7 |
| Grand Junction | GRAND JUNCTION WALKER FLD (USW00023066, 1470.4 m, 8 km, 30 a) | **1994** | 1916 | E2 × H2 | 17.8 (juil.) | -8 | 137.5 | 25 avr. → 12 oct. (170 j) | 1918 / 17.7 |
| Grand Rapids | GRAND RAPIDS (USW00094860, 266.7 m, 13 km, 30 a) | **1537** | 1434 | E2 × H2 | 16.7 (juil.) | -7.7 | 133.3 | 1 mai → 14 oct. (167 j) | 1480 / 16.9 |
| Hartford | HARTFORD BRAINARD FLD (USW00014752, 4 m, 4 km, 26 a) | **1752** | 1662 | E2 × H2 | 18.5 (juil.) | -6.7 | 115 | 15 avr. → 21 oct. (189 j) | 1592 / 17.4 |
| Helena | HELENA AP ASOS (USW00024144, 1178.1 m, 4 km, 30 a) | **1166** | 1081 | E3 × H2 | 12.6 (juil.) | -10.5 | 169.5 | 13 mai → 27 sept. (137 j) | 1089 / 12.8 |
| Honolulu | HONOLULU INTL AP (USW00022521, 1.8 m, 9 km, 30 a) | **3571** | 3582 | E0 × H0 | 24.2 (août) | 19.3 | 0 | jamais (pas de gel) | 3587 / 24.2 |
| Houston | HOUSTON WILLIAM P HOBBY AP (USW00012918, 13.1 m, 15 km, 30 a) | **3466** | 3468 | E1 × H0 | 24.7 (août) | 7.7 | 4.2 | 1 févr. → 8 déc. (310 j) | 3484 / 24.8 |
| Indianapolis | INDIANAPOLIS EAGLE CREEK AP (USW00053842, 247.5 m, 13 km, 24 a) | **1970** | 1911 | E1 × H2 | 19.1 (juil.) | -6.1 | 104.7 | 10 avr. → 25 oct. (198 j) | 1930 / 19.1 |
| Jacksonville | JACKSONVILLE NAS (USW00093837, 6.1 m, 11 km, 25 a) | **3483** | 3496 | E1 × H0 | 24.6 (août) | 8.4 | 4.1 | 6 févr. → 18 déc. (314 j) | 3193 / 22.7 |
| Juneau | JUNEAU AP (USW00025309, 5.8 m, 10 km, 30 a) | **368** | 313 | E4 × H1 | 10.2 (juil.) | -4.4 | 128 | 7 mai → 29 sept. (145 j) | 302 / 10.1 |
| Kansas City | KANSAS CITY DWTN AP (USW00013988, 226.2 m, 3 km, 28 a) | **2392** | 2373 | E1 × H2 | 22.3 (juil.) | -5.3 | 92.2 | 3 avr. → 1 nov. (212 j) | 2363 / 22.2 |
| La Nouvelle-Orléans | NEW ORLEANS LAKEFRONT AP (USW00053917, 0.9 m, 11 km, 26 a) | **3521** | 3560 | E1 × H0 | 26.2 (août) | 8.6 | 2.4 | 20 janv. → 15 déc. (328 j) | 3413 / 24.7 |
| Las Cruces | STATE UNIV (USC00298535, 1184.5 m, 4 km, 26 a) | **2778** | 2797 | E1 × H1 | 20.6 (juil.) | -1.4 | 67.4 | 13 mars → 13 nov. (245 j) | 2796 / 20.6 |
| Las Vegas | LAS VEGAS AIR TERMINAL (USW00053123, 667.2 m, 7 km, 20 a) | **3638** | 3660 | E1 × H1 | 26.8 (juil.) | 3.4 | 10.7 | 2 févr. → 8 déc. (309 j) | 3767 / 27.8 |
| Little Rock | LITTLE ROCK AP ADAMS FLD (USW00013963, 76.5 m, 5 km, 30 a) | **2849** | 2843 | E1 × H1 | 22.7 (juil.) | 0.3 | 50.1 | 18 mars → 15 nov. (243 j) | 2688 / 21.8 |
| Los Angeles | LOS ANGELES DOWNTOWN/USC (USW00093134, 54.6 m, 5 km, 30 a) | **2443** | 2443 | E1 × H0 | 18.8 (août) | 9.3 | 0 | jamais (pas de gel) | 2371 / 18.2 |
| Louisville | LOUISVILLE INTL AP (USW00093821, 146.3 m, 9 km, 30 a) | **2441** | 2420 | E1 × H1 | 21.4 (juil.) | -2.6 | 74.1 | 1 avr. → 4 nov. (217 j) | 2462 / 21.6 |
| Lubbock | LUBBOCK (USW00023042, 1029.6 m, 9 km, 30 a) | **2672** | 2653 | E1 × H1 | 20.6 (juil.) | -2.7 | 84.1 | 3 avr. → 30 oct. (210 j) | 2642 / 20.6 |
| Madison | MADISON DANE CO RGNL AP (USW00014837, 261.8 m, 9 km, 30 a) | **1478** | 1366 | E2 × H2 | 16.4 (juil.) | -11.2 | 147.2 | 4 mai → 7 oct. (157 j) | 1356 / 16.4 |
| Memphis | MEMPHIS INTL AP (USW00013893, 76.5 m, 12 km, 30 a) | **2904** | 2897 | E1 × H1 | 23.3 (juil.) | 0.8 | 44.4 | 16 mars → 15 nov. (244 j) | 2901 / 23.1 |
| Miami | MIAMI INTL AP (USW00012839, 1.5 m, 12 km, 30 a) | **3767** | 3767 | E1 × H0 | 25.4 (août) | 16.2 | 0 | jamais (pas de gel) | 3749 / 25.3 |
| Milwaukee | MILWAUKEE MITCHELL AP (USW00014839, 203.3 m, 9 km, 30 a) | **1520** | 1430 | E2 × H2 | 17.9 (juil.) | -8.5 | 123 | 23 avr. → 23 oct. (183 j) | 1501 / 18.2 |
| Minneapolis | MINNEAPOLIS CRYSTAL AP (USW00094960, 263.3 m, 11 km, 23 a) | **1522** | 1426 | E2 × H2 | 17.4 (juil.) | -13.2 | 152.5 | 2 mai → 4 oct. (155 j) | 1449 / 18.5 |
| Missoula | MISSOULA INTL AP (USW00024153, 973.8 m, 9 km, 30 a) | **1055** | 988 | E3 × H2 | 10.9 (juil.) | -7.6 | 172.8 | 16 mai → 24 sept. (131 j) | 951 / 10.8 |
| Nashville | NASHVILLE INTL AP (USW00013897, 178.9 m, 11 km, 30 a) | **2558** | 2543 | E1 × H1 | 21.4 (juil.) | -1.1 | 66.3 | 29 mars → 4 nov. (219 j) | 2357 / 19.4 |
| New York | LAGUARDIA AP (USW00014732, 3 m, 13 km, 30 a) | **2169** | 2137 | E1 × H1 | 21.9 (juil.) | -2.1 | 62.1 | 28 mars → 25 nov. (242 j) | 2037 / 21.2 |
| Oklahoma City | OKLAHOMA CY WILL ROGERS WORLD (USW00013967, 389.8 m, 12 km, 30 a) | **2681** | 2663 | E1 × H1 | 21.8 (juil.) | -2.2 | 72.2 | 30 mars → 5 nov. (221 j) | 2562 / 21.3 |
| Omaha | OMAHA EPPLEY AIRFIELD (USW00014942, 298.7 m, 7 km, 28 a) | **1996** | 1885 | E1 × H2 | 19.6 (juil.) | -9.7 | 134.3 | 21 avr. → 16 oct. (178 j) | 1972 / 20 |
| Orlando | ORLANDO EXECUTIVE AP (USW00012841, 31.7 m, 4 km, 22 a) | **3540** | 3569 | E1 × H0 | 24.2 (août) | 10.5 | 1.2 | 14 janv. → 18 déc. (338 j) | 3439 / 23.2 |
| Oxnard | OXNARD VENTURA CO AP (USW00093110, 11.9 m, 3 km, 22 a) | **1586** | 1594 | T × H0 | 15.7 (juil.) | 7.8 | 0.2 | 19 janv. → aucune en automne, gel d'hiver seulement (—) | 1671 / 15.9 |
| Palm Springs | PALM SPRINGS ASOS (USW00093138, 124.7 m, 4 km, 22 a) | **4098** | 4105 | E1 × H0 | 26.6 (juil.) | 7.6 | 0.3 | 16 janv. → aucune en automne, gel d'hiver seulement (—) | 4170 / 26.6 |
| Philadelphie | PHILA INTL AP (USW00013739, 2.1 m, 10 km, 30 a) | **2215** | 2186 | E1 × H1 | 21.3 (juil.) | -2.9 | 77.5 | 30 mars → 12 nov. (227 j) | 2143 / 20.9 |
| Phoenix | PHOENIX AP (USW00023183, 339.2 m, 7 km, 30 a) | **4290** | 4290 | E1 × H0 | 29 (juil.) | 7.3 | 0.6 | 12 janv. → 28 déc. (350 j) | 4304 / 29.2 |
| Pittsburgh | PITTSBURGH ALLEGHENY CO AP (USW00014762, 379.2 m, 11 km, 22 a) | **1800** | 1727 | E2 × H2 | 18 (juil.) | -5.4 | 104.4 | 18 avr. → 24 oct. (189 j) | 1623 / 17.4 |
| Portland (ME) | PORTLAND JETPORT (USW00014764, 13.4 m, 4 km, 30 a) | **1231** | 1152 | E3 × H2 | 15.8 (juil.) | -9.6 | 144.3 | 1 mai → 11 oct. (163 j) | 1201 / 16.2 |
| Portland (OR) | PORTLAND INTL AP (USW00024229, 6.7 m, 10 km, 30 a) | **1493** | 1466 | E2 × H1 | 14.9 (août) | 2.3 | 31.7 | 18 mars → 16 nov. (243 j) | 1501 / 14.7 |
| Providence | PROVIDENCE (USW00014765, 15.5 m, 11 km, 30 a) | **1676** | 1612 | E2 × H2 | 18.5 (juil.) | -5.5 | 109.2 | 12 avr. → 29 oct. (199 j) | 1612 / 18.4 |
| Raleigh | RALEIGH STATE UNIV (USC00317079, 121.9 m, 6 km, 24 a) | **2505** | 2527 | E1 × H1 | 21.4 (juil.) | 0 | 54.4 | 26 mars → 10 nov. (229 j) | 2546 / 21.2 |
| Rapid City | RAPID CITY RGNL AP (USW00024090, 963.8 m, 15 km, 30 a) | **1390** | 1274 | E2 × H2 | 14.7 (juil.) | -10.7 | 174.7 | 13 mai → 27 sept. (136 j) | 1246 / 14.7 |
| Reno | RENO AP (USW00023185, 1342.6 m, 5 km, 30 a) | **1779** | 1705 | E2 × H1 | 15.2 (juil.) | -4.1 | 122.1 | 26 avr. → 20 oct. (176 j) | 1796 / 15.8 |
| Richmond | RICHMOND INTL AP (USW00013740, 50.6 m, 13 km, 30 a) | **2408** | 2393 | E1 × H1 | 20.9 (juil.) | -1.5 | 73.7 | 2 avr. → 6 nov. (218 j) | 2350 / 20.7 |
| Rock Hill | ROCK HILL YORK CO AP (USW00053871, 197.5 m, 7 km, 22 a) | **2537** | 2558 | E1 × H1 | 20.7 (juil.) | -0.6 | 64.6 | 31 mars → 1 nov. (215 j) | 2621 / 20.9 |
| Sacramento | SACRAMENTO AP ASOS (USW00023232, 5.8 m, 8 km, 30 a) | **2299** | 2303 | E1 × H1 | 15.1 (juil.) | 3.6 | 15.4 | 15 févr. → 28 nov. (286 j) | 2314 / 15.1 |
| Salt Lake City | SALT LAKE CITY INTL AP (USW00024127, 1288.4 m, 6 km, 30 a) | **1985** | 1898 | E1 × H2 | 19.2 (juil.) | -5.2 | 111.9 | 14 avr. → 25 oct. (194 j) | 2014 / 20.1 |
| San Antonio | SAN ANTONIO STINSON MUNI AP (USW00012970, 173.1 m, 10 km, 22 a) | **3548** | 3565 | E1 × H0 | 24 (août) | 5.5 | 13.5 | 17 févr. → 30 nov. (286 j) | 3399 / 23.8 |
| San Diego | SAN DIEGO INTL AP (USW00023188, 4.6 m, 3 km, 30 a) | **2126** | 2127 | E1 × H0 | 19.5 (août) | 9.7 | 0 | jamais (pas de gel) | 2175 / 18.9 |
| San Francisco | SAN FRANCISCO DWTN (USW00023272, 45.7 m, 1 km, 30 a) | **1256** | 1258 | T × H0 | 13.3 (sept.) | 8.3 | 0 | jamais (pas de gel) | 1205 / 12.4 |
| Santa Barbara | SANTA BARBARA MUNI AP (USW00023190, 2.4 m, 13 km, 26 a) | **1570** | 1568 | T × H1 | 14.4 (juil.) | 4.4 | 5.3 | 29 janv. → 8 déc. (312 j) | 1887 / 15.7 |
| Santa Fe | SANTA FE 2 (USC00298085, 2059.2 m, 8 km, 28 a) | **1389** | 1341 | E2 × H2 | 12.8 (juil.) | -7.8 | 165.8 | 15 mai → 4 oct. (142 j) | 1300 / 12.8 |
| Seattle | SEATTLE BOEING FLD (USW00024234, 7.6 m, 7 km, 22 a) | **1275** | 1247 | E3 × H1 | 14.7 (août) | 2.6 | 29.7 | 17 mars → 16 nov. (244 j) | 1222 / 13.8 |
| Sioux Falls | SIOUX FALLS (USW00014944, 455.7 m, 5 km, 30 a) | **1552** | 1434 | E2 × H2 | 17 (juil.) | -13.5 | 162.2 | 3 mai → 1 oct. (151 j) | 1518 / 17.4 |
| Spokane | SPOKANE FELTS FLD (USW00094176, 594.7 m, 9 km, 22 a) | **1320** | 1244 | E3 × H1 | 13.4 (juil.) | -3.4 | 123 | 1 mai → 13 oct. (165 j) | 1205 / 14.2 |
| Springfield (Missouri) | SPRINGFIELD (USW00013995, 419.1 m, 9 km, 30 a) | **2254** | 2211 | E1 × H1 | 20.2 (juil.) | -4.5 | 95.4 | 11 avr. → 24 oct. (196 j) | 2282 / 20.4 |
| St. Louis | CAHOKIA ST LOUIS DWTN AP (USW00003960, 123.4 m, 8 km, 23 a) | **2255** | 2233 | E1 × H1 | 20.1 (juil.) | -4.6 | 96.4 | 8 avr. → 22 oct. (196 j) | 2397 / 21.7 |
| Syracuse | SYRACUSE HANCOCK INTL AP (USW00014771, 125 m, 8 km, 30 a) | **1509** | 1416 | E2 × H2 | 16.6 (juil.) | -8.6 | 132.7 | 30 avr. → 17 oct. (171 j) | 1389 / 16.7 |
| Tampa | TAMPA INTL AP (USW00012842, 1.8 m, 8 km, 30 a) | **3573** | 3575 | E1 × H0 | 24.6 (août) | 11.3 | 0.8 | 20 janv. → 18 déc. (332 j) | 3639 / 24.9 |
| Traverse City | TRAVERSE CY CHERRY CAPITAL AP (USW00014850, 185.3 m, 5 km, 30 a) | **1310** | 1202 | E3 × H2 | 15.1 (juil.) | -8.9 | 149.2 | 17 mai → 12 oct. (148 j) | 1230 / 15.2 |
| Trenton | TRENTON-MERCER AP (USW00014792, 57.9 m, 9 km, 22 a) | **1966** | 1911 | E1 × H1 | 19.4 (juil.) | -4.4 | 97.4 | 10 avr. → 27 oct. (200 j) | 1860 / 19.2 |
| Tucson | TUCSON INTL AP (USW00023160, 777.5 m, 10 km, 30 a) | **3579** | 3579 | E1 × H1 | 24.2 (juil.) | 4.3 | 11.7 | 9 févr. → 3 déc. (297 j) | 3594 / 24.6 |
| Tulsa | TULSA INTL AP (USW00013968, 194.8 m, 11 km, 30 a) | **2742** | 2725 | E1 × H1 | 22.9 (juil.) | -2.2 | 71.9 | 31 mars → 4 nov. (218 j) | 2733 / 22.8 |
| Valdosta | VALDOSTA RGNL AP (USW00093845, 58.8 m, 6 km, 30 a) | **3132** | 3153 | E1 × H1 | 22.3 (août) | 4.7 | 21 | 3 mars → 26 nov. (269 j) | 3003 / 21.7 |
| Virginia Beach | OCEANA NAS (USW00013769, 7 m, 6 km, 27 a) | **2449** | 2464 | E1 × H1 | 22 (juil.) | 0.3 | 49.7 | 24 mars → 19 nov. (239 j) | 2603 / 22.7 |
| Washington | WASHINGTON REAGAN NATL AP (USW00013743, 4 m, 5 km, 30 a) | **2431** | 2415 | E1 × H1 | 22.2 (juil.) | -1.3 | 60.3 | 25 mars → 18 nov. (238 j) | 2470 / 22.4 |
| Wichita | WICHITA (USW00003928, 426.7 m, 10 km, 30 a) | **2456** | 2416 | E1 × H2 | 21.3 (juil.) | -5.3 | 102.9 | 10 avr. → 26 oct. (199 j) | 2418 / 21.3 |
| Yuma | YUMA MCAS (USW00003145, 64.9 m, 8 km, 26 a) | **4269** | 4277 | E1 × H0 | 28.5 (août) | 8.2 | 0.1 | 25 janv. → aucune en automne, gel d'hiver seulement (—) | 4244 / 28.4 |

Les cases sont celles de `classify()` sur les douze moyennes mesurées (latitude et altitude du CSV
quand la ligne en a, GeoNames sinon). Stations écartées parce qu'incomplètes sur les données (moins
de 20 années complètes malgré l'inventaire) : Denver Water Dept (2,3 km, 19), Lowry AFB (0) ;
Salt Lake Triad Ctr (1,2 km, 3) ; N Las Vegas (7) ; Moorhead (Fargo, 15) ; St Louis Sci Ctr (18) et
Cahokia (17) ; Emsworth (12) et Braddock (5) pour Pittsburgh ; Fort Erie (Buffalo, 18) ; World
Trade Ctr (0) ; Tinker AFB (0) ; Houston-Port (16) ; Terrytown (Nouvelle-Orléans, 19) ; Valdosta
2 S (10) ; San Antonio Incarnate Word (19) et Kelly AFB (2) ; Tucson Camp Ave (9) ; Santa Fe Seton
(19) ; Yuma Quartermaster Depot (0,4 km, 9) et Presa Morelos (MX, 15) ; Columbus-Valley Crossing
(16) ; Biggs AFB (0) ; McConnell AFB (0) ; Ellsworth AFB (0) ; Missoula FTS (18) ; Palm Springs
(12) ; Juneau Dwtn (0,6 km, 9) ; Bakersfield 5 NW (10) ; Traverse City Munson (19) ; El Cajon (13) ;
Springfield WBO (7). Les bases aériennes fermées (Lowry, Kelly, Biggs, McConnell, Ellsworth,
Tinker) ont un inventaire qui court jusqu'à 2026 mais aucune année complète.

**Aucune ville sans station** : les 102 villes ont une station à ≤ 16 km ; une seule est au-delà des
15 km de la règle de mise à jour (El Cajon — San Diego Montgomery Fld, 16 km, aucun aéroport plus près).

### Ce que GHCN-Daily tranche

1. **Les libellés anciens sont harmonisés** : Minneapolis (« Nordique continental », Crystal AP
   1 427 GDD, Tn juillet 17,4 °C, 155 jours sans gel) passe en 7 comme climate-zones.md le disait ;
   Phoenix (4 292 GDD, Tn juillet 29 °C, 350 jours sans gel, 183 mm) et Las Vegas (3 659, 99 mm)
   en 13 ; Houston (Hobby, 3 466) et La Nouvelle-Orléans (Audubon, 3 493, Tn janvier 7,8 °C) en
   12 ; Dallas (Love Field, 3 369) en 12 et Miami (Miami Beach, 3 673, Tn janvier 17 °C) en 11
   **par placement documenté** : à la règle, Dallas est E1 × H1 (Tn janvier 3,3 °C → zone 2) et
   Miami E1 × H0 nuits > 24 °C (janvier sous 18 °C → zone 12) ; les deux remarques le disent.
2. **Cinq zones changent sur mesure** (villes absentes des placements de climate-zones.md) :
   San Antonio 2 → 12 (Stinson : Tn janvier 5,5 °C = H0 de 0,5 °C, 3 560 GDD) ; Austin 12 → 2
   (Bergstrom, aéroport rural : Tn janvier 3,1 °C contre 5,5 à Camp Mabry — l'aéroport est la règle,
   Dallas reste en 12 par placement) ; Des Moines 7 → 10 (1 825 GDD ≥ 1 800 avec nuits 19,4 °C) ;
   Rapid City 6 → 7 (aéroport régional : 1 278 GDD, E2 par 28 ; le WFO du centre, 1,8 km, 1 331) ;
   Eureka 9 → 14 : Tn du mois chaud 12,0 °C, exactement le seuil T, amplitude 6 °C, 714 GDD, 288 jours
   sans gel — « côte sans saison » variante fraîche, comme Lima ou Valparaíso, plutôt que subarctique.
   Trois zones que le pilote (règle des 100 GDD) avait changées sur une station coopérative reviennent
   à la page par la règle aéroport-d'abord : Cincinnati reste 4 (Lunken Fld Tn janvier −4,6 °C = H1 ;
   Cheviot disait −5,5), Grand Junction reste 7 (Walker Fld 1 914 = E2 ; 6ESE disait 2 003), Baton Rouge
   reste 12 (Metro AP Tn janvier 5,3 °C = H0 ; LSU Ben-Hur disait 4,6). Quatre des cinq changements
   tiennent à moins de 0,5 °C ou 30 GDD d'un seuil : la marge est dans la remarque.
3. **Placements gardés contre la règle** (remarque explicite) : San Francisco (Downtown : T × H0,
   amplitude 7 °C, 1 251 GDD — la règle dit 14, zone 5 gardée), Cleveland (Burke Lakefront, au
   bord du lac : Tn janvier −4,8 °C = H1, la règle dit 4 ; Hopkins à 16,7 km donne −6 °C = H2,
   zone 7 gardée), Spokane (Felts Fld, E3 × H1, zone 6 « plateau sec » gardée), Portland (OR)
   (Intl AP, E2 × H1, 1 467 GDD, zone 3 gardée), San Diego (E1 × H0 mais 250 mm : la règle dirait
   13, zone 1 gardée), St. Louis (Cahokia Dwtn AP : E1 × H1, 2 238 GDD contre 2 412 à Lambert hors
   rayon, zone 10 gardée). Fargo (Hector AP, 1 256 GDD = E2 par 6 GDD) et Albuquerque (250 mm, la
   règle dirait 13) ne sont pas modifiés (écarts sous les seuils).
4. **Îlots urbains américains** : 34 villes ont leur aéroport devant une station plus proche ; là où
   les deux ont été calculées, l'écart va de 3 (Cincinnati) à 407 GDD (Baltimore : Science Center
   2 507 contre BWI 2 100), et dans trois cas dans l'autre sens (Central Park plus frais que LaGuardia
   de 117, Albuquerque Valley plus frais que l'aéroport de 213, Indianapolis SE Side de 193).
5. **Les pages Wikipédia surestimaient l'été** de villes de plaine : Denver (1 709 sur la page,
   Water Dept ; Stapleton 1 480, DIA 1 497), St. Louis (2 397 → 2 238), Sioux Falls (1 518 →
   1 436), Salt Lake City (2 014 → 1 897, et H2 à −5,2 °C), Billings (1 297 → 1 349 mais Tn
   juillet 15,2 → 14) ; et les sous-estimaient en Floride et dans le Sud : Jacksonville NAS 3 499
   contre 3 193, Orlando 3 569 contre 3 439, Valdosta 3 154 contre 3 003, Little Rock 2 846 contre
   2 688, Nashville 2 540 contre 2 357.
6. **Écart quotidien / mensuel** : +1 à +10 % (Duluth 955 contre 868, Rapid City 1 390 contre 1 278,
   Fargo 1 354 contre 1 256), plus faible qu'au Canada ; Honolulu et Phoenix sont à égalité.

**Cellules du CSV modifiées** (règle : station ≤ 15 km et zone changée ou écart > 0,5 °C sur
Tn/Tx/Tmoy du mois chaud ou Tn du mois froid, ou > 50 GDD ; colonnes du brief seulement,
`zone_capi_remarque` reçoit une phrase ajoutée) : pilote (règle des 100 GDD) 56 villes, 940 cellules ;
revue aéroport-d'abord : 12 villes rechoisies (Portland (OR), Billings, Duluth, Pittsburgh, La
Nouvelle-Orléans, Miami, Honolulu, Cincinnati, Madison, Rapid City, Grand Junction, Baton Rouge)
réécrites sur leur aéroport, 178 cellules — **58 villes touchées au bilan**. Zones changées au bilan :
12 (7 libellés anciens harmonisés — Minneapolis, Phoenix, Las Vegas, Dallas, Houston, La
Nouvelle-Orléans, Miami — et 5 sur mesure : San Antonio, Austin, Des Moines, Rapid City, Eureka).
Non modifiées (écarts sous les seuils) : 43 villes ; hors rayon : El Cajon.

### Lot 1 — Amériques et Océanie : 49 villes couvertes sur 201 (2026-09-22)

Même pipeline, même règle aéroport-d'abord, un pays à la fois (55 codes du CSV, de MX à VC ; NR n'a
pas de ville). Trois compléments de code pour le monde : `airportTier()` reconnaît les formes du
catalogue hors États-Unis (AIRPORT, AERO — Argentine —, AERODROME / AERODROMO, AEROPUERTO, AEROPORTO,
AEROPARQUE, FAP, LENTOASEMA, LUFTHAVN, FLYGPLATS, FLUGPLATZ, HAVALIMANI, INT'L, et un mot tronqué à 30
caractères en fin de nom : « WOLLONGONG AIRPOR », « SAO PAULO (AEROPORT ») ; GeoNames ignore la
parenthèse quand elle est le code du pays (« Queenstown (NZ) »), essaie l'autre nom (« Gqeberha (Port
Elizabeth) ») et compare sans accents ni tirets (« Saint-Domingue » / « Saint Domingue ») ;
**hémisphère Sud** : `normals()` reçoit `south` quand la latitude est négative (été octobre-avril,
gelées « de printemps » juillet-décembre — 27 des 49 villes couvertes ; Hobart : dernière gelée
25 juillet, première 18 juin, 329 jours sans gel). « US(AK) » (Fairbanks, Anchorage) est traité comme
`US` pour GeoNames. 214 fichiers téléchargés (cache 383), **0 échec** ; GeoNames trouve les 201 villes.

**Couverture : 49 villes sur 201.** Mexique 16/30, Australie 27/28, Porto Rico, Micronésie, Îles
Marshall, Palaos, Alaska 2/2 — et **0 sur 118** pour le Brésil, l'Argentine, le Chili, le Pérou, la
Colombie, la Bolivie, le Venezuela, l'Uruguay, l'Équateur, l'Amérique centrale, les Caraïbes (hors
Porto Rico), la Nouvelle-Zélande, la Papouasie, les îles du Pacifique, le Groenland et les Bermudes.
La raison n'est pas l'absence de station : 57 villes n'ont aucune station couvrant 1991-2020 à
l'inventaire, mais **95 en ont une ou plusieurs dont les données ne comptent pas 20 années complètes** (le plus souvent 0). Hors des
réseaux nationaux versés en entier dans GHCN-Daily (États-Unis, Australie, Mexique — postes `MXN`
de la CONAGUA —, Canada), les stations `xxM` (synoptiques, alimentées par les messages SYNOP / GSOD)
ont un **TAVG quasi complet mais des TMIN et TMAX présents un jour sur deux** (Rio Galeão : 10 931
TAVG, 2 708 TMIN, 1 238 TMAX sur 1991-2020 ; Buenos Aires Aeroparque : 10 901 / 8 273 / 5 000). Sur
les 152 villes sans station, 76 ont une station essayée avec ≥ 20 années complètes de TAVG (dont
Buenos Aires, Mendoza, Bahía Blanca, Nuuk avec aussi 20 années de TMIN). La règle du filet (TN et TM
quotidiens, ≥ 330 jours) les écarte à bon droit — TAVG est une moyenne synoptique, pas (max + min) / 2,
et le classement repose sur Tn — mais elle laisse l'Amérique du Sud, la Nouvelle-Zélande et les
Caraïbes à ERA5-Land. La liste des villes sans station et la raison de chacune sont dans
`climate-normals-ghcn.json` (`missing`, `reason`).

| Pays | Villes | Couvertes | Sans station |
| --- | --- | --- | --- |
| MX | 30 | 16 | 14 (Mexico : Gran Canal 18 a, San Juan de Aragón 18 a ; Monterrey, Mérida, Chihuahua, Querétaro (deux stations à 19 a), Puebla, Toluca, Tuxtla, Zacatecas, Morelia, Durango, Villahermosa, Saltillo, Delicias) |
| AU | 28 | 27 | 1 (Bowen : Bowen Airport 18 a) |
| PR, FM, MH, PW, US(AK) | 6 | 6 | 0 |
| BR, AR, CL, PE, CO, BO, VE, UY, EC, PY | 100 | 0 | 100 (stations synoptiques `M` / GSN à TMIN-TMAX incomplets ; Uruguay : Carrasco, Salto, Rivera 0 a, Paysandú 5 a) |
| GT, HN, SV, NI, CR, PA, CU, DO, HT, JM, TT, BB, BS, BZ, GY, SR, GF, FK, BM, AG, DM, GD, KN, LC, VC | 27 | 0 | 27 (idem ; Saint-Domingue 1 a, La Havane Casa Blanca 3 a) |
| NZ, PG, FJ, WS, TO, VU, SB, NC, PF, KI, TV, GL | 25 | 0 | 25 (Nouvelle-Zélande : aucune station à l'inventaire sauf Christchurch 0 a et Invercargill 15 a ; Nuuk 19 a) |

**Règle aéroport-d'abord** : 5 cas (San Juan Luis Muñoz Marín, Adélaïde Airport, Fairbanks AP #2
devant quatre postes plus proches ; rang 2 par identifiant OMM : Bellambi AWS devant Port Kembla à
Wollongong, Pohnpei WSO devant Palikir), 22 notes au total (stations écartées comme incomplètes :
Essendon Airport 17 a pour Melbourne, Brisbane Aero 9 a, Hacienda Ylang Ylang 3 a pour Veracruz, Los
Negritos 19 a pour Aguascalientes…). Trois villes couvertes hors du rayon de mise à jour (15 km) :
San Cristóbal de las Casas (Chilil, 18 km, 2 266 m : E3 × H0, 1 073 GDD — bien plus frais que la page),
Mazatlán (Siqueros, 23 km), Geelong (Avalon Airport, 17 km).

**Zones.** 5 changent, dont 3 libellés anciens harmonisés (Fairbanks et Anchorage « Subarctique » →
9 ; Brisbane « hors périmètre » → **12 par placement documenté** : Archerfield mesure E1 × H0 sans
nuits > 24 °C, Tn juillet 8,1 °C, la règle donnerait 1) et **2 sur mesure** : Veracruz 11 → 12 (El
Tejar, 13 km dans les terres, 21 a : Tn janvier 15,6 °C contre 18,4 à l'observatoire de la page — la
station de la ville et l'aéroport n'ont que 3 années complètes ; limite E0/E1) et Aguascalientes 14 → 2
(Jesús María, 10 km : Tn janvier 2,1 °C = H1, juin 13,6 °C, 2 118 GDD — la page portait déjà des cases
E1 × H0 incompatibles avec la case T). Placements gardés par cases inchangées : Tijuana (Brown Field,
250 mm, la règle dirait 13 ; zone 1), Wollongong (Bellambi, Tn juillet 10,1 °C ≥ 10, la règle dirait 12 ;
zone 1). Confirmées sur mesure : Sydney, Perth, Adélaïde (1), Melbourne (3), Canberra, Bendigo (4),
Hobart (E3 × H0 à 5,1 °C), Launceston, Ballarat, Mount Gambier (5), Darwin, Cancún, Acapulco, San
Juan, Palikir, Majuro, Koror (11), Brisbane, Cairns, Townsville, Mackay, Rockhampton, Bundaberg, Gold
Coast, Broome, Culiacán (12), Alice Springs, Carnarvon, Kalgoorlie (H0 à 5,7 °C), Hermosillo, Mexicali,
Torreón, Ciudad Juárez (El Paso Intl AP) (13), Guadalajara, León, Oaxaca (Jalapa del Valle, 15 km, 170 m
au-dessus de la ville : 1 962 GDD contre 2 900 sur la page), San Luis Potosí (14). Oaxaca et Fairbanks
sont les plus grands écarts avec la page (−938 GDD ; Fairbanks 414 contre 533, Tn janvier −26,6).

**Cellules du CSV** : 25 lignes, 391 cellules (colonnes du brief seulement, remarque avec phrase
ajoutée ; `cities.json` régénéré : 25 villes) ; 21 villes couvertes non modifiées (écarts sous les
seuils), 3 hors rayon.

| Ville | Pays | Station GHCN (ID, alt., distance, années complètes) | GDD quotidien | GDD mensuel | Cases | Tn mois chaud | Tn mois froid | Gel (j/an) | Dernière → première gelée (sans gel) | CSV avant (GDD / Tn chaud) | Zone |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Adélaïde | AU | ADELAIDE AIRPORT (ASN00023034, 2 m, 8 km, 30 a) | **2089** | 2089 | E1 × H0 | 16.9 (janv.) | 7.4 | 0.3 | 31 juil. → 18 juin (322 j) | 2088 / 16.8 | Méditerranéen littoral |
| Albury | AU | ALBURY AIRPORT AWS (ASN00072160, 163.5 m, 3 km, 25 a) | **2106** | 2133 | E1 × H1 | 16.7 (janv.) | 3.2 | 18.8 | 31 août → 30 mai (273 j) | 2087 / 16.7 | Subtropical humide et méditerranéen intérieur |
| Alice Springs | AU | ALICE SPRINGS AIRPORT (ASN00015590, 546 m, 11 km, 30 a) | **3414** | 3421 | E1 × H1 | 22.3 (janv.) | 3.9 | 14.2 | 7 août → 10 juin (306 j) | 3425 / 22.3 | Aride et désertique |
| Ballarat | AU | BALLARAT AERODROME (ASN00089002, 435.2 m, 8 km, 30 a) | **1212** | 1178 | E3 × H1 | 11.7 (févr.) | 3 | 21 | 17 oct. → 8 mai (203 j) | 1176 / 11.6 | Océanique frais |
| Bendigo | AU | BENDIGO AIRPORT (ASN00081123, 208 m, 5 km, 29 a) | **1773** | 1785 | E2 × H1 | 14.4 (févr.) | 2.7 | 26.9 | 28 sept. → 16 mai (230 j) | 1790 / 14.4 | Tempéré de plaine |
| Brisbane | AU | ARCHERFIELD AIRPORT (ASN00040211, 12.5 m, 12 km, 27 a) | **2830** | 2888 | E1 × H0 | 20.8 (janv.) | 8.1 | 0.1 | 26 juil. → — (— j) | 3014 / 21.7 | hors périmètre → **Subtropical chaud à hiver doux** ⚠ |
| Broome | AU | BROOME AIRPORT (ASN00003003, 7.4 m, 1 km, 30 a) | **4124** | 4128 | E1 × H0 | 26.8 (déc.) | 13.9 | 0 | — → — (— j) | 4098 / 26.6 | Subtropical chaud à hiver doux |
| Bundaberg | AU | BUNDABERG AERO (ASN00039128, 27 m, 3 km, 30 a) | **3011** | 3072 | E1 × H0 | 21.7 (févr.) | 10.7 | 0 | — → — (— j) | 3027 / 21.5 | Subtropical chaud à hiver doux |
| Cairns | AU | CAIRNS AERO (ASN00031011, 2.2 m, 6 km, 30 a) | **3578** | 3589 | E1 × H0 | 24.1 (févr.) | 17.2 | 0 | — → — (— j) | 3598 / 24.1 | Subtropical chaud à hiver doux |
| Canberra | AU | CANBERRA AIRPORT COMPARISON (ASN00070014, 578.4 m, 7 km, 20 a) | **1592** | 1598 | E2 × H1 | 14 (janv.) | 0.3 | 54.1 | 10 oct. → 27 avr. (199 j) | 1600 / 14 | Tempéré de plaine |
| Carnarvon | AU | CARNARVON AIRPORT (ASN00006011, 4 m, 1 km, 30 a) | **3257** | 3271 | E1 × H0 | 23.6 (févr.) | 10.8 | 0 | — → — (— j) | 3279 / 23.6 | Aride et désertique |
| Darwin | AU | DARWIN AIRPORT (ASN00014015, 30.4 m, 7 km, 30 a) | **4002** | 4005 | E0 × H0 | 25.5 (déc.) | 19.3 | 0 | — → — (— j) | 4011 / 25.5 | Tropical de plaine |
| Geelong | AU | AVALON AIRPORT (ASN00087113, 10.6 m, 17 km, 23 a) | **1620** | 1616 | E2 × H0 | 14.5 (févr.) | 5.2 | 5.5 | 16 août → 14 juin (302 j) | 1668 / 14.8 | Océanique à été doux (hors rayon) |
| Gold Coast | AU | GOLD COAST SEAWAY (ASN00040764, 3 m, 7 km, 25 a) | **2865** | 2904 | E1 × H0 | 21.9 (janv.) | 12 | 0 | — → — (— j) | 2897 / 21.9 | Subtropical chaud à hiver doux |
| Hobart | AU | HOBART (ELLERSLIE ROAD) (ASN00094029, 50.5 m, 1 km, 30 a) | **1183** | 1176 | E3 × H0 | 13 (janv.) | 5.1 | 0.5 | 25 juil. → 18 juin (329 j) | 1169 / 12.6 | Océanique frais |
| Kalgoorlie | AU | KALGOORLIE-BOULDER AIRPORT (ASN00012038, 365.3 m, 5 km, 30 a) | **2717** | 2726 | E1 × H0 | 18.8 (janv.) | 5.7 | 1.9 | 3 août → 23 juin (324 j) | 2626 / 18.2 | Aride et désertique |
| Launceston | AU | LAUNCESTON (TI TREE BEND) (ASN00091237, 5 m, 2 km, 30 a) | **1244** | 1246 | E3 × H1 | 12.6 (janv.) | 2.5 | 26.6 | 12 sept. → 13 mai (243 j) | 1246 / 12.6 | Océanique frais |
| Mackay | AU | MACKAY M.O (ASN00033119, 30.3 m, 7 km, 30 a) | **3344** | 3349 | E1 × H0 | 23.9 (janv.) | 13.7 | 0 | — → — (— j) | 3278 / 23.2 | Subtropical chaud à hiver doux |
| Melbourne | AU | MELBOURNE REGIONAL OFFICE (ASN00086071, 31.2 m, 1 km, 24 a) | **1882** | 1884 | E2 × H0 | 16.4 (févr.) | 7.5 | 0 | — → — (— j) | 1795 / 15.6 | Océanique à été doux |
| Mount Gambier | AU | MOUNT GAMBIER AERO (ASN00026021, 63 m, 9 km, 30 a) | **1372** | 1368 | E2 × H0 | 12.3 (févr.) | 5.6 | 2.9 | 22 août → 7 juin (288 j) | 1372 / 12.3 | Océanique à été doux |
| Newcastle (AU) | AU | NEWCASTLE NOBBYS SIGNAL STATIO (ASN00061055, 33 m, 2 km, 27 a) | **2309** | 2348 | E1 × H0 | 20.1 (févr.) | 9.4 | 0 | — → — (— j) | 2354 / 20.1 | Méditerranéen littoral |
| Perth | AU | PERTH AIRPORT (ASN00009021, 15.4 m, 11 km, 30 a) | **2529** | 2529 | E1 × H0 | 17.9 (févr.) | 8.2 | 0.3 | 20 juil. → 17 juin (332 j) | 2548 / 18.1 | Méditerranéen littoral |
| Rockhampton | AU | ROCKHAMPTON AERO (ASN00039083, 10.4 m, 3 km, 30 a) | **3391** | 3392 | E1 × H0 | 22.7 (janv.) | 10.6 | 0 | — → — (— j) | 3401 / 22.7 | Subtropical chaud à hiver doux |
| Sydney | AU | SYDNEY AIRPORT AMO (ASN00066037, 6 m, 9 km, 30 a) | **2445** | 2446 | E1 × H0 | 20 (janv.) | 8.6 | 0 | — → — (— j) | 2443 / 20 | Méditerranéen littoral |
| Toowoomba | AU | TOOWOOMBA AIRPORT (ASN00041529, 640.9 m, 4 km, 24 a) | **2282** | 2336 | E1 × H0 | 17.7 (janv.) | 6.7 | 1 | 28 juil. → 14 juin (321 j) | 2333 / 17.7 | Méditerranéen littoral |
| Townsville | AU | TOWNSVILLE AERO (ASN00032040, 4.3 m, 5 km, 30 a) | **3633** | 3645 | E1 × H0 | 24.7 (janv.) | 14 | 0 | — → — (— j) | 3650 / 24.7 | Subtropical chaud à hiver doux |
| Wollongong | AU | BELLAMBI AWS (ASN00068228, 10 m, 7 km, 22 a) | **2124** | 2173 | E1 × H0 | 19.2 (févr.) | 10.1 | 0 | — → — (— j) | 2099 / 18.1 | Méditerranéen littoral ⚠ |
| Palikir | FM | POHNPEI WSO (FMW00040504, 36.6 m, 8 km, 30 a) | **3710** | 3710 | E0 × H0 | 24 (févr.) | 22.7 | 0 | — → — (— j) | 3464 / 23.9 | Tropical de plaine |
| Majuro | MH | MAJURO WBAS AP (RMW00040710, 3 m, 12 km, 30 a) | **3856** | 3857 | E0 × H0 | 25.9 (mai) | 25.7 | 0 | — → — (— j) | 3852 / 25.8 | Tropical de plaine |
| Acapulco | MX | ACAPULCO DE JUAREZ (SMN) (MXN00012142, 19.8 m, 1 km, 22 a) | **3896** | 3896 | E0 × H0 | 25.1 (juin) | 23.1 | 0 | — → — (— j) | 3920 / 25.1 | Tropical de plaine |
| Aguascalientes | MX | JESUS MARIA (DGE) (MXN00001090, 1880.6 m, 10 km, 22 a) | **2097** | 2119 | E1 × H1 | 13.6 (juin) | 2.1 | 23 | 28 févr. → 26 nov. (272 j) | 2519 / 16.7 | Tropical d'altitude → **Subtropical humide et méditerranéen intérieur** |
| Cancún | MX | CANCUN (MXN00023155, 8.8 m, 4 km, 20 a) | **3932** | 3948 | E0 × H0 | 24.3 (juil.) | 19.3 | 0 | — → — (— j) | 3969 / 24.6 | Tropical de plaine |
| Ciudad Juárez | MX | EL PASO INTL AP (USW00023044, 1202.1 m, 13 km, 30 a) | **3145** | 3142 | E1 × H1 | 22.4 (juil.) | 0.9 | 41.9 | 7 mars → 15 nov. (253 j) | 3181 / 22.7 | Aride et désertique |
| Culiacán | MX | CULIACAN (DGE) (MXN00025015, 59.7 m, 2 km, 22 a) | **3938** | 3987 | E1 × H0 | 24.3 (juil.) | 11.5 | 0 | — → — (— j) | 4080 / 24.7 | Subtropical chaud à hiver doux |
| Guadalajara | MX | LA EXPERIENCIA (MXN00014329, 1549.9 m, 7 km, 20 a) | **2655** | 2672 | T × H0 | 16.8 (juin) | 7.8 | 0.1 | — → 14 déc. (— j) | 2674 / 17.2 | Tropical d'altitude |
| Hermosillo | MX | HERMOSILLO II (DGE) (MXN00026139, 221 m, 2 km, 22 a) | **4134** | 4149 | E1 × H0 | 25.7 (juil.) | 10.1 | 0.1 | 4 févr. → — (— j) | 4336 / 26.2 | Aride et désertique |
| León (MX) | MX | LEON (DGE) (MXN00011095, 1827.9 m, 1 km, 22 a) | **2498** | 2508 | T × H0 | 16.4 (juin) | 7.8 | 0.1 | — → 13 déc. (— j) | 2601 / 16.8 | Tropical d'altitude |
| Mazatlán | MX | SIQUEROS (MXN00025119, 39.9 m, 23 km, 22 a) | **3840** | 3859 | E1 × H0 | 23.7 (juil.) | 11.5 | 0.1 | 5 févr. → — (— j) | 3732 / 25.5 | Subtropical chaud à hiver doux (hors rayon) |
| Mexicali | MX | MEXICALI (DGE) (MXN00002033, 2.7 m, 3 km, 22 a) | **4126** | 4164 | E1 × H0 | 26.8 (août) | 6.9 | 0.4 | 27 janv. → 22 déc. (328 j) | 4268 / 27.3 | Aride et désertique |
| Oaxaca | MX | JALAPA DEL VALLE (MXN00020044, 1741.9 m, 15 km, 20 a) | **1971** | 1961 | T × H0 | 13.4 (juin) | 7.6 | 0.2 | 8 janv. → 30 déc. (356 j) | 2900 / 16.7 | Tropical d'altitude |
| San Cristóbal de las Casas | MX | CHILIL (MXN00007036, 2265.9 m, 18 km, 21 a) | **1052** | 1074 | E3 × H0 | 9.4 (sept.) | 5.3 | 14.8 | 14 mars → 31 oct. (231 j) | 1406 / 11.9 | Tropical d'altitude ⚠ (hors rayon) |
| San Luis Potosí | MX | SAN LUIS POTOSI (DGE) (MXN00024069, 1869.9 m, 1 km, 20 a) | **2096** | 2147 | T × H0 | 15.3 (juin) | 6.7 | 1 | 8 févr. → 19 déc. (314 j) | 1980 / 14.1 | Tropical d'altitude |
| Tijuana | MX | SAN DIEGO BROWN FLD (USW00003178, 158.8 m, 8 km, 23 a) | **1995** | 2009 | E1 × H0 | 17.1 (août) | 6.6 | 0.7 | 20 janv. → 15 déc. (328 j) | 2155 / 17.5 | Méditerranéen littoral ⚠ |
| Torreón | MX | CIUDAD LERDO (DGE) (MXN00010108, 1140 m, 10 km, 22 a) | **3308** | 3319 | E1 × H0 | 21.1 (juil.) | 6.2 | 3.5 | 1 févr. → 12 déc. (314 j) | 3406 / 20.8 | Aride et désertique |
| Veracruz | MX | EL TEJAR (MXN00030056, 9.8 m, 13 km, 21 a) | **3577** | 3578 | E1 × H0 | 22.9 (juin) | 15.6 | 0 | — → — (— j) | 3675 / 24.8 | Tropical de plaine → **Subtropical chaud à hiver doux** |
| San Juan | PR | SAN JUAN L M MARIN INTL AP (RQW00011641, 3 m, 11 km, 30 a) | **3865** | 3866 | E0 × H0 | 25.4 (août) | 22.1 | 0 | — → — (— j) | 3868 / 25.4 | Tropical de plaine |
| Koror | PW | KOROR (PSW00040309, 27.4 m, 1 km, 27 a) | **3845** | 3844 | E0 × H0 | 24.8 (oct.) | 24.3 | 0 | — → — (— j) | 3785 / 25.1 | Tropical de plaine |
| Anchorage | US(AK) | ANCHORAGE MERRILL FLD (USW00026409, 38.4 m, 2 km, 23 a) | **536** | 467 | E4 × H2 | 12.2 (juil.) | -13 | 183.4 | 30 avr. → 25 sept. (147 j) | 394 / 11.6 | Subarctique → **Subarctique et subpolaire** |
| Fairbanks | US(AK) | FAIRBANKS AP #2 (USC00502965, 130.1 m, 8 km, 20 a) | **465** | 414 | E4 × H2 | 9.9 (juil.) | -26.6 | 234.6 | 23 mai → 31 août (100 j) | 533 / 11.7 | Subarctique → **Subarctique et subpolaire** |

### Lot 2 — Europe hors FR/DE/UK, Russie, Caucase, Asie centrale : 138 villes couvertes sur 272 (2026-09-22)

53 codes (IT → IM), 230 fichiers téléchargés (cache 613), **0 échec**. Deux villes géolocalisées à la
main dans la liste (`note`) : Salamanque — la latitude du CSV (40,43°, 698 m) est celle du district
Salamanca de Madrid, pas de la ville (40,97°, 815 m) ; les colonnes `latitude_N` / `altitude_m` ne sont
pas dans la liste des colonnes modifiables, elles restent fausses — et Iekaterinbourg (translittération
absente des noms alternatifs GeoNames : Ekaterinbourg, Yekaterinburg). Un garde-fou ajouté au pipeline :
**une station à plus de 300 m au-dessus ou au-dessous de la ville n'est plus candidate** — le col du
Grand-Saint-Bernard (2 472 m, 18 km) était la seule station d'Aoste (585 m), le Säntis (2 502 m) celle
de Saint-Gall et de Vaduz, et la pénalité d'altitude ne joue pas quand il n'y a rien d'autre ; ces trois
villes passent `missing`. Lot rejoué sur le cache après ce changement : même sélection partout ailleurs.

**Couverture : 138 sur 272.** Réseaux nationaux entiers ou presque dans GHCN-Daily : Espagne 24/28 (AEMET
`SP`), Pays-Bas 9/9 (KNMI), Suède 13/13, Finlande 11/11, Norvège 7/8, Russie 26/28 (`RSM`, séries
synoptiques complètes — à l'inverse de l'Amérique du Sud), Hongrie 5/9, Croatie 4/4, Roumanie 4/5,
Autriche 5/6, Suisse 5/11, Portugal 3/8, Serbie 3/4 ; Islande, Estonie, Slovénie, Bosnie, Ouzbékistan,
Chypre, Luxembourg, Jersey, Man, Monaco (Nice, 20 km) 1/1. **0 ou presque** : Italie 1/28 (Trieste par
Portorož, SI, 22 km ; Aoste retirée par le garde-fou d'altitude — Rome Ciampino 8 a, Naples 6 a, Cagliari 8 a, les 20 autres sans station à
l'inventaire), Pologne 1/11 (Szczecin par Grambow, DE, 13 km ; Okęcie et Balice 0 a), Tchéquie 1/7
(Liberec par Bertsdorf, DE, 26 km ; Praha-Libuš et Ruzyně 0 a), Belgique 3/8 (toutes par des stations
néerlandaises ou luxembourgeoises à 22-29 km ; Uccle 9 a), Danemark 1/6 (Rønne 23 km ; Copenhague sans
station à l'inventaire), Grèce 0/5 (Hellinikon 11 a), Bulgarie 0/3 (Sofia 0 a), Turquie 0/17 (13 stations
`M` à 0 a, 4 sans inventaire), Ukraine 0/5 (Kiev 14 a), Kazakhstan 0/3 (Almaty 16, Astana 15), Baltes et
Biélorussie 0/3 (Vilnius 19 a, Minsk 15, Riga sans station), Caucase 0/3, Slovaquie 1/2 (Bratislava sans
station), Malte 0/1 (Luqa 0 a), Macédoine, Monténégro, Albanie, Moldavie, Kirghizistan, Tadjikistan,
Turkménistan, Saint-Marin, Andorre, Féroé 0. Sur les 134 villes sans station : 68 sans station à
l'inventaire, 66 avec des candidates incomplètes ; **59 ont une station essayée avec ≥ 20 années de
TAVG** (Turquie 10, Italie 6, Ukraine 5, Pologne 5, Portugal 4…) — le même défaut TMIN/TMAX des séries
synoptiques qu'au lot 1. Villes couvertes : 80 à 30 années complètes, 9 à 20-22 ; distance médiane 5 km ;
12 au-delà de 15 km (Trieste, Grenade 16, Anvers 26, Gand 22, Arlon 29, Klagenfurt 26, Liberec 26, Rønne
23, Sundsvall 16, Jyväskylä 18, Vaasa 28, Monaco 20 — dans le JSON, CSV non modifié).

**Règle aéroport-d'abord** : 8 cas — Luleå Flygplats, Oulu, Joensuu et Lappeenranta Lentoasema (noms
finnois et suédois reconnus), Salamanca Aeropuerto (14 km, 30 a, devant Salamanca Obs. à 1,4 km) ; rang 2
par identifiant OMM : Stockholm (observatoire, devant Stockholm_A), Sola (Stavanger, 11 km, devant
Valand), Pamplona (devant Pamplona Observatorio). 25 notes ; stations écartées notables :
Budapest/Pestszentlőrinc 0 a, Roma Ciampino 8 a, Uccle 9 a, Hellinikon 11 a.

**Zones.** 23 changent : **17 libellés anciens harmonisés** — Madrid et Barcelone → 2 (Barcelone par
placement : El Prat mesure Tn janvier 5,5 °C = H0 de 0,5 °C, la règle dirait 1), Split et Nicosie → 1,
Saint-Jacques-de-Compostelle → 3, Vienne, Budapest, Belgrade, Bucarest (« variante sèche », « tempéré
continental ») → 4, Amsterdam → 5, Dublin → 5 par placement (Phoenix Park : E4 × H1, 650 GDD, Tn juillet
11,6 °C — la règle dirait 9), Stockholm, Oslo, Helsinki → 8 (Stockholm et Oslo par placement : Tn janvier
−3,2 et −4,7 °C = H1, la règle dirait 5 ; Helsinki Kaisaniemi −6,3 = H2 confirmé), Tromsø, Rovaniemi,
Reykjavik → 9 ; **6 sur mesure** — Cluj 8 → 7 (1 272 GDD, E2 par 22), Voronej 8 → 7 (1 273, E2 par 23),
Tampere 9 → 8 (Siilinkari, au bord du lac : Tn juillet 14,3 °C ≥ 13 = E3, 647 GDD), Uppsala 9 → 5 (755 GDD,
Tn février −5,0 °C = H1 au seuil exact), Örebro 5 → **8** (696 GDD sur les moyennes arrondies, 700 sur celles
du pipeline : la règle d'égalité donne E3 ; H2 à −5,2), Stavanger 5 → 9 (Sola, la station de la page : 549 GDD
ici contre 644 sur la page, Tn août 12,7 < 13). Örebro et Stavanger
tiennent à la **définition de la moyenne** : GHCN donne TM = (Tn + Tx) / 2, les pages scandinaves
publient la moyenne des 24 h (SMHI, MET Norway, FMI), plus basse de 0,3-0,5 °C l'été — soit ≈ 100 GDD à
ces latitudes ; la marge est dans la remarque. Placements gardés (cases inchangées) : Genève (E2 × H1, la
règle dirait 3 à 400 m), Zurich (E3 × H1 → 5 ; zone 6 gardée), Graz, Sarajevo, Innsbruck (placement 6
documenté ; E2 × H1 mesuré, 1 311 GDD), Malmö, Luxembourg (E3 × H1 → 5 ; zone 8 gardée), Murcia
(E1 × H0, 13 gardé), Tchita (680 m : 6 ; 8 gardé). Écarts notables avec les pages : Zagreb-Grič
(observatoire du centre : 1 846 GDD, Tn juillet 18,3 contre 1 589 / 16,2 à Maksimir ; aucun aéroport
complet à ≤ 15 km), Saint-Sébastien Igueldo (colline, 251 m : 1 418 contre 1 800 à l'aéroport de
Hondarribia, absent de GHCN), Vienne Hohe Warte (1 495 contre 1 748), Osijek (+217), Niš
(−140), Moscou VVC (Tn janvier −8,9 contre −12,3 ; 942 GDD contre 780), Kazan, Irkoutsk, Vladivostok,
Perm, Nijni Novgorod, Samara, Rostov, Sotchi, Astrakhan (+50 à +110 GDD partout en Russie), Innsbruck (+162), Rovaniemi (+116).

**Cellules du CSV** : 62 lignes, 1 007 cellules (`cities.json` : 62 villes) ; 64 villes couvertes non
modifiées (écarts sous les seuils), 12 hors rayon.

| Ville | Pays | Station GHCN (ID, alt., distance, années complètes) | GDD quotidien | GDD mensuel | Cases | Tn mois chaud | Tn mois froid | Gel (j/an) | Dernière → première gelée (sans gel) | CSV avant (GDD / Tn chaud) | Zone |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Graz | AT | GRAZ (AU000016402, 366 m, 2 km, 30 a) | **1485** | 1427 | E2 × H1 | 15.6 (juil.) | -2.9 | 86.7 | 6 avr. → 4 nov. (211 j) | 1415 / 15.1 | Tempéré de plaine ⚠ |
| Innsbruck | AT | INNSBRUCK (AU000011801, 577 m, 1 km, 30 a) | **1389** | 1318 | E2 × H1 | 14.4 (juil.) | -3.3 | 89.3 | 11 avr. → 30 oct. (202 j) | 1149 / 13.9 | Moyenne montagne ⚠ |
| Klagenfurt | AT | LESCE (SIE00114966, 515 m, 26 km, 25 a) | **1176** | 1100 | E3 × H1 | 13.7 (juil.) | -4.6 | 113.1 | 16 avr. → 20 oct. (187 j) | 1266 / 13.9 | Continental à été chaud et court → **Océanique frais** (hors rayon) |
| Salzbourg | AT | SALZBURG (AU000006306, 437 m, 3 km, 30 a) | **1269** | 1169 | E3 × H1 | 14.4 (juil.) | -3.4 | 88 | 14 avr. → 23 oct. (192 j) | 1128 / 13.8 | Océanique frais |
| Vienne | AT | WIEN (AU000005901, 199 m, 3 km, 30 a) | **1555** | 1495 | E2 × H1 | 16.4 (juil.) | -1.3 | 64.4 | 28 mars → 7 nov. (224 j) | 1748 / 17.7 | Tempéré de plaine (variante seche) → **Tempéré de plaine** |
| Sarajevo | BA | SARAJEVO (BKM00014654, 630 m, 6 km, 29 a) | **1473** | 1397 | E2 × H1 | 14.3 (août) | -2.9 | 87.5 | 12 avr. → 27 oct. (198 j) | 1400 / 14.3 | Tempéré de plaine ⚠ |
| Anvers | BE | WOENSDRECHT (NLE00102462, 15 m, 26 km, 25 a) | **1027** | 950 | E3 × H1 | 12.6 (juil.) | 0.5 | 61.6 | 24 avr. → 1 nov. (191 j) | 1094 / 14.2 | Océanique frais (hors rayon) |
| Arlon | BE | LUXEMBOURG AIRPORT (LU000006590, 376 m, 29 km, 30 a) | **1096** | 994 | E3 × H1 | 13.8 (juil.) | -0.9 | 67.3 | 9 avr. → 4 nov. (209 j) | 828 / 12.2 | Océanique frais (hors rayon) |
| Gand | BE | WESTDORPE (NLE00152502, 2 m, 22 km, 29 a) | **1062** | 989 | E3 × H1 | 12.7 (août) | 1.6 | 42.2 | 11 avr. → 11 nov. (214 j) | 1015 / 13.4 | Océanique frais (hors rayon) |
| Bâle | CH | BASEL BINNINGEN (SZ000001940, 316 m, 3 km, 30 a) | **1343** | 1280 | E2 × H1 | 14.9 (juil.) | -0.4 | 60.9 | 6 avr. → 9 nov. (217 j) | 1333 / 15 | Océanique à été doux |
| Genève | CH | GENEVE COINTRIN (SZ000008440, 420 m, 5 km, 30 a) | **1360** | 1303 | E2 × H1 | 14.8 (juil.) | -0.9 | 70.1 | 6 avr. → 5 nov. (213 j) | 1256 / 14.6 | Tempéré de plaine ⚠ |
| Lugano | CH | LUGANO (SZ000009480, 273 m, 1 km, 30 a) | **1738** | 1731 | E2 × H1 | 18.1 (juil.) | 1.3 | 22.5 | 26 févr. → 8 déc. (285 j) | 1678 / 18 | Tempéré de plaine |
| Sion | CH | SION 2 (SZE00105086, 482 m, 2 km, 30 a) | **1421** | 1378 | E2 × H1 | 14.4 (juil.) | -3.1 | 91.4 | 7 avr. → 3 nov. (210 j) | 1302 / 14.5 | Tempéré de plaine |
| Zurich | CH | ZUERICH/FLUNTERN (SZ000003700, 555 m, 2 km, 30 a) | **1188** | 1084 | E3 × H1 | 14.5 (juil.) | -1.3 | 72.3 | 9 avr. → 9 nov. (214 j) | 1002 / 14.4 | Moyenne montagne ⚠ |
| Nicosie | CY | ATHALASSA (CYE00115565, 162 m, 5 km, 23 a) | **3219** | 3219 | E1 × H0 | 22.5 (juil.) | 5.5 | 0.5 | 12 févr. → 21 déc. (312 j) | 3263 / 22.6 | hors périmètre → **Méditerranéen littoral** |
| Liberec | CZ | BERTSDORF-HORNITZ (GME00123862, 270 m, 26 km, 20 a) | **956** | 866 | E3 × H1 | 11.9 (juil.) | -3.5 | 101 | 3 mai → 17 oct. (167 j) | 843 / 12 | Océanique frais (hors rayon) |
| Rønne | DK | HAMMER ODDE FYR-1 (DA000032020, 11 m, 23 km, 30 a) | **854** | 803 | E3 × H1 | 15.7 (août) | 0 | 43.9 | 30 mars → 1 déc. (246 j) | 800 / 14.9 | Océanique frais (hors rayon) |
| Tallinn | EE | TALLINN (ENE00175051, 33 m, 10 km, 30 a) | **734** | 654 | E3 × H2 | 13.1 (juil.) | -6.2 | 131.5 | 10 mai → 10 oct. (153 j) | 638 / 13.1 | Nordique et continental frais |
| Almería | ES | ALMERIA/AEROPUERTO (SPE00119783, 21 m, 9 km, 30 a) | **2718** | 2723 | E1 × H0 | 23.1 (août) | 8.6 | 0 | — → — (— j) | 2730 / 23.1 | Aride et désertique |
| Badajoz | ES | BADAJOZ/TALAVERA LA REAL (SP000004452, 185 m, 12 km, 30 a) | **2533** | 2532 | E1 × H1 | 17.7 (août) | 3.6 | 16.9 | 16 févr. → 7 déc. (294 j) | 2538 / 17.7 | Subtropical humide et méditerranéen intérieur |
| Barcelone | ES | BARCELONA/AEROPUERTO (SP000008181, 4 m, 13 km, 30 a) | **2256** | 2260 | E1 × H0 | 21.3 (août) | 5.5 | 2.6 | 10 févr. → 12 déc. (305 j) | 2266 / 20.8 | Méditerranéen nord → **Subtropical humide et méditerranéen intérieur** ⚠ |
| Bilbao | ES | BILBAO AEROPUERTO (SPE00120611, 42 m, 4 km, 29 a) | **1703** | 1692 | E2 × H0 | 16.1 (août) | 5.1 | 7.7 | 19 févr. → 10 déc. (293 j) | 1696 / 15.8 | Océanique à été doux |
| Burgos | ES | BURGOS-VILLAFRIA (SPE00119909, 890 m, 6 km, 30 a) | **1203** | 1138 | E3 × H1 | 11.8 (août) | -0.6 | 77.1 | 29 avr. → 22 oct. (176 j) | 1143 / 11.8 | Moyenne montagne |
| Cordoue | ES | CORDOBA AEROPUERTO (SP000008410, 90 m, 8 km, 30 a) | **2821** | 2832 | E1 × H1 | 19.7 (août) | 3.7 | 12 | 12 févr. → 7 déc. (298 j) | 2831 / 19.6 | Subtropical humide et méditerranéen intérieur |
| Grenade (ES) | ES | GRANADA/AEROPUERTO (SPE00120089, 567 m, 16 km, 30 a) | **2280** | 2275 | E1 × H1 | 16.3 (juil.) | 0.1 | 48.8 | 22 mars → 17 nov. (240 j) | 2208 / 17.7 | Subtropical humide et méditerranéen intérieur (hors rayon) |
| León (Espagne) | ES | LEON VIRGEN DEL CAMINO (SPE00120224, 916 m, 7 km, 30 a) | **1234** | 1165 | E3 × H1 | 12.3 (août) | -0.7 | 72.3 | 25 avr. → 2 nov. (191 j) | 1164 / 12.3 | Moyenne montagne |
| Madrid | ES | MADRID - RETIRO (SP000003195, 667 m, 2 km, 30 a) | **2215** | 2205 | E1 × H1 | 19.5 (juil.) | 3 | 12.7 | 17 févr. → 10 déc. (296 j) | 2211 / 19.5 | Méditerranéen nord → **Subtropical humide et méditerranéen intérieur** |
| Malaga | ES | MALAGA AEROPUERTO (SP000006155, 7 m, 8 km, 30 a) | **2653** | 2654 | E1 × H0 | 22 (août) | 7.9 | 0.1 | 7 févr. → — (— j) | 2654 / 22 | Méditerranéen littoral |
| Murcia | ES | MURCIA (SPE00120323, 61 m, 4 km, 30 a) | **2864** | 2864 | E1 × H0 | 21.8 (août) | 5.3 | 2.6 | 31 janv. → 16 déc. (319 j) | 2865 / 21.8 | Aride et désertique ⚠ |
| Oviedo | ES | OVIEDO (SPE00119828, 336 m, 2 km, 30 a) | **1350** | 1328 | E2 × H1 | 15 (août) | 4.7 | 7.5 | 17 févr. → 17 déc. (303 j) | 1332 / 15 | Tempéré de plaine |
| Palma | ES | PALMA DE MALLORCA CMT (SPE00119882, 3 m, 3 km, 30 a) | **2604** | 2606 | E1 × H0 | 23 (août) | 8.3 | 0.1 | 1 févr. → — (— j) | 2608 / 22.4 | Méditerranéen littoral |
| Pampelune | ES | PAMPLONA (SPE00120359, 459 m, 5 km, 30 a) | **1617** | 1594 | E2 × H1 | 14.9 (août) | 1.5 | 36.7 | 1 avr. → 15 nov. (229 j) | 1608 / 15 | Tempéré de plaine |
| Saint-Jacques-de-Compostelle | ES | SANTIAGO DE COMPOSTELA/LABACOL (SPE00119729, 370 m, 11 km, 30 a) | **1321** | 1302 | E2 × H1 | 13.5 (août) | 4.1 | 12.4 | 9 mars → 29 nov. (265 j) | 1479 / 14.4 | Océanique doux → **Océanique à été doux** |
| Saint-Sébastien | ES | SAN SEBASTIAN - IGUELDO (SP000008027, 251 m, 5 km, 30 a) | **1434** | 1417 | E2 × H0 | 16.8 (août) | 5.9 | 5.4 | 8 févr. → 11 déc. (305 j) | 1800 / 17.8 | Océanique à été doux |
| Salamanque | ES | SALAMANCA AEROPUERTO (SP000008202, 790 m, 14 km, 30 a) | **1499** | 1453 | E2 × H1 | 12.5 (juil.) | -0.7 | 77.4 | 17 avr. → 25 oct. (191 j) | 1462 / 12.5 | Tempéré de plaine |
| Santa Cruz de Tenerife | ES | STA. CRUZ DE TENERIFE (SPE00120458, 35 m, 1 km, 30 a) | **2873** | 2875 | E1 × H0 | 22.3 (août) | 15.4 | 0 | — → — (— j) | 2879 / 22.3 | Aride et désertique |
| Santander | ES | SANTANDER/PARAYAS (SPE00119990, 5 m, 5 km, 29 a) | **1610** | 1612 | E2 × H0 | 17 (août) | 5.8 | 3.8 | 9 févr. → 16 déc. (310 j) | 1586 / 17.8 | Océanique à été doux |
| Saragosse | ES | ZARAGOZA AEROPUERTO (SP000009434, 247 m, 11 km, 30 a) | **2313** | 2308 | E1 × H1 | 18.8 (août) | 2.9 | 18.6 | 24 févr. → 4 déc. (283 j) | 2309 / 18.6 | Subtropical humide et méditerranéen intérieur |
| Séville | ES | SEVILLA/SAN PABLO (SPE00120512, 34 m, 9 km, 30 a) | **2981** | 2987 | E1 × H0 | 20.9 (août) | 6 | 1.5 | 4 févr. → 20 déc. (319 j) | 2993 / 20.7 | Méditerranéen littoral |
| Valladolid | ES | VALLADOLID (SPE00120593, 735 m, 4 km, 30 a) | **1674** | 1638 | E2 × H1 | 14.5 (août) | 0.7 | 51.5 | 7 avr. → 15 nov. (222 j) | 1642 / 14.4 | Tempéré de plaine |
| Vigo | ES | VIGO PEINADOR (SPE00120413, 261 m, 8 km, 30 a) | **1535** | 1531 | E2 × H0 | 15 (août) | 5.6 | 2.4 | 2 févr. → 11 déc. (312 j) | 1537 / 15 | Océanique à été doux |
| Vitoria | ES | VITORIA/FORONDA (SPE00119747, 513 m, 5 km, 30 a) | **1275** | 1223 | E3 × H1 | 12.7 (août) | 1.1 | 48 | 18 avr. → 5 nov. (201 j) | 1152 / 12.5 | Océanique frais |
| Helsinki | FI | HELSINKI KAISANIEMI AWS (FI000000304, 4 m, 1 km, 30 a) | **769** | 704 | E3 × H2 | 14.5 (juil.) | -6.3 | 119 | 28 avr. → 14 oct. (169 j) | 693 / 14.5 | Nordique continental → **Nordique et continental frais** |
| Joensuu | FI | LIPERI JOENSUUN LENTOASEMA (FIE00144877, 121 m, 10 km, 30 a) | **598** | 505 | E4 × H2 | 12.5 (juil.) | -12.2 | 178.9 | 19 mai → 22 sept. (126 j) | 513 / 12.5 | Subarctique et subpolaire |
| Jyväskylä | FI | JYVASKYLA LENTOASEMA (FI000002401, 139 m, 18 km, 30 a) | **551** | 464 | E4 × H2 | 11.2 (juil.) | -11.5 | 180.6 | 27 mai → 12 sept. (109 j) | 470 / 11.2 | Subarctique et subpolaire (hors rayon) |
| Kuopio | FI | SIILINJARVI KUOPION LENTOASEMA (FIE00144702, 99 m, 14 km, 30 a) | **665** | 584 | E3 × H2 | 13.7 (juil.) | -11.8 | 165 | 10 mai → 10 oct. (152 j) | 559 / 13.7 | Nordique et continental frais |
| Lahti | FI | LAHTI LAUNE (FIE00142861, 78 m, 3 km, 28 a) | **642** | 545 | E4 × H2 | 11.6 (juil.) | -9.8 | 167.2 | 24 mai → 21 sept. (119 j) | 517 / 11.7 | Subarctique et subpolaire |
| Lappeenranta | FI | LAPPEENRANTA LENTOASEMA (FIE00143231, 106 m, 2 km, 28 a) | **698** | 608 | E3 × H2 | 13.2 (juil.) | -9.6 | 161.6 | 12 mai → 3 oct. (145 j) | 599 / 13.2 | Nordique et continental frais |
| Oulu | FI | OULUNSALO OULUN LENTOASEMA (FIE00145622, 14 m, 11 km, 21 a) | **533** | 461 | E4 × H2 | 12.3 (juil.) | -12.8 | 180.8 | 19 mai → 18 sept. (122 j) | 461 / 12.4 | Subarctique et subpolaire |
| Rovaniemi | FI | ROVANIEMI RAUTATIEASEMA (FIE00146241, 85 m, 1 km, 20 a) | **538** | 461 | E4 × H2 | 12.4 (juil.) | -14.7 | 188 | 17 mai → 17 sept. (123 j) | 345 / 11.8 | Subarctique → **Subarctique et subpolaire** |
| Tampere | FI | TAMPERE SIILINKARI (FIE00143575, 96 m, 3 km, 23 a) | **717** | 645 | E3 × H2 | 14.3 (juil.) | -9.2 | 136.7 | 1 mai → 22 oct. (174 j) | 559 / 12.2 | Subarctique et subpolaire → **Nordique et continental frais** |
| Turku | FI | TURKU TURUN LENTOASEMA (FIE00142511, 49 m, 7 km, 21 a) | **697** | 617 | E4 × H2 | 12.6 (juil.) | -7.7 | 148.2 | 17 mai → 24 sept. (130 j) | 596 / 12.5 | Subarctique et subpolaire |
| Vaasa | FI | KORSNAS BREDSKARET (FIE00144296, 2 m, 28 km, 27 a) | **580** | 540 | E3 × H2 | 14.5 (juil.) | -8.4 | 128.5 | 27 avr. → 27 oct. (183 j) | 477 / 12 | Subarctique et subpolaire → **Nordique et continental frais** (hors rayon) |
| Osijek | HR | OSIJEK (HRE00105203, 88 m, 5 km, 28 a) | **1717** | 1661 | E2 × H1 | 15.8 (juil.) | -2.5 | 78.6 | 5 avr. → 29 oct. (207 j) | 1446 / 14.8 | Tempéré de plaine |
| Rijeka | HR | RIJEKA (HRE00105210, 120 m, 1 km, 30 a) | **2100** | 2093 | E1 × H1 | 19.8 (août) | 3.3 | 16.9 | 27 févr. → 3 déc. (278 j) | 2086 / 20 | Subtropical humide et méditerranéen intérieur |
| Split | HR | SPLIT MARJAN (HRE00105217, 122 m, 1 km, 30 a) | **2526** | 2522 | E1 × H0 | 22.9 (août) | 5.9 | 5.3 | 17 févr. → 16 déc. (302 j) | 2496 / 22.8 | Méditerranéen nord → **Méditerranéen littoral** |
| Zagreb | HR | ZAGREB-GRIC (HR000142360, 157 m, 0 km, 29 a) | **1878** | 1852 | E2 × H1 | 18.3 (juil.) | -0.1 | 48 | 9 mars → 23 nov. (258 j) | 1589 / 16.2 | Tempéré de plaine |
| Budapest | HU | BUDAPEST (HUE00100247, 153 m, 2 km, 30 a) | **1858** | 1822 | E2 × H1 | 18 (juil.) | -1.2 | 57.7 | 15 mars → 17 nov. (248 j) | 1623 / 16.7 | Tempéré continental → **Tempéré de plaine** |
| Debrecen | HU | DEBRECEN AIRPORT (HUE00152440, 108 m, 5 km, 30 a) | **1628** | 1568 | E2 × H1 | 16 (juil.) | -3.7 | 90.1 | 8 avr. → 22 oct. (197 j) | 1538 / 16 | Tempéré de plaine |
| Pécs | HU | PECS POGANY (HU000012942, 203 m, 8 km, 30 a) | **1665** | 1611 | E2 × H1 | 16.5 (août) | -2.4 | 76.1 | 31 mars → 2 nov. (216 j) | 1565 / 16.5 | Tempéré de plaine |
| Szeged | HU | SZEGED (HUE00152450, 82 m, 4 km, 30 a) | **1692** | 1639 | E2 × H1 | 15.5 (juil.) | -3.1 | 87.8 | 7 avr. → 25 oct. (200 j) | 1626 / 15.8 | Tempéré de plaine |
| Szombathely | HU | SZOMBATHELY (HUE00152455, 201 m, 4 km, 30 a) | **1438** | 1366 | E2 × H1 | 14.8 (juil.) | -3.3 | 93.2 | 14 avr. → 22 oct. (191 j) | 1326 / 14.8 | Tempéré de plaine |
| Dublin | IE | DUBLIN PHOENIX PARK (EI000003969, 49 m, 6 km, 24 a) | **714** | 650 | E4 × H1 | 11.6 (juil.) | 2.1 | 36.3 | 21 avr. → 6 nov. (199 j) | 806 / 13.5 | Océanique doux → **Océanique frais** ⚠ |
| Douglas (Man) | IM | RONALDSWAY (UKE00108854, 16 m, 12 km, 30 a) | **670** | 644 | E4 × H1 | 12.7 (août) | 3.8 | 10.8 | 12 mars → 28 nov. (262 j) | 650 / 12.7 | Subarctique et subpolaire |
| Reykjavik | IS | REYKJAVIK (IC000004030, 52 m, 1 km, 30 a) | **159** | 109 | E4 × H1 | 9.1 (juil.) | -1.9 | 113.3 | 13 mai → 6 oct. (146 j) | 81 / 9.1 | Subarctique → **Subarctique et subpolaire** |
| Trieste | IT | PORTOROZ-LETALISCE (SIE00115166, 2 m, 22 km, 30 a) | **1909** | 1905 | E2 × H1 | 17.3 (juil.) | 1.2 | 41.7 | 24 mars → 22 nov. (242 j) | 2189 / 21.2 | Subtropical humide et méditerranéen intérieur → **Tempéré de plaine** (hors rayon) |
| Saint-Hélier | JE | JERSEY: AIRPORT (UKE00105880, 84 m, 8 km, 30 a) | **1020** | 996 | E3 × H1 | 14.5 (août) | 4.2 | 8.8 | 22 févr. → 14 déc. (295 j) | 956 / 14.3 | Océanique frais |
| Luxembourg | LU | LUXEMBOURG AIRPORT (LU000006590, 376 m, 5 km, 30 a) | **1096** | 994 | E3 × H1 | 13.8 (juil.) | -0.9 | 67.3 | 9 avr. → 4 nov. (209 j) | 969 / 13.8 | Nordique et continental frais ⚠ |
| Monaco | MC | NICE (FRE00104120, 2 m, 20 km, 30 a) | **2164** | 2164 | E1 × H0 | 21.1 (août) | 5.8 | 1.1 | 10 févr. → 25 déc. (317 j) | 2119 / 21.4 | Méditerranéen littoral (hors rayon) |
| Amsterdam | NL | SCHIPHOL (NLE00152485, -3 m, 9 km, 30 a) | **1026** | 956 | E3 × H1 | 13.4 (juil.) | 1 | 44 | 3 avr. → 15 nov. (226 j) | 975 / 13.5 | Océanique doux → **Océanique frais** |
| Arnhem | NL | DEELEN (NLE00152497, 50 m, 9 km, 30 a) | **1000** | 909 | E3 × H1 | 12.6 (juil.) | 0 | 67.1 | 29 avr. → 29 oct. (182 j) | 926 / 12.6 | Océanique frais |
| Eindhoven | NL | EINDHOVEN (NLE00152499, 23 m, 7 km, 30 a) | **1079** | 993 | E3 × H1 | 12.9 (juil.) | 0.3 | 60 | 28 avr. → 27 oct. (182 j) | 1024 / 12.9 | Océanique frais |
| Enschede | NL | TWENTHE (NLE00152500, 33 m, 6 km, 30 a) | **966** | 868 | E3 × H1 | 12.1 (juil.) | -0.2 | 68.6 | 3 mai → 22 oct. (172 j) | 901 / 12.1 | Océanique frais |
| Groningue | NL | EELDE (NLE00152470, 5 m, 11 km, 30 a) | **904** | 814 | E3 × H1 | 12.2 (juil.) | -0.1 | 64.4 | 27 avr. → 2 nov. (189 j) | 831 / 12.2 | Océanique frais |
| Leeuwarden | NL | LEEUWARDEN (NLE00152495, 0 m, 4 km, 30 a) | **883** | 808 | E3 × H1 | 12.9 (juil.) | 0.3 | 52.9 | 21 avr. → 9 nov. (203 j) | 831 / 12.9 | Océanique frais |
| Maastricht | NL | MAASTRICHT (NLM00006380, 114 m, 8 km, 30 a) | **1126** | 1041 | E3 × H1 | 13.8 (juil.) | 0.5 | 52.3 | 11 avr. → 5 nov. (208 j) | 1039 / 13.8 | Océanique frais |
| Rotterdam | NL | ROTTERDAM (NLE00152490, -4 m, 5 km, 30 a) | **1022** | 950 | E3 × H1 | 13.4 (juil.) | 1.1 | 47.9 | 12 avr. → 9 nov. (212 j) | 953 / 13.2 | Océanique frais |
| Utrecht | NL | DE BILT (NLM00006260, 2 m, 4 km, 30 a) | **1013** | 934 | E3 × H1 | 13 (juil.) | 0.7 | 54.8 | 20 avr. → 3 nov. (197 j) | 953 / 13 | Océanique frais |
| Bergen | NO | BERGEN FLORIDA (NO000050540, 12 m, 1 km, 30 a) | **674** | 607 | E4 × H1 | 12.4 (juil.) | 0.1 | 56.1 | 12 avr. → 2 nov. (204 j) | 549 / 12.4 | Subarctique et subpolaire |
| Bodø | NO | BODOE VI (NOE00105467, 11 m, 2 km, 30 a) | **342** | 262 | E4 × H1 | 10.8 (juil.) | -3.2 | 112.8 | 5 mai → 17 oct. (164 j) | 238 / 10.8 | Subarctique et subpolaire |
| Kristiansand | NO | KJEVIK (NOE00110447, 12 m, 7 km, 30 a) | **675** | 617 | E4 × H1 | 12 (juil.) | -2.9 | 106.6 | 3 mai → 15 oct. (165 j) | 613 / 12 | Subarctique et subpolaire |
| Oslo | NO | OSLO BLINDERN (NOM00001492, 94 m, 4 km, 30 a) | **813** | 761 | E3 × H1 | 13.4 (juil.) | -4.7 | 122.2 | 25 avr. → 16 oct. (173 j) | 703 / 12.5 | Nordique continental → **Nordique et continental frais** ⚠ |
| Stavanger | NO | SOLA (NOE00109680, 7 m, 11 km, 30 a) | **624** | 552 | E4 × H1 | 12.7 (août) | -0.4 | 61.3 | 18 avr. → 30 oct. (195 j) | 644 / 13 | Océanique frais → **Subarctique et subpolaire** |
| Tromso | NO | TROMSO (NO000001026, 100 m, 1 km, 30 a) | **213** | 133 | E4 × H2 | 9.1 (juil.) | -5.6 | 168.1 | 15 mai → 5 oct. (143 j) | 112 / 9 | Subarctique → **Subarctique et subpolaire** |
| Trondheim | NO | TRONDHEIM - VOLL (NOE00111040, 127 m, 4 km, 22 a) | **510** | 428 | E4 × H1 | 11.3 (juil.) | -3.9 | 117.1 | 2 mai → 7 oct. (158 j) | 348 / 11.6 | Subarctique et subpolaire |
| Szczecin | PL | GRAMBOW-SCHWENNENZ (GME00131062, 50 m, 13 km, 22 a) | **1059** | 973 | E3 × H1 | 13.3 (août) | -2.4 | 83.3 | 23 avr. → 31 oct. (191 j) | 984 / 13.8 | Océanique frais |
| Coimbra | PT | COIMBRA (PO000008549, 141 m, 1 km, 20 a) | **1981** | 1980 | E2 × H0 | 15.9 (août) | 5.2 | 7.4 | 8 févr. → 7 déc. (301 j) | 1964 / 16 | Océanique à été doux |
| Lisbonne | PT | LISBOA GEOFISICA (PO000008535, 77 m, 1 km, 29 a) | **2246** | 2251 | E1 × H0 | 18.9 (août) | 8.7 | 0 | — → — (— j) | 2289 / 18.2 | Méditerranéen littoral |
| Porto | PT | PORTO (PO000008546, 93 m, 2 km, 20 a) | **1639** | 1648 | E2 × H0 | 15.7 (août) | 6.2 | 2.1 | 6 févr. → 19 déc. (316 j) | 1686 / 15.5 | Océanique à été doux |
| Bucarest | RO | BUCURESTI-BANEASA (ROE00108889, 90 m, 10 km, 30 a) | **1742** | 1692 | E2 × H1 | 15.6 (juil.) | -5 | 104.9 | 14 avr. → 20 oct. (189 j) | 1599 / 15.6 | Tempéré de plaine (variante seche) → **Tempéré de plaine** |
| Cluj | RO | CLUJ NAPOCA (ROE00100902, 410 m, 3 km, 30 a) | **1361** | 1270 | E2 × H2 | 14.2 (juil.) | -5.2 | 110.5 | 16 avr. → 18 oct. (185 j) | 1168 / 14.2 | Nordique et continental frais → **Continental à été chaud et court** |
| Constanța | RO | CONSTANTA (ROE00108892, 13 m, 4 km, 30 a) | **1901** | 1868 | E1 × H1 | 19.9 (août) | -1.2 | 52.5 | 17 mars → 22 nov. (250 j) | 1829 / 19.9 | Subtropical humide et méditerranéen intérieur |
| Iași | RO | IASI (ROE00108896, 102 m, 3 km, 30 a) | **1675** | 1608 | E2 × H2 | 16.3 (juil.) | -5.1 | 97.7 | 10 avr. → 22 oct. (195 j) | 1513 / 16.3 | Continental à été chaud et court |
| Belgrade | RS | BELGRADE (OBSERVATORY) (RIE00100818, 132 m, 0 km, 27 a) | **2004** | 1995 | E2 × H1 | 18.5 (août) | -0.7 | 55.6 | 16 mars → 17 nov. (246 j) | 1932 / 18.4 | Tempéré de plaine (variante seche) → **Tempéré de plaine** |
| Niš | RS | NIS (RIE00100814, 201 m, 1 km, 27 a) | **1880** | 1844 | E2 × H1 | 16.2 (juil.) | -2.5 | 77.6 | 4 avr. → 26 oct. (204 j) | 1984 / 17.2 | Tempéré de plaine |
| Novi Sad | RS | NOVI SAD (RIE00111909, 84 m, 9 km, 27 a) | **1743** | 1718 | E2 × H1 | 16.1 (juil.) | -2.5 | 79.6 | 2 avr. → 27 oct. (208 j) | 1675 / 16.1 | Tempéré de plaine |
| Arkhangelsk | RU | ARHANGELSK (RSM00022550, 8 m, 10 km, 28 a) | **543** | 435 | E4 × H2 | 11.5 (juil.) | -15.4 | 191.4 | 5 juin → 9 sept. (96 j) | 406 / 11.5 | Subarctique et subpolaire |
| Astrakhan | RU | ASTRAKAN (RSM00034880, -23 m, 7 km, 28 a) | **2066** | 2006 | E1 × H2 | 19.8 (juil.) | -6.6 | 115.2 | 5 avr. → 20 oct. (198 j) | 1936 / 19.9 | Continental à été chaud |
| Iakoutsk | RU | JAKUTSK (RSM00024959, 98 m, 2 km, 28 a) | **703** | 657 | E3 × H2 | 13 (juil.) | -39.9 | 235.9 | 27 mai → 6 sept. (103 j) | 691 / 13.1 | Nordique et continental frais |
| Iekaterinbourg | RU | EKATERINBURG (RSM00028440, 281 m, 3 km, 28 a) | **933** | 822 | E3 × H2 | 14.3 (juil.) | -15.6 | 175.4 | 12 mai → 2 oct. (143 j) | 755 / 14.4 | Nordique et continental frais |
| Ioujno-Sakhalinsk | RU | JUZHNO-SAHALINSK (RSM00032150, 22 m, 1 km, 28 a) | **710** | 659 | E3 × H2 | 13.6 (août) | -17.2 | 189.1 | 20 mai → 30 sept. (133 j) | 571 / 13.5 | Nordique et continental frais |
| Irkoutsk | RU | IRKUTSK (RSM00030710, 467 m, 5 km, 28 a) | **854** | 761 | E3 × H2 | 13.4 (juil.) | -21.6 | 201.8 | 17 mai → 21 sept. (126 j) | 682 / 13.5 | Nordique et continental frais |
| Kaliningrad | RU | KALININGRAD (RSM00026702, 21 m, 3 km, 28 a) | **990** | 921 | E3 × H1 | 13.9 (juil.) | -3.6 | 91.6 | 25 avr. → 17 oct. (175 j) | 886 / 13.9 | Océanique frais |
| Kazan | RU | KAZAN (RSM00027595, 116 m, 8 km, 28 a) | **1161** | 1088 | E3 × H2 | 15.9 (juil.) | -13 | 158.1 | 26 avr. → 7 oct. (163 j) | 1025 / 15.8 | Nordique et continental frais |
| Krasnodar | RU | KRASNODAR (RSM00034927, 29 m, 13 km, 26 a) | **2079** | 2056 | E1 × H1 | 19.4 (juil.) | -2.1 | 65.4 | 28 mars → 9 nov. (226 j) | 1966 / 19.4 | Subtropical humide et méditerranéen intérieur |
| Krasnoïarsk | RU | KRASNOJARSK (RSM00029570, 277 m, 11 km, 28 a) | **867** | 740 | E3 × H2 | 13.6 (juil.) | -19.4 | 194.3 | 17 mai → 17 sept. (122 j) | 691 / 13.7 | Nordique et continental frais |
| Moscou | RU | MOSCOW (RSM00027612, 156 m, 9 km, 28 a) | **1016** | 941 | E3 × H2 | 14.8 (juil.) | -8.9 | 143.6 | 2 mai → 7 oct. (158 j) | 780 / 13.5 | Nordique et continental frais |
| Mourmansk | RU | MURMANSK (RSM00022113, 57 m, 2 km, 28 a) | **279** | 173 | E4 × H2 | 9.6 (juil.) | -12.7 | 195 | 23 mai → 26 sept. (126 j) | 146 / 9.6 | Subarctique et subpolaire |
| Nijni Novgorod | RU | NIZNIJ NOVGOROD (RSM00027459, 161 m, 7 km, 28 a) | **1061** | 980 | E3 × H2 | 15.1 (juil.) | -11.2 | 155.9 | 1 mai → 8 oct. (160 j) | 909 / 15.1 | Nordique et continental frais |
| Novossibirsk | RU | OGURCOVO (RSM00029638, 131 m, 14 km, 28 a) | **956** | 849 | E3 × H2 | 13.9 (juil.) | -21.5 | 188.6 | 17 mai → 20 sept. (126 j) | 804 / 13.9 | Nordique et continental frais |
| Omsk | RU | OMSK (RSM00028698, 121 m, 3 km, 28 a) | **982** | 873 | E3 × H2 | 14 (juil.) | -21.2 | 183.9 | 13 mai → 24 sept. (134 j) | 859 / 14 | Nordique et continental frais |
| Oufa | RU | UFA (RSM00028722, 104 m, 9 km, 28 a) | **1050** | 967 | E3 × H2 | 13.5 (juil.) | -17 | 173.1 | 14 mai → 23 sept. (133 j) | 939 / 13.5 | Nordique et continental frais |
| Perm | RU | PERM (RSM00028224, 171 m, 3 km, 28 a) | **836** | 718 | E3 × H2 | 13.2 (juil.) | -15.9 | 182.1 | 22 mai → 22 sept. (123 j) | 670 / 13.2 | Nordique et continental frais |
| Petropavlovsk-Kamtchatski | RU | PETROPAVLOVSK-KAMCHATSKIJ (RSM00032583, 32 m, 9 km, 28 a) | **340** | 283 | E4 × H2 | 11.2 (août) | -8.8 | 174.4 | 11 mai → 24 oct. (165 j) | 229 / 11.1 | Subarctique et subpolaire |
| Rostov-sur-le-Don | RU | ROSTOV-NA-DONU (RSM00034730, 66 m, 9 km, 26 a) | **1825** | 1742 | E2 × H2 | 18.5 (juil.) | -5.4 | 101.1 | 5 avr. → 23 oct. (201 j) | 1658 / 17.9 | Continental à été chaud et court |
| Saint-Pétersbourg | RU | ST. PETERSBURG (RSM00026063, 3 m, 3 km, 28 a) | **914** | 849 | E3 × H2 | 15.4 (juil.) | -7.8 | 129.7 | 26 avr. → 17 oct. (175 j) | 813 / 15.3 | Nordique et continental frais |
| Samara | RU | SAMARA (RSM00028900, 136 m, 7 km, 28 a) | **1392** | 1306 | E2 × H2 | 16.7 (juil.) | -12.7 | 153.2 | 24 avr. → 11 oct. (171 j) | 1257 / 16.8 | Continental à été chaud et court |
| Sotchi | RU | SOTCHI (RSM00037099, 57 m, 4 km, 27 a) | **2094** | 2087 | E1 × H1 | 20.7 (août) | 3.7 | 13.3 | 5 mars → 7 déc. (278 j) | 1976 / 20.7 | Subtropical humide et méditerranéen intérieur |
| Tchita | RU | CHITA (RSM00030758, 671 m, 4 km, 28 a) | **842** | 741 | E3 × H2 | 12.7 (juil.) | -30.4 | 224.4 | 25 mai → 10 sept. (108 j) | 718 / 12.7 | Nordique et continental frais ⚠ |
| Vladivostok | RU | VLADIVOSTOK (RSM00031960, 187 m, 5 km, 28 a) | **1051** | 977 | E3 × H2 | 17.9 (août) | -15 | 147.8 | 16 avr. → 26 oct. (193 j) | 864 / 17.9 | Nordique et continental frais |
| Volgograd | RU | VOLSHSKIY GMO (RS000034561, 28 m, 6 km, 23 a) | **1836** | 1720 | E2 × H2 | 19.1 (juil.) | -8.5 | 124.4 | 8 avr. → 21 oct. (196 j) | 1698 / 19.5 | Continental à été chaud et court |
| Voronej | RU | VORONEZ (RSM00034123, 147 m, 4 km, 28 a) | **1358** | 1270 | E2 × H2 | 15.7 (juil.) | -8.6 | 131.7 | 24 avr. → 12 oct. (171 j) | 1215 / 15.6 | Nordique et continental frais → **Continental à été chaud et court** |
| Göteborg | SE | GOTEBORG A (SWE00138198, 5 m, 2 km, 27 a) | **965** | 895 | E3 × H1 | 14.5 (juil.) | -1.6 | 76.7 | 18 avr. → 25 oct. (190 j) | 861 / 14.5 | Océanique frais |
| Karlstad | SE | KARLSTAD-AIRPORT (SWE00136141, 107 m, 12 km, 30 a) | **668** | 596 | E4 × H2 | 11.7 (juil.) | -5.6 | 135.1 | 11 mai → 30 sept. (142 j) | 565 / 11.5 | Subarctique et subpolaire |
| Kiruna | SE | KIRUNA_FLYGPLATS (SWE00140904, 459 m, 6 km, 27 a) | **233** | 139 | E4 × H2 | 8.8 (juil.) | -16 | 224.3 | 1 juin → 3 sept. (94 j) | 173 / 9.1 | Subarctique et subpolaire |
| Linköping | SE | LINKOEPING-MALMSLAETT (SW000008525, 93 m, 5 km, 30 a) | **711** | 642 | E4 × H1 | 11.6 (juil.) | -4.7 | 125.5 | 10 mai → 3 oct. (146 j) | 693 / 12 | Subarctique et subpolaire |
| Luleå | SE | LULEA FLYGPLATS (SWE00140554, 17 m, 5 km, 30 a) | **498** | 437 | E4 × H2 | 12.4 (juil.) | -13.4 | 187 | 15 mai → 23 sept. (131 j) | 434 / 12.4 | Subarctique et subpolaire |
| Malmö | SE | MALMO A (SWE00137534, 20 m, 6 km, 30 a) | **942** | 878 | E3 × H1 | 13.7 (août) | -1 | 69.3 | 20 avr. → 25 oct. (188 j) | 867 / 13.7 | Nordique et continental frais ⚠ |
| Örebro | SE | OREBRO_A (SWE00138816, 53 m, 10 km, 24 a) | **760** | 700 | E3 × H2 (règle d'égalité) | 11.9 (juil.) | -5.2 | 123 | 11 mai → 29 sept. (142 j) | 748 / 12.3 | Océanique frais → **Nordique et continental frais** |
| Östersund | SE | ROSTA (SWE00140002, 360 m, 8 km, 21 a) | **418** | 342 | E4 × H2 | 10.4 (juil.) | -9.6 | 174.3 | 20 mai → 29 sept. (132 j) | 366 / 11.1 | Subarctique et subpolaire |
| Stockholm | SE | STOCKHOLM (SWM00002485, 44 m, 3 km, 30 a) | **940** | 883 | E3 × H1 | 14.8 (juil.) | -3.2 | 95.2 | 20 avr. → 1 nov. (195 j) | 816 / 14.8 | Nordique continental → **Nordique et continental frais** ⚠ |
| Sundsvall | SE | SUNDSVALLS FLYGPLATS (SWE00115961, 4 m, 16 km, 30 a) | **528** | 469 | E4 × H2 | 11.4 (juil.) | -10.3 | 182.8 | 19 mai → 25 sept. (130 j) | 510 / 11.7 | Subarctique et subpolaire (hors rayon) |
| Umeå | SE | UMEA_FLYGPLATS (SWE00140174, 14 m, 5 km, 30 a) | **458** | 393 | E4 × H2 | 10.7 (juil.) | -11 | 185.8 | 31 mai → 10 sept. (103 j) | 413 / 10.7 | Subarctique et subpolaire |
| Uppsala | SE | UPPSALA_AUT (SWE00139148, 13 m, 1 km, 30 a) | **822** | 755 | E3 × H1 | 13.1 (juil.) | -5 | 123.4 | 10 mai → 5 oct. (149 j) | 642 / 12.5 | Subarctique et subpolaire → **Océanique frais** |
| Visby | SE | VISBY_FLYGPLATS (SW000002590, 42 m, 3 km, 30 a) | **755** | 681 | E3 × H1 | 13.2 (juil.) | -2.6 | 96.3 | 10 mai → 13 oct. (156 j) | 681 / 13.2 | Océanique frais |
| Ljubljana | SI | LJUBLJANA BEZIGRAD (SIM00014015, 299 m, 2 km, 29 a) | **1586** | 1542 | E2 × H1 | 16 (juil.) | -1.7 | 73.3 | 3 avr. → 5 nov. (217 j) | 1480 / 16 | Tempéré de plaine |
| Košice | SK | KOSICE (LOE00116344, 230 m, 6 km, 30 a) | **1383** | 1291 | E2 × H1 | 14.8 (juil.) | -4.8 | 107.1 | 18 avr. → 19 oct. (184 j) | 1290 / 14.8 | Tempéré de plaine |
| Tachkent | UZ | TASHKENT (UZM00038457, 477 m, 4 km, 23 a) | **2570** | 2587 | E1 × H1 | 20 (juil.) | -1.3 | 57.4 | 22 mars → 8 nov. (231 j) | 2555 / 20.1 | Subtropical humide et méditerranéen intérieur |

### Lot 3 — Asie et Moyen-Orient : 34 villes couvertes sur 228 (2026-09-22)

39 codes (CN → TL), 200 fichiers téléchargés (cache 813), **0 échec** ; GeoNames trouve les 228 villes.

**Couverture : 34 sur 228 — la Chine seule (33/44, réseau CMA `CHM`, séries 1991-2020 à 22-23 années
complètes) et Tel Aviv (Bet Dagan).** Tout le reste est à 0 : Japon 0/27 (les 27 stations JMA `JA0` — Tokyo,
Osaka, Sapporo, Kyoto, Nagoya, Fukuoka… — n'ont aucune année complète de TMIN/TMAX ; Naha 10), Inde 0/35
(Safdarjung 1 a, Santacruz, Dum Dum, Minambakkam, Begumpet 0 ; 10 villes sans station à l'inventaire), Corée
0/12 (Seoul City, Busan 0), Taïwan et Hong Kong (rien à l'inventaire), Indonésie 0/12, Thaïlande 0/10 (Bangkok
Metropolis, Don Muang, Chiang Mai 0), Vietnam, Philippines (Science Garden 10 a), Malaisie, Singapour
(Changi 0), Birmanie, Cambodge, Laos, Bangladesh, Sri Lanka, Népal (Kathmandu Airport 10 a), Bhoutan,
Pakistan 0/10 (Lahore City, Chaklala 0), Afghanistan, Iran 0/8 (Mehrabad 5 a), Irak, Arabie saoudite 0/4
(Riyadh Obs. 8 a), Émirats (Dubai Intl 0), Oman, Qatar, Koweït (6 a), Bahreïn, Yémen, Jordanie, Liban,
Syrie, Maldives, Mongolie, Brunei, Timor. Sur les 194 villes sans station, 56 n'ont rien à l'inventaire et
**118 ont une station essayée avec ≥ 20 années complètes de TAVG** (Japon 26, Inde 22, Thaïlande 9, Iran 8,
Indonésie 8, Corée 6…) : les séries synoptiques SYNOP/GSOD du filet ont la moyenne mais pas les extrêmes
quotidiens. Villes chinoises sans station : Chengdu, Xi'an, Lanzhou, Ningbo, Shenzhen, Baotou, Jilin, Handan
(rien à l'inventaire), Qingdao 13 a, Korla 1 a, Wenzhou (Ruian 13 a). 19 des 34 villes ont 22 années
complètes, aucune 30 (les séries CMA de GHCN démarrent en 1991 avec des trous) ; distance médiane 9 km ; 5
au-delà de 15 km (Shanghai 20, Canton 26, Wuhan 21, Nanning 23, Nankin 18 — JSON seulement).

**Règle aéroport-d'abord** : aucun cas (une seule candidate par ville, la station synoptique CMA reconnue au
rang 2 par son identifiant OMM). Aucune note.

**Zones : aucune ne change.** Confirmées sur mesure : Pékin, Tianjin, Weifang, Taiyuan, Shijiazhuang (10),
Harbin, Shenyang, Changchun, Hohhot, Tongliao, Ürümqi, Yinchuan (7), Shanghai, Wuhan, Zhengzhou, Changsha,
Hangzhou, Nankin, Jinan, Nanchang, Hefei, Zunyi, Guiyang (2), Canton, Haikou, Chongqing, Nanning, Xiamen,
Fuzhou, Guilin (12), Xining (6), Tel Aviv (1). Placements gardés : **Kunming** (E1 × H1 mesuré : 2 082 GDD,
Tn janvier 4,0 °C — la règle dirait 2 ; zone 14 par placement documenté), **Lhassa** (E3 × H2 inchangé mais
la grille donnerait 6 Moyenne montagne à 3 650 m, zone 9 gardée par cases inchangées — placement à revoir).
Les GDD mesurés dépassent les pages de +60 à +200 dans tout le sud de la Chine (Guiyang +198, Fuzhou +153,
Nanning +150, Jinan +144, Zunyi +135, Haikou et Kunming +131, Changsha +128, Xiamen +126, Xining +123,
Wuhan +116, Chongqing +107) — sans changer de case ; Tianjin Tn janvier −6,5 → −7,5, Jinan −4,6 → −3,8 ;
Tel Aviv à Bet Dagan (9 km dans les terres) Tn janvier 7,9 contre 9,6 en ville.

**Cellules du CSV** : 20 lignes, 290 cellules (`cities.json` : 20 villes) ; 9 villes couvertes non modifiées,
5 hors rayon.

| Ville | Pays | Station GHCN (ID, alt., distance, années complètes) | GDD quotidien | GDD mensuel | Cases | Tn mois chaud | Tn mois froid | Gel (j/an) | Dernière → première gelée (sans gel) | CSV avant (GDD / Tn chaud) | Zone |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Canton | CN | GUANGZHOU (CHM00059287, 71 m, 26 km, 22 a) | **3694** | 3693 | E1 × H0 | 25.8 (juil.) | 10.4 | 0 | — → 23 déc. (— j) | 3539 / 25.8 | Subtropical chaud à hiver doux (hors rayon) |
| Changchun | CN | CHANGCHUN (CHM00054161, 238 m, 9 km, 22 a) | **1635** | 1545 | E2 × H2 | 19.5 (juil.) | -18.8 | 161.7 | 22 avr. → 10 oct. (171 j) | 1532 / 19.7 | Continental à été chaud et court |
| Changsha | CN | CHANGSHA (CHM00057687, 68 m, 11 km, 23 a) | **3092** | 3095 | E1 × H1 | 25.9 (juil.) | 2.6 | 12.1 | 9 févr. → 13 déc. (307 j) | 2969 / 26 | Subtropical humide et méditerranéen intérieur |
| Chongqing | CN | CHONGQING (CHM00057516, 416 m, 9 km, 22 a) | **3105** | 3113 | E1 × H0 | 25.2 (juil.) | 6 | 0.1 | 24 janv. → 27 déc. (337 j) | 3008 / 25.4 | Subtropical chaud à hiver doux |
| Fuzhou | CN | FUZHOU (CHM00058847, 14 m, 3 km, 22 a) | **3403** | 3409 | E1 × H0 | 25.9 (juil.) | 8.5 | 0.1 | 1 janv. → 26 déc. (359 j) | 3256 / 26 | Subtropical chaud à hiver doux |
| Guilin | CN | GUILIN (CHM00057957, 174 m, 6 km, 22 a) | **3282** | 3280 | E1 × H0 | 25 (juil.) | 5.7 | 1.5 | 23 janv. → 23 déc. (334 j) | 3188 / 25.2 | Subtropical chaud à hiver doux |
| Guiyang | CN | GUIYANG (CHM00057816, 1223 m, 2 km, 22 a) | **2273** | 2261 | E1 × H1 | 20.3 (juil.) | 1.9 | 19.4 | 25 févr. → 14 déc. (292 j) | 2063 / 20.2 | Subtropical humide et méditerranéen intérieur |
| Haikou | CN | HAIKOU (CHM00059758, 24 m, 11 km, 22 a) | **3897** | 3899 | E1 × H0 | 25.8 (juil.) | 15.8 | 0 | — → — (— j) | 3764 / 25.9 | Subtropical chaud à hiver doux |
| Hangzhou | CN | HANGZHOU (CHM00058457, 43 m, 7 km, 22 a) | **3017** | 3019 | E1 × H1 | 25.5 (juil.) | 2 | 19.3 | 17 févr. → 11 déc. (297 j) | 2933 / 25.6 | Subtropical humide et méditerranéen intérieur |
| Harbin | CN | HARBIN (CHM00050953, 143 m, 9 km, 23 a) | **1537** | 1476 | E2 × H2 | 19.1 (juil.) | -22.6 | 171 | 24 avr. → 8 oct. (167 j) | 1480 / 19.3 | Continental à été chaud et court |
| Hefei | CN | HEFEI (CHM00058321, 36 m, 5 km, 22 a) | **2912** | 2903 | E1 × H1 | 25.3 (juil.) | -0.4 | 35.4 | 28 févr. → 4 déc. (279 j) | 2835 / 25.4 | Subtropical humide et méditerranéen intérieur |
| Hohhot | CN | HOHHOT (CHM00053463, 1065 m, 3 km, 22 a) | **1583** | 1491 | E2 × H2 | 17.4 (juil.) | -15.5 | 161.1 | 20 avr. → 10 oct. (172 j) | 1477 / 17.4 | Continental à été chaud et court |
| Jinan | CN | JINAN (CHM00054823, 169 m, 9 km, 23 a) | **2712** | 2706 | E1 × H1 | 23.5 (juil.) | -3.8 | 75 | 17 mars → 15 nov. (242 j) | 2561 / 23.3 | Subtropical humide et méditerranéen intérieur |
| Kunming | CN | KUNMING (CHM00056778, 1892 m, 4 km, 22 a) | **2079** | 2081 | E1 × H1 | 17.6 (juil.) | 4 | 2.1 | 25 janv. → 22 déc. (330 j) | 1951 / 17.6 | Tropical d'altitude ⚠ |
| Lhassa | CN | LHASA (CHM00055591, 3650 m, 4 km, 23 a) | **994** | 941 | E3 × H2 | 11.5 (juil.) | -7.2 | 141.6 | 15 avr. → 24 oct. (192 j) | 964 / 11.7 | Subarctique et subpolaire ⚠ |
| Nanchang | CN | NANCHANG (CHM00058606, 50 m, 11 km, 23 a) | **3203** | 3207 | E1 × H1 | 26.3 (juil.) | 3.3 | 9 | 6 févr. → 18 déc. (316 j) | 3140 / 26.4 | Subtropical humide et méditerranéen intérieur |
| Nankin | CN | NANJING (CHM00058238, 15 m, 18 km, 22 a) | **2843** | 2839 | E1 × H1 | 25 (juil.) | -0.4 | 42.2 | 9 mars → 29 nov. (265 j) | 2777 / 25.1 | Subtropical humide et méditerranéen intérieur (hors rayon) |
| Nanning | CN | NANNING (CHM00059431, 126 m, 23 km, 22 a) | **3610** | 3609 | E1 × H0 | 25.2 (juil.) | 9.8 | 0.2 | 7 janv. → 23 déc. (350 j) | 3456 / 25.2 | Subtropical chaud à hiver doux (hors rayon) |
| Pékin | CN | BEIJING (CHM00054511, 55 m, 10 km, 22 a) | **2453** | 2440 | E1 × H2 | 22.8 (juil.) | -7.1 | 111.8 | 22 mars → 8 nov. (231 j) | 2396 / 22.6 | Continental à été chaud |
| Shanghai | CN | SHANGHAI (CHM00058362, 4 m, 20 km, 23 a) | **2895** | 2891 | E1 × H1 | 25.8 (juil.) | 2 | 19.7 | 22 févr. → 13 déc. (293 j) | 2909 / 26.2 | Subtropical humide et méditerranéen intérieur (hors rayon) |
| Shenyang | CN | SHENYANG (CHM00054342, 43 m, 10 km, 23 a) | **1868** | 1769 | E2 × H2 | 20.5 (juil.) | -17.4 | 151.7 | 15 avr. → 15 oct. (183 j) | 1761 / 20.6 | Continental à été chaud et court |
| Shijiazhuang | CN | SHIJIAZHUANG (CHM00053698, 81 m, 5 km, 23 a) | **2656** | 2660 | E1 × H2 | 23.4 (juil.) | -5.3 | 93.6 | 13 mars → 14 nov. (246 j) | 2598 / 23.5 | Continental à été chaud |
| Taiyuan | CN | TAIYUAN (CHM00053772, 779 m, 10 km, 22 a) | **1937** | 1899 | E1 × H2 | 19 (juil.) | -10.6 | 136 | 12 avr. → 20 oct. (191 j) | 1837 / 19.1 | Continental à été chaud |
| Tianjin | CN | TIANJIN (CHM00054527, 5 m, 5 km, 23 a) | **2484** | 2507 | E1 × H2 | 23 (juil.) | -7.5 | 110 | 21 mars → 9 nov. (232 j) | 2458 / 23.6 | Continental à été chaud |
| Tongliao | CN | TONGLIAO (CHM00054135, 180 m, 1 km, 23 a) | **1768** | 1678 | E2 × H2 | 19.7 (juil.) | -17.7 | 162.6 | 20 avr. → 13 oct. (177 j) | 1676 / 19.9 | Continental à été chaud et court |
| Ürümqi | CN | WU LU MU QI (CHM00051463, 947 m, 4 km, 23 a) | **1875** | 1767 | E2 × H2 | 19.2 (juil.) | -16 | 146.1 | 14 avr. → 20 oct. (189 j) | 1699 / 19.3 | Continental à été chaud et court |
| Weifang | CN | WEIFANG (CHM00054843, 22 m, 10 km, 23 a) | **2336** | 2331 | E1 × H2 | 22.4 (juil.) | -6.9 | 111.7 | 7 avr. → 8 nov. (215 j) | 2312 / 22.5 | Continental à été chaud |
| Wuhan | CN | WUHAN (CHM00057494, 34 m, 21 km, 22 a) | **3100** | 3094 | E1 × H1 | 26.3 (juil.) | 0.9 | 21.7 | 17 févr. → 12 déc. (298 j) | 2978 / 26.2 | Subtropical humide et méditerranéen intérieur (hors rayon) |
| Xiamen | CN | XIAMEN (CHM00059134, 18 m, 0 km, 22 a) | **3364** | 3370 | E1 × H0 | 25.5 (juil.) | 10.3 | 0 | — → — (— j) | 3246 / 25.6 | Subtropical chaud à hiver doux |
| Xining | CN | XINING (CHM00052866, 2296 m, 1 km, 23 a) | **908** | 863 | E3 × H2 | 11.4 (juil.) | -14.6 | 172.2 | 28 avr. → 10 oct. (166 j) | 742 / 11.6 | Moyenne montagne |
| Yinchuan | CN | YINCHUAN (CHM00053614, 1112 m, 6 km, 23 a) | **1838** | 1786 | E2 × H2 | 18.5 (juil.) | -12.4 | 141.6 | 15 avr. → 18 oct. (187 j) | 1766 / 18.6 | Continental à été chaud et court |
| Zhengzhou | CN | ZHENGZHOU (CHM00057083, 111 m, 5 km, 22 a) | **2671** | 2673 | E1 × H1 | 23.5 (juil.) | -3.4 | 73.9 | 15 mars → 18 nov. (248 j) | 2684 / 23.8 | Subtropical humide et méditerranéen intérieur |
| Zunyi | CN | ZUNYI (CHM00057713, 845 m, 3 km, 22 a) | **2521** | 2519 | E1 × H1 | 21.9 (juil.) | 2.7 | 8.2 | 4 févr. → 18 déc. (317 j) | 2387 / 22 | Subtropical humide et méditerranéen intérieur |
| Tel Aviv | IL | BET DAGAN (ISE00105694, 30 m, 9 km, 26 a) | **3009** | 3051 | E1 × H0 | 23 (août) | 7.9 | 0.2 | 28 janv. → — (— j) | 3053 / 23.7 | Méditerranéen littoral |

### Lot 4 — Afrique : 0 ville couverte sur 125 (2026-09-22)

55 codes (ZA → MR), 91 fichiers téléchargés (cache 904), **0 échec** ; GeoNames trouve les 125 villes
(« Gqeberha (Port Elizabeth) », « Saint-Denis (Réunion) », « Victoria (Seychelles) », « Saint-Louis (SN) »
résolus). **Aucune station GHCN-Daily n'a 20 années complètes de TMIN et TMAX à ≤ 30 km d'une ville
africaine du CSV** : 41 villes n'ont rien à l'inventaire (Le Caire, Kampala, Port-Louis…), 84 ont des
candidates incomplètes — presque toutes des aéroports synoptiques `M` / GSN à 0 année complète (Cape Town
Intl, Johannesburg Intl, Port Elizabeth Intl, Murtala Muhammed, Addis-Abeba Bole, Jomo Kenyatta, Dagoretti,
Dar es Salaam, Alger-Port, Anfa, Menara, Carthage, N'Djili, Kutsaga, Ivato, Gillot, Kotoka, Félix
Houphouët-Boigny, Dakar-Yoff…), quelques séries partielles (Durban Intl 8 a, Pretoria Irene 13, Windhoek 13,
Alger-Dar El Beida 8, Pretoria Met 6). 47 villes ont une station essayée avec ≥ 20 années complètes de
TAVG (Afrique du Sud 6, Maroc 5, Algérie 4…) : la moyenne synoptique existe, pas les extrêmes. Les 125
villes sont `missing` dans `climate-normals-ghcn.json` avec la raison ; **le CSV, `cities.json` et
`climate-zones.md` ne changent pas** ; l'Afrique entière relève d'ERA5-Land (ou des services nationaux :
SAWS, Météo-Maroc, ONM, INM, EMA). Aucune règle aéroport, aucune zone tranchée.

**Bilan des quatre lots : 221 villes couvertes sur 826** (lot 1 : 49/201, lot 2 : 138/272, lot 3 : 34/228,
lot 4 : 0/125), 735 fichiers téléchargés sans échec, 107 lignes du CSV mises à jour (1 688 cellules), 28
zones changées (20 libellés anciens harmonisés ou placements documentés appliqués, 8 sur mesure : Veracruz,
Aguascalientes, Cluj, Voronej, Tampere, Uppsala, Örebro, Stavanger) ;
605 villes sans station, dont **300 ont une station synoptique à ≤ 30 km avec ≥ 20 années complètes de
TAVG** (mais TMIN/TMAX un jour sur deux) et 222 n'ont rien à l'inventaire. Avec les 102 villes américaines
du pilote : 323 villes sur 928 par GHCN-Daily. Liste des villes sans station : `climate-normals-ghcn.json`
(`missing: true`, `reason`).

### Voie synoptique — TAVG complet, TMIN/TMAX partiels (2026-09-22)

**Constat.** 300 des 605 villes sans station avaient une station GHCN synoptique à ≤ 30 km dont le **TAVG
quotidien** (moyenne 24 h du message SYNOP) est complet sur 20-30 années, mais dont TMIN et TMAX ne sont
présents qu'une partie des jours — le message de 06 h ou de 18 h UTC manque un jour sur deux, parfois plus
(Tokyo : TMIN 208 jours par an, TMAX 342 ; Delhi : 312 / 330 ; Naha : 269 / 354). La règle des 330 jours de
TMIN et TMAX les écartait toutes : Japon 0/27, Inde 0/35, Corée 0/12, Italie 1/28, Afrique 0/125, Amérique du
Sud presque entière. Décision (étape 6c) : une **résolution `synoptic`**, honnête sur ce qu'elle mesure.

**Méthode** (`tools/refs/src/climate/normals-synoptic.ts`, `normalsFromSynoptic()`, testée sur un jeu
synthétique : TAVG complet, TMIN un jour sur deux, TMAX trois jours sur quatre, mois à 8 jours → année exclue,
hémisphère Sud). `tm` quotidien = TAVG → `gddSummerDaily` et `gddYearDaily` valides ; `gddSummerMonthly` sur
les douze moyennes mensuelles de TAVG. `tn` / `tx` mensuels = moyennes des jours observés, sous un
**plancher** : une année n'est comptée que si TAVG y a ≥ 330 jours et si TMIN comme TMAX y ont soit ≥ 330
jours, soit **≥ 10 jours observés chaque mois** ; il faut **≥ 20 années comptées**, sinon la ville reste
`missing` (« TMIN/TMAX trop clairsemés ») ; les moyennes ne prennent que les jours des années comptées.
**Gelées non mesurées** : un TMIN un jour sur deux rate la moitié des gelées — `frostDays`, dates de gelées,
jours sans gel et années sans gelée de printemps sont `null`. Pluie : PRCP complet (≥ 330 jours dans ≥ 20 années
comptées) → rr mensuel, `rrYear`, `rrWarmHalf`, `dryMonths` comme en quotidien, sur ces années-là ; sinon tout à
`null` — l'aridité et la mousson se lisent alors sur les colonnes de pluie déjà dans le CSV (pages Wikipédia),
la grille n'est pas changée. `years` = années comptées ; `note` = « voie synoptique : TAVG quotidien complet sur
N années, TMIN n j/an, TMAX m j/an en moyenne (gelées non mesurées ; PRCP incomplet, pluie non mesurée) ».
**Priorité** : la voie quotidienne reste préférée ; la voie synoptique n'est tentée (`selectStation()`) que si
aucune candidate à ≤ 30 km n'est complète en TMIN + TMAX, sur les mêmes candidates dans le même ordre —
aéroport d'abord à ≤ 15 km, garde-fou d'altitude ± 300 m ; `--synoptic=off` rend l'ancien comportement.
Schéma : `resolution: 'daily' | 'monthly' | 'synoptic'`, `frostDays`, `rrYear`, `rrWarmHalf`, `dryMonths` et
`rr` mensuel nullables (synoptique seulement). CSV (règle de la revue du 2026-09-22, après le constat du biais ci-dessous) : **une normale synoptique ne
remplace jamais des valeurs issues de 12 moyennes mensuelles officielles** (`page_12moyennes` renseigné — normales
d'un service météo national reprises par la page) : la page reste la référence pour `tn_mois_chaud_C`,
`tx_mois_chaud_C`, `tmoy_mois_chaud_C`, `tmin_moyen_mois_froid_C`, `mois_le_plus_froid`,
`gdd_base10_ete_12moyennes`, `gdd_annuel`, `mois_tn_sup_12C_12moyennes`, `mois_tn_sup_18C`,
`zone_capi_groupe_initial`, `cases`, `modificateurs` ; la voie synoptique n'y apporte que
`gdd_base10_ete_quotidien` (GDD sur TAVG, fiable), `station_normales` « (synoptique : TAVG quotidien, N années
comptées) », `source` « ; NOAA GHCN-Daily synoptique, station ID », `licence`, et une phrase de remarque
« synoptique GHCN <station> : Tn janv. X (page Y) … — biais d'échantillonnage, page gardée » ; un libellé ancien
de zone reste harmonisé vers le placement documenté (ce n'est pas une mesure). Elle remplace en revanche les
lignes au **modèle à deux points** (`gdd_modele_2points` sans 12 moyennes : des moyennes de jours observés valent
mieux qu'une interpolation) — aucune parmi les 107 lignes des quatre lots (toutes ont une page à 12 moyennes).
Les quatre colonnes de gel ne sont jamais touchées. L'aridité et la mousson des villes synoptiques (modificateurs,
zones 13 et 3/4) se lisent sur les colonnes de pluie du CSV quand PRCP est incomplet (151 villes sur 164). Rejeu : les entrées `missing` de la
liste sont retirées (`tmp/syn-drop-missing.mjs`) puis `normals:ghcn --country XX` pour chaque pays — les
villes déjà couvertes gardent leur station, les autres repassent par la voie quotidienne (cache, 0
téléchargement) puis la voie synoptique.

**Limites.** (1) Les TMIN synoptiques ne sont pas les extrêmes des services nationaux : sur les stations JMA et
KMA, les jours où TMIN est présent sont en moyenne plus chauds de 0,3 à 0,8 °C (TAVG) que les jours où il
manque (`tmp/syn-bias.mjs`) et les Tn du mois froid sortent de 0,3 à 1,9 °C **sous** les normales JMA des pages
(Tokyo 1,9 contre 1,2 ; Sapporo −7,1 contre −6,4 ; Kushiro −11,7 contre −9,8) — écarts signalés dans la remarque
(« Tn mois froid X (page Y) »). Sur les stations IMD (TMIN à 300-315 jours) l'écart est ≤ 0,3 °C. (2) Sans gel
mesuré, la case H se lit sur la seule Tn du mois froid — comme pour les 1 000 villes venues des pages. (3) Sans
PRCP, les modificateurs aride / mousson viennent du CSV (63 villes sur 76 au lot 3) ou manquent (12 villes du
Japon sans colonnes de pluie : ni « aride » ni « mousson » possibles — sans effet sur leur zone).

#### Lot 3 — Asie et Moyen-Orient : 34 → 110 villes couvertes sur 228 (2026-09-22)

39 codes rejoués, 0 téléchargement (toutes les candidates étaient en cache), 0 échec. **76 villes** passent en
résolution synoptique : Japon 0 → 26 (sur 27 ; Koriyama : Fukushima Arpt à 0 année), Inde 0 → 11, Thaïlande
0 → 8, Corée 0 → 5, Indonésie 0 → 5, Arabie saoudite 0 → 4, Iran 0 → 3, Philippines 0 → 3, Émirats 2, Oman 2,
Chine +1 (Korla), Viêt Nam 1, Malaisie 1, Corée du Nord 1, Qatar 1, Bahreïn 1, Brunei 1. Aucune règle
aéroport-d'abord (une candidate par ville presque partout, station synoptique OMM). 118 villes restent sans
station : 56 sans candidate à l'inventaire (Chengdu, Xi'an, Kanpur, Daegu, Gwangju, Bandung, Hong Kong,
Singapour…), 62 à candidates trop clairsemées — dont **13 à 18-19 années comptées** (Calcutta 19, Chennai 19,
Hyderabad 19, Jaipur 19, Nagpur 19, Amritsar 19, Jakarta 18 (Soekarno-Hatta), Denpasar 18, Pontianak 19,
Chiang Mai 19, Kuala Lumpur, George Town, Alep) : la règle des 20 années est tenue, pas abaissée. Pakistan 0/10
(TMIN à 6-11 années comptées), Taïwan, Bangladesh, Irak, Myanmar, Sri Lanka, Népal : rien d'exploitable.
Séries : 20 à 30 années comptées (médiane 25 ; JMA 23-28, IMD 20-30) ; distance médiane 3 km ; 7 villes hors
rayon (Guwahati 19, Pyongyang 22, Makassar 17, Djeddah 23, Abha 16, Dubaï 21, Abou Dabi 26 : JSON seulement).
Pluie GHCN complète pour une seule ville (Naha, 2 179 mm) ; 63 lisent la pluie du CSV, 12 n'en ont pas.

**Zones** (`tmp/syn-compare.mts`, mêmes règles que les lots quotidiens) (→ zone = ce que la règle dirait sur la mesure synoptique ; la zone du CSV reste celle de la page — voir Revue) : **1 changée** — Naha
(libellé « hors périmètre » → 12 par les cases de la page, E1 nuits chaudes × H0 ; mesuré E1 × H0 à Tn janvier
14,7). La règle dirait aussi **Ubon Ratchathani et Khon Kaen 12** (Tn du mois froid 17,8 et 17,6 °C sur mesure,
la page 18,1 : limite E0/E1) et **Tabriz 13** (E1 × H1 à Tn janvier −4,9 °C, la page −5,3, seuil H2 à −5 ;
aride sur les 259 mm du CSV) — ces trois villes restent en 11 et 10 sur les 12 moyennes de leur page, la
remarque dit la mesure. Placements gardés (⚠) : Bangalore
(zone 14 documentée, cases E1 × H0 inchangées, classify() dirait 12), Dehradun (cases E1 × H0 inchangées, la
règle dirait 1), Djeddah et Abha (hors rayon, cases inchangées). 72 zones confirmées : Tokyo, Osaka, Sendai,
Nagano en 2 (E1 × H1 : Tn janvier 1,9 / 2,4 / −1,8 / −4,6) ; Sapporo, Morioka en 7 ; Kushiro, Asahikawa en 8 ;
Séoul, Chuncheon, Korla en 10 ; Delhi, Indore, Jodhpur, Surat, Pune, Bhopal, Patna, Udon Thani, Chiang Rai,
Haiphong en 12 ; Bangkok, Phuket, Manille, Cebu, Surabaya, Medan, Palembang, Semarang, Coimbatore, Salalah,
Bandar Seri Begawan en 11 ; Riyad, Médine, Mashhad, Doha, Manama, Dubaï, Abou Dabi, Mascate en 13 ; Baguio en
14. Règle d'égalité : aucune ville synoptique de part et d'autre d'un seuil (`tmp/world-equality.mts`, 399
villes). Écarts notables avec les pages : Tokyo +132 GDD (2 548 contre 2 416, Tn août 24,5 contre 23,5 : nuits
> 24 °C), Okayama +129, Bangalore −181, Coimbatore −208, Doha −166, Pune −144, Chiraz +82 (Tn juillet 21,5
contre 20,6), Bandar Seri Begawan Tn +1,5.

**CSV** : 52 lignes à ≤ 15 km avaient reçu les valeurs synoptiques (587 cellules) ; après la revue, ces lignes
et les 17 autres villes à ≤ 15 km (69 au total) portent seulement `gdd_base10_ete_quotidien`, la station, la
source, la licence et la remarque « synoptique GHCN … : Tn X (page Y) — page gardée » ; 7 villes hors rayon :
JSON seulement. `climate-zones.md` : Tokyo/Osaka/Sendai/Nagano (zone 2) et Sapporo/Morioka (zone 7)
« confirmés en synoptique ».

| Ville | Pays | Station GHCN (ID, alt., distance, années comptées) | TMIN / TMAX (j/an) | GDD quotidien (TAVG) | GDD mensuel | Cases | Tn mois chaud | Tn mois froid | Pluie | CSV avant (GDD / Tn chaud / Tn froid) | Zone |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Abou Dabi | AE | ABU DHABI INTL (AEM00041217, 26.8 m, 26 km, 23 a) | 258 / 301 | **4777** | 4778 | E1 × H0 | 29.9 (août) | 13.3 | CSV | 4821 / 30.2 / 13.8 | Aride et désertique (hors rayon) |
| Dubaï | AE | DUBAI INTL (AEM00041194, 10.4 m, 21 km, 23 a) | 246 / 302 | **4823** | 4824 | E1 × H0 | 31.2 (août) | 15 | CSV | 4751 / 30.4 / 14.3 | Aride et désertique (hors rayon) |
| Manama | BH | BAHRAIN (INT. AIRPO (BA000041150, 2 m, 8 km, 20 a) | 239 / 293 | **4709** | 4709 | E1 × H0 | 31.4 (août) | 14.3 | CSV | 4723 / 31.5 / 14.5 | Aride et désertique |
| Bandar Seri Begawan | BN | BRUNEI INTL (BXM00096315, 22.3 m, 6 km, 25 a) | 255 / 291 | **3823** | 3827 | E0 × H0 | 24.3 (mai) | 23.6 | CSV | 3800 / 22.8 / 22.1 | Tropical de plaine |
| Korla | CN | KORLA (CHM00051656, 933 m, 2 km, 24 a) | 271 / 355 | **2424** | 2391 | E1 × H2 | 20 (juil.) | -12.1 | CSV | 2377 / 20.7 / -11.8 | Continental à été chaud |
| Makassar | ID | HASANUDDIN (IDM00097180, 14.3 m, 17 km, 21 a) | 212 / 283 | **3621** | 3624 | E0 × H0 | 23.4 (déc.) | 21.1 | CSV | 3839 / 25.4 / 24 | Tropical de plaine (hors rayon) |
| Medan | ID | POLONIA (IDM00096035, 34.7 m, 3 km, 26 a) | 251 / 295 | **3707** | 3733 | E0 × H0 | 24.1 (mai) | 23.1 | CSV | 3733 / 24.4 / 23.4 | Tropical de plaine |
| Palembang | ID | SULTAN MAHMUD BADARUDDIN II (IDM00096221, 14.9 m, 5 km, 22 a) | 258 / 288 | **3558** | 3656 | E0 × H0 | 24 (mai) | 22.8 | CSV | 3585 / 24.2 / 23 | Tropical de plaine |
| Semarang | ID | ACHMAD YANI (IDM00096839, 3 m, 6 km, 22 a) | 246 / 295 | **3730** | 3794 | E0 × H0 | 24.7 (avr.) | 23.1 | CSV | 3764 / 25.3 / 23.3 | Tropical de plaine |
| Surabaya | ID | SURABAYA JUANDA (IDM00096935, 3 m, 15 km, 24 a) | 246 / 310 | **3809** | 3851 | E0 × H0 | 24.9 (nov.) | 22.2 | CSV | 3822 / 25.4 / 22.8 | Tropical de plaine |
| Bangalore | IN | BANGALORE (IN009010100, 921 m, 1 km, 30 a) | 306 / 335 | **3083** | 3100 | E1 × H0 | 22.2 (avr.) | 16 | CSV | 3279 / 22.1 / 16.1 | Tropical d'altitude ⚠ |
| Bhopal | IN | BHOPAL/BAIRAGARH (IN011351500, 523 m, 6 km, 23 a) | 306 / 327 | **3868** | 3955 | E1 × H0 | 26.4 (mai) | 10.2 | CSV | 3996 / 26.6 / 10.6 | Subtropical chaud à hiver doux |
| Coimbatore | IN | COIMBATORE/PEELAMED (IN020031700, 399 m, 10 km, 30 a) | 298 / 319 | **3595** | 3637 | E0 × H0 | 24 (avr.) | 19.1 | CSV | 3851 / 24.1 / 19.2 | Tropical de plaine |
| Dehradun | IN | DEHRADUN (IN023160900, 682 m, 1 km, 20 a) | 308 / 333 | **3420** | 3440 | E1 × H0 | 23.5 (juil.) | 6.3 | CSV | 3482 / 23.6 / 6.6 | Subtropical chaud à hiver doux ⚠ |
| Delhi | IN | NEW DELHI/SAFDARJUN (IN022021900, 216 m, 8 km, 28 a) | 312 / 330 | **4301** | 4322 | E1 × H0 | 27.6 (juin) | 7.3 | CSV | 4356 / 27.7 / 7.5 | Subtropical chaud à hiver doux |
| Guwahati | IN | GAUHATI (IN003041800, 54 m, 19 km, 23 a) | 307 / 334 | **3696** | 3761 | E1 × H0 | 25.9 (juil.) | 10.7 | CSV | 3847 / 25.9 / 10.8 | Subtropical chaud à hiver doux (hors rayon) |
| Indore | IN | INDORE (IN011170400, 567 m, 3 km, 22 a) | 308 / 324 | **3701** | 3800 | E1 × H0 | 24.6 (mai) | 10 | CSV | 3856 / 24.6 / 10.3 | Subtropical chaud à hiver doux |
| Jodhpur | IN | JODHPUR (IN019180500, 224 m, 4 km, 21 a) | 315 / 334 | **4486** | 4578 | E1 × H0 | 28.6 (juin) | 9.5 | CSV | 4572 / 27.8 / 9.6 | Subtropical chaud à hiver doux |
| Patna | IN | PATNA (IN004102500, 60 m, 4 km, 23 a) | 302 / 306 | **4249** | 4302 | E1 × H0 | 26.8 (juin) | 8.6 | CSV | 4233 / 26.7 / 9.2 | Subtropical chaud à hiver doux |
| Pune | IN | POONA (IN012190100, 559 m, 2 km, 23 a) | 314 / 344 | **3425** | 3443 | E1 × H0 | 23 (juin) | 10.9 | CSV | 3585 / 23.1 / 11.2 | Subtropical chaud à hiver doux |
| Surat | IN | SURAT (IN005171200, 12 m, 1 km, 20 a) | 313 / 336 | **4051** | 4103 | E1 × H0 | 27.4 (juin) | 14.9 | CSV | 4169 / 27.4 / 15.2 | Subtropical chaud à hiver doux |
| Chiraz | IR | SHIRAZ (IR000040848, 1481 m, 9 km, 26 a) | 313 / 346 | **3287** | 3299 | E1 × H1 | 21.5 (juil.) | 0.2 | CSV | 3217 / 20.6 / -0.2 | Subtropical humide et méditerranéen intérieur |
| Mashhad | IR | MASHHAD (IR000040745, 999 m, 4 km, 26 a) | 307 / 338 | **2626** | 2626 | E1 × H1 | 20.7 (juil.) | -2 | CSV | 2617 / 20.9 / -1.8 | Aride et désertique |
| Tabriz | IR | TABRIZ (IR000040706, 1361 m, 1 km, 28 a) | 299 / 341 | **2236** | 2216 | E1 × H1 | 20.3 (août) | -4.9 | CSV | 2223 / 20.1 / -5.3 | Continental à été chaud → **Aride et désertique** |
| Akita | JP | AKITA (JA000047582, 7 m, 1 km, 25 a) | 192 / 333 | **1831** | 1787 | E2 × H1 | 21.1 (août) | -2.7 | CSV | 1799 / 21.6 / -2.1 | Tempéré de plaine |
| Asahikawa | JP | ASAHIKAWA (JA000047407, 116 m, 0 km, 25 a) | 193 / 340 | **1213** | 1148 | E3 × H2 | 16.4 (août) | -12.7 | CSV | 1152 / 16.9 / -11.8 | Nordique et continental frais |
| Fukuoka | JP | FUKUOKA (JA000047807, 15 m, 4 km, 25 a) | 197 / 349 | **2714** | 2712 | E1 × H1 | 25.2 (août) | 3.3 | — | 2716 / 25.4 / 3.9 | Subtropical humide et méditerranéen intérieur |
| Hiroshima | JP | HIROSHIMA (JA000047765, 53 m, 2 km, 24 a) | 199 / 347 | **2651** | 2655 | E1 × H1 | 24.8 (août) | 1.3 | — | 2658 / 25.1 / 1.6 | Subtropical humide et méditerranéen intérieur |
| Kagoshima | JP | KAGOSHIMA (JA000047827, 32 m, 2 km, 25 a) | 199 / 348 | **2966** | 2965 | E1 × H1 | 25.7 (août) | 4 | — | 2967 / 26 / 4.9 | Subtropical humide et méditerranéen intérieur |
| Kanazawa | JP | KANAZAWA (JA000047605, 33 m, 2 km, 25 a) | 200 / 337 | **2333** | 2317 | E1 × H1 | 23.8 (août) | 0.4 | CSV | 2322 / 24.1 / 1 | Subtropical humide et méditerranéen intérieur |
| Kumamoto | JP | KUMAMOTO (JA000047819, 39 m, 1 km, 28 a) | 197 / 346 | **2773** | 2782 | E1 × H1 | 24.5 (août) | 0.7 | CSV | 2777 / 24.8 / 1.6 | Subtropical humide et méditerranéen intérieur |
| Kushiro | JP | KUSHIRO (JA000047418, 16 m, 5 km, 25 a) | 192 / 326 | **761** | 712 | E3 × H2 | 15.3 (août) | -11.7 | — | 735 / 15.7 / -9.8 | Nordique et continental frais |
| Kyoto | JP | KYOTO (JA000047759, 46 m, 2 km, 28 a) | 196 / 346 | **2609** | 2625 | E1 × H1 | 24.4 (août) | 0.9 | CSV | 2628 / 24.7 / 1.5 | Subtropical humide et méditerranéen intérieur |
| Matsuyama | JP | MATSUYAMA (JA000047887, 34 m, 2 km, 26 a) | 207 / 351 | **2644** | 2641 | E1 × H1 | 24.4 (août) | 1.9 | CSV | 2634 / 24.6 / 2.6 | Subtropical humide et méditerranéen intérieur |
| Miyazaki | JP | MIYAZAKI (JA000047830, 15 m, 2 km, 26 a) | 201 / 346 | **2776** | 2776 | E1 × H1 | 24.3 (août) | 2.1 | CSV | 2740 / 24.5 / 3 | Subtropical humide et méditerranéen intérieur |
| Morioka | JP | MORIOKA (JA000047584, 155 m, 1 km, 23 a) | 191 / 342 | **1601** | 1560 | E2 × H2 | 19.2 (août) | -5.8 | — | 1566 / 19.8 / -5.2 | Continental à été chaud et court |
| Nagano | JP | NAGANO (JA000047610, 419 m, 2 km, 23 a) | 195 / 349 | **1960** | 1916 | E1 × H1 | 21.2 (août) | -4.6 | — | 1916 / 21.5 / -3.9 | Subtropical humide et méditerranéen intérieur |
| Nagasaki | JP | NAGASAKI (JA000047817, 35 m, 3 km, 25 a) | 198 / 347 | **2706** | 2705 | E1 × H1 | 25.2 (août) | 3.4 | CSV | 2701 / 25.3 / 4 | Subtropical humide et méditerranéen intérieur |
| Nagoya | JP | NAGOYA (JA000047636, 56 m, 6 km, 25 a) | 206 / 350 | **2605** | 2600 | E1 × H1 | 24.5 (août) | 0.3 | — | 2609 / 24.7 / 1.1 | Subtropical humide et méditerranéen intérieur |
| Naha | JP | NAHA (JA000047936, 53 m, 2 km, 26 a) | 269 / 354 | **3495** | 3495 | E1 × H0 | 26.9 (juil.) | 14.7 | 2179 mm | 3500 / 27 / 14.9 | hors périmètre → **Subtropical chaud à hiver doux** |
| Niigata | JP | NIIGATA (JA000047604, 6 m, 1 km, 24 a) | 194 / 335 | **2167** | 2151 | E1 × H1 | 23.1 (août) | -0.3 | — | 2130 / 23.3 / -0.1 | Subtropical humide et méditerranéen intérieur |
| Okayama | JP | OKAYAMA (JA000047768, 18 m, 2 km, 25 a) | 198 / 347 | **2660** | 2666 | E1 × H1 | 24.9 (août) | 0.4 | CSV | 2539 / 24.6 / 0.1 | Subtropical humide et méditerranéen intérieur |
| Osaka | JP | OSAKA (JAM00047772, 83 m, 2 km, 25 a) | 202 / 351 | **2769** | 2766 | E1 × H1 | 25.5 (août) | 2.4 | — | 2765 / 25.8 / 3 | Subtropical humide et méditerranéen intérieur |
| Sapporo | JP | SAPPORO (JA000047412, 26 m, 1 km, 25 a) | 198 / 334 | **1384** | 1341 | E2 × H2 | 18.6 (août) | -7.1 | — | 1352 / 19.1 / -6.4 | Continental à été chaud et court |
| Sendai | JP | SENDAI (JA000047590, 43 m, 3 km, 25 a) | 205 / 336 | **1846** | 1812 | E1 × H1 | 21.3 (août) | -1.8 | — | 1830 / 21.6 / -1.3 | Subtropical humide et méditerranéen intérieur |
| Shizuoka | JP | SHIZUOKA (JA000047656, 15 m, 2 km, 26 a) | 209 / 341 | **2567** | 2574 | E1 × H1 | 23.9 (août) | 1.2 | CSV | 2578 / 24.2 / 2.1 | Subtropical humide et méditerranéen intérieur |
| Takamatsu | JP | TAKAMATSU (JA000047891, 10 m, 2 km, 25 a) | 204 / 349 | **2682** | 2678 | E1 × H1 | 24.8 (août) | 1.2 | CSV | 2683 / 25.1 / 2.1 | Subtropical humide et méditerranéen intérieur |
| Tokyo | JP | TOKYO (JA000047662, 36 m, 7 km, 25 a) | 208 / 342 | **2552** | 2548 | E1 × H1 | 24.5 (août) | 1.9 | — | 2416 / 23.5 / 1.2 | Subtropical humide et méditerranéen intérieur |
| Toyama | JP | TOYAMA (JA000047607, 17 m, 2 km, 27 a) | 198 / 338 | **2260** | 2249 | E1 × H1 | 22.9 (août) | -0.5 | CSV | 2249 / 23.2 / 0.1 | Subtropical humide et méditerranéen intérieur |
| Utsunomiya | JP | UTSUNOMIYA (JA000047615, 140 m, 2 km, 27 a) | 201 / 345 | **2201** | 2195 | E1 × H1 | 22.3 (août) | -2.9 | CSV | 2196 / 22.5 / -2.2 | Subtropical humide et méditerranéen intérieur |
| Pyongyang | KP | PYONGYANG INTL (KNM00047058, 35.7 m, 22 km, 23 a) | 225 / 350 | **1958** | 1928 | E1 × H2 | 21.1 (août) | -10.9 | CSV | 1945 / 21.5 / -9.8 | Continental à été chaud (hors rayon) |
| Busan | KR | BUSAN (KSM00047159, 70 m, 0 km, 25 a) | 219 / 350 | **2238** | 2234 | E1 × H1 | 23.2 (août) | -0.9 | CSV | 2257 / 23.7 / -0.1 | Subtropical humide et méditerranéen intérieur |
| Chuncheon | KR | CHUNCHEON (KSM00047101, 78 m, 3 km, 25 a) | 215 / 347 | **1965** | 1925 | E1 × H2 | 20.7 (juil.) | -10.8 | CSV | 1957 / 21.3 / -9.3 | Continental à été chaud |
| Jeju | KR | JEJU (KSM00047184, 23 m, 1 km, 23 a) | 203 / 335 | **2402** | 2399 | E1 × H1 | 24.2 (août) | 2.9 | CSV | 2435 / 24.8 / 3.7 | Subtropical humide et méditerranéen intérieur |
| Pohang | KR | POHANG (KSM00047138, 1.3 m, 1 km, 25 a) | 210 / 347 | **2270** | 2262 | E1 × H1 | 22.9 (août) | -2.5 | CSV | 2288 / 23.3 / -1.5 | Subtropical humide et méditerranéen intérieur |
| Séoul | KR | SEOUL CITY (KSM00047108, 87 m, 1 km, 25 a) | 217 / 348 | **2188** | 2165 | E1 × H2 | 22.4 (août) | -6.2 | CSV | 2193 / 22.9 / -5.5 | Continental à été chaud |
| Kota Kinabalu | MY | KOTA KINABALU INTL (MYM00096471, 3 m, 5 km, 21 a) | 218 / 271 | **3771** | 3792 | E0 × H0 | 24.3 (mai) | 23.2 | CSV | 3797 / 24.7 / 23.5 | Tropical de plaine |
| Mascate | OM | SEEB INTL (MUM00041256, 14.6 m, 13 km, 28 a) | 243 / 293 | **4664** | 4684 | E1 × H0 | 30.1 (juin) | 16.4 | CSV | 4693 / 30.4 / 16.7 | Aride et désertique |
| Salalah | OM | SALALAH (MUM00041316, 22.3 m, 3 km, 26 a) | 248 / 304 | **3745** | 3747 | E0 × H0 | 27.5 (juin) | 18.8 | CSV | 3756 / 27.6 / 19.3 | Tropical de plaine |
| Baguio | PH | BAGUIO (RPM00098328, 1295.7 m, 5 km, 28 a) | 293 / 306 | **2014** | 2035 | T × H0 | 16.5 (juin) | 12.9 | CSV | 2133 / 16.5 / 13 | Tropical d'altitude |
| Cebu | PH | MACTAN CEBU INTL (RPM00098646, 9.4 m, 10 km, 28 a) | 229 / 300 | **3898** | 3936 | E0 × H0 | 25.8 (mai) | 23.8 | CSV | 3989 / 26 / 24 | Tropical de plaine |
| Manille | PH | MANILA (RPW00041229, 4.3 m, 6 km, 21 a) | 265 / 326 | **4027** | 4064 | E0 × H0 | 26.7 (mai) | 23.5 | CSV | 4111 / 27 / 23.9 | Tropical de plaine |
| Doha | QA | DOHA INTL (QAM00041170, 10.7 m, 4 km, 23 a) | 259 / 315 | **4935** | 4944 | E1 × H0 | 31.4 (juil.) | 14.2 | CSV | 5109 / 32.1 / 14.8 | Aride et désertique |
| Abha | SA | ABHA (SAM00041112, 2090.3 m, 16 km, 26 a) | 298 / 330 | **2537** | 2538 | E1 × H0 | 17.4 (juil.) | 7.5 | CSV | 2550 / 17.8 / 7.9 | Tropical d'altitude ⚠ (hors rayon) |
| Djeddah | SA | JEDDAH (KING ABDUL (SA000041024, 17 m, 23 km, 26 a) | 316 / 343 | **4530** | 4534 | E0 × H0 | 28.1 (août) | 18.3 | CSV | 4566 / 28.6 / 18.8 | Aride et désertique ⚠ (hors rayon) |
| Médine | SA | AL-MADINAH (SA000040430, 636 m, 13 km, 27 a) | 327 / 330 | **5175** | 5184 | E1 × H0 | 30.2 (août) | 11.8 | CSV | 5186 / 30.5 / 12.1 | Aride et désertique |
| Riyad | SA | RIYADH OBS. (O.A.P. (SA000040438, 620 m, 2 km, 20 a) | 326 / 339 | **4965** | 4970 | E1 × H0 | 29.4 (août) | 8.8 | CSV | 4958 / 29.5 / 7.2 | Aride et désertique |
| Bangkok | TH | BANGKOK METROPOLIS (TH000048455, 4 m, 7 km, 27 a) | 289 / 350 | **4145** | 4160 | E0 × H0 | 27.2 (avr.) | 22.9 | CSV | 4160 / 27.2 / 23.2 | Tropical de plaine |
| Chiang Rai | TH | CHIANG RAI (TH000048303, 416 m, 3 km, 28 a) | 325 / 358 | **3587** | 3597 | E1 × H0 | 23.8 (juin) | 13.4 | CSV | 3594 / 24 / 13.8 | Subtropical chaud à hiver doux |
| Hat Yai | TH | HAT YAI (TH000048569, 35 m, 11 km, 28 a) | 270 / 297 | **3747** | 3747 | E0 × H0 | 24 (mai) | 21.8 | CSV | 3739 / 24.1 / 22 | Tropical de plaine |
| Khon Kaen | TH | KHON KAEN (TH000048381, 166 m, 2 km, 21 a) | 264 / 347 | **3923** | 3929 | E1 × H0 | 24.9 (juin) | 17.6 | CSV | 3903 / 25.1 / 18.1 | Tropical de plaine → **Subtropical chaud à hiver doux** |
| Nakhon Ratchasima | TH | NAKHON RATCHASIMA (TH000048431, 188 m, 2 km, 28 a) | 292 / 350 | **3980** | 3988 | E0 × H0 | 25.3 (mai) | 18.8 | CSV | 3992 / 25.4 / 19.2 | Tropical de plaine |
| Phuket | TH | PHUKET (TH000048564, 3 m, 1 km, 20 a) | 278 / 338 | **3946** | 3967 | E0 × H0 | 26.2 (avr.) | 24.7 | CSV | 3958 / 26.3 / 24.9 | Tropical de plaine |
| Ubon Ratchathani | TH | UBON RATCHATHANI (TH000048407, 127 m, 2 km, 23 a) | 321 / 360 | **3892** | 3894 | E1 × H0 | 24.5 (juin) | 17.8 | CSV | 3933 / 24.9 / 18.1 | Tropical de plaine → **Subtropical chaud à hiver doux** |
| Udon Thani | TH | UDON THANI (THW00041018, 178 m, 4 km, 23 a) | 279 / 348 | **3959** | 3962 | E1 × H0 | 24.9 (juin) | 16.1 | CSV | 3936 / 25.1 / 16.7 | Subtropical chaud à hiver doux |
| Haiphong | VN | PHU LIEN (VMM00048826, 116 m, 9 km, 24 a) | 240 / 328 | **3544** | 3592 | E1 × H0 | 25.9 (juil.) | 14 | CSV | 3539 / 25.9 / 14.2 | Subtropical chaud à hiver doux |

#### Lot 1 — Amériques et Océanie (États-Unis inclus) : 151 → 184 villes couvertes sur 303 (2026-09-22)

56 codes rejoués (les 55 du lot plus US : 102/102 en quotidien, rien à retenter), 0 téléchargement, 0 échec.
**33 villes** passent en synoptique : Argentine 0 → 11 (Buenos Aires — Aeroparque, 7 km —, Córdoba, Mendoza,
Bariloche, Salta, Mar del Plata, Neuquén, Comodoro Rivadavia, Bahía Blanca, Río Gallegos, San Juan), Chili 0 → 6
(Santiago — Pudahuel, 15 km —, Concepción, Puerto Montt, Punta Arenas, La Serena, Antofagasta), Pérou 0 → 4 (Lima,
Cusco, Arequipa, Iquitos), Nouvelle-Zélande 0 → 2 (Christchurch, Invercargill), Jamaïque 2, La Paz, Salto,
Saint-Domingue, Cayenne, Suva, Nouméa, Papeete, Nuuk. Ici c'est souvent **TMAX** qui manque (Argentine 177-293 j/an,
Chili 183-250, Salto 172) et TMIN qui est presque complet (Argentine 297-349). 119 villes restent sans station : 59
sans candidate à l'inventaire (Brésil 19 sur 23 : Brasília, Curitiba, Porto Alegre, Manaus, Recife… ; Caracas, Quito, Guatemala, Auckland, Wellington), 60 à
candidates trop clairsemées — São Paulo 3 années comptées, Rio 5, Bogotá 18, Mexico 9, Monterrey 13, Toluca 19,
Rosario 18, Temuco 19, Trujillo 19, Tacna 18, San José (CR) 18, Nassau 18, Honiara 18, Hamilton 19 (**11 villes à
18-19 années**) ; Medellín, Panama 0 ; Montevideo (Carrasco) 9, Asunción 6, La Havane 7. Séries 20-30 années comptées
(médiane 24), distance médiane 8 km (aéroports), 3 hors rayon (Punta Arenas 19, Antofagasta 25, Suva 17). Pluie
GHCN complète : Cayenne, Invercargill, Suva, Papeete, Nuuk ; 19 lisent le CSV ; 9 (Argentine, Chili, Christchurch)
n'ont pas de pluie du tout.

**Zones** (→ zone = ce que la règle dirait sur la mesure synoptique ; la zone du CSV reste celle de la page — voir Revue) : **0 changée**. Placements gardés (⚠) : **Córdoba** (zone 1 documentée ; Pajas Blancas, 10 km, mesure
E1 × H1 à Tn juillet 3,2 °C et 2 271 GDD contre 5,5 et 2 538 sur la page — aéroport plus froid que l'observatoire
du centre), **Lima** (zone 13 « côte aride » du CSV ; Jorge Chávez mesure T × H0 : Tn 15,3-20,7, la règle dirait 14),
**Arequipa** (zone 14 documentée ; l'aéroport à 8 km mesure E3 × H0, Tn du mois chaud 10,1 contre 8,7 — T exige
≥ 12), Neuquén (E1 × H1 inchangé, la règle dirait 13), Comodoro Rivadavia (E2 × H1 inchangé, la règle dirait 4),
Cusco (E4 × H1 inchangé, la règle dirait 9 à 3 312 m), Salto (E1 × H0 inchangé, la règle dirait 1). 26 confirmées :
Buenos Aires 1 (Tn janvier 20,8, Tn juillet 7,8), Mendoza, Salta, Bahía Blanca 2, Mar del Plata 3, Santiago 4
(E2 × H1 : 1 783 GDD contre 1 938 à Quinta Normal, Tn janvier 12,8), Concepción 5 (E3 × H1 : Tn juillet 5,0, était
H0 à 5,7), Bariloche, Río Gallegos, Puerto Montt, Punta Arenas, Invercargill, La Paz, Nuuk 9, Christchurch 5, La
Serena, Antofagasta 14, San Juan 13, Iquitos, Saint-Domingue, Kingston, Montego Bay, Cayenne, Suva, Papeete 11,
Nouméa 12. Règle d'égalité (432 villes) : Bahía Blanca 2 002 arrondi / 2 005 pipeline, E1 des deux côtés ; aucun
nouveau cas. Écarts notables : Córdoba −267 GDD, Suva −257 (Nausori, 17 km, hors rayon), Lima −208, Iquitos −197,
Santiago −155, Cayenne −131, Saint-Domingue −107, Papeete Tn +1,1 (Faa'a), Arequipa Tn +1,4, Christchurch Tn −0,9.

**CSV** : 22 lignes avaient reçu les valeurs synoptiques (271 cellules) ; après la revue, les 30 villes à ≤ 15 km
portent seulement le GDD quotidien TAVG, la station, la source, la licence et la remarque (valeurs de la page
gardées) ; 3 hors rayon : JSON seulement.
`climate-zones.md` : Córdoba (zone 1) et Arequipa (zone 14) annotés « placement gardé ».

| Ville | Pays | Station GHCN (ID, alt., distance, années comptées) | TMIN / TMAX (j/an) | GDD quotidien (TAVG) | GDD mensuel | Cases | Tn mois chaud | Tn mois froid | Pluie | CSV avant (GDD / Tn chaud / Tn froid) | Zone |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bahía Blanca | AR | BAHIA BLANCA AERO (AR000877500, 75 m, 9 km, 27 a) | 349 / 275 | **2010** | 2005 | E1 × H1 | 16.3 (janv.) | 1.9 | CSV | 2002 / 16.3 / 2.4 | Subtropical humide et méditerranéen intérieur |
| Bariloche | AR | SAN CARLOS DE BARILOCHE (ARM00087765, 846.1 m, 13 km, 24 a) | 297 / 190 | **621** | 541 | E4 × H1 | 6.8 (janv.) | -2.4 | — | 508 / 7 / -1.6 | Subarctique et subpolaire |
| Buenos Aires | AR | AEROPARQUE JORGE NEWBERY (ARM00087582, 5.5 m, 7 km, 21 a) | 303 / 184 | **2456** | 2458 | E1 × H0 | 20.8 (janv.) | 7.8 | — | 2460 / 20.2 / 7.5 | Méditerranéen littoral |
| Comodoro Rivadavia | AR | COMODORO RIVADAVIA (AR000087860, 58 m, 9 km, 30 a) | 342 / 271 | **1402** | 1383 | E2 × H1 | 13.4 (janv.) | 2.4 | CSV | 1381 / 13.5 / 2.7 | Océanique frais ⚠ |
| Córdoba (AR) | AR | CORDOBA AERO (AR000087344, 489 m, 10 km, 23 a) | 333 / 283 | **2273** | 2273 | E1 × H1 | 17.3 (janv.) | 3.2 | — | 2538 / 18.9 / 5.5 | Méditerranéen littoral ⚠ |
| Mar del Plata | AR | MAR DEL PLATA AERO (AR000087692, 22 m, 8 km, 29 a) | 333 / 269 | **1542** | 1537 | E2 × H1 | 14.4 (janv.) | 2.6 | CSV | 1529 / 14.5 / 3.2 | Océanique à été doux |
| Mendoza | AR | MENDOZA AERO (AR000087418, 704 m, 9 km, 28 a) | 342 / 269 | **2569** | 2568 | E1 × H1 | 19.2 (janv.) | 1.6 | — | 2546 / 19.3 / 2 | Subtropical humide et méditerranéen intérieur |
| Neuquén | AR | NEUQUEN AERO (AR000087715, 273 m, 6 km, 28 a) | 340 / 271 | **2060** | 2062 | E1 × H1 | 15.7 (janv.) | 0 | CSV | 2024 / 15.9 / 0.5 | Subtropical humide et méditerranéen intérieur ⚠ |
| Río Gallegos | AR | RIO GALLEGOS AERO (AR000087925, 19 m, 2 km, 29 a) | 340 / 269 | **413** | 326 | E4 × H1 | 7.3 (janv.) | -2.6 | CSV | 329 / 7.4 / -2.3 | Subarctique et subpolaire |
| Salta | AR | SALTA AERO (AR000870470, 1246 m, 8 km, 21 a) | 341 / 293 | **2053** | 2062 | E1 × H1 | 16.7 (janv.) | 2.9 | CSV | 2118 / 16.8 / 2.9 | Subtropical humide et méditerranéen intérieur |
| San Juan (Argentine) | AR | SAN JUAN (ARM00087311, 597.1 m, 11 km, 20 a) | 331 / 177 | **2859** | 2860 | E1 × H1 | 20 (janv.) | -0.8 | CSV | 2804 / 19.8 / 0.3 | Aride et désertique |
| La Paz | BO | EL ALTO INTL (BLM00085201, 4061.5 m, 5 km, 25 a) | 310 / 325 | **21** | 0 | E4 × H1 | 4.1 (janv.) | -4.2 | CSV | 0 / 4.2 / -4.1 | Subarctique et subpolaire |
| Antofagasta | CL | ANTOFAGASTA (CI000085442, 140 m, 25 km, 27 a) | 277 / 250 | **1755** | 1758 | T × H0 | 17.4 (janv.) | 11.5 | CSV | 1759 / 17.4 / 11.7 | Tropical d'altitude (hors rayon) |
| Concepción | CL | CARRIEL SUR INTL (CIM00085682, 7.9 m, 6 km, 26 a) | 301 / 200 | **1036** | 1035 | E3 × H1 | 11 (janv.) | 5 | — | 1061 / 11.2 / 5.7 | Océanique frais |
| La Serena | CL | LA SERENA (CI000085488, 146 m, 5 km, 26 a) | 311 / 232 | **1184** | 1190 | T × H0 | 14.2 (févr.) | 7.2 | CSV | 1278 / 14.3 / 7.4 | Tropical d'altitude |
| Puerto Montt | CL | PUERTO MONTT (CI000085799, 90 m, 14 km, 25 a) | 266 / 196 | **539** | 486 | E4 × H1 | 8.9 (janv.) | 2.9 | — | 479 / 9.2 / 3.5 | Subarctique et subpolaire |
| Punta Arenas | CL | PUNTA ARENAS (CI000085934, 37 m, 19 km, 23 a) | 264 / 183 | **119** | 30 | E4 × H1 | 6.6 (janv.) | -1.4 | — | 30 / 5.9 / -1.5 | Subarctique et subpolaire (hors rayon) |
| Santiago | CL | ARTURO MERINO BENITEZ INTL (CIM00085574, 474 m, 15 km, 24 a) | 284 / 184 | **1786** | 1787 | E2 × H1 | 12.8 (janv.) | 2.4 | — | 1938 / 13.6 / 3.8 | Tempéré de plaine |
| Saint-Domingue | DO | SANTO DOMINGO (DRM00078486, 14 m, 4 km, 23 a) | 289 / 289 | **3625** | 3708 | E0 × H0 | 24.1 (août) | 20.9 | CSV | 3813 / 24.3 / 21.2 | Tropical de plaine |
| Suva | FJ | Nausori (FJM00091683, 3 m, 17 km, 22 a) | 231 / 265 | **3398** | 3402 | E0 × H0 | 23.2 (févr.) | 19.4 | 3077 mm | 3658 / 24.6 / 21.3 | Tropical de plaine (hors rayon) |
| Cayenne | GF | ROCHAMBEAU (FG000081405, 9 m, 12 km, 26 a) | 291 / 285 | **3513** | 3516 | E0 × H0 | 23.7 (avr.) | 22.3 | 3388 mm | 3650 / 23.8 / 22.4 | Tropical de plaine |
| Nuuk | GL | NUUK (GL000004250, 80 m, 2 km, 24 a) | 342 / 347 | **24** | 0 | E4 × H2 | 4.6 (août) | -10.7 | 1201 mm | 0 / 4.5 / -10.9 | Subarctique et subpolaire |
| Kingston | JM | NORMAN MANLEY INTL (JMM00078397, 3 m, 7 km, 24 a) | 312 / 312 | **4015** | 4024 | E0 × H0 | 25.6 (août) | 22.4 | CSV | 4011 / 26 / 22.8 | Tropical de plaine |
| Montego Bay | JM | MONTEGO BAY/SANGSTE (JM000078388, 8 m, 3 km, 26 a) | 327 / 330 | **3844** | 3883 | E0 × H0 | 24.6 (août) | 21.6 | CSV | 3966 / 24.9 / 22.1 | Tropical de plaine |
| Nouméa | NC | NOUMEA NF (NCW00082608, 15.2 m, 2 km, 20 a) | 225 / 340 | **3134** | 3156 | E1 × H0 | 23.6 (févr.) | 17 | CSV | 3247 / 24 / 17.5 | Subtropical chaud à hiver doux |
| Christchurch | NZ | CHRISTCHURCH INTL (NZM00093781, 37.5 m, 10 km, 20 a) | 215 / 326 | **922** | 877 | E3 × H1 | 10.9 (janv.) | -0.2 | — | 935 / 11.8 / 0.7 | Océanique frais |
| Invercargill | NZ | INVERCARGILL AIRPOR (NZ000093844, 2 m, 2 km, 28 a) | 284 / 353 | **543** | 461 | E4 × H1 | 9.1 (janv.) | 1.1 | 1037 mm | 485 / 9.5 / 1.1 | Subarctique et subpolaire |
| Arequipa | PE | AREQUIPA (PE000084752, 2520 m, 8 km, 24 a) | 283 / 231 | **1061** | 1065 | E3 × H0 | 10.1 (févr.) | 6.9 | CSV | 1051 / 8.7 / 5.2 | Tropical d'altitude ⚠ |
| Cusco | PE | TENIENTE ALEJANDRO VELASCO AS (PEM00084686, 3310.1 m, 3 km, 24 a) | 266 / 214 | **647** | 647 | E4 × H1 | 8 (janv.) | 1.1 | CSV | 574 / 8 / 1.2 | Tropical d'altitude ⚠ |
| Iquitos | PE | IQUITOS (PE000084377, 126 m, 7 km, 20 a) | 277 / 220 | **3421** | 3424 | E0 × H0 | 22.4 (janv.) | 21 | CSV | 3620 / 22.4 / 21.5 | Tropical de plaine |
| Lima | PE | JORGE CHAVEZ INTL (PEM00084628, 34.4 m, 10 km, 21 a) | 235 / 200 | **2349** | 2350 | T × H0 | 20.7 (févr.) | 15.3 | CSV | 2557 / 21 / 15.3 | Aride et désertique ⚠ |
| Papeete | PF | TAHITI-FAAA (FP000091938, 3 m, 5 km, 30 a) | 221 / 243 | **3665** | 3671 | E0 × H0 | 24.5 (mars) | 21.5 | 1547 mm | 3603 / 23.4 / 21.1 | Tropical de plaine |
| Salto (UY) | UY | COMODORO PIERRESTEGUI (ARM00087395, 34.1 m, 11 km, 21 a) | 313 / 172 | **2624** | 2631 | E1 × H0 | 19.7 (janv.) | 7.1 | CSV | 2630 / 19.1 / 7.1 | Subtropical chaud à hiver doux ⚠ |

#### Lot 4 — Afrique : 0 → 24 villes couvertes sur 125 (2026-09-22)

55 codes rejoués, 0 téléchargement, 0 échec. **24 villes** passent en synoptique : Afrique du Sud 0 → 7 (Le Cap,
Johannesburg, Durban, Pretoria, Gqeberha, Bloemfontein, Kimberley), Maroc 0 → 5 (Casablanca, Marrakech, Rabat,
Tanger, Oujda), Algérie 0 → 4 (Alger, Biskra, Oran, Constantine), Égypte 2 (Alexandrie, Assouan), Tunisie 2 (Tunis,
Kairouan), Toamasina, Saint-Denis (Réunion), Windhoek, Niamey. L'Afrique subsaharienne reste presque entière sans
station : 101 villes, 41 sans candidate à l'inventaire (Le Caire, Kampala, Port-Louis, Lusaka…),
60 trop clairsemées — Nairobi 19, Harare 18, Victoria (Seychelles) 18, Saint-Louis (SN) 19 (**4 villes à 18-19
années**) ; Mombasa 16, Tripoli 16, Zanzibar 15, Dar es Salaam 11, Maputo 11, Nampula 11, Dodoma 10, Mwanza 10 ;
Khartoum 9, Dakar 7, Antananarivo 7, Addis-Abeba 6, Accra 5, Lagos 4, Kinshasa 4, Abidjan 2, Luanda 0. Séries 20-30 années comptées (médiane
25), distance médiane 8 km (aéroports), 4 hors rayon (Le Cap 17 km, Johannesburg 21, Pretoria 19, Assouan 18 : JSON
seulement). TMIN 215-340 j/an, TMAX 264-352. Pluie GHCN complète : Tunis (474 mm), Kairouan (322 mm) ; 19 lisent le
CSV ; Le Cap, Johannesburg, Durban n'ont pas de pluie du tout.

**Zones** (→ zone = ce que la règle dirait sur la mesure synoptique ; la zone du CSV reste celle de la page — voir Revue) : **1 changée** — **Durban** (libellé « hors périmètre » → 12, placement documenté ;
Durban Intl mesure T × H0 — Tn 10,6-21,2, amplitude < 8 —, la règle dirait 14). La règle dirait aussi
**Saint-Denis (Réunion) 12** (Tn du mois froid 17,9 sur mesure, la page 18,2 : limite E0/E1) — elle reste en 11
sur les 12 moyennes de sa page. Placements gardés (⚠) : **Alger** (zone 1 documentée ;
Dar El Beida, 15 km dans les terres, mesure E1 × H1 à Tn janvier 4,9 contre 5,5), **Windhoek** (zone 14
documentée ; E1 × H0 mesuré, Tn juillet 7,3 contre 6,2, amplitude trop forte pour T), **Le Cap** (zone 1
documentée ; Cape Town Intl à 17 km, hors rayon, mesure E2 × H0 à 1 959 GDD contre 2 114 : la règle dirait 3),
Kairouan (zone 13 sur cases E1 × H0 inchangées ; pluie GHCN 322 mm et 8 mois secs — la règle dirait 1).
19 confirmées : Johannesburg 4, Pretoria, Bloemfontein, Kimberley, Constantine 2, Gqeberha 14 (T × H0 confirmé),
Oran, Casablanca, Rabat, Tanger, Tunis 1, Alexandrie, Assouan, Biskra, Marrakech, Oujda 13, Toamasina, Niamey 12.
Règle d'égalité (456 villes) : Johannesburg 1 804 / 1 802, Gqeberha 2 008 / 2 005 (T), aucun nouveau cas.
Écarts notables : Pretoria −324 GDD (Irene, 19 km, hors rayon : Tn janvier 16,2 contre 18,0), Le Cap −155 (hors
rayon), Oujda −140, Tanger +128 (Tn août 19,8 contre 19,1, Tn janvier 7,8 contre 8,8), Windhoek +109, Constantine
−95, Marrakech −92, Tunis −89.

**CSV** : 15 lignes avaient reçu les valeurs synoptiques (179 cellules) ; après la revue, les 20 villes à ≤ 15 km
portent seulement le GDD quotidien TAVG, la station, la source, la licence et la remarque (valeurs de la page
gardées) ; 4 hors rayon : JSON seulement.
`climate-zones.md` : Durban (zone 12), Alger (zone 1), Windhoek (zone 14) annotés « placement gardé ».

| Ville | Pays | Station GHCN (ID, alt., distance, années comptées) | TMIN / TMAX (j/an) | GDD quotidien (TAVG) | GDD mensuel | Cases | Tn mois chaud | Tn mois froid | Pluie | CSV avant (GDD / Tn chaud / Tn froid) | Zone |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Alger | DZ | ALGER-DAR EL BEIDA (AG000060390, 24 m, 15 km, 22 a) | 282 / 306 | **2517** | 2519 | E1 × H1 | 20.1 (août) | 4.9 | CSV | 2560 / 20.4 / 5.5 | Méditerranéen littoral ⚠ |
| Biskra | DZ | BISKRA (AGE00147718, 125 m, 1 km, 25 a) | 288 / 307 | **3957** | 3989 | E1 × H0 | 27.7 (juil.) | 6.7 | CSV | 3972 / 28 / 6.9 | Aride et désertique |
| Constantine | DZ | MOHAMED BOUDIAF INTL (AGM00060419, 690.4 m, 10 km, 25 a) | 256 / 287 | **2295** | 2287 | E1 × H1 | 18.3 (août) | 2.1 | CSV | 2380 / 18.5 / 2.3 | Subtropical humide et méditerranéen intérieur |
| Oran | DZ | ES SENIA (AGM00060490, 89.9 m, 8 km, 25 a) | 271 / 284 | **2541** | 2542 | E1 × H0 | 20.5 (août) | 5.1 | CSV | 2620 / 21 / 5.4 | Méditerranéen littoral |
| Alexandrie | EG | ALEXANDRIA INTL (EGM00062318, -1.8 m, 4 km, 27 a) | 234 / 290 | **3082** | 3083 | E1 × H0 | 24.1 (août) | 9 | CSV | 3100 / 24.4 / 9.5 | Aride et désertique |
| Assouan | EG | ASSWAN (EG000062414, 200 m, 18 km, 24 a) | 294 / 315 | **4739** | 4776 | E1 × H0 | 27.7 (août) | 9.9 | CSV | 4790 / 27.9 / 10 | Aride et désertique (hors rayon) |
| Casablanca | MA | ANFA (MOM00060155, 61.9 m, 6 km, 23 a) | 262 / 289 | **2356** | 2382 | E1 × H0 | 20.8 (août) | 8.7 | CSV | 2405 / 21 / 8.9 | Méditerranéen littoral |
| Marrakech | MA | MENARA (MOM00060230, 467.9 m, 5 km, 24 a) | 222 / 279 | **3071** | 3072 | E1 × H0 | 21.2 (août) | 5.9 | CSV | 3162 / 21.1 / 5.9 | Aride et désertique |
| Oujda | MA | OUJDA (MOE00147755, 468 m, 11 km, 25 a) | 263 / 292 | **2431** | 2437 | E1 × H1 | 19 (août) | 3.8 | CSV | 2575 / 19.4 / 4.3 | Aride et désertique |
| Rabat | MA | SALE (MOM00060135, 84.1 m, 9 km, 26 a) | 259 / 300 | **2198** | 2199 | E1 × H0 | 18.1 (août) | 7 | CSV | 2213 / 18.3 / 7.2 | Méditerranéen littoral |
| Tanger | MA | TANGIER CITY (MOE00147752, 86 m, 2 km, 25 a) | 215 / 264 | **2372** | 2374 | E1 × H0 | 19.8 (août) | 7.8 | CSV | 2247 / 19.1 / 8.8 | Méditerranéen littoral |
| Toamasina | MG | TOAMASINA (MA000067095, 6 m, 4 km, 23 a) | 286 / 331 | **3332** | 3390 | E1 × H0 | 23 (févr.) | 17.1 | CSV | 3358 / 23.2 / 17.3 | Subtropical chaud à hiver doux |
| Windhoek | NA | WINDHOEK (WA007401540, 1700 m, 2 km, 20 a) | 311 / 348 | **2712** | 2765 | E1 × H0 | 17.4 (janv.) | 7.3 | CSV | 2655 / 17.2 / 6.2 | Tropical d'altitude ⚠ |
| Niamey | NE | NIAMEY AERO (NG000001052, 216 m, 3 km, 28 a) | 262 / 294 | **4509** | 4578 | E1 × H0 | 28.8 (mai) | 17 | CSV | 4587 / 28.3 / 16.9 | Subtropical chaud à hiver doux |
| Saint-Denis (Réunion) | RE | ST DENIS GILLOT (REM00061980, 20.1 m, 6 km, 26 a) | 258 / 319 | **3303** | 3314 | E1 × H0 | 23.5 (févr.) | 17.9 | CSV | 3351 / 23.7 / 18.2 | Tropical de plaine → **Subtropical chaud à hiver doux** |
| Kairouan | TN | KAIROUAN (TSE00147773, 60 m, 1 km, 29 a) | 273 / 309 | **3281** | 3288 | E1 × H0 | 23.3 (août) | 7.1 | 322 mm | 3355 / 23.5 / 7.4 | Aride et désertique ⚠ |
| Tunis | TN | CARTHAGE (TSM00060715, 6.7 m, 7 km, 26 a) | 233 / 281 | **2899** | 2901 | E1 × H0 | 22.5 (août) | 7.4 | 474 mm | 2991 / 22.9 / 8.1 | Méditerranéen littoral |
| Bloemfontein | ZA | BLOEMFONTEIN AIRPOR (SF002613650, 1354 m, 9 km, 26 a) | 287 / 338 | **2165** | 2165 | E1 × H1 | 14.9 (janv.) | -2.6 | CSV | 2167 / 15.1 / -2.3 | Subtropical humide et méditerranéen intérieur |
| Durban | ZA | DURBAN INTL (SFM00068588, 10.1 m, 15 km, 27 a) | 298 / 343 | **2705** | 2718 | T × H0 | 21.2 (févr.) | 10.6 | — | 2758 / 21.3 / 10.8 | hors périmètre → **Subtropical chaud à hiver doux** ⚠ |
| Gqeberha (Port Elizabeth) | ZA | PORT ELIZABETH INTL (SFM00068842, 68.9 m, 3 km, 30 a) | 249 / 314 | **2003** | 2005 | T × H0 | 17.1 (févr.) | 7.2 | CSV | 2071 / 17.6 / 7.9 | Tropical d'altitude |
| Johannesburg | ZA | JOHANNESBURG INTL (SFM00068368, 1694.1 m, 21 km, 28 a) | 270 / 326 | **1788** | 1802 | E2 × H1 | 14.5 (janv.) | 3.4 | — | 1770 / 14.9 / 3.5 | Tempéré de plaine (hors rayon) |
| Kimberley | ZA | KIMBERLEY (SF000068438, 1196 m, 8 km, 27 a) | 319 / 352 | **2631** | 2640 | E1 × H1 | 17 (janv.) | 1 | CSV | 2640 / 17.3 / 1.4 | Subtropical humide et méditerranéen intérieur |
| Le Cap | ZA | CAPE TOWN INTL (SFM00068816, 46 m, 17 km, 25 a) | 260 / 336 | **1959** | 1960 | E2 × H0 | 16.3 (janv.) | 6.7 | — | 2114 / 16.6 / 7.4 | Méditerranéen littoral ⚠ (hors rayon) |
| Pretoria | ZA | PRETORIA/IRENE (SFM00068263, 1500 m, 19 km, 20 a) | 340 / 351 | **2167** | 2196 | E1 × H1 | 16.2 (janv.) | 4.8 | CSV | 2519 / 18 / 4.6 | Subtropical humide et méditerranéen intérieur (hors rayon) |

#### Lot 2 — Europe hors FR/DE/UK, Russie, Caucase, Asie centrale : 138 → 169 villes couvertes sur 272 (2026-09-22)

53 codes rejoués, 0 téléchargement, 0 échec. **31 villes** passent en synoptique : Turquie 0 → 6 (Antalya,
Çanakkale, Bursa, Gaziantep, Diyarbakır, Van), Italie 1 → 6 (Rome — Ciampino, 13 km —, Cagliari, Vérone, Messine,
Reggio de Calabre), Tchéquie 1 → 4 (Prague — Libuš —, Brno, Ostrava), Ukraine 0 → 3 (Kharkiv, Lviv, Dnipro), Pologne
1 → 3 (Poznań, Białystok), Grèce 0 → 2 (Athènes — Hellinikon —, Héraklion), Miskolc, Funchal, Bruxelles (Uccle),
Aalborg, Cork, Almaty, Minsk, Chișinău, La Valette (Luqa), Tórshavn. 103 villes restent sans station : 68 sans
candidate à l'inventaire (Milan, Turin, Palerme, Bologne, Venise, Florence, Bratislava, Copenhague, Riga, Erevan,
Bakou, Istanbul, Ankara…), 35 trop clairsemées — Varsovie 17, Cracovie 17, Wrocław 19, Vilnius 19, Kiev 16, Odessa
14, Astana 15, Douchanbé 18, Achgabat 16, Erzurum 18, Konya 15, Catane 15, Las Palmas 15, Évora 18, Naples
(Grazzanise 17, à 28 km), Izmir 7, Sofia 0, Tbilissi 6 (**5 villes à 18-19 années**). Séries 20-30 années comptées
(médiane 24), distance médiane 6 km, 2 hors rayon (Ostrava 20, Dnipro 16). TMIN 210-340 j/an, TMAX 264-360. Pluie
GHCN complète : Cagliari, Vérone, Athènes, Héraklion, La Valette ; 22 lisent le CSV ; Rome, Bruxelles, Prague, Cork
n'ont pas de pluie du tout.

**Zones** (→ zone = ce que la règle dirait sur la mesure synoptique ; la zone du CSV reste celle de la page — voir Revue) : **5 changées**, toutes des libellés anciens harmonisés vers le placement documenté,
confirmé sur mesure —
Rome (« Méditerranéen nord » → 2 : Ciampino E1 × H1, 2 224 GDD contre 2 370), Athènes (→ 1 : Hellinikon E1 × H0,
2 832 contre 3 034), Bruxelles (« Océanique doux » → 5 : Uccle E3 × H1, 1 045), La Valette (« hors périmètre » → 1 :
Luqa E1 × H0, 2 682), **Prague** (« Tempéré continental » → 4, placement documenté ⚠ ; Libuš, 302 m en banlieue sud,
mesure E3 × H1 à 1 049 GDD et Tn juillet 13,8 contre 1 455 et 16,6 sur la page — centre, îlot de chaleur — : la
règle dirait 5). La règle dirait aussi **Brno 5** (Tuřany, 8 km : 1 159 GDD, E3 ; la page disait 1 268) — Brno
reste en 4 sur les 12 moyennes de sa page.
**Antalya** : Tn janvier 5,0 arrondie mais **5,035 non arrondie** (449 jours de TMIN, 24 années) → H0 par la règle
d'égalité étendue à Tn (la valeur du pipeline tranche) : zone 1 gardée, la page disait 5,9. Placements gardés (⚠) :
Reggio de Calabre et Messine (E1 × H0 inchangé, la règle dirait 12 avec Tn août 24,6). 23 confirmées : Cagliari,
Héraklion, Antalya 1 ; Vérone, Çanakkale, Bursa, Gaziantep, Diyarbakır 2 ; Funchal 14 ; Poznań, Ostrava, Aalborg 5 ;
Białystok, Minsk, Lviv 8 ; Miskolc, Chișinău 4 ; Kharkiv, Dnipro, Almaty, Van 7 ; Cork, Tórshavn 9. Règle
d'égalité (487 villes) : aucun nouveau cas. Écarts notables : Prague −406 GDD, Athènes −202, Reggio de Calabre
+175 et Tn +2,4 (station de Messine, de l'autre côté du détroit), Funchal −153, Rome −146, Héraklion −134 et Tn
juillet 22,5 contre 25,1 (page douteuse), La Valette −128, Gaziantep +123 (Oğuzeli, 15 km), Brno −109, Ostrava
−107 (hors rayon), Van −101.

**CSV** : 18 lignes avaient reçu les valeurs synoptiques (234 cellules) ; après la revue, les 29 villes à ≤ 15 km
portent seulement le GDD quotidien TAVG, la station, la source, la licence et la remarque (valeurs de la page
gardées) ; 2 hors rayon : JSON seulement. `climate-zones.md` : Rome (2), Athènes (1), Bruxelles (5) « confirmés », Prague (4) « placement
gardé ».

**Bilan de la voie synoptique : 323 → 487 villes couvertes sur 928** (+164 : lot 3 Asie +76, lot 1 Amériques /
Océanie +33, lot 4 Afrique +24, lot 2 Europe +31), 0 téléchargement (les candidates étaient en cache), 0 échec ;
107 lignes du CSV touchées — après la revue ci-dessous, seulement `gdd_base10_ete_quotidien`, `station_normales`,
`source`, `licence` et la remarque : les 12 moyennes officielles des pages gardent la main —, **7 zones changées**,
toutes des libellés anciens harmonisés (Naha vers la zone 12 par les cases de sa page ; Durban, Rome, Athènes,
Bruxelles, La Valette, Prague vers le placement documenté), **0 sur mesure** (Ubon Ratchathani, Khon Kaen, Tabriz, Saint-Denis, Brno : la règle dirait autre
chose sur la mesure synoptique, la page garde la main — dit dans la remarque). Mesures contraires aux placements
documentés, annotées : Bangalore, Dehradun, Córdoba, Lima, Arequipa, Alger, Windhoek, Le Cap, Kairouan, Durban,
Prague, Reggio de Calabre, Messine, Antalya. Pluie GHCN complète pour 13 villes synoptiques sur 164. **441 villes sans station** : 224 sans
candidate à l'inventaire, 217 à candidates trop clairsemées dont **33 à 18-19 années comptées** (liste dans
`chantier5-synoptic-report.md`) ; par pays : Inde 24, Brésil 23, Italie 22, Mexique 14, Turquie 11, Chine 10,
Pakistan 10, Nouvelle-Zélande 10, Nigeria 8, Pologne 8, Corée 7, Indonésie 7… Ces 441 villes relèvent d'ERA5-Land
(compte CDS = propriétaire) ou des services nationaux ; liste = `missing: true` dans `climate-normals-ghcn.json`.

| Ville | Pays | Station GHCN (ID, alt., distance, années comptées) | TMIN / TMAX (j/an) | GDD quotidien (TAVG) | GDD mensuel | Cases | Tn mois chaud | Tn mois froid | Pluie | CSV avant (GDD / Tn chaud / Tn froid) | Zone |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bruxelles | BE | UCCLE (BE000006447, 104 m, 6 km, 27 a) | 290 / 328 | **1114** | 1045 | E3 × H1 | 14.1 (juil.) | 1.1 | — | 1060 / 14.1 / 1.4 | Océanique doux → **Océanique frais** |
| Minsk | BY | MINSK (BOM00026850, 222 m, 4 km, 23 a) | 312 / 325 | **1003** | 938 | E3 × H2 | 14.3 (juil.) | -6.6 | CSV | 936 / 14.4 / -6.3 | Nordique et continental frais |
| Brno | CZ | TURANY (EZM00011723, 237.1 m, 8 km, 21 a) | 238 / 297 | **1253** | 1161 | E3 × H1 | 14.1 (juil.) | -3.9 | CSV | 1268 / 14.9 / -3.5 | Tempéré de plaine → **Océanique frais** |
| Ostrava | CZ | MOSNOV (EZM00011782, 257.3 m, 20 km, 21 a) | 233 / 287 | **1090** | 997 | E3 × H1 | 12.9 (juil.) | -4.3 | CSV | 1104 / 13.9 / -3.7 | Océanique frais (hors rayon) |
| Prague | CZ | PRAHA-LIBUS (EZM00011520, 303.7 m, 10 km, 23 a) | 266 / 330 | **1150** | 1051 | E3 × H1 | 13.8 (juil.) | -3.2 | — | 1455 / 16.6 / -0.5 | Tempéré continental → **Tempéré de plaine** ⚠ |
| Aalborg | DK | FLYVESTATION AALBORG (DAM00006030, 3 m, 7 km, 28 a) | 212 / 264 | **788** | 729 | E3 × H1 | 12.4 (juil.) | -1.6 | CSV | 726 / 13.2 / -1.1 | Océanique frais |
| Tórshavn | FO | TORSHAVN (DAM00006011, 54 m, 1 km, 30 a) | 305 / 331 | **102** | 58 | E4 × H1 | 9.4 (août) | 1.6 | CSV | 62 / 9.3 / 1.6 | Subarctique et subpolaire |
| Athènes | GR | HELLINIKON (GR000016716, 10 m, 10 km, 24 a) | 340 / 341 | **2827** | 2827 | E1 × H0 | 23.6 (août) | 6.9 | 368 mm | 3034 / 23 / 7.1 | Méditerranéen nord → **Méditerranéen littoral** |
| Héraklion | GR | HERAKLION (GR000016754, 39 m, 4 km, 26 a) | 284 / 303 | **2637** | 2636 | E1 × H0 | 22.5 (août) | 8.5 | 469 mm | 2767 / 25.1 / 10.5 | Méditerranéen littoral |
| Miskolc | HU | MISKOLC (HUM00012772, 236 m, 2 km, 27 a) | 272 / 334 | **1503** | 1431 | E2 × H1 | 16.1 (juil.) | -3.9 | CSV | 1433 / 16 / -3.9 | Tempéré de plaine |
| Cork | IE | CORK (EIM00003955, 153 m, 6 km, 21 a) | 210 / 282 | **581** | 538 | E4 × H1 | 11.4 (juil.) | 3 | — | 579 / 11.7 / 3.2 | Subarctique et subpolaire |
| Cagliari | IT | CAGLIARI (IT000016560, 21 m, 6 km, 24 a) | 329 / 315 | **2416** | 2416 | E1 × H0 | 20.4 (août) | 5.2 | 422 mm | 2446 / 19.9 / 5.1 | Méditerranéen littoral |
| Messine | IT | MESSINA (ITM00016420, 51 m, 1 km, 21 a) | 238 / 317 | **2729** | 2764 | E1 × H0 | 24.6 (août) | 9.6 | CSV | 2777 / 24.7 / 9.7 | Méditerranéen littoral ⚠ |
| Reggio de Calabre | IT | MESSINA (ITM00016420, 51 m, 14 km, 21 a) | 238 / 317 | **2729** | 2764 | E1 × H0 | 24.6 (août) | 9.6 | CSV | 2590 / 22.2 / 8.4 | Méditerranéen littoral ⚠ |
| Rome | IT | ROMA CIAMPINO (IT000016239, 105 m, 13 km, 24 a) | 324 / 317 | **2221** | 2223 | E1 × H1 | 19.7 (août) | 3.3 | — | 2370 / 19.2 / 3.4 | Méditerranéen nord → **Subtropical humide et méditerranéen intérieur** |
| Vérone | IT | VERONA VILLAFRANCA (IT000016090, 68 m, 12 km, 23 a) | 328 / 331 | **2068** | 2051 | E1 × H1 | 18.8 (juil.) | -0.3 | 779 mm | 2061 / 18.9 / -0.5 | Subtropical humide et méditerranéen intérieur |
| Almaty | KZ | ALMATY (KZ000036870, 851 m, 3 km, 24 a) | 325 / 360 | **1844** | 1745 | E2 × H2 | 18.5 (juil.) | -8.1 | CSV | 1763 / 18.6 / -8.1 | Continental à été chaud et court |
| Chișinău | MD | KISINEV (MD000033815, 173 m, 1 km, 30 a) | 304 / 334 | **1664** | 1587 | E2 × H1 | 17.7 (juil.) | -4.4 | CSV | 1587 / 17.9 / -4.2 | Tempéré de plaine |
| La Valette | MT | LUQA (MT000016597, 91 m, 6 km, 26 a) | 218 / 304 | **2678** | 2681 | E1 × H0 | 22.8 (août) | 9 | 582 mm | 2810 / 22.1 / 9.5 | hors périmètre → **Méditerranéen littoral** |
| Białystok | PL | BIALYSTOK (PLM00012295, 151 m, 4 km, 30 a) | 271 / 338 | **932** | 860 | E3 × H2 | 12.1 (juil.) | -5.8 | CSV | 859 / 12.6 / -5.4 | Nordique et continental frais |
| Poznań | PL | LAWICA (PLM00012330, 93.9 m, 7 km, 22 a) | 230 / 271 | **1116** | 1030 | E3 × H1 | 13.3 (juil.) | -3.3 | CSV | 1058 / 14.1 / -2.9 | Océanique frais |
| Funchal | PT | FUNCHAL/S.CATARINA (POM00008521, 49 m, 15 km, 24 a) | 302 / 335 | **2291** | 2292 | T × H0 | 20.7 (août) | 13.8 | CSV | 2445 / 20.7 / 13.9 | Tropical d'altitude |
| Antalya | TR | ANTALYA (TUM00017300, 53.9 m, 9 km, 24 a) | 242 / 302 | **2972** | 2972 | E1 × H0 | 23.3 (août) | 5 | CSV | 2982 / 23.7 / 5.9 | Méditerranéen littoral |
| Bursa | TR | BURSA (TUM00017116, 100 m, 2 km, 25 a) | 272 / 320 | **2224** | 2213 | E1 × H1 | 18.4 (août) | 1 | CSV | 2165 / 18.7 / 1.7 | Subtropical humide et méditerranéen intérieur |
| Çanakkale | TR | CANAKKALE (TUM00017112, 7 m, 2 km, 20 a) | 288 / 328 | **2214** | 2219 | E1 × H1 | 20.7 (août) | 2.9 | CSV | 2264 / 21.2 / 3.6 | Subtropical humide et méditerranéen intérieur |
| Diyarbakır | TR | DIYARBAKIR (TUM00017280, 686.1 m, 3 km, 23 a) | 267 / 304 | **2840** | 2834 | E1 × H1 | 21.3 (juil.) | -3.2 | CSV | 2848 / 21.7 / -2 | Subtropical humide et méditerranéen intérieur |
| Gaziantep | TR | OGUZELI (TUM00017260, 705.6 m, 15 km, 27 a) | 271 / 306 | **2801** | 2796 | E1 × H1 | 21.4 (juil.) | -0.6 | CSV | 2676 / 22.1 / 0.4 | Subtropical humide et méditerranéen intérieur |
| Van | TR | VAN (TU000017170, 1662 m, 7 km, 23 a) | 318 / 334 | **1417** | 1379 | E2 × H2 | 15.6 (août) | -6.7 | CSV | 1480 / 16.2 / -6 | Continental à été chaud et court |
| Dnipro | UA | DNIPROPETROVSK (UPM00034504, 143 m, 16 km, 24 a) | 287 / 322 | **1568** | 1472 | E2 × H2 | 16.9 (juil.) | -6.8 | CSV | 1480 / 17.1 / -6.1 | Continental à été chaud et court (hors rayon) |
| Kharkiv | UA | KHARKIV (UPM00034300, 155 m, 9 km, 20 a) | 324 / 332 | **1372** | 1282 | E2 × H2 | 16.3 (juil.) | -6.9 | CSV | 1358 / 16.6 / -6.8 | Continental à été chaud et court |
| Lviv | UA | LVIV (UPM00033393, 323 m, 6 km, 26 a) | 298 / 313 | **1069** | 985 | E3 × H2 | 13.6 (juil.) | -6 | CSV | 984 / 13.7 / -5.7 | Nordique et continental frais |

#### Revue — les 12 moyennes officielles gardent la main (2026-09-22)

Le biais des TMIN/TMAX partiels (limite 1 ci-dessus : Tn de janvier 0,3 à 1,9 °C sous les normales JMA) rendait
les valeurs synoptiques moins bonnes que les normales officielles qu'elles remplaçaient. Décision du contrôleur :
la règle CSV écrite plus haut. Application (`tmp/syn-restore.mts`, avant = état `fbc47ed`, contrôle colonne par
colonne : seules les 12 colonnes de valeurs et de zone reviennent à l'octet près à l'état d'avant, les 4 colonnes
gardées ne bougent pas, la remarque est réécrite) : **107 lignes restaurées, 836 cellules** — les 23 lignes
japonaises, les 5 coréennes, les 9 indiennes, les 3 thaïlandaises, les 3 indonésiennes, Riyad, Doha, Chiraz,
Tabriz, Korla, Cebu, Baguio, Haiphong, Bandar Seri Begawan ; Buenos Aires, Córdoba, Bariloche, Salta, Mar del Plata,
San Juan, Santiago, Concepción, Puerto Montt, La Serena, Lima, Cusco, Arequipa, Iquitos, La Paz, Salto,
Saint-Domingue, Montego Bay, Cayenne, Christchurch, Nouméa, Papeete ; Durban, Gqeberha, Bloemfontein, Kimberley,
Alger, Oran, Constantine, Marrakech, Tanger, Oujda, Tunis, Kairouan, Toamasina, Saint-Denis, Windhoek ; Rome,
Reggio de Calabre, Funchal, Bruxelles, Poznań, Prague, Brno, Athènes, Héraklion, Aalborg, Kharkiv, Antalya,
Çanakkale, Bursa, Gaziantep, Diyarbakır, Van, La Valette. **Cinq zones reviennent** à celle de la page : Ubon
Ratchathani et Khon Kaen 12 → 11, Saint-Denis 12 → 11, Tabriz 13 → 10 (retiré de la zone 13 de
`climate-zones.md`), Brno 5 → 4 ; les sept libellés anciens restent harmonisés. Le JSON
`climate-normals-ghcn.json` garde les 164 normales synoptiques telles quelles, avec dans `note` l'écart à la page
(« écart à la page (12 moyennes officielles) : Tn mois froid +0,7, Tn mois chaud +1,0, GDD +132 — biais
d'échantillonnage possible, la page garde la main dans le CSV » pour Tokyo). `cities.json` régénéré (les 107
villes reprennent les valeurs des pages, `gddDaily` synoptique conservé). **Seconde revue** : puisque la voie
synoptique ne remplace plus de valeurs, le seuil de mise à jour (0,5 °C / 50 GDD) n'a plus de sens — les **41
villes synoptiques à ≤ 15 km** qu'il avait laissées de côté reçoivent à leur tour `gdd_base10_ete_quotidien`, la
station, la source, la licence et la remarque (`tmp/syn-fill.mts`, 208 cellules, contrôle colonne par colonne) :
148 villes synoptiques sur 164 portent ainsi leur GDD quotidien TAVG dans le CSV, les 16 hors rayon restent dans
le JSON seul. Les remarques de Naha, Durban et La Valette s'ouvrent désormais sur leur zone (Naha : « zone 12 …
par les cases de la page (E1 nuits chaudes × H0) ») au lieu de « zone 0 hors périmètre ».
