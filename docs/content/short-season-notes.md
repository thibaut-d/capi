# Saison courte en climat tempéré : l'air et le sol

Note de synthèse du 2026-09-19. Approfondissement demandé par le propriétaire : « les contraintes
de culture en saison courte en climat tempéré — l'air, mais aussi le sol, qui n'est pas toujours
idéal (forte rétention d'eau dans certains sols par exemple) ». 48 URL citées dont 44 nouvelles, toutes
ouvertes et lues — cinq résumés via l'API OpenAlex, deux pages via la Wayback Machine — (sept PDF hors git), détaillées dans
`sources/guide/15-pleine-terre-et-sol/sources.md` et
`sources/guide/07-temperature-humidite-et-climat/sources.md` (sections « Recherche ciblée saison
courte — angle 5 ») et reportées dans 27 `sources.md` de pages (cinq créés : moyenne montagne,
rocotos d'automne, feuilles violettes, pourriture racinaire, vent). Elle complète les quatre angles du
2026-09-18 (agronomie, allonger la saison, sol-eau-ennemis, climat local et variétés) et la
typologie de [climate-zones.md](climate-zones.md).

## 0. En une phrase

La saison courte tempérée retire trois choses au piment — **de la chaleur cumulée, de la lumière
et du temps de grossissement** — et le sol lui en retire une quatrième quand il retient l'eau :
**un sol mouillé est un sol froid, et un sol saturé plus de deux ou trois jours abîme les racines
d'un piment, qui n'est pas une plante d'engorgement**. Les remèdes sont les mêmes des deux côtés :
surélever, drainer, réchauffer, choisir la variété — et ne pas croire au sable ni au gypse.

## 1. L'air : ce que les études chiffrent

Source pivot : la thèse de Wubs (Wageningen 2010), dont le chapitre 2 est la revue Wubs, Heuvelink
& Marcelis 2009 sur l'avortement des fleurs du poivron. Elle compile des expériences que nos fiches
citaient de seconde main.

| Facteur | Chiffre | Source | Ce que ça change dans nos pages |
| --- | --- | --- | --- |
| Rendement de nouaison | **20-30 % des fleurs** seulement deviennent un fruit, même en serre | Wubs 2009 | « la chute des fleurs » est normale ; le problème est la chute *en plus* |
| Lumière | ombrage 80 % pendant 7 jours : avortement de 'Ace' 2-26 % → 7-43 %, 'Shamrock' 31-67 % → 54-85 % ; de 200 à 920 µmol/m²/s, cultivar '899' **100 % → 15 %**, 'Lehava' 21 → 0 % | Turner & Wien 1994, Aloni 1996 | une semaine de ciel couvert en floraison vaut une vague de froid ; **l'écart variétal est énorme** |
| Nuit à 15 °C | à 26 °C le jour, monter la nuit de 15 à 24 °C fait passer les fruits sans graines de **34 % à 1 %** (graines 52 → 106) | Rylski & Spigelman 1982 | à 15 °C **on noue** — petit, déformé, sans graines ; ce n'est pas « zéro fruit » |
| Nuit à 10 °C | pollen malformé si le bouton fait < 5 mm au moment du froid ; moins de grains, stigmate moins réceptif | Mercado 1997, Pressman 1998 | le seuil « dur » est 10 °C, pas 15 ; et il frappe les boutons, pas les fleurs ouvertes |
| Chaleur | avortement de 'Delphin' **59 → 83 %** quand la moyenne 24 h monte de 16 à 24 °C ; 33 °C 4 jours = 100 % | Bakker 1989, Aloni | le frais n'est pas l'ennemi de la nouaison ; le froid (≤ 10) et le chaud (≥ 30) le sont |
| Charge en fruits | 4 fruits précoces gardés : **100 %** d'avortement des fleurs suivantes (8 % sans) ; −80 % de feuilles : 8 → 29 % ; densité ×3 : 69 → 86 % | Marcelis 2004 | en faible lumière, retirer les deux premiers fruits libère la suite ; ne pas effeuiller, ne pas serrer |
| Temps de grossissement | de la nouaison au fruit mûr : **88 j à 18 °C, 76 j à 21 °C, 64 j à 24 °C** de moyenne | Wubs 2010, ch. 3 | un été océanique ajoute presque un mois par fruit ; « vert en septembre » s'explique par là, pas par une variété tardive |
| Jours longs | photopériode optimale du poivron **20 h** ; 16-24 h au Québec : 78-97 fruits/m² contre 69 en jour naturel ; seule la lumière continue (24 h) fait avorter plus et accumuler l'amidon | Demers 1998, Demers & Gosselin 2002 | les 17-19 h de Scandinavie sont un **atout** ; « lumière continue » ne perturbe qu'au nord du cercle polaire — modificateur de climate-zones corrigé |
| Vent | derrière un rang de seigle : sol **+0,9 °C**, stomates ouverts **+27-29 %**, rendement **+24 %** l'année ventée (rien l'année calme) | Wehrbein & Wortman 2025 | le vent coûte de la chaleur de sol et ferme les stomates ; un brise-vent annuel suffit |
| Été frais le jour | régime 17,3/14,7 °C contre 21,1/18,7 : taux de croissance relatif **−41 %** (−20 % *C. pubescens*, −46 % poivrons commerciaux) | de Swart 2007 (déjà cité, océanique frais) | l'été breton coûte de la croissance, pas seulement de la nouaison |
| Somme de chaleur | OSU EM 9305 est **en °F-jours** (base 52 °F) ; converti : nouaison 320-410, vert 670-800, **mûr 930-1 110 °C·jour** après plantation (base 11 °C) | OSU 2021, relu | tranche l'incertitude § 7 de climate-zones.md ; la case E2 (1 250-2 000 GDD10) mûrit, E3 donne du vert |

Ce qui manque encore : une mesure du jour frais **en plein champ** (de Swart est en chambre de
culture) ; les jours longs ne sont documentés qu'en serre (Demers). La revue *Agricultural Water
Management* 2025 (T base 10 °C, T haute 28-35 °C pour le piment, CC BY) n'a été lue que par son
résumé (OpenAlex : 117 cultures tabulées, valeurs par culture non accessibles, ScienceDirect 403).

## 2. Le sol : pourquoi il est froid, et ce que le piment supporte

**Un sol mouillé est un sol froid** — INRAE, *Les Mots de l'agronomie* : capacité thermique de l'eau
**4 200 J/kg/K contre 800 pour le sol sec** ; en sortie d'hiver, un sol est d'autant plus long à se
réchauffer qu'il est humide, c'est le sens de l'expression « terres froides ». Argiles et limons y
ajoutent la capillarité (Jardinier paresseux : l'eau froide de profondeur remonte). Corollaire pour
l'app : **drainer, c'est réchauffer** ; la butte est un outil de température avant d'être un outil
d'eau.

**Seuils de plantation** — toutes les fiches relues convergent au-dessus de ce que disait le plan :
sol **15-18 °C à 10 cm** (Tourne-Sol 15/18, UMass 15,5, OMAFRA 16, UMD et UConn 18 °C — « en dessous,
le plant reste planté là sans bouger »), nuits > 10-15 °C durablement. Le readme de « Température
du sol » annonce encore un seuil de blocage à 12-13 °C : la fiche UC ANR (lue via la Wayback
Machine) réconcilie les deux — **13 °C de nuit est un plancher *avec* cloche et plastique au sol,
18 °C l'optimum** ; la page doit afficher les deux seuils. Optimum racinaire mesuré : **24-30 °C**
(Gosselin & Trudel 1986, résumé OpenAlex), avec précocité retardée au-delà ; chauffer la seule zone
racinaire à 20-25 °C compense un air froid (Odhiambo 2018) ; 15 °C freine, 35 °C blesse
(Pessarakli 2023). Et une règle absente de nos pages : **pas de paillis organique avant que le sol soit chaud**
(UConn : à 21 °C ; eOrganic : la paille claire posée tôt « retarde sérieusement » le réchauffement).

**Engorgement : l'échelle des durées** (quatre études, aucune en climat frais — toutes en été ou en
serre chaude, donc plutôt optimistes pour nous) :

| Durée de sol saturé | Effet sur le piment | Source |
| --- | --- | --- |
| 1 jour | sans conséquence durable | Saptiningsih 2023 (*C. frutescens*) |
| 3 jours | tolérable : racines adventives, lenticelles, stomates fermés ; mais photosynthèse de *C. chinense* proche de zéro au 3ᵉ jour, reprise lente après drainage | Saptiningsih 2023, Ou 2011 |
| 5 jours | chute nette de photosynthèse chez sensible comme tolérant | Gong 2022 |
| 10 jours | irréversible : 50 % de feuilles flétries (cultivar sensible) contre 10 % (tolérant) ; jusqu'à −74 % de rendement | Gong 2022, Saptiningsih 2023, Abdulrasaq & Arslan 2026 (résumé) |
| **> 2 jours en floraison** | **récolte nulle** (capia, 2-10 jours testés à trois stades) ; en fructification, effet faible | Abdulrasaq & Arslan 2026 (résumé OpenAlex) |
| Température | survie « plus d'une semaine si les températures sont fraîches », « un jour » par 30-35 °C ; pire en argile lourde | UW–Madison 2024 (grandes cultures) ; Visser 2003 : oxygène épuisé « en quelques heures » autour d'une racine |

Règle pour la page « Protéger de la pluie » et pour le moteur : **une flaque d'une nuit passe ;
un sol qui reste saturé plus de deux jours est un vrai problème, et c'est en floraison que ça
coûte la récolte** — le test du trou d'eau (< 2,5 cm/h) le prédit. La température module : l'échelle
mesurée en été est pessimiste pour une pluie d'avril, réaliste pour un orage de juillet.

**Les espèces ne sont pas égales** — Ou 2011, cinq espèces submergées 1-3 jours en pleine
floraison : ***C. pubescens* (rocoto) la plus tolérante, *C. chinense* la moins**, le sauvage
*C. baccatum* var. *baccatum* mieux que toutes. Un cultivar par espèce et trois plants : un indice,
pas une propriété — mais il va dans le même sens que ce qu'on sait déjà des rocotos et des nuits
fraîches, et il justifie un trait `waterloggingTolerance` variétal (Gong 2022 le montre à l'intérieur
de *C. annuum*, comme Rajametov 2021 pour les nuits fraîches). Le greffage n'est **pas** une
solution documentée contre l'engorgement (Murcia-Asensi 2024 : sécheresse et sel seulement).

**Ce que l'eau fait en plus** : *Pythium* au printemps froid et mouillé (Cornell : **5-6 heures de
saturation suffisent**, jeunes plants surtout) ; *Phytophthora capsici* en sol chaud et mouillé
(NCSU : 24-32 °C ; Clemson : zoospores en 30 minutes, survie de nombreuses années, poivrons à
résistance modérée Vanguard, Paladin, Revolution, Declaration) ; **dénitrification** — 4-5 % de
l'azote nitrique perdu par jour de saturation (Purdue), le jaunissement d'après-pluie étant d'abord
racinaire ; racines qui exigent ≈ 10 % d'oxygène dans l'air du sol (INRAE). Diagnostic différentiel
à écrire : Pythium = sol froid, cortex racinaire qui glisse sur le cylindre blanc ; Phytophthora =
sol chaud, lésion brune au collet qui monte.

