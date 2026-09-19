# Sources — Piments pour saison courte

Collection calculée (`traits.shortSeason ≥ medium`, tri `earliness`). Sources pour vérifier la
précocité chiffrée (jours à maturité) et la tolérance au climat frais des variétés candidates, avant de
leur attribuer `shortSeason` ou `earliness`. Recherche ciblée « pleine terre en climat tempéré à été
court » du 2026-09-18 (angle 4 : climat local et variétés).

## Précocité chiffrée chez les semenciers de climat frais/nordique

- [Fatalii's empire — Growing chile peppers](https://fatalii.net/growing_chile_peppers/) — Jukka Kilpinen, Finlande, anglais, déjà cité dans `sources/guide/collections/sources.md`
  · Droits : **inspiration seule**
  · Collections : « Piments pour saison courte »
  · Ce qu'on y prend : principe général « mieux vaut semer trop tôt que trop tard » en climat froid,
    aucune liste de précocité chiffrée par variété trouvée sur cette page (à recouper fiche par fiche du
    catalogue Fatalii Seeds).

- [Johnny's Selected Seeds — Early Jalapeño](https://www.johnnyseeds.com/vegetables/peppers/hot-peppers/early-jalapen%CC%83o-organic-jalapeno-pepper-seed-586G.html) — États-Unis, anglais, semencier
  · Droits : **inspiration seule** (© Johnny's Selected Seeds)
  · Collections : « Piments pour saison courte », « Les plus précoces »
  · Ce qu'on y prend : **60 jours (vert) / 80 jours (rouge)** depuis le repiquage — variété de référence
    pour caler l'échelle `maturationDays` d'un jalapeño précoce.

- [Johnny's Selected Seeds — Ace (F1) Bell Pepper](https://www.johnnyseeds.com/vegetables/peppers/sweet-bell-peppers/ace-f1-bell-pepper-seed-574.html) — États-Unis, anglais, semencier
  · Droits : **inspiration seule**
  · Collections : « Piments pour saison courte », « Les plus précoces »
  · Ce qu'on y prend : **50 jours (vert) / 70 jours (rouge)**, explicitement recommandé pour le climat
    froid et les jardiniers du nord — un des poivrons doux les plus précoces documentés dans cette
    recherche.

- [Territorial Seed Company — Pathfinder](https://territorialseed.com/products/pathfinder) et [Dragonfly](https://territorialseed.com/products/dragonfly) — États-Unis (Oregon), anglais, semencier de climat à saison courte
  · Droits : **inspiration seule** (© Territorial Seed Company)
  · Collections : « Piments pour saison courte »
  · Ce qu'on y prend : Pathfinder (serrano) **60 jours**, retours clients en zone 8a Pacific Northwest
    confirmant une récolte jusqu'à fin octobre ; Dragonfly **55 jours**.

- [Real Seeds — Nigel's Outdoors Chilli](https://realseeds.co.uk/hotpeppers.html) — Royaume-Uni, anglais, semencier
  · Droits : **inspiration seule** (© Real Seeds)
  · Collections : « Piments pour saison courte »
  · Ce qu'on y prend : seule variété du catalogue explicitement adaptée à une culture extérieure sans
    protection au Royaume-Uni (« ripens outdoors with no protection even in Wales ») — pas de jours à
    maturité donnés, mais un signal fort de `shortSeason = high` si la fiche existe.

- [Growing Peppers In Cold Climates & The Subarctic](https://frostygarden.com/topics/growing-peppers-cold-climates-sub-arctic/) — Frosty Garden, anglais (Alaska/subarctique)
  · Droits : **inspiration seule**
  · Collections : « Piments pour saison courte », « Les plus précoces »
  · Ce qu'on y prend : règle de sélection **50-75 jours** pour une saison très courte ; variétés nommées
    utiles à recouper dans le catalogue existant : Bulgarian Carrot (Shipka), Lunchbox (55 j),
    mini-poivrons jaune/rouge (55 j), shishito/padron.

## Variétés traditionnelles françaises et européennes de plein champ frais

- [Piment de Bresse — Wikipédia](https://fr.wikipedia.org/wiki/Piment_de_Bresse) — encyclopédie collaborative, français
  · Droits : **réutilisable (CC BY-SA 4.0)**
  · Collections : « Piments pour saison courte », « Par origine géographique »
  · Ce qu'on y prend : variété cultivée en plein champ dans l'Ain/Saône-et-Loire depuis le XVIe siècle
    (climat tempéré, pas méridional) — preuve qu'une variété *annuum* peut réussir en plein champ français
    hors zone méditerranéenne ; environ 1 500-2 500 SHU (4/10).

- [Graines Bocquet — Poivron long très doux des Landes](https://www.graines-bocquet.fr/2146-poivron-long-tres-doux-des-landes.html) et [Comptoir des graines — variante bio](https://www.comptoir-des-graines.fr/graines-de-poivron-doux-des-landes-ab-p-3406.html) — semenciers français
  · Droits : **inspiration seule** (© vendeurs respectifs)
  · Collections : « Piments pour saison courte », « Doux et fruités » (collection goût)
  · Ce qu'on y prend : variété ancienne d'origine basque décrite comme « précoce » et très productive,
    semis février-avril, récolte juillet-octobre — mais les deux fiches insistent aussi sur une exigence
    de chaleur (culture sous serre recommandée au nord de la France), donc précocité ≠ tolérance au froid :
    à ne pas confondre pour les traits `shortSeason` vs `coldTolerance`.

- [Le piment Gorria type Espelette](https://www.piment-basque.info/piment-basque-gorria/) — Biperduna, producteur, français
  · Droits : **inspiration seule** (© Biperduna)
  · Collections : « Piments pour saison courte », « Par origine géographique »
  · Ce qu'on y prend : chiffre précis de seuil thermique — **croissance stoppée sous 9 °C, gel à 0 °C** —
    utile comme donnée de référence `coldTolerance.minNightC` pour une variété *annuum* traditionnelle
    de climat océanique tempéré (Pays basque, pas montagnard).

- [6 variétés de piment au Pays Basque](https://www.argiko-azia.fr/post/6-vari%C3%A9t%C3%A9s-de-piment-au-pays-basque) — Argiko Azia, français
  · Droits : **inspiration seule** (© site)
  · Collections : « Piments pour saison courte »
  · Ce qu'on y prend : le **piment doux d'Anglet**, cousin de l'Espelette, fruit plus allongé, utilisé
    dans la piperade avec l'Espelette — variété française sans fiche dédiée trouvée ailleurs dans les
    sources déjà rassemblées ; à créer si une fiche `anglet` est prévue.

- [Kurtovska Kapia Pepper — Ark of Taste](https://www.fondazioneslowfood.com/en/ark-of-taste-slow-food/kurtovska-kapia-pepper/) — Slow Food Foundation, anglais, fiche patrimoniale
  · Droits : **réutilisation non commerciale avec citation** (texte Slow Food, « may be used without
    modification and citing the source, for non-commercial purposes »)
  · Collections : « Piments pour saison courte » (Bulgarie, plein champ tempéré), « Par origine
    géographique »
  · Ce qu'on y prend : variété bulgare de plein champ (région de Plovdiv), cycle de **140 à 150 jours**,
    adaptée aux productions précoce et tardive — un point de comparaison chiffré pour les poivrons doux
    européens de plein champ (nettement plus long qu'un jalapeño précoce US à 60-80 jours).

## Espèces C. baccatum / C. pubescens en plein air frais

- [Comprehensive Morpho-Functional Profiling of Peruvian Andean *Capsicum pubescens* Germplasm](https://pmc.ncbi.nlm.nih.gov/articles/PMC12845375/) — étude, Pérou, anglais, *Plants* (MDPI, accès libre)
  · Droits : **réutilisable (CC BY)**
  · Collections : « Piments pour automne tardif », « Les plus résistants au froid » (pas « saison
    courte » : voir ci-dessous)
  · Ce qu'on y prend : essai à 1 296 m (Arequipa, Pérou), jours à maturité observés **207 à 296 jours**
    (moyenne 247,6) — le rocoto n'est **pas** un candidat « saison courte » malgré sa réputation de
    tolérance au froid : c'est une plante à cycle très long qui a besoin d'un long été frais, pas d'un
    été court. À corriger si une fiche rocoto le classe dans `shortSeason`.

## Ce qui manque encore

Aucune liste de précocité chiffrée trouvée directement sur Fatalii Seeds, Tummelsta ou Semillas La
Palma malgré plusieurs tentatives (pages d'accueil et guides généraux uniquement) — leurs fiches produit
individuelles n'ont pas été parcourues variété par variété dans cette passe (budget de recherche). Pas
de source trouvée pour une variété alsacienne traditionnelle (aucune variété historique nommée, seulement
des essais récents de producteurs alsaciens). La liste hongroise/bulgare reste mince : une seule variété
bulgare documentée (Kurtovska Kapia) et pas de variété hongroise avec fiche ouverte lue en entier
(Southern Exposure a renvoyé une page vide au moment de la recherche).


## Variétés du catalogue avec précocité sourcée (2026-09-19)

Passage sur les dossiers de variétés « réputées pour le climat frais » — détail dans
`sources/guide/varietes/<slug>/sources.md` et tableau récapitulatif dans `sources/guide/varietes/sources.md`
(section « Variétés réputées pour le climat tempéré frais »). Chiffres depuis le repiquage :

- **Bulgarian Carrot** 66-68 j (Renee's Garden, Fedco) · **Hungarian Hot Wax** 58-72 j jaune, 83 j rouge (Johnny's, Fedco, Urban Farmer) · **Hot Portugal** 70 j (Harris, Hudson Valley, Uprising) · **Koral** 60-90 j (Impecta, TOG) · **Gabi Hot Wax** ≈ 75 j (pepperseeds.eu) · **Alma Paprika** 80 j (Sandia) · **De Bresse** : plantation fin mai, récolte fin août-septembre en Bresse (office de tourisme Bourg-en-Bresse) — le seul repère de plein champ français.
- Distinctions : RHS AGM (liste déc. 2024, PDF dans `varietes/`) pour Hungarian Hot Wax et Prairie Fire (2006) ; essai RHS 2023 en tunnels non chauffés.
- **Rayés de la collection** faute de source : Alma Paprika (« climat frais » non documenté, mi-saison), Cascabella (mi-saison, serre conseillée).
