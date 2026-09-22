# Zones climatiques du guide : la typologie mondiale

Version 4 — 2026-09-19 : périmètre **mondial**, quatorze zones, densité de villes proportionnelle à la difficulté de culture et aux clients potentiels (v3 — 2026-09-18, complétée le 2026-09-19 (v2 : neuf zones sur les villes européennes ; v3 : dix zones après extension à 53 villes du Canada et des États-Unis, 49 villes européennes de plus, puis 30 villes de l'hémisphère Sud avec le calendrier inversé, et 13 villes du Japon — puis 98 villes du reste du monde avec les précipitations : 356 villes de référence). Fondée sur deux notes :
[climate-typology-notes.md](climate-typology-notes.md) (systèmes de zonage, seuils du piment) et
[climate-reference-cities.md](climate-reference-cities.md) (50 villes de référence chiffrées,
[CSV](climate-reference-cities.csv)). Sources de données embarquables :
[climate-data-notes.md](climate-data-notes.md).

## 1. Ce que les chiffres montrent

Sur 50 villes de Palerme à Fairbanks (normales 1991-2020, Wikipédia citant les services nationaux) :

- **L'hiver ne sépare presque rien.** Winnipeg (−21 °C en janvier) est plus froid que cinq des sept
  villes « subarctiques » ; Le Puy (−1,4 °C) est plus doux que Berlin. Partout dans le périmètre du
  guide, sauf sur le littoral méditerranéen, il gèle : le piment se rentre ou se cultive en annuelle.
  L'hiver ne dit pas *si* on rentre, il dit *comment* (véranda hors gel suffit, ou intérieur chauffé
  obligatoire).
- **L'été sépare tout.** Deux grandeurs suffisent : la **chaleur des nuits de juillet** (Tn) et la
  **somme de chaleur** de la saison (degrés-jours base 10 °C, avril-octobre, notés GDD10). Elles
  forment des paliers nets :
  (valeurs recalculées sur les douze moyennes mensuelles, [climate-reference-cities.md](climate-reference-cities.md) § recalcul) :
  - GDD10 < 700 et Tn juillet < 12 °C : Reykjavik 81, Tromsø 112, Whitehorse 313, Rovaniemi 345,
    Anchorage 394, Inverness 512, Fairbanks 533 — aucun mois de nuits douces ;
  - 700-1 250 : Helsinki 693 (deux mois de nuits ≥ 12), Oslo, Dublin, Stockholm, Copenhague,
    Plymouth, Winnipeg, Brest, Amsterdam, Épinal, Bruxelles, Le Puy, Varsovie, Berlin, Munich,
    Londres, Innsbruck, Aurillac 1 177 — Tn juillet 12-15 °C ;
  - 1 250-1 950 : Kiev, Montréal, Francfort, Strasbourg, Gap, Clermont-Ferrand, Minneapolis, Prague,
    Chambéry, Toronto, Saint-Jacques, Paris, Bucarest, Budapest, Biarritz, Lyon, Bordeaux, Vienne,
    Belgrade 1 932 — Tn juillet 13,8-18,4 °C ;
  - **trou net entre 1 932 (Belgrade) et 2 106 (Milan)** ;
  - ≥ 2 100 : Milan, Bologne, Nice, Madrid, Marseille, Barcelone, Rome, Split, Palerme, Athènes
    3 034 — Tn juillet ≥ 19 °C.
- **Deux façons d'avoir « peu de chaleur »** qui n'appellent pas la même réponse : l'été **long mais
  frais** de l'océanique (Brest : 200 jours sans gel mais Tn juillet 13 °C — c'est la chaleur qui
  manque, pas le temps) et l'été **chaud mais court** du continental (Montréal : Tn juillet 16,7 °C,
  mais dernière gelée moyenne fin avril et première dès la mi-octobre, 173 jours sans gel à
  l'aéroport, 190 au centre-ville — ECCC 1991-2020, mesuré le 2026-09-22 ; c'est le temps qui
  manque, pas la chaleur).
- **L'altitude fait tout à latitude égale** : Gap (44° N, 735 m) a moins de nuits douces que Oslo.
  Aucun système de zonage ne gère l'altitude nativement ; l'app la prend en entrée.
- **Deux modificateurs** ne changent pas la case mais changent les conseils : l'humidité et le
  manque de lumière (ensoleillement < 1 800 h, pluie d'été > 200 mm : maladies, faible DLI) ; les
  jours longs (latitude > 55° : croissance estivale rapide — un atout, la photopériode optimale du
  poivron étant de 20 h, Demers & Gosselin 2002 ; seule la lumière continue au nord du cercle
  polaire perturbe la nouaison).

## 2. La grille

**Axe été** — ce qu'on peut faire mûrir (repères : nouaison quasi nulle quand la nuit reste
< 15,5 °C, Ontario ; première récolte mûre à 930-1 110 degrés-jours °C base 11 après
plantation — OSU EM 9305, modèle en °F-jours base 52 °F, relu et converti le 2026-09-19, voir
[short-season-notes.md](short-season-notes.md)) :

