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