## 3. Les sols de France qui retiennent l'eau

- **Argiles** (toutes régions) : froides, plastiques, gâchées si travaillées mouillées (INRAE :
  sensibilité au compactage maximale près de la saturation, semelle). Remèdes sourcés : 25 % de
  matière organique en volume dans les 15 cm de surface (Clemson), engrais verts d'automne puis
  compost et paillis (PotagerDurable), **jamais de sable en dessous de ≈ 50 % du volume** (« béton »,
  Chalker-Scott, Clemson), **gypse inutile** hors sols sodiques (Chalker-Scott : effets de quelques
  mois, carences induites). Les fiches françaises qui conseillent « un peu de sable » contredisent
  la littérature d'extension : à écarter.
- **Limons battants** (plateaux du Bassin parisien, Nord, lœss alsacien) : la seconde famille à
  problème d'eau du climat tempéré, oubliée de nos pages — terre légère et fertile qui se prend en
  croûte à la première pluie sur un lit trop fin (Wikipédia FR, INRAE : particules de 2 à 50 µm) ;
  ruissellement, levée bloquée ; remède : couverture permanente, matière organique, ne pas affiner.
  À ajouter à « Préparer le sol » et à la page tempéré de plaine.
- **Andosols** (Auvergne, Cantal, Velay, nord Aveyron) : trois sols derrière « terre noire »
  (Genevois 2023) ; formés **sous climat frais et humide** ; **rétention d'eau à pF 2,5 très élevée**,
  aluandosols acides (aluminium échangeable) là où le bilan hydrique dépasse +1 100 mm/an ;
  **fixation du phosphore > 85 %** de l'apport (Quantin 1995), silandosols dystriques « presque
  toujours » déficients en P et N utilisables, anoxie des horizons profonds dans les plus humides ;
  seuls les silandosols eutriques sont « très fertiles ». La fiche du Parc des Volcans citée le
  2026-09-18 (« bonne rétention d'eau, aération ») est à nuancer : en montagne volcanique, **froid,
  humide, acide et fixateur de phosphore vont ensemble** — feuilles violettes garanties au
  printemps (UConn : le sol froid est le premier sosie de la carence en P ; ici les deux causes se
  cumulent), phosphore localisé et chaulage raisonné avant toute « correction de texture ».
- **Sols hydromorphes** : comment les reconnaître en creusant (INRAE, Baize) — taches rouille,
  veines décolorées, nodules fer-manganèse, gley gris-bleu — complément visuel du test du trou d'eau.

## 4. Ce que ça change dans le plan et le moteur

1. **Température du sol** : seuil pratique 15-16 °C, confort 18 °C, mesuré à 10 cm le matin deux
   jours de suite ; supprimer « blocage à 12-13 °C » du readme.
2. **Paillage** : ajouter la contre-indication « pas avant que le sol soit chaud » (21 °C UConn) ;
   le paillis plastique reste l'outil de printemps, le paillis organique celui de l'été.
3. **Saison courte / schéma de la saison** : quatrième fenêtre « nouaison → mûr » de 64 à 88 jours
   selon la température moyenne ; le moteur peut l'estimer depuis les GDD de la ville.
4. **Climate-zones § 7** : l'incertitude sur les unités OSU est levée (°F-jours, converties ci-dessus) ;
   les seuils E2/E3 tiennent.
5. **Chute des fleurs / premières fleurs** : arbre des causes chiffré (lumière, chaleur, charge,
   feuillage, froid) ; réponse sourcée à « garder ou retirer » = retirer en faible lumière.
6. **Sol argileux / amender** : colonne « à éviter » = sable, gypse, travail mouillé, paillis
   précoce ; colonne « à faire » = 25 % de MO, engrais verts, billon de 15-20 cm ou bac, pot.
7. **Nouvelles pages ou blocs** : limons battants (préparer le sol, tempéré de plaine) ; bloc
   Auvergne « terre noire » (amender, moyenne montagne, feuilles violettes) ; diagnostic Pythium vs
   Phytophthora (pourriture racinaire, pourriture du collet).
8. **Traits variétaux** : `waterloggingTolerance` (Gong 2022, Ou 2011) à côté de `coldTolerance`
   (Rajametov 2021) et de la sensibilité à la faible lumière (Aloni 1996, Turner & Wien 1994 :
   les cultivars sensibles à l'ombre le sont souvent à la chaleur aussi) — trois tolérances
   distinctes de la précocité.
9. **Collections** : « piments pour sol lourd » n'existe pas et ne devrait pas exister tant que le
   trait n'est pas renseigné ; « rocotos » gagne un argument (Ou 2011) à présenter comme indice.

## 4 bis. Les variétés qui portent cette réputation

Passage du soir sur les dossiers de sources des variétés « de climat frais » (tableau complet dans
`sources/guide/varietes/sources.md`, section du 2026-09-19). Ce qui tient : **Hungarian Hot Wax**
(58-72 j jaune, 83 j rouge ; RHS AGM 2006 reconfirmé 2023 en serre non chauffée ; souche Johnny's pour
climat frais et humide ; « noue par temps frais », Fedco), **Bulgarian Carrot** (66-68 j, 45 cm, mais
nuits > 13 °C), **Hot Portugal** (70 j, « excellent pour les climats frais », Uprising), **De Bresse**
(plein champ bressan depuis le XVIᵉ, plantation fin mai → récolte fin août-septembre : ≈ 90-100 j en
zone 4), **Koral** (obtenteur PNOS, Pologne ; 60 j chez Impecta, Suède), **Gabi Hot Wax** (75 j, deux
vendeurs « productif dehors par temps frais »). Ce qui ne tient pas : Alma Paprika et Cascabella
(« climat frais » et « très précoce » des fiches brouillon sans source, mi-saison chez Sandia et
Kokopelli) ; **Bulgarian Hot Wax** n'existe pas — erreur de nom de trois fiches, confirmée par le propriétaire, dossier
fusionné dans Hungarian Hot Wax.
Réserve générale : même la RHS prime ces variétés **sous abri non chauffé** et les conseille dehors « en
situation abritée » — « fiable en extérieur » veut dire extérieur abrité. Candidates hors catalogue :
Apache, Hot Thai, Fuego (AGM), Nigel's Outdoors, Early Green Jalapeño, Black Hungarian, Lemon Drop,
Alberto's Locoto (Real Seeds, pays de Galles).

## 5. Trous assumés

- Aucune étude d'engorgement du piment **en sol froid** (15 °C) : les quatre sont en été ou en serre
  chaude ; le lien durée-température vient d'un article d'extension sur les grandes cultures
  (UW–Madison 2024) et d'un éditorial de physiologie (Visser 2003), pas d'un essai sur *Capsicum*.
- ~~Gosselin & Trudel 1986, Odhiambo 2018, UC ANR, UMN : non lus.~~ Rebouchés le soir même : résumés
  complets via l'API OpenAlex, pages via la Wayback Machine. Reste non lu en texte intégral :
  Gosselin & Trudel (PDF ASHS renvoyé en HTML), la revue *Agric. Water Manag.* 2025 (valeurs par
  culture dans le corps de l'article, bloqué).
- Jours longs : documentés en serre seulement (Demers 1998, 2002) ; vent : un essai, deux ans, une
  région (Nebraska) — solide sur le mécanisme, mince sur la généralisation.
- Les chiffres de lumière et de nuit viennent de poivrons de serre (Pays-Bas, Israël, État de New
  York) : à lire comme des mécanismes, pas comme des seuils de plein champ auvergnat.