| Case | GDD10 des sept mois centrés sur l'été (avril-octobre au nord, octobre-avril au sud) | Tn du mois le plus chaud (juillet ou août au nord, janvier ou février au sud) | Ce que ça impose |
| --- | --- | --- | --- |
| **E0 — Tropical de plaine** | (tous les mois Tn ≥ 18 °C) | ≥ 18 °C toute l'année | pas de saison thermique : culture toute l'année, plante pérenne ; la saison est celle des pluies ; chaleur, humidité, ravageurs |
| **T — Sans saison thermique, sans chaleur** (tropical d'altitude, côtes à courant froid) | amplitude annuelle des moyennes < 8 °C, Tn du mois chaud entre 12 et 22 °C, Tn du mois froid ≥ 0 °C, moins de 12 mois à Tn ≥ 18 (Tórshavn, amplitude 7 °C mais 62 GDD, reste E4) | fraîche < 14 °C · douce 14-18 · chaude 18-22 | croissance continue mais lente ; nouaison difficile en variante fraîche (Bogotá, Quito, Mexico, Toluca, Pasto) ; gel radiatif occasionnel au-dessus de 2 500 m ; le berceau des Capsicum |
| **E1 — Été chaud** | ≥ 2 000, ou ≥ 1 800 avec Tn du mois chaud ≥ 19 °C | typiquement ≥ 19 °C (Sacramento : 15) | toute variété, y compris tardives et *C. chinense* ; le problème devient la chaleur (> 32-35 °C) et l'eau |
| **E2 — Été tempéré** | 1 250-2 000 | typiquement 13-18 °C | précoces et mi-saison (60-85 jours après plantation) ; tardives seulement sous abri ou en pot rentré |
| **E3 — Été court ou frais** | 700-1 250 | typiquement 12-15 °C | précoces seulement (≤ 70 jours), abri fortement conseillé, fruits récoltés verts en fin de saison |
| **E4 — Été insuffisant** | < 700 **et** Tn du mois chaud < 13 °C | < 13 °C | intérieur ou serre ; dehors en pot par beau temps seulement |

La température des nuits du mois le plus chaud ne fait pas la case (révision du 2026-09-18 après les villes
nord-américaines : Sacramento mûrit tout avec des nuits à 15 °C grâce à ses journées à 33 °C) ; elle
est un **modificateur** : « nuits fraîches » sous 15 °C au mois le plus chaud (nouaison plus lente, fruits déformés,
choisir des variétés tolérantes), « nuits chaudes » à partir de 21 °C, et « nuits > 24 °C » quand le mois le plus chaud dépasse ce seuil
(pollen stérile, Ontario) — Tokyo, Osaka, Kagoshima, Houston, Canton, Delhi.

**Axe eau** (ajouté le 2026-09-19 avec le reste du monde) — il ne change pas la case, il change les
conseils d'arrosage, de substrat, de paillage et de maladies :

| Modificateur | Seuil | Ce que ça impose |
| --- | --- | --- |
| **aride** | pluie annuelle < 300 mm ou ≥ 9 mois sous 30 mm | irrigation obligatoire, paillage, ombrage, sel dans l'eau ; Riyad, Dubaï, Le Caire, Marrakech, Téhéran, Karachi, Lima, Phoenix |
| **mousson / été très humide** | ≥ 800 mm sur la saison chaude | drainage, buttes, abri de pluie, maladies fongiques et bactériennes ; Mumbai, Dacca, Hong Kong, Séoul, Katmandou, Kinshasa |
| **chaleur extrême** | Tx du mois chaud ≥ 38 °C | ombrage, culture décalée vers la saison fraîche ; Delhi, Lahore, Riyad, Dubaï, Phoenix, Las Vegas |

Sous-cas de E2/E3 : **« chaud mais court »** (Tn juillet ≥ 16 °C mais < 160 jours sans gel :
Québec, Ontario, Minnesota) — précoces mais vigoureuses, croissance rapide, tunnel qui multiplie le
rendement par 3 à 6 ; **« long mais frais »** (> 180 jours sans gel mais Tn juillet ≤ 14 °C :
Bretagne, Irlande, Angleterre de l'ouest) — la chaleur manque, pas les semaines : mur, serre froide,
pots sombres.

**Axe hiver** — comment on passe l'hiver :

| Case | Tn du mois le plus froid (janvier / juillet) | Ce que ça impose |
| --- | --- | --- |
| **H0 — Hors gel** | > 5 °C, gel exceptionnel | le piment peut rester dehors sous voile ; pérenne en pleine terre possible |
| **H1 — Gel modéré** | −5 à +5 °C | rentrer les pots (véranda hors gel suffit) ou cultiver en annuelle ; pleine terre = annuelle |
| **H2 — Hiver rigoureux** | < −5 °C | rentrer obligatoire, en intérieur chauffé et éclairé ; la saison dehors est bornée par deux gels francs |

## 3. Les quatorze zones du guide

Une zone = une case été × une case hiver × ses modificateurs, avec un nom que l'utilisateur
reconnaît. Exemples tirés du jeu de villes.

| # | Zone | Cases | Villes de référence | Le problème du piment |
| --- | --- | --- | --- | --- |
| 1 | **Méditerranéen littoral** | E1 × H0 | Nice, Palerme, Athènes (Hellinikon mesure E1 × H0, 2 832 GDD, sur GHCN-Daily synoptique 2026-09-22 : confirmé), Split, Lisbonne, Palma, Naples, Bari, Cagliari, Séville (chaud) ; Sud : Sydney, Perth, Adélaïde (confirmées sur GHCN-Daily 2026-09-22), Buenos Aires, Montevideo, Córdoba (Pajas Blancas à 10 km mesure E1 × H1, Tn juillet 3,2 °C, sur GHCN-Daily synoptique 2026-09-22 : placement gardé), Le Cap | chaleur, eau, coup de soleil ; hivernage dehors possible |
| 2 | **Subtropical humide et méditerranéen intérieur** | E1 × H1 | Marseille, Rome (Ciampino mesure E1 × H1, 2 224 GDD, sur GHCN-Daily synoptique 2026-09-22 : confirmé), Barcelone (El Prat Tn janvier 5,5 °C = H0 de 0,5 °C sur GHCN-Daily 2026-09-22 : placement gardé), Madrid, Saragosse (steppique : eau), Milan, Bologne, Venise, Florence, Ajaccio, Thessalonique ; Mendoza ; Tokyo, Osaka, Sendai, Nagano (nuits > 24 °C, mousson ; E1 × H1 confirmé sur GHCN-Daily synoptique 2026-09-22, Tn janvier 1,9 / 2,4 / −1,8 / −4,6 °C) ; New York, Philadelphie, Washington, Sacramento, Albuquerque ; variante chaude : Atlanta, Charlotte, Raleigh, Nashville | été chaud, mais gel l'hiver : rentrer ou annuelle ; humidité (Pô, côte est) ou eau (Madrid, Sacramento) |
| 3 | **Océanique à été doux** | E2 × H0-H1, humide | Bordeaux, Biarritz, Saint-Jacques, Nantes ; Porto et Bilbao (H0) ; Portland (Oregon) ; Sud : Melbourne, Auckland, Valparaíso (H0) | précoces et mi-saison ; humidité et maladies ; Espelette est ici |
| 4 | **Tempéré de plaine** | E2 × H1 | Paris, Lyon, Strasbourg, Dijon, Toulouse, Grenoble, Francfort, Genève, Graz, Prague (Libuš mesure E3 × H1 à 1 049 GDD et Tn juillet 13,8 °C sur GHCN-Daily synoptique 2026-09-22 : la règle dirait 5, placement gardé — la page donnait 1 455 au centre), Bratislava, Zagreb, Ljubljana, Sofia, Turin, Bolzano, Clermont-Ferrand, Chambéry, Boston ; variante continentale sèche : Vienne, Budapest, Belgrade, Bucarest, Valladolid, Boise ; Sud : Canberra, Santiago (sec, nuits fraîches), Johannesburg (1 750 m) | la saison courte classique : sol à 15-16 °C, gelées tardives, récolte avant la première gelée |
| 5 | **Océanique frais** | E3 × H0-H1, humide, « long mais frais » | Brest, Plymouth, Dublin (Phoenix Park E4 × H1, 650 GDD sur GHCN-Daily 2026-09-22 : placement gardé), Amsterdam, Bruxelles (Uccle mesure E3 × H1, 1 045 GDD, sur GHCN-Daily synoptique 2026-09-22 : confirmé), Lille, Copenhague, Londres, Manchester, Hambourg, Cologne ; Seattle, Vancouver, Victoria, San Francisco (E3 × H0 sur la page ; T × H0 mesuré sur GHCN-Daily 2026-09-22 — amplitude 7 °C, 1 251 GDD — placement gardé) ; Sud : Hobart, Launceston, Ballarat, Wellington, Christchurch, Dunedin, Concepción, Temuco (nuits 9 °C) | la chaleur manque : abri passif, mur, précoces tolérantes aux nuits fraîches |
| 6 | **Moyenne montagne** | E3 × H1-H2, altitude | Le Puy, Aurillac, Épinal, Innsbruck (E2 × H1, 1 311 GDD sur GHCN-Daily 2026-09-22 : placement gardé), Munich et Zurich (plateaux, 520-560 m), Gap (1 369 mais nuits à 13,8 °C) ; Kelowna, Spokane (plateaux secs à nuits fraîches) | nuits fraîches tout l'été, gel tardif : cloche, tunnel, pots, précoces ; écarts énormes entre stations |
| 7 | **Continental à été chaud et court** | E2 × H2 | Montréal, Ottawa, Toronto, Minneapolis, Burlington, Detroit, Cleveland (Burke Lakefront mesure H1 de 0,2 °C, Hopkins H2 : placement gardé), Milwaukee, Pittsburgh, Buffalo, Billings, Denver (1 600 m), Rapid City (reclassé sur GHCN-Daily 2026-09-22, aéroport régional 1 278 GDD) ; Sapporo, Morioka (Hokkaido, nord du Honshu ; E2 × H2 confirmé sur GHCN-Daily synoptique 2026-09-22) ; en Europe seulement Kiev et l'est | démarrage très précoce, plantation 14 j après le gel, tunnel ×3-6, précoces vigoureuses |
| 8 | **Nordique et continental frais** | E3 × H2 (jours longs en Scandinavie) | Helsinki, Stockholm et Oslo (Tn janvier −3,2 et −4,7 °C = H1 sur GHCN-Daily 2026-09-22, la règle dirait 5 : placements gardés, jours longs), Malmö, Varsovie, Cracovie, Gdańsk, Riga, Vilnius, Tallinn, Luxembourg (Berlin, Dresde, Stuttgart, Munich reclassés en 5 le 2026-09-19 : H1 sur les normales DWD 1991-2020) ; Winnipeg, Regina, Saskatoon, Edmonton, Québec, Halifax, Fargo, Duluth, Portland (Maine) | été court et frais, jours de 17-19 h : serre courante, précoces seulement, modèle Fatalii |
| 9 | **Subarctique et subpolaire** | E4 × H1-H2 | Rovaniemi, Oulu, Luleå, Tromsø, Trondheim, Bergen, Reykjavik (tous E4 confirmés sur GHCN-Daily 2026-09-22 ; Stavanger les rejoint, Uppsala et Tampere en sortent ; Örebro passe de 5 en 8 par la règle d'égalité, 700 GDD sur les moyennes du pipeline), Inverness, Édimbourg, Belfast, Cork, Fairbanks, Anchorage, Whitehorse ; Calgary (1 045 m), Thunder Bay, St. John's, Yellowknife ; Sud : Puerto Montt, Invercargill, Queenstown, Bariloche, Punta Arenas, Ushuaia | intérieur ou serre ; dehors en pot par beau temps ; jamais de pleine terre |
| 10 | **Continental à été chaud** | E1 × H2 | Chicago, Kansas City, St. Louis, Omaha, Salt Lake City ; Pékin (confirmé sur GHCN-Daily 2026-09-22, avec Tianjin, Taiyuan, Shijiazhuang, Weifang), Séoul (mousson), Erevan (aride) ; en Europe : sud de l'Ukraine | toute variété mûrit dehors (nuits 20-22 °C), mais rentrer obligatoire en intérieur chauffé ; gel jusqu'en avril, dès octobre |
| 11 | **Tropical de plaine** | E0 | Bangkok, Hô Chi Minh-Ville, Manille, Jakarta, Singapour, Kuala Lumpur, Colombo, Chennai, Lagos, Abidjan, Accra, Kinshasa, Dar es Salaam, Dakar, Panama, La Havane, Manaus, Recife, Rio, Honolulu, Papeete, Miami (E1 × H0 à la règle : janvier à 17 °C sur GHCN-Daily 2026-09-22, placement gardé) | pas de saison froide : semer selon les pluies, plante pérenne, chaleur et humidité (nuits > 24 °C, pollen), ravageurs et virus toute l'année ; ombrage, drainage |
| 12 | **Subtropical chaud à hiver doux** | E1 nuits > 24 °C × H0 (hiver 10-17 °C) | Canton, Hong Kong, Taipei, Hanoï, Chiang Mai, Yangon, Mumbai, Calcutta, Dacca, Delhi et Lahore (chaleur extrême), Monterrey, Mérida, Asunción, Santa Cruz, Nouméa, Houston, La Nouvelle-Orléans, Brisbane (Archerfield mesure E1 × H0 à nuits 20,8 °C et Tn juillet 8,1 °C sur GHCN-Daily 2026-09-22 : la règle dirait 1, placement gardé), Durban (Durban Intl à 15 km mesure T × H0, Tn 10,6-21,2 °C, sur GHCN-Daily synoptique 2026-09-22 : la règle dirait 14, placement gardé) | l'été est trop chaud pour nouer : cultiver en saison fraîche (automne-hiver-printemps), ombrer l'été, mousson à drainer ; pérenne dehors |
| 13 | **Aride et désertique** | modificateur aride dominant, E1 chaud × H0-H1 | Riyad, Dubaï, Le Caire, Marrakech, Téhéran, Karachi, Phoenix, Las Vegas ; Tabriz (1 361 m : E1 × H1 à Tn janvier −4,9 °C et 259 mm sur GHCN-Daily synoptique 2026-09-22, passe de 10 en 13) ; Lima (aride frais) | tout dépend de l'eau : goutte-à-goutte, paillage, ombrage 40-50 %, sel ; culture d'hiver là où l'été dépasse 38 °C |
| 14 | **Tropical d'altitude et côtes sans saison** | T (× H0-H1) | frais (nuits < 14 °C) : Bogotá, Quito, Cusco, Mexico, Toluca, Puebla, Pasto, Cuenca, Huancayo, Arequipa (aride ; l'aéroport à 8 km mesure E3 × H0, Tn 10,1 °C, sur GHCN-Daily synoptique 2026-09-22 : placement gardé), Quetzaltenango, San Cristóbal, Cochabamba, Sucre, La Serena (côte) ; doux (14-18 °C) : León, Querétaro, Mérida VE, Antofagasta (côte aride), Nairobi, Addis-Abeba (culture réelle à 1 100-2 000 m, nuits optimales 15-20 °C — EIAR), Guatemala, Medellín, San José, Kampala, São Paulo, Curitiba, Brasília, Antananarivo, Harare, Kunming (E1 × H1 sur GHCN-Daily 2026-09-22 : 2 082 GDD, Tn janvier 4 °C — la règle dirait 2, placement gardé), Guadalajara, Oaxaca, Windhoek (la station à 2 km mesure E1 × H0, Tn juillet 7,3 °C, sur GHCN-Daily synoptique 2026-09-22 : placement gardé) ; chaud (18-22 °C) : Bangalore, Caracas, Tegucigalpa, Belo Horizonte, Trujillo et Lima (côte aride) | croissance toute l'année mais lente, nuits fraîches permanentes en variante froide (nouaison, fruits déformés : *C. pubescens* est chez lui, optimum 2 400 m au Pérou, 1 700-2 500 m au Mexique), gel radiatif par ciel clair jusqu'à 4 200 m, saison sèche à irriguer, pluies à drainer ; serre froide utile en altitude |

Ce que la version 1 mélangeait : « tempéré continental » réunissait Paris (Cfb, hiver doux) et
Munich/Prague (limite Dfb) — même case été, ils restent ensemble ; « nordique continental » réunissait
Helsinki (été frais) et Toronto (été chaud) — séparés en 7 et 8 ; « méditerranéen nord » réunissait
Nice (hors gel) et Milan (gel, brouillard) — séparés en 1 et 2 ; « océanique doux » réunissait
Bordeaux (E2) et Brest (E3) — séparés en 3 et 5 ; « subarctique » incluait Reykjavik et Inverness,
qui sont subpolaires océaniques (hiver doux, été insuffisant) — même case, nom élargi.

Plus rien n'est « hors périmètre » depuis la v4 : Los Angeles, San Diego, Canaries, Malte, Chypre, Tel Aviv, Beyrouth, Tunis, Alger (Dar El Beida à 15 km mesure H1 à Tn janvier 4,9 °C sur GHCN-Daily synoptique 2026-09-22 : placement gardé), Casablanca, Izmir sont en zone 1 (sans saison courte : la contrainte est la chaleur et l'eau) ; Dallas en 12 (placement gardé le 2026-09-22 : Love Field mesure Tn janvier 3,3 °C, H1 à la règle) et Oklahoma City en 2 (Tn janvier −2,2 °C mesurée sur GHCN-Daily : H1, pas d'hiver doux) ; Madrid, Saragosse, Albuquerque, Tachkent, Ankara en 2 ou 4 avec le modificateur aride.

## 4. Hémisphère Sud : l'inversion du calendrier

Les 30 villes du Sud n'ajoutent aucune combinaison : les dix zones les absorbent. Ce qui change,
c'est le **calendrier**, et il change partout dans l'app, pas seulement dans la table climatique :

1. **Normales** : le « mois le plus chaud » est janvier, le plus froid juillet ; la somme de chaleur
   se calcule sur octobre-avril ; les dates de gel typiques sont « première gelée en mai, dernière
   en septembre ». Le référentiel stocke les normales par mois calendaire et l'hémisphère ; les
   dérivations lisent « mois chaud / mois froid », jamais « juillet / janvier ».
2. **Contenu** : aucune page ne nomme un mois pour dire *quand* faire quelque chose. Les moments
   sont exprimés relativement à la saison (« 8 semaines avant la dernière gelée », « au cœur de
   l'été », « avant la première gelée ») ou dans un bloc `monthCalendar` dont les mois sont des
   **positions dans la saison** (mois −2 à mois +7 par rapport à la dernière gelée) rendues avec
   les noms de mois de l'utilisateur. La page « Ma région mois par mois » affiche les vrais mois.
3. **Moteur** : `seasonWindow` porte des dates réelles ; les checks raisonnent en jours avant /
   après la dernière gelée ; les parcours contextuels (« Prolonger la saison », « Hivernage »)
   se déclenchent sur la position dans la saison, pas sur le mois.
4. **Jours longs** : le modificateur « latitude > 55° » vaut en valeur absolue (Ushuaia, Punta
   Arenas, Invercargill : jours d'été longs, mais été trop frais pour en profiter).
5. **Variétés** : `maturationDays` et les classes de précocité ne changent pas ; les collections
   par zone non plus.

## 5. Comment l'app classe un emplacement

1. Position (GPS arrondi, code postal ou ville) + altitude saisie ou dérivée ; l'hémisphère découle de la latitude et fixe le calendrier (§ 4).
2. Si des **normales** existent pour le pays (voir [climate-data-notes.md](climate-data-notes.md)) :
   station la plus proche corrigée de l'altitude (−0,6 °C par 100 m) → Tn juillet, Tn du mois le
   plus froid, GDD10, jours sans gel → cases E et H par les seuils du § 2 → zone. Confiance
   `computed`.
3. Sinon : sous-type Köppen-Geiger (Beck 2023) + latitude + altitude → zone par correspondance
   (Csa littoral → 1 ; Csa/Cfa/BSk intérieur → 2 ; Cfb sud et Cfa frais → 3 ou 4 selon
   l'ensoleillement ; Cfb nord et côtier → 5 ; Cfb/Dfb au-dessus de 600 m → 6 ; Dfa → 7 ; Dfb →
   8 ; Dfc, Cfc, ET → 9). Confiance `estimated`, et l'app dit ce qui la ferait passer en
   `computed` : ses dates de gel.
4. L'utilisateur peut corriger la zone ; ses dates de dernière et première gelée priment toujours
   sur la table (confiance `measured`).
5. Le moteur n'utilise pas le nom de la zone : il utilise les cases E et H, les modificateurs et
   les dates de gel. La zone sert au guide (page, parcours contextuel, collections).

## 6. Densité des villes de référence et priorités

Le jeu de 1 147 villes (297 en v4, puis 56 latino-américaines, 71 bassins de production, 120 villes de marché, de passionnés, de consommation et de défi, les 70 capitales manquantes — toutes les capitales des 194 États sont couvertes — et 433 grandes villes non capitales, puis 79 villes de densification des pays « fans de piment » (Allemagne 49, Royaume-Uni 56) : plus de 300 000 habitants dans les pays de marché, 1,5 million ailleurs, plus les villes moyennes françaises, allemandes, britanniques, italiennes, espagnoles et nord-américaines) est volontairement plus dense là où la culture est difficile et où sont les
clients : Europe (103 villes), Amérique du Nord (53), Japon et Corée, hémisphère Sud tempéré (30).
Le reste du monde (98) suffit à ancrer les zones 11 à 14 et à tester la grille. Priorités de
rédaction du guide, par difficulté × clients : zones 5, 6, 8, 9 (la chaleur manque) et 7, 10, 4
(la saison est courte) d'abord ; puis 2, 3, 1 ; puis 12, 13, 14 ; la zone 11 en dernier (le piment
y pousse seul, la difficulté est phytosanitaire).

**Bassins de production (2026-09-19).** 71 villes représentatives des bassins commerciaux du
piment ([pepper-production-regions.md](pepper-production-regions.md)) ont été ajoutées et
classées — 427 villes au total. Résultat : 42 bassins en cases E1 (zones 2, 12, 13, 10, 1), 13 en
tropical (11, 14), **8 seulement** dans les zones à saison courte ou fraîche (4, 3, 5, 7), et ces
huit sont soit du paprika de plaine sèche et ensoleillée (Szeged, Leskovac, Plovdiv, Pampelune,
Potenza — la variante continentale sèche de la zone 4), soit un été court mais chaud (Kailu en
Mongolie-Intérieure, zone 7), soit des serres chauffées (Westland, Leamington). Le monde produit
son piment là où nos clients ne sont pas : les zones 4-9 sont des zones de consommateurs. Les
bassins confirment le calendrier inversé de la zone 12 (Sinaloa, Floride, Queensland, Kano,
Guntur : culture en saison fraîche), les deux modèles de la zone 13 (serre d'hiver à Almería,
Agadir, Arava ; été irrigué à nuits ≤ 21 °C à Delicias, Hatch, Fresno) et le fait que la case T
est un bassin commercial (Java-Ouest, Sud éthiopien, Zacatecas). Un contre-exemple à nos seuils :
Kunri (Sindh) cultive le dundicut à 40 °C / 26 °C la nuit.

**Marché, passionnés, consommation, défis (2026-09-19).** 120 villes de plus — 547 au total —
en quatre familles préfixées dans le CSV : MARCHÉ (France régionale, Wallonie, Suisse, Québec
régional, Acadie), PASSIONNÉS (villes des communautés de [creators-catalogue.md](creators-catalogue.md)),
CONSOMMATION (Bhoutan, Chine intérieure, Kerala, Caraïbes, Sahel, Indochine, Sud-Ouest américain)
et DÉFI (Golfe, Sahel, Arctique, îles sans été, altitudes continentales, mousson extrême, désert
brumeux). Enseignements dans [climate-reference-cities.md](climate-reference-cities.md) : le nord
et l'est de la France sont à la limite E2/E3 (± 100 GDD) — zones 4 et 5 à traiter en continuum et
marge affichée ; la zone 5 a une variante continentale (Metz, Nancy, Leipzig, Nuremberg) ; le
Québec régional est en zone 8 ; Leeds et Glasgow sont E4 ; Thimphou (Bhoutan) est en zone 4 ; le
Golfe n'a qu'une fenêtre d'hiver ; les cas polaires sont tous « intérieur ou serre » ; les côtes
sans saison (Canaries, Madère, Açores, Namib) rejoignent la case T.

## 7. Ce qui reste incertain

- Les GDD10 des villes sont calculés sur les douze moyennes mensuelles (recalcul du 2026-09-18,
  qui a corrigé de −100 à −350 le modèle à deux points sur les climats océaniques et nordiques) ;
  ils restent des approximations mensuelles, à recalculer sur les normales quotidiennes quand le
  pipeline de données existera. Les seuils du § 2 tiennent après recalcul.
- ~~Les jours sans gel ne sont mesurés que pour 10 villes sur 50.~~ Mesurés pour les 76 villes françaises le 2026-09-19 (dates moyennes de dernière et première gelée, jours de gel, jours sans gel).
- **Le seuil E2/E3 (1 250 GDD) coupe le nord de la France** (Orléans 1 232, Metz 1 217, Rennes
  1 253, Poitiers 1 305) et Leeds reste en E4 sur mesure (Met Office Bradford, 14,8 km, 1991-2020
  mensuel, 2026-09-22 : 665 GDD, à 35 GDD du seuil, Tn juillet 12,2 °C — l'ancien 524 venait de
  l'aéroport en hauteur) : à recalculer sur les normales quotidiennes Météo-France et HadUK-Grid
  avant de figer les pages ;
  d'ici là, le CSV marque « limite E2/E3 » et l'app doit afficher la marge. **Recalculé le 2026-09-19 sur les données quotidiennes de Météo-France** pour les 76 villes
  françaises ([climate-normals-fr.json](climate-normals-fr.json)) : les GDD quotidiens dépassent les
  GDD mensuels de 3 à 9 % (la case E2 commence vers 1 300 en quotidien), aucune ville ne change de
  case au-delà de la marge, la bande 1 150-1 350 contient douze villes et le gel est désormais
  mesuré (Cherbourg 306 jours sans gel, Le Puy 150, Briançon 109). Fait pour l'Allemagne le même jour avec le DWD
  ([climate-normals-de.json](climate-normals-de.json)) : Berlin, Dresde, Stuttgart, Munich sont H1 → zone 5
  et non 8 ; le fossé rhénan est la seule zone 4 allemande ; dernière gelée moyenne fin avril dans
  la moitié du pays. Reste HadUK-Grid et ECCC.
- ~~Les degrés-jours du piment par stade (OSU) sont probablement en °F-jours : à convertir avant
  toute comparaison avec nos GDD10 en °C.~~ **Vérifié le 2026-09-19** : le modèle EM 9305 est en
  °F-jours (seuil bas 52 °F, haut 100 °F, sinus simple, depuis la transplantation) ; converti,
  nouaison 320-410, première récolte verte 670-800, première récolte mûre 930-1 110 °C·jour base
  11,1 °C. Nos GDD10 avril-octobre comptent plus large (base 10, sept mois) : la case E2 mûrit les
  variétés de ce type, E3 donne du vert — les seuils tiennent.
- ~~Le sous-cas « chaud mais court » repose sur quatre villes nord-américaines ; à vérifier sur
  Budapest, Bucarest, Kiev.~~ **Vérifié le 2026-09-18** sur les douze moyennes mensuelles
  (Wikipédia, normales 1991-2020) de Budapest, Bucarest, Kiev, Belgrade et Vienne, comparées à
  Montréal par la même méthode :

  | Ville | Tn janv. | Tn juil. | mois Tn ≥ 12 | GDD10 avr-oct | Saison | Verdict |
  | --- | --- | --- | --- | --- | --- | --- |
  | Montréal | −12,4 | 17,9 | 3 | 1 306 | ≈ 155 j mesurés | chaud mais court (référence) |
  | Kiev | −5,5 | 16,7 | 3 | 1 288 | ≈ 175 j | **le seul cas européen proche** : nuits chaudes, somme faible, hiver H2 limite ; plus doux que Montréal |
  | Bucarest | −5,0 | 15,6 | 3 | 1 599 | ≈ 200 j | E2 × H1-H2, saison longue → tempéré de plaine |
  | Budapest | −2,5 | 16,7 | 4 | 1 623 | ≈ 200 j | tempéré de plaine (comme Lyon : 17,0 / 1 874) |
  | Vienne | −0,1 | 17,7 | 5 | 1 748 | ≈ 220 j | tempéré de plaine |
  | Belgrade | −0,7 | 18,4 | 5 | 1 932 | ≈ 230 j | tempéré de plaine, haut de E2, à la limite de E1 |

  Conclusion : le sous-cas « chaud mais court » est **nord-américain** (Québec, Ontario, Minnesota,
  Prairies du sud : hiver rigoureux, dégel tardif, été chaud) ; en Europe il n'existe qu'à l'est
  (Kiev, Minsk, centre de la Russie) et de façon atténuée. Le bassin danubien (Budapest, Vienne,
  Belgrade, Bucarest) est une **variante continentale sèche de la zone 4 « tempéré de plaine »** :
  mêmes variétés (précoces et mi-saison, Belgrade accepte presque tout), mais étés plus secs et plus
  chauds le jour (Tx 28-30 °C), donc paillage et irrigation comme en zone 2. Pas de dixième zone ;
  un mot « variante sèche » dans la page de la zone 4 suffit. Méthode : GDD et mois calculés sur
  les 12 moyennes mensuelles (plus fiable que le modèle à deux points du CSV, qui donnait 1 662 pour
  Budapest et 1 206 pour Montréal) ; saison sans gel estimée par le passage de la Tn mensuelle à
  4 °C, biaisée long d'environ 30 jours pour les villes continentales — seules les comparaisons
  relatives comptent.
- Harare est en normales 1961-1990 ; Chennai vient de Wikipédia FR (IMD 1991-2020), la page EN n'ayant
  plus de tableau.
- Les seuils de l'axe eau (300 mm, 9 mois secs, 800 mm d'été) sont posés à la main sur le jeu de
  villes ; à confronter aux classifications d'aridité (indice de Martonne, UNEP) et à la pratique.
- Le cas T « tropical d'altitude » est défini par des seuils thermiques (jamais < 6 °C, jamais ≥ 18 °C
  la nuit) qui laissent des cas limites (Kunming : 4 °C en janvier ; Cusco : 1,2 °C) — la case T
  admet donc H1 avec gel occasionnel.
- Recherche ciblée du 2026-09-19 (≈ 55 sources, `sources/guide/07-…/cultiver-en-climat-tropical-d-altitude-…/sources.md`) :
  les fenêtres thermiques sont **propres à chaque espèce** et non hiérarchisées — *C. pubescens*
  tolère le froid mais est parmi les plus sensibles à la chaleur (Reddy & Kakani 2007), *C. chinense*
  décroche sous 24 °C (gène *sy-2*), *C. annuum* est le seul dont le seuil de nuit (≈ 12-15 °C) est
  bien documenté ; aucun seuil de nuit publié pour le rocoto lui-même. Le berceau andin d'altitude
  vaut pour *C. pubescens* et *C. baccatum* (de 0 à plus de 4 000 m) ; le piment mexicain a été
  domestiqué en basses terres (Chiou 2024). Aucune corrélation altitude → capsaïcine prouvée
  (Thapa 2009) ; la génétique domine (rocoto : 428-5 057 µg/g selon l'accession). Un porte-greffe
  *pubescens* transmet sa tolérance au froid racinaire (Agnello 2024). Documentation par région :
  bonne pour l'Inde (IIHR), le Pérou (INIA), la Bolivie (PROINPA), le Mexique (SNICS, CONABIO),
  l'Éthiopie (EIAR) ; faible pour le Kenya (KALRO inaccessible), Madagascar, le Rwanda, le Yunnan ;
  aucun calendrier « longues / courtes pluies » institutionnel trouvé pour l'Afrique de l'Est.
