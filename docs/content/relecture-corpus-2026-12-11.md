# Couverture des fiches visuelles — 11 décembre 2026

Le point de départ est le [référentiel des notions](referentiel-notions.json). Ses 2 025 lignes représentent 9 214 notices, regroupées par question de lecture. Le reste de l’[inventaire documentaire](inventaire-base-connaissances.md), dont les séries variétales et les collections, appelle ses propres rapprochements. Un titre commun ou une occurrence de mot dans une page indique une piste. La couverture est confirmée quand la page répond à la question utile de la fiche.

Le premier rapprochement parcourt les 2 025 lignes. Il utilise les identifiants, les cibles explicites du manifeste éditorial, les titres et les textes publiés, y compris les écrans et leurs détails. La première passe éditoriale a documenté 255 décisions ou constats, dont 62 rapprochements repris du plan de rédaction du 9 décembre et contrôlés sur les pages actuelles. La deuxième porte le registre à 543 lignes relues. La [liste vérifiée](relecture-corpus-2026-12-11.tsv) conserve le sujet, sa cible et le motif du classement. La commande `python scripts/compare-guide-notions.py` recrée la matrice complète dans `tmp/guide-notion-coverage.tsv`.

## Relecture des principaux rapprochements

| Partie | Notions rapprochées | Ce que couvre le guide |
| --- | --- | --- |
| Démarrer | Cycle de la plante, choix de l’installation et du milieu | [Cycle complet](../../packages/content/pages/le-cycle-complet-du-piment.json), [quel setup pour moi](../../packages/content/pages/quel-setup-pour-moi.json), [choisir son mode de culture](../../packages/content/pages/choisir-son-mode-de-culture.json). |
| Semer | Étiolation, lumière, levée et gibbérellines | [Plantules qui filent](../../packages/content/pages/eviter-les-plantules-qui-filent.json) pour le geste et la lumière, [lumière et germination](../../packages/content/pages/lumiere-et-germination.json) pour la graine, [GA₃](../../packages/content/pages/ga-et-germination.json) avec ses limites. |
| Installer | Trous et gravier au fond des pots, fenêtre, piment et animaux | [Choisir son pot](../../packages/content/pages/choisir-son-pot.json), [orientation d’une fenêtre](../../packages/content/pages/orientation-d-une-fenetre.json), [piments forts et animaux](../../packages/content/pages/piments-forts-et-animaux.json). Le guide de sécurité couvre également le compost, les engrais et la protection du bac. |
| Climat | VPD, zones et calendrier | [VPD](../../packages/content/pages/vpd.json) donne la mesure et ses limites, [quatorze climats](../../packages/content/pages/les-zones-de-culture-du-piment-dans-le-monde-quatorze-climats.json) et [calendrier local](../../packages/content/pages/ma-region-mois-par-mois-le-calendrier-climatique.json) donnent les repères géographiques. |
| Arroser | Alcalinité et bacs à réserve | [Alcalinité](../../packages/content/pages/alcalinite.json) distingue pH et pouvoir tampon. [Bac auto-irrigant](../../packages/content/pages/bac-auto-irrigant-sip-earthbox.json) couvre la capillarité, la mèche en substrat et le trop-plein. Les variantes de construction de lits surélevés restent à distinguer du principe commun. |
| Nourrir | Carence ou blocage, signes de manque et d’excès | [Vérifier avant d’agir](../../packages/content/pages/corriger-une-carence-verifier-avant-d-agir.json), [azote](../../packages/content/pages/azote.json) et [phosphore](../../packages/content/pages/phosphore.json). Les références de produits restent une série séparée. |
| Racines | Air dans les pores et entrée des éléments | [Oxygène des racines](../../packages/content/pages/les-racines-ont-besoin-d-oxygene.json), [absorption des éléments](../../packages/content/pages/comment-les-racines-absorbent-les-nutriments.json). |
| Terreau et coco | Tourbe, formulation du mélange, coco et perlite, zéolite | [Choisir son terreau](../../packages/content/pages/choisir-son-terreau.json) décrit la tourbe et la lecture du sac. [Coco et perlite](../../packages/content/pages/coco-et-perlite.json) décrit le compromis eau-air. La zéolite reçoit un complément dans [Faire son mélange](../../packages/content/pages/faire-son-melange.json). |
| Sol vivant et pleine terre | Vers de litière, du sol et des galeries profondes | [Vie biologique du sol](../../packages/content/pages/vie-biologique-du-sol.json) distinguait les vers du compost en détail. Il compare désormais les trois groupes et renvoie vers le [lombricomposteur](../../packages/content/pages/un-lombricomposteur-a-la-maison.json). |
| Hydroponie et aquaponie | Poissons et biofiltre, table à marée, appoint du réservoir | [Aquaponie](../../packages/content/pages/aquaponie-cultiver-avec-des-poissons.json), [table à marée](../../packages/content/pages/ebb-and-flow.json) et [compléter un réservoir](../../packages/content/pages/completer-un-reservoir.json). |
| Conduire | Charge du plant, fleurs et jeunes fruits | [Charge en fruits](../../packages/content/pages/charge-en-fruits.json), [fleurs sans fruits](../../packages/content/pages/des-fleurs-mais-pas-de-fruits.json). |
| Diagnostic | Reconnaître des taches, contrôler un plant entrant | [Taches sur les feuilles](../../packages/content/pages/taches-sur-les-feuilles.json) donne le tri des causes sans diagnostic certain à l’œil. [Quarantaine](../../packages/content/pages/mettre-un-nouveau-plant-en-quarantaine.json) couvre l’inspection d’un plant neuf. Les agents pathogènes spécialisés demandent des vérifications séparées. |
| Bêtes du jardin | Reconnaître les tétranyques, accueillir les auxiliaires | [Araignées rouges](../../packages/content/pages/araignees-rouges-tetranyques.json) et [auxiliaires au jardin](../../packages/content/pages/biodiversite-et-auxiliaires-au-jardin.json). Les fiches des espèces d’acariens prédateurs et d’autres organismes nommés restent une extension du catalogue. |
| Vie invisible | Devenir de l’azote | [Les bactéries du sol](../../packages/content/pages/les-bacteries-du-sol.json) couvre minéralisation, nitrification, immobilisation, dénitrification et donne les limites de la fixation par les légumineuses. |
| Récolter et cuisiner | Sel, fermentation, condiments | [Sel pimenté](../../packages/content/pages/sel-pimente.json), [sauce fermentée](../../packages/content/pages/sauce-fermentee.json) et [condiments](../../packages/content/pages/condiments.json) couvrent les gestes et précautions. Les recettes nommées du corpus, comme le doro wat ou le vindaloo, sont des sujets distincts. |
| Comprendre le piment | Rocoto, espèces sauvages et refuges climatiques | [Capsicum pubescens](../../packages/content/pages/capsicum-pubescens.json) donne les caractères du rocoto. [Espèces sauvages](../../packages/content/pages/especes-sauvages-de-capsicum.json) explique désormais les refuges climatiques avec un exemple végétal documenté et ses limites pour Capsicum. |
| Graines, boutures et croisements | Croisement manuel, caractères récessifs | [Croiser deux variétés](../../packages/content/pages/croiser-deux-varietes.json) donne la démarche. [Sélectionner un caractère](../../packages/content/pages/selectionner-un-caractere.json) précise désormais que, dans le cas simple, ce sont deux copies de la même version récessive. |
| Autres cultures | 36 lignes, 252 notices | Dossier éditorial identifié. La mise en ligne dépend du sélecteur de cultures prévu au [chantier 7](../../TODO.md#chantier-7--au-delà-du-piment--un-sélecteur-de-cultures). |
| Méthode | Unités, sources des chiffres et méthode de recommandation | [Unités et conversions](../../packages/content/pages/unites-et-conversions.json) couvre le volet unités. [Ce qu’on voit en vidéo](../../packages/content/pages/ce-qu-on-voit-sur-youtube-et-tiktok.json) couvre une partie de la lecture des preuves. Les pages de méthode restent suivies dans le chantier distinct déjà en cours. |
| Hors guide | Identité des variétés, titres seuls, matériel de repérage | Les lignées relèvent du catalogue variétal. Les titres seuls demandent de retrouver le contenu de la fiche avant de déduire une notion. |

## Limites du rapprochement

- Les lignes du référentiel peuvent fusionner plusieurs fiches ou répartir des fiches provenant du même dossier. Un seul rapprochement par ligne ne prouve pas que tous les sous-angles sont écrits.
- Les lignes sans proposition mélangent des notions déjà couvertes sous un autre nom (étiolation, lombricompostage et sub-irrigation), des noms d’organismes ou de recettes à instruire et des sujets hors guide.
- Les correspondances de la première passe servent de file de relecture. Elles ne valident ni les faits des fiches générées, ni la couverture de leur contenu. Les extensions de catalogue demandent notamment des preuves propres à chaque matière ou espèce et une provenance visuelle vérifiée.

## Compléments de la deuxième passe

- [Trous dans les feuilles](../../packages/content/pages/trous-dans-les-feuilles.json) inclut désormais le perce-oreille, avec une photo libre. Le guide aide à l’observer avant de lui attribuer les dégâts. Il rappelle que le même insecte mange aussi des pucerons.
- [Fertilité du sol](../../packages/content/pages/fertilite-du-sol.json) distingue la part stable de la matière organique et la capacité du sol à retenir des nutriments. La page traite déjà les questions à poser au laboratoire et le prélèvement pour une analyse.
- [Bac auto-irrigant](../../packages/content/pages/bac-auto-irrigant-sip-earthbox.json) couvre désormais le grand bac à réserve, ou wicking bed. La hauteur du terreau intervient dans la remontée de l’eau. Les résultats d’un essai sur tomate restent dans les détails.

## Poursuite de la relecture pH, EC et hydroponie

Les dossiers des deux chapitres ont reçu 88 nouvelles décisions et deux rapprochements précédemment partiels ont été revus. Les cibles d’EC par stade restent partiellement traitées. Les fiches qui donnent une dimension précise pour un réservoir ou une valeur par stade demandent des essais dans des conditions comparables.

- [Solution nutritive](../../packages/content/pages/solution-nutritive.json) réunit les deux mesures dans un même écran. Les cas se lisent par rapport aux plages d’un réservoir hydroponique. Même dans les plages, un plant qui va mal demande d’autres observations.
- [Nettoyer un système](../../packages/content/pages/nettoyer-un-systeme.json) ajoute trois points de comparaison avant le nettoyage. Une zone verte éclairée, un film visqueux ou une croûte blanche orientent des vérifications différentes.

## Poursuite de la relecture du diagnostic

115 lignes ont été ajoutées au registre pour les dossiers de diagnostic. Plusieurs questions du parcours « Mon plant a un problème » trouvent leur réponse dans d’autres chapitres, dont les [gouttes au bord des feuilles](../../packages/content/pages/comment-les-racines-absorbent-l-eau.json), la [coque qui reste coincée à la levée](../../packages/content/pages/plantule-bloquee-dans-la-graine.json) et le [brunissement des vaisseaux](../../packages/content/pages/fusariose-et-verticilliose.json). Le registre indique les écrans correspondants et les sujets à instruire, dont les lésions du pédoncule et les tiges gonflées ou fissurées.

Neuf autres lignes portent sur l’hydroponie et les propriétés communes aux milieux de culture, dont la rhizosphère, le drainage et la définition du substrat.

## Ravageurs et conduite

42 rapprochements portent sur la reconnaissance des ravageurs, les maladies et leurs auxiliaires. Les pages couvrent déjà le cycle du thrips, les dégâts des altises et le tri entre racines noyées et pourries. Les auxiliaires nommés par espèce demandent souvent leur propre fiche et des sources adaptées. Sur la taille et la conduite, 16 rapprochements documentent le bon emplacement de la coupe, le palissage, le lien entre taille et lumière et le coût d’une coupe sur le calendrier.

## Semis, levée et plantation

51 rapprochements supplémentaires couvrent les conditions de germination, les gestes de semis, la levée et l’acclimatation. Les guides décrivent déjà le rôle des réserves de la graine, le premier apport à une plantule et la protection des racines au rempotage. Le registre garde ouvertes les aides peu documentées, dont l’aloès et le moringa, ainsi que l’association de deux traitements lorsqu’aucune comparaison directe n’a été vérifiée.

## Croisements, choix du milieu et vie du sol

48 lignes concernent la récolte de graines, le bouturage et la sélection. Les guides traitent déjà l’isolement des fleurs, la différence entre une lignée stable et un hybride et l’effet des conditions sur un caractère observé. La conservation des lignées parentales ou le retour vers l’un des parents d’un croisement demandent des rapprochements plus précis.

35 lignes relient le choix du lieu et le calendrier aux guides de démarrage. Sur la biologie du sol et les sujets transversaux, 30 lignes rapprochent notamment les échanges dans la rhizosphère, le rôle des décomposeurs et la mesure du volume réel d’un pot. Les cycles microbiens détaillés au-delà de l’azote et les conditions propres aux produits inoculants restent à approfondir.

Le registre atteint alors 977 lignes, soit 434 nouvelles décisions durant cette passe.

## Relecture des dernières notions des guides

La quatrième passe documente les 1 012 lignes restées à relire. Le registre atteint 1 989 notions avec une décision éditoriale. Les 36 autres lignes du référentiel relèvent du chantier des autres cultures. Aucune ligne du référentiel ne reste sans affectation.

| État | Notions |
| --- | ---: |
| Couvertes par un guide existant | 1 485 |
| Complétées dans les guides | 465 |
| Partiellement couvertes | 0 |
| À instruire | 0 |
| Ressources, catalogue variétal ou autres chantiers en cours | 39 |
| Autres cultures | 36 |

Trois compléments issus des fiches de diagnostic sont intégrés aux guides.

- [Petits champignons dans le terreau](../../packages/content/pages/petits-champignons-dans-le-terreau.json) met côte à côte une photo de champignons et l’illustration déjà utilisée pour les algues. Les filaments blancs, les collemboles et les sels complètent le tri.
- [Tige noire ou molle](../../packages/content/pages/tige-noire-ou-molle.json) précise quoi observer au collet. La base gonflée et fissurée du poivron cultivé hors sol est distinguée de la lésion humide qui s’étend. Le guide indique quand faire vérifier les racines.
- [Botrytis](../../packages/content/pages/botrytis.json) ajoute une entrée sur l’attache du fruit. Le pédoncule brun et humide oriente l’observation vers la collerette, la texture et le duvet éventuel. Le guide [Fruits déformés](../../packages/content/pages/fruits-deformes.json) y renvoie.

Au 13 décembre 2026, chaque ligne du référentiel des guides a reçu une décision finale. Les 39 orientations hors intégration au guide comprennent 27 ressources documentaires, 7 sujets suivis dans des chantiers en cours et 5 sujets orientés vers le catalogue variétal. Les 36 lignes d’autres cultures conservent leur affectation. Les amendements et la fertilisation ont été rapprochés par fonction, par matière et par contexte d’essai. Les recettes, la science du piquant et les notions de germination ont été rapprochées des guides et de leurs sources.

## Compléments après le premier rapprochement

- [Goutte-à-goutte](../../packages/content/pages/goutte-a-goutte.json) explique comment passer du débit mesuré à une durée au programmateur. Le détail de mesure donne aussi le calcul d’uniformité et aide à repérer les goutteurs faibles.
- [Réserve d’eau, mèches et ollas](../../packages/content/pages/reserve-d-eau-meches-et-ollas.json) explique comment mesurer la baisse de la réserve, estimer le volume utile pendant une absence et vérifier que l’eau atteint encore le pot.
- [Reconnaître une maladie](../../packages/content/pages/reconnaitre-une-maladie.json) relie le plant, l’agent et les conditions du milieu. Ces trois observations aident à chercher une cause de maladie infectieuse et à choisir la prévention.
- [Reconnaître un sol en bonne santé](../../packages/content/pages/reconnaitre-un-sol-en-bonne-sante.json) montre comment vérifier si la couche dure observée après la pluie se limite à une croûte de surface.
- [Accumulation de sels](../../packages/content/pages/accumulation-de-sels.json) distingue les sels dissous et l’excès de sodium échangeable dans un sol minéral. Le détail indique quelles mesures demander au laboratoire.
- [Arroser un sol vivant](../../packages/content/pages/arroser-un-living-soil.json) donne un contrôle à plusieurs points, avant et après l’arrosage, pour repérer les zones qui restent sèches dans un bac.
- [Fertilité du sol](../../packages/content/pages/fertilite-du-sol.json) précise quels matériaux peuvent retenir des ions positifs ou négatifs et pourquoi le pH et la méthode du laboratoire comptent pour comparer les résultats.
- [Mesurer l’EC](../../packages/content/pages/mesurer-l-ec.json) donne une méthode de terrain sur un extrait de terre. [Accumulation de sels](../../packages/content/pages/accumulation-de-sels.json) indique quand choisir cette mesure, celle du drainage d’un pot ou celle d’un réservoir.
- [Eau du robinet](../../packages/content/pages/eau-du-robinet.json) montre quelles lignes lire sur l’analyse pour le sodium et les chlorures. Le cas du poivron arrosé par aspersion documente le risque foliaire.
- [Fertilité du sol](../../packages/content/pages/fertilite-du-sol.json) relie une croissance irrégulière à trois vérifications distinctes dans la zone touchée et une zone voisine. L’infiltration, les sels dissous et la réserve d’ions renseignent chacun sur une propriété du sol.
- [Coccinelles et chrysopes](../../packages/content/pages/auxiliaires-coccinelles-chrysopes.json) compare trois coccinelles adultes et montre l’hémérobe. Les repères portent sur les points, le pronotum et les pattes pour les coccinelles, puis sur les ailes et la ponte pour l’hémérobe.
- [La vie biologique du sol](../../packages/content/pages/vie-biologique-du-sol.json) met côte à côte trois photos pour distinguer carabes, staphylins et lithobies. [Biodiversité et auxiliaires au jardin](../../packages/content/pages/biodiversite-et-auxiliaires-au-jardin.json) y renvoie.
- [Moucherons du terreau](../../packages/content/pages/moucherons-du-terreau-sciarides.json) explique le rôle de Dalotia coriaria contre les larves de sciarides. L’écran situe les observations sous serre et revient aux vérifications adaptées au pot isolé.

## Choisir une mesure ou un geste selon la situation

- [Auxiliaires](../../packages/content/pages/auxiliaires-acariens-predateurs-et-parasitoides.json) et [Mineuses](../../packages/content/pages/mineuses.json) relient la guêpe au ravageur et au stade visé. Les cas traités sont les momies de pucerons, les œufs de pyrale et les larves dans les galeries.
- [Quel ravageur ?](../../packages/content/pages/quel-ravageur-reconnaitre-en-un-coup-d-oeil.json) compare trois larves en photo et détaille le repérage des taupins avec une pomme de terre. La [fiche du charançon du piment](../../packages/content/pages/picudo-del-chile-charancon-du-piment.json) couvrait déjà les symptômes et les confusions laissés ouverts dans le registre.
- Les guides [Potassium](../../packages/content/pages/potassium.json), [Phosphore](../../packages/content/pages/phosphore.json), [Magnésium](../../packages/content/pages/magnesium.json), [Calcium](../../packages/content/pages/calcium.json) et [Fer](../../packages/content/pages/fer.json) aident à lire les apports associés et la plage de pH d’un chélate. Ils s’appuient sur l’étiquette et les conditions du milieu.
- [VPD](../../packages/content/pages/vpd.json) précise où mesurer l’air et comment isoler la feuille dans une mesure infrarouge. [Humidité et maladies](../../packages/content/pages/humidite-et-maladies.json) calcule un exemple de point de rosée et le compare à deux feuilles.
- [Goutte-à-goutte](../../packages/content/pages/goutte-a-goutte.json) détaille les vérifications dans un grand pot. [Lire la fiche d’une lampe](../../packages/content/pages/lire-la-fiche-technique-d-une-lampe.json) calcule les kWh et le coût d’usage à partir des watts à la prise.
- [Mesurer l’EC](../../packages/content/pages/mesurer-l-ec.json) précise le prélèvement du terreau de pot pour le laboratoire. [Taches sur les feuilles](../../packages/content/pages/taches-sur-les-feuilles.json) donne trois indices à vérifier après une pulvérisation.

## Tiges, fruits et larves à reconnaître

- [Tige noire ou molle](../../packages/content/pages/tige-noire-ou-molle.json) compare des grains beige-brun au sol et des grains noirs sur une tige blanchie. Un deuxième écran indique quoi observer quand une branche se casse. [Fruits déformés](../../packages/content/pages/fruits-deformes.json) distingue le fruit qui suinte de la pourriture visible à la coupe.
- [Taches sur les feuilles](../../packages/content/pages/taches-sur-les-feuilles.json) donne des repères pour la cercosporiose. [Fleurs qui tombent](../../packages/content/pages/fleurs-qui-tombent.json) relie les tissus mous et le duvet à pointes sombres à la piste Choanephora.
- [Quel ravageur ?](../../packages/content/pages/quel-ravageur-reconnaitre-en-un-coup-d-oeil.json) montre la larve d’otiorhynque et les vérifications à faire dans la motte. Les symphyles restent à documenter. [Compost](../../packages/content/pages/compost.json) montre les larves de mouche soldat sur des déchets végétaux.
- [Arrosage piloté par capteurs](../../packages/content/pages/arrosage-pilote-par-capteurs.json) précise où placer un capteur de pluie et quand vérifier le terreau d’un pot abrité. [Goutte-à-goutte](../../packages/content/pages/goutte-a-goutte.json) détaille les gestes de vidange avant le gel.

## Arrosage, compostage et choix des apports

- [Goutte-à-goutte](../../packages/content/pages/goutte-a-goutte.json), [Réserve d’eau](../../packages/content/pages/reserve-d-eau-meches-et-ollas.json) et [Panne de pompe](../../packages/content/pages/panne-de-pompe.json) expliquent comment lire une maille, estimer la pression d’une réserve et choisir une pompe pour le débit requis à la hauteur utile.
- [Arroser en pleine terre](../../packages/content/pages/arroser-en-pleine-terre.json) propose de comparer l’humidité aux deux bouts d’un tuyau poreux ou les volumes reçus entre deux jets. [Arrosage piloté](../../packages/content/pages/arrosage-pilote-par-capteurs.json) part du ruissellement pour régler les pauses. [Arrosage par le bas](../../packages/content/pages/arrosage-par-le-bas.json) et [Arroser en terreau](../../packages/content/pages/arroser-en-terreau.json) couvrent le tapis partagé et la fraction d’eau accessible aux racines.
- [Compost](../../packages/content/pages/compost.json) compare le tas chaud, le tas froid et le compostage en couches. Deux écrans décrivent la suite de la fermentation du bokashi et la place du marc parmi les feuilles et les autres matières.
- [Azote](../../packages/content/pages/azote.json) et [Comprendre les engrais](../../packages/content/pages/comprendre-les-engrais.json) relient la forme de l’azote aux pertes possibles, au pH et aux conditions de libération des granulés. Le [catalogue des amendements](../../packages/content/pages/catalogue-des-amendements-ce-que-chaque-matiere-apporte.json) explique comment comparer les coquilles broyées et les produits issus de plumes, de poisson ou de guano. Les indications propres aux préparations de poisson liquides restent à vérifier.

## Préparations à table et conserves

- [Quel piment pour quel usage ?](../../packages/content/pages/quel-piment-pour-quel-usage.json) ajoute le pico de gallo, l’ají de gallina et la sauce des penne all’arrabbiata. Les photos montrent la taille des dés dans la salsa et l’aspect du plat péruvien. [Rôtir et farcir les piments doux](../../packages/content/pages/piments-doux-a-rotir-et-a-farcir-corno-di-toro-marconi-jimmy-nardello-piquillo-poblano.json) relie le choix du fruit à deux recettes institutionnelles.
- [Accords culinaires](../../packages/content/pages/accords-culinaires.json) donne des repères sur le jerk, le piri-piri, le poulet yassa, le doro wat et le vindaloo. Le [guide des piments séchés](../../packages/content/pages/piments-doux-a-secher-et-a-moudre-paprika-nora-ancho-senise-espelette.json) situe ancho, mulato et pasilla dans une recette de mole poblano. Les recettes précises au poulet restent ouvertes lorsque la source établit seulement l’usage du piment ou décrit un autre ingrédient principal.
- [Condiments](../../packages/content/pages/condiments.json) décrit la harissa, le sambal, le shito et le muhammara à partir de versions attribuées, puis renvoie une recette testée de chutney pomme-serrano. [Sauce vinaigrée](../../packages/content/pages/sauce-vinaigree.json) présente le pikliz au service. [Sauce pimentée simple](../../packages/content/pages/sauce-pimentee-simple.json) explique quand épaissir et pourquoi la mesure du pH ne remplace pas un procédé testé.
- [Cuisson et piquant](../../packages/content/pages/cuisson-et-piquant.json) rapproche les mesures sur le séchage et la fermentation avec leurs limites. Le pelage après grillage et les petits piments entiers au vinaigre étaient déjà décrits dans [Piment rôti](../../packages/content/pages/piment-roti.json) et [Pickles de piments](../../packages/content/pages/pickles-de-piments.json).

## Paillage et rotation

- [Choisir son paillage](../../packages/content/pages/choisir-son-paillage.json) distingue paille, foin de prairie et luzerne et montre comment évaluer les feuilles déchiquetées après arrosage. Une photo libre permet de reconnaître le feutrage qui reste sur les copeaux. L’exemple avec le compost mûr et la paille réutilise la photo du guide sur les apports en surface. L’ordre précis des couches vertes et brunes reste à évaluer.
- [Couverts végétaux](../../packages/content/pages/couverts-vegetaux.json) précise quand l’avoine de printemps peut couvrir la parcelle en automne, quoi faire des résidus après le gel et comment tenir compte d’un hiver doux.
- [Choisir son paillage](../../packages/content/pages/choisir-son-paillage.json) distingue chènevotte de chanvre, anas de lin et miscanthus broyé. Deux photos libres montrent la chènevotte et le miscanthus. Les détails situent les essais par culture et laissent ouverte l’épaisseur optimale sur piment. Un autre écran couvre la protection d’une petite zone où un chat vient creuser.

## Vérification de deux repères de diagnostic

- [Hiverner un piment](../../packages/content/pages/hiverner-un-piment.json) couvre déjà les contrôles de température, de lumière, de substrat, de racines et de ravageurs décrits dans la fiche d’hivernage.
- [Fruits déformés](../../packages/content/pages/fruits-deformes.json) distingue déjà un fruit exceptionnellement aplati et pauvre en graines de la forme normale de la variété. [Thrips](../../packages/content/pages/thrips.json) couvre le cas des points noirs luisants associés à des plages argentées. Le registre conserve ouverts les autres aspects de la ligne sur les points noirs.

## Vérifier la branche, la tige ou le pot

- [Feuilles molles](../../packages/content/pages/feuilles-molles-qui-tombent.json) indique où chercher lorsqu’une seule branche flétrit. [Tige noire ou molle](../../packages/content/pages/tige-noire-ou-molle.json) ajoute le blanchiment du côté exposé au soleil sur un jeune plant.
- [Corriger une carence](../../packages/content/pages/corriger-une-carence-verifier-avant-d-agir.json) distingue les contrôles selon le milieu de culture. [Terreau qui reste mouillé](../../packages/content/pages/terreau-qui-reste-mouille.json) réunit quatre vérifications et réutilise la photo de la motte aux racines sombres.
- Les trois brouillons sur le nickel ont été rapprochés du [guide sur les éléments discrets](../../packages/content/pages/nickel-silicium-et-autres-elements-discrets.json). Il explique le rôle de l’uréase et les limites d’un diagnostic visuel sur piment. Le dossier sans page rassemble des couvertures et des fiches composites dont les questions sont distribuées dans les guides existants.

## Acariens, guêpes et carabes prédateurs

- [Auxiliaires](../../packages/content/pages/auxiliaires-acariens-predateurs-et-parasitoides.json) rapproche les essais sur les acariens Swirskii, Limonicus et Andersoni de leurs proies respectives. Une photo montre Anystis et les détails expliquent l’essai sur le puceron de la digitale. Les écrans sur Ceranisus et Telenomus situent précisément le stade parasité.
- [La vie biologique du sol](../../packages/content/pages/vie-biologique-du-sol.json) ajoute une photo de Nebria et un repère sur ses proies. Un deuxième écran décrit ce qui a été observé pour Androlaelaps dans un essai sur des nématodes au laboratoire.
- [Thrips](../../packages/content/pages/thrips.json) situe les stades qu’une première inspection peut manquer. [Prévenir plutôt que guérir](../../packages/content/pages/prevenir-plutot-que-guerir.json) applique le même suivi aux plants voisins, aux nouveaux pots et aux pousses récentes.

## Farines et amendements du commerce

- Le [catalogue des amendements](../../packages/content/pages/catalogue-des-amendements-ce-que-chaque-matiere-apporte.json) compare soja, coton et colza et situe la corne broyée comme source d’azote. Une photo montre le tourteau de soja à côté des graines et de l’huile. Le gluten de maïs est distingué des apports pour les semis.
- Le catalogue montre une farine de poisson et explique comment la distinguer d’un hydrolysat ou d’une farine d’arêtes. Le guano, la farine de crustacés et la vinasse de betterave sont accompagnés de repères de lecture de l’étiquette. Les essais servent à situer l’origine, la composition et la disponibilité des éléments.
- Le guide sur les [extraits d’algues](../../packages/content/pages/extrait-d-algues.json) renvoie à la comparaison des farines, poudres d’extrait et extraits liquides. L’essai sur les jeunes poivrons a testé plusieurs engrais ensemble.

## Graines, croisements et sélection

- [Croiser deux variétés](../../packages/content/pages/croiser-deux-varietes.json) suit trois étapes où un croisement interspécifique peut échouer. La photo de l’essai sur Bierzo montre les graines normales et les graines dont l’embryon a cessé de grandir. Le fruit sur le plant mère et la comparaison de la descendance restent deux observations distinctes.
- [Lire le sachet](../../packages/content/pages/f1-lignee-stable-variete-population-ce-que-dit-le-sachet.json) distingue un F1, ses parents isolés et la génération F2. La [stabilisation](../../packages/content/pages/stabiliser-une-variete.json) explique le rétrocroisement et ce que mesure un cycle accéléré. Le [suivi de lignée](../../packages/content/pages/suivre-une-lignee.json) complète la comparaison par un lot témoin.
- [Choisir un caractère](../../packages/content/pages/selectionner-un-caractere.json) explique l’héritabilité et le choix dans une population. Le guide sur le [gel léger](../../packages/content/pages/resister-a-un-gel-leger-ce-que-rustique-veut-dire-pour-un-piment.json) distingue la reprise au frais de la survie au gel. La page sur les [espèces sauvages](../../packages/content/pages/especes-sauvages-de-capsicum.json) situe la formation d’espèces et précise à quelle publication correspond l’arbre à onze groupes.

## Air, eau et matières des substrats

- [Faire son mélange](../../packages/content/pages/faire-son-melange.json) illustre les balles de riz, distingue leurs formes et compare la taille des écorces de pin. Le liège et le miscanthus sont situés dans les essais qui les ont mesurés. Une photo d’akadama sec et humide complète la [comparaison des granulats](../../packages/content/pages/perlite-pouzzolane-ou-pierre-ponce.json).
- La [fertilité du sol](../../packages/content/pages/fertilite-du-sol.json) distingue l’échange des ions positifs et négatifs. Le [catalogue](../../packages/content/pages/catalogue-des-amendements-ce-que-chaque-matiere-apporte.json) explique ce que documentent les essais sur les argiles, l’hydrotalcite, la diatomite, le basalte et le sable vert. Les valeurs d’un minéral pur restent distinctes de celles d’un produit et de la disponibilité pour les racines.
- Le guide des [billes d’argile](../../packages/content/pages/cultiver-dans-des-billes-d-argile.json) explique l’usage du gravier dans la zone racinaire en hydroponie. Le [test du bocal](../../packages/content/pages/connaitre-son-sol-le-test-du-bocal.json) rappelle, avec des sources jamaïcaines, que le choix d’une parcelle se fait selon son sol et son drainage.

## Faune du terreau, de la litière et du compost

- [Est-ce vraiment un ravageur ?](../../packages/content/pages/est-ce-vraiment-un-ravageur.json) aide à distinguer les points blancs du terreau par la façon de se déplacer, les antennes et les pattes. La photo de symphyles montre ce qui justifie de regarder les jeunes racines.
- [Vie biologique du sol](../../packages/content/pages/vie-biologique-du-sol.json) illustre un collembole, un cloporte rugueux et un gloméris. Les groupes qui demandent un microscope ou une clé sont détaillés à la demande. Le [guide des vers du compost](../../packages/content/pages/un-lombricomposteur-a-la-maison.json) distingue trois genres, dont un ver tropical.
- Le guide du [compost](../../packages/content/pages/compost.json) montre le tube respiratoire d’une larve à queue de rat et la silhouette lisse d’un planaire. Les indices d’un foyer de moucherons ou du passage de rongeurs renvoient à une vérification concrète du bac.

## Maladies, mosaïques et taches

- Le [guide des virus](../../packages/content/pages/virus-tmv-tswv.json) présente deux photos publiées de marbrures du PMMoV, sur feuille et sur fruit. Les mosaïques du concombre, de la luzerne et du piment sont rapprochées des noms utilisés par les laboratoires. Le guide des [aleurodes](../../packages/content/pages/aleurodes-mouches-blanches.json) ajoute les signes du PeWBVYV.
- [Taches sur les feuilles](../../packages/content/pages/taches-sur-les-feuilles.json) réutilise des photos pour comparer une trace de thrips et un oïdium. Le guide distingue les signes d’Alternaria, de la stemphyliose et de Phytophthora. Les [atteintes bactériennes](../../packages/content/pages/maladies-bacteriennes.json) donnent des repères dès les cotylédons et sur la tige.
- [Reconnaître une maladie](../../packages/content/pages/reconnaitre-une-maladie.json) ajoute les signes associés aux phytoplasmes et situe les limites de l’imagerie hyperspectrale. L’[hygiène du matériel](../../packages/content/pages/hygiene-du-materiel.json) explique l’usage de la vapeur contrôlée en pépinière.

## Auxiliaires sous abri et autour du jardin

- Le [guide des acariens et des parasitoïdes](../../packages/content/pages/auxiliaires-acariens-predateurs-et-parasitoides.json) compare leurs proies et l’endroit où ils les rencontrent. Il distingue le pollen qui nourrit un acarien et l’efficacité constatée contre un thrips. Une photo du trombidion rend le tri visuel plus précis.
- Le [guide des cochenilles](../../packages/content/pages/cochenilles.json) montre la larve blanche de Cryptolaemus et la coccinelle Novius adulte. Les [thrips](../../packages/content/pages/thrips.json) sont comparés selon l’espèce et les stades, puis selon les auxiliaires. Le guide de la [biodiversité](../../packages/content/pages/biodiversite-et-auxiliaires-au-jardin.json) montre Coenosia en photo et précise où des mouches et d’autres animaux chassent.
- Le [diagnostic des animaux du terreau](../../packages/content/pages/est-ce-vraiment-un-ravageur.json) indique quand laisser les décomposeurs. L’absence de tête noire ne suffit pas à reconnaître un décomposeur.

## Cuisines du monde, condiments et conservation

- Les [accords culinaires](../../packages/content/pages/accords-culinaires.json) couvrent les préparations régionales relevées dans le corpus. Quatre photos documentent le jerk en Jamaïque, l’ezme, le tom yum kung et l’ema datshi. Le guide [Quel piment pour quel usage ?](../../packages/content/pages/quel-piment-pour-quel-usage.json) rapproche les variétés de leurs usages frais, cuits et séchés.
- [Condiments](../../packages/content/pages/condiments.json) renvoie aux procédés publiés pour les jalapeños confits et le miel pimenté. [Sauce fermentée](../../packages/content/pages/sauce-fermentee.json) distingue saumure liquide et salage direct, et explique ce que le pourcentage compare. Les idées de service et la conservation des [pâtes de piment](../../packages/content/pages/pate-et-puree-de-piment.json) sont expliquées séparément.
- [Séchage](../../packages/content/pages/secher-des-piments.json) distingue le poids sec et le poids du fruit. [Goût et force](../../packages/content/pages/associer-gout-et-force.json) propose de noter l’apparition et la durée du piquant. [Pourquoi un piment pique](../../packages/content/pages/pourquoi-un-piment-pique.json) précise la portée d’une étude d’observation en santé.

## Germination, essais d’amorçage et calendrier

- [Hydroamorçage](../../packages/content/pages/hydropriming.json) distingue les premières racines, la levée et le taux final. Les essais sur l’aloès, l’eau de coco, le moringa et les algues précisent le lot et le témoin lorsqu’il y en a un.
- Les guides de la [gibbérelline](../../packages/content/pages/ga-et-germination.json) et du [nitrate de potassium](../../packages/content/pages/kno-et-germination.json) situent les essais individuels et combinés, ainsi que les conditions de froid et de salinité. Les dosages des fiches générées ne servent pas de réglages de semis.
- La [levée](../../packages/content/pages/combien-de-temps-pour-germer.json) reprend l’illustration des graines sombres du rocoto. Le [calendrier](../../packages/content/pages/planifier-sa-saison.json) explique comment échelonner les semis pour une même période de sortie.

## Diagnostic des dégâts sur feuilles, fruits et racines

- [Trous dans les feuilles](../../packages/content/pages/trous-dans-les-feuilles.json) montre les antennes d’un criquet et d’une sauterelle, puis le dos d’un doryphore. Les plantes hôtes aident à distinguer doryphore et criocères. [Fruits déformés](../../packages/content/pages/fruits-deformes.json) donne des indices à vérifier dès la fleur puis sur le fruit jeune.
- [Quel ravageur ?](../../packages/content/pages/quel-ravageur-reconnaitre-en-un-coup-d-oeil.json) rapproche les pattes fouisseuses de la courtilière et la larve de tipule. Le [guide des chenilles](../../packages/content/pages/chenilles.json) identifie le nom de la noctuelle orientale et indique où confirmer une suspicion.
- [Prévenir](../../packages/content/pages/prevenir-plutot-que-guerir.json) rythme les observations selon le stade du piment. Le [diagnostic des nématodes](../../packages/content/pages/nematodes.json) relie le choix de rotation à l’espèce et situe Pasteuria. Le guide du [Bt](../../packages/content/pages/bacillus-thuringiensis.json) explique ce que l’ingestion change par rapport à une action par contact.

## Amendements, couverts et lecture des produits

- Le [catalogue des amendements](../../packages/content/pages/catalogue-des-amendements-ce-que-chaque-matiere-apporte.json) distingue poudres minérales, substances humiques et matières calcaires. Il précise ce que les sources permettent de comparer pour les tourteaux, les extraits, les fumiers et les cendres. La [lecture d’étiquette](../../packages/content/pages/lire-une-etiquette-d-engrais.json) relie le choix du produit au milieu et à la dose inscrite.
- [Construire un sol vivant](../../packages/content/pages/construire-un-living-soil.json) donne une liste courte avant achat. Le [guide des kits](../../packages/content/pages/sol-vivant-premium-kits-melanges-et-ce-qu-ils-apportent-vraiment.json) distingue deux versions déclarées de BioTabs. [Couverts](../../packages/content/pages/couverts-vegetaux.json) situe la concurrence observée avec du trèfle sur poivron, et [Butte ou cuvette](../../packages/content/pages/butte-et-hugelkultur.json) distingue leurs fonctions face à la pluie.
- Les guides du [compost](../../packages/content/pages/compost.json), du [fer](../../packages/content/pages/fer.json) et de la [bioponie](../../packages/content/pages/bioponie-hydroponie-organique.json) expliquent les effets de l’air, de l’eau et des matières organiques dans leurs milieux respectifs. [Piment et piquant](../../packages/content/pages/pourquoi-un-piment-pique.json) précise la différence entre composition nutritionnelle et étude de santé.

## Biologie du sol et des racines

- [Enzymes](../../packages/content/pages/enzymes.json) compare cellulose, lignine et chitine. [Bactéries du sol](../../packages/content/pages/les-bacteries-du-sol.json) distingue les groupes microbiens et leur rôle dans les cycles du soufre, du potassium et de l’azote. Les pages sur les [microbes alliés](../../packages/content/pages/trichoderma-et-bacteries-utiles.json) et les [stimulants racinaires](../../packages/content/pages/stimulateurs-racinaires.json) précisent ce qui dépend de la souche, du produit et de la mesure choisie.
- [Vie biologique du sol](../../packages/content/pages/vie-biologique-du-sol.json) compare le collembole allongé Folsomia et le globulaire Dicyrtomina. Elle distingue l’observation des animaux présents dans un pot des élevages documentés pour le laboratoire ou l’aquarium. [Sol vivant](../../packages/content/pages/qu-est-ce-que-le-living-soil.json) précise ce qu’observer après une période sèche ou saturée.

## Lumière, température et humidité

- [Lumière en croissance](../../packages/content/pages/lumiere-en-croissance.json) explique quoi mesurer selon le stade. [Fructification](../../packages/content/pages/lumiere-en-fructification.json) précise comment comparer les bandes et la plage de mesure. Le [guide de serre](../../packages/content/pages/cultiver-sous-serre.json) rapproche les stades, les écarts jour-nuit et les choix selon les saisons.
- [VPD](../../packages/content/pages/vpd.json) distingue transpiration et ouverture des stomates. Les guides de [stress chaud](../../packages/content/pages/stress-du-a-la-chaleur.json) et de [stress froid](../../packages/content/pages/stress-du-au-froid.json) expliquent les signes sur les feuilles et les tissus. L’[hivernage](../../packages/content/pages/hiverner-un-piment.json) traite le rocoto à part. Le nom « piment ani » reste dans le registre documentaire, faute d’identité vérifiée.

## Eau, pH et hydroponie

- [Réserves d’eau](../../packages/content/pages/reserve-d-eau-meches-et-ollas.json) et [ollas](../../packages/content/pages/olla.json) distinguent la sortie d’eau, le remplissage et l’humidité autour des racines. Le [guide d’arrosage en terre](../../packages/content/pages/arroser-en-pleine-terre.json) ajoute le contrôle d’un ruban poreux et des micro-asperseurs.
- [Mesurer le pH](../../packages/content/pages/mesurer-le-ph.json), [correction](../../packages/content/pages/corriger-le-ph-vers-le-bas.json) et [EC](../../packages/content/pages/ec-en-hydroponie.json) expliquent les mesures après brassage, l’alcalinité et les variations du niveau d’eau. Les guides [DWC](../../packages/content/pages/dwc.json), [systèmes hydroponiques](../../packages/content/pages/les-systemes-hydroponiques.json) et [panne de pompe](../../packages/content/pages/panne-de-pompe.json) expliquent le volume utile, la position des racines et l’essai du matériel à l’eau.

## Conduite, biologie, récolte et lecture des fiches

- Le [portrait du jeune plant](../../packages/content/pages/eviter-les-plantules-qui-filent.json) rapproche la tige, les nouvelles feuilles et la motte. Le [guide du rocoto](../../packages/content/pages/le-rocoto-lent-frileux-de-la-chaleur-increvable-en-automne.json) montre un plant fruité et palissé. [Choisir son pot](../../packages/content/pages/choisir-son-pot.json) explique l’effet de sa hauteur sur l’eau qui reste après drainage.
- L’[anatomie du piment](../../packages/content/pages/anatomie-d-un-plant-de-piment.json) suit la ramification et la feuille. La [photosynthèse](../../packages/content/pages/photosynthese.json) ajoute une micrographie authentique d’élodée et précise la respiration de jour comme de nuit. Le [glossaire](../../packages/content/glossary/) reçoit 28 entrées en français et en anglais, avec des liens vers les guides concernés.
- La [récolte](../../packages/content/pages/recolter.json) donne un aperçu des essais de machines au champ. Le [calendrier](../../packages/content/pages/planifier-sa-saison.json) distingue délai depuis le semis ou le repiquage, et fruit vert ou mûr. La [lecture des sources](../../packages/content/pages/ce-qu-on-voit-sur-youtube-et-tiktok.json) montre comment vérifier l’origine et comparer à unité et conditions égales.

## Fiches en dehors du référentiel des guides

L’inventaire contient aussi 886 notices en annexe. Pour les variétés, 715 notices se répartissent en 233 groupes. Le rapprochement avec les identifiants et alias du catalogue donne 190 groupes associés à une fiche en ligne, 42 associés à un identifiant sans fiche et un groupe à identifier. Ce contrôle vérifie la destination possible de la matière. Le contenu de chaque fiche de variété reste à comparer avec ses propres sources.

Les autres annexes rassemblent 161 notices de collections, six planches d’illustrations et quatre documents historiques. Elles relèvent des collections du catalogue ou de la bibliothèque de sources.
