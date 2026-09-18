# Collections

Vues calculées sur les fiches variétés (docs/content/guide-plan.md §4) : jamais une liste écrite à la main. Un dossier par collection ; les fiches brouillon « classement / sélection » restent à la racine, elles illustrent le format, pas une collection précise.

| Collection | Requête |
| --- | --- |
| [Piments pour petits pots](piments-pour-petits-pots/readme.md) | `scores.smallContainer ≥ 4`, tri `smallContainer` |
| [Piments pour étagère basse](piments-pour-etagere-basse/readme.md) | `plant.heightCm.min ≤ 50` ou `traits.pruningTolerance = high`, tri hauteur |
| [Piments pour lumière limitée](piments-pour-lumiere-limitee/readme.md) | `traits.lightNeed ∈ {low, medium}` |
| [Piments qui produisent derrière une fenêtre, sans LED ⌂](piments-qui-produisent-derriere-une-fenetre-sans-led/readme.md) | `evidence.windowProduction.grade ∈ {A, B, C}`, tri grade puis nombre d'événements F/N/G/M démontrés ; l'intro dit le statut : « observés chez des cultivateurs, pas classés » ; chaque carte montre le grade, la chaîne F/N/G/M, `winterEvidence` et la réserve ([window-production-notes.md](window-production-notes.md)) — jamais une liste écrite à la main, jamais un grade déduit d'un vendeur |
| [Piments pour saison courte](piments-pour-saison-courte/readme.md) | `traits.shortSeason ≥ medium`, tri `earliness` |
| [Piments pour nuits fraîches (océanique, montagne)](piments-pour-nuits-fraiches-oceanique-montagne/readme.md) | `traits.coldTolerance ≥ medium` (tolérance aux nuits fraîches, variétale et continue — Rajametov 2021), tri `earliness` |
| [Piments pour climat méditerranéen (chaleur et sécheresse)](piments-pour-climat-mediterraneen-chaleur-et-secheresse/readme.md) | `traits.heatTolerance ≥ medium` et `traits.droughtTolerance ≥ medium` |
| [Piments pour jours longs et été court (nordique)](piments-pour-jours-longs-et-ete-court-nordique/readme.md) | `traits.shortSeason = high` et `scores.earliness ≥ 4` ; intro : « ce qui compte, c'est de fleurir avant août » |
| [Piments pour gros bacs](piments-pour-gros-bacs/readme.md) | `plant.heightCm.max ≥ 100`, `scores.productivity ≥ 4` |
| [Piments pour bonchi](piments-pour-bonchi/readme.md) | `traits.pruningTolerance = high`, `traits.perennial` |
| [Piments qui supportent la sécheresse](piments-qui-supportent-la-secheresse/readme.md) | `traits.droughtTolerance ≥ medium` |
| [Piments qui pardonnent la négligence](piments-qui-pardonnent-la-negligence/readme.md) | `traits.droughtTolerance ≥ medium` et `scores.ease ≥ 4` et `traits.heatTolerance ≥ medium` ; intro : « pour le coin du jardin qu'on oublie » — Black Pearl en tête |
| [Piments pour mini-hydro de comptoir](piments-pour-mini-hydro-de-comptoir/readme.md) | `scores.smallContainer ≥ 4` et `plant.heightCm.max ≤ 40` ; intro : « compacts, pas forcément les meilleurs : tout dépend de ce qu'on cherche » |
| [Piments pour automne tardif](piments-pour-automne-tardif/readme.md) | `traits.lateSeason ≥ medium` et `traits.coldTolerance ≥ medium` ; intro : « lents, mais ils tiennent en septembre et octobre quand les autres s'arrêtent — rocotos en tête » |
| [Les plus précoces · les plus productifs · les plus faciles · les plus compacts · les plus grands · les plus résistants au froid · les plus décoratifs](les-plus-precoces-les-plus-productifs-les-plus-faciles-les-plus-compacts-les-plu/readme.md) | tri sur l'axe ou le trait |
| [Piments qui résistent à un gel léger](piments-qui-resistent-a-un-gel-leger/readme.md) | `traits.frostTolerance ∈ {light, moderate}` — flexuosum, certains pubescens, eximium ; intro : « rustique ≠ tropical » *(trait à ajouter)* |
| [Doux et fruités · agrumes · tropicaux · sucrés · fumés · à manger frais](doux-et-fruites-agrumes-tropicaux-sucres-fumes-a-manger-frais/readme.md) | `taste.aromas.tags ∋ …` ; `taste.uses.tags ∋ fresh` |
| [Doux · modérés · forts · très forts · superhots](doux-moderes-forts-tres-forts-superhots/readme.md) | tranches de `chili.scovilleShu` |
| [Pour sauces · fermentation · pickles · séchage · poudre · flocons · huile](pour-sauces-fermentation-pickles-sechage-poudre-flocons-huile/readme.md) | `taste.uses.tags ∋ …` |
| [Par espèce](par-espece/readme.md) | `chili.species` |
| [Par origine géographique (carte)](par-origine-geographique-carte/readme.md) | `lineage.origin` sur une carte du monde |
| [Piments bonbon : doux et sucrés, pour les enfants](piments-bonbon-doux-et-sucres-pour-les-enfants/readme.md) | `chili.scovilleShu ≤ 1 000` et `taste.aromas.tags ∋ sweet`, tri `taste` |
| [Grands et précoces](grands-et-precoces/readme.md) | `plant.heightCm.max ≥ 100` et `scores.earliness ≥ 4` |
| [Les plus forts du monde](les-plus-forts-du-monde/readme.md) | tri `chili.scovilleShu` décroissant |
| [Par emplacement de l'utilisateur](par-emplacement-de-l-utilisateur/readme.md) | générée par le moteur pour chaque slot : variétés dont le verdict est ≥ « adaptée », titrée du nom de l'emplacement (« Placard LED », « Bac de terrasse »…) — c'est la forme que prenaient la moitié des fiches collection brouillon |

## Fiches brouillon (57)

- **12 piments favoris pour l'Auvergne** — `A4 1000042497.png` · A4 · densité moyenne
  Grille de 12 variétés recommandées pour l'Auvergne (pleine terre, vent, saison courte), quatre marquées d'une étoile 'favoris absolus' ; chaque carte donne le SHU, une note de goût en cœurs, des mots-clés de spécificités, un argument 'pourquoi favori' et un risque.
  Messages : 4 favoris absolus étoilés pour l'Auvergne · Sélection adaptée pleine terre + climat venteux + saison courte · Chaque variété : SHU, goût, spécificités, pourquoi favori, risque
- **Piments de survie extrême** — `A4 1000042498.png` · A4 · densité moyenne
  Classement de 12 variétés choisies pour survivre et produire malgré la négligence (sol mince, sécheresse, plein soleil), quatre marquées d'un badge 'Favori' ; chaque carte donne le SHU, une note de goût sur 5, des spécificités et met en avant la résistance plutôt que le goût.
  Messages : Priorité du classement : survivre et produire malgré la négligence, pas le goût · 4 favoris : Black Pearl, Black Olive, Black Hawk F1, Basket of Fire · Conditions ciblées : sol mince, argile, plein soleil, arrosage minimal, SHU indicatifs
- **12 piments aromatiques pour le bac d'Auvergne** — `A4 1000042500.png` · A4 · densité faible
  Grille de 12 variétés (toutes du groupe Aji, Capsicum baccatum, sauf exceptions) pour la culture en bac en Auvergne, trois marquées d'une étoile ; chaque carte donne un descriptif de goût noté sur 5, le SHU, la précocité en jours et la hauteur.
  Messages : 3 favoris étoilés (+ Aji Mango) : Aji Cristal, Aji Fantasy Stripey, Blondie, Aji Mango · Sélection quasi exclusivement du groupe Aji (Capsicum baccatum) pour bac extérieur · Chaque variété : goût noté /5, SHU, précocité en jours, hauteur
- **12 piments favoris pour l'Auvergne** — `A4 12 piments favoris pour l’Auvergne.png` · A4 · densité moyenne
  Fiche identique en contenu et mise en page à 1000042497.json : grille de 12 variétés recommandées pour l'Auvergne, quatre marquées d'une étoile 'favoris absolus', avec SHU, note de goût en cœurs, spécificités, argument 'pourquoi favori' et risque par carte.
  Messages : 4 favoris absolus étoilés pour l'Auvergne · Sélection adaptée pleine terre + climat venteux + saison courte · Chaque variété : SHU, goût, spécificités, pourquoi favori, risque
- **12 piments gastronomiques pour l'automne en Auvergne** — `A4 12 piments gastronomiques d’automne en Auvergne.png` · A4 · densité moyenne
  Classement numéroté de 1 à 12 de variétés (rocotos et Aji en tête) choisies pour tenir en extérieur de septembre jusqu'aux premières gelées sans serre ; chaque carte donne goût /5, profil de saveur, SHU, hauteur, fenêtre de récolte, température minimale de production, tenue au mauvais temps et un atout, avec une phrase en italique.
  Messages : Sélection pour récolter de septembre jusqu'aux gelées, sans serre · Rocotos et Aji en tête pour tenir le froid d'automne · Chaque variété évaluée sur goût, profil, SHU, hauteur, fenêtre de récolte, T° mini de production et tenue au mauvais temps
- **Carte du monde des variétés de piments** — `Carte du monde des piments épicés.png` · paysage · densité faible
  Carte du monde illustrée plaçant 21 variétés de piments connues sur leur pays ou région d'association culinaire (États-Unis, Mexique, Pérou, Europe, Asie, Afrique, Caraïbes), avec une légende de force du doux à l'extrême.
  Messages : Chaque variété de piment vient d'un terroir précis · La force varie du doux à l'extrême selon la variété · Le piment voyage et s'associe à des cuisines locales dans le monde entier
- **Carte du monde des variétés de piments** — `Carte du monde des piments开号网址.png` · paysage · densité faible
  Variante de la carte du monde des variétés de piments, avec 26 variétés dont plusieurs hybrides modernes (Carolina Reaper, QuickFire, Ají Fantasy, Starfish, Ají Chaparita), toujours codées par une légende de force du doux à l'extrême.
  Messages : Chaque variété de piment vient d'un terroir ou d'un pays de sélection · La force varie du doux à l'extrême selon la variété · Des hybrides modernes (Carolina Reaper, QuickFire, Ají Fantasy) rejoignent les variétés traditionnelles
- **Fast Giants** — `A4 Catalogue illustré des 12 piments géants.png` · A4 · densité faible
  Catalogue illustré de 12 variétés de grande taille, rapides et productives, pour la pleine terre riche en Auvergne (ou départ en intérieur), avec une fiche courte par variété et des favoris étoilés.
  Messages : 12 variétés hautes, rapides et productives · Adaptées à la pleine terre riche d'Auvergne, départ intérieur possible · Quatre favoris étoilés parmi les plus fiables · Fiche courte et homogène par variété : goût, taille, maturation, SHU, atout
- **Catalogue de Piments — Des saveurs du monde dans votre jardin** — `A4 Catalogue illustré des piments du monde.png` · A4 · densité faible
  Catalogue illustré de 15 variétés de piments présentées en grille de mini-fiches (photo, accroche, échelle de piquant en pictos, plage de SHU), du plus doux au plus fort.
  Messages : 15 variétés du monde, du plus doux au plus fort · Une échelle visuelle de piquant en pictos piment · Plage de SHU affichée pour chaque variété · Catalogue à visée commerciale plus qu'éducative
- **Catalogue de Piments — 12 variétés savoureuses et accessibles pour des récoltes hautes en couleur** — `A4 Catalogue illustré des piments savoureux.png` · A4 · densité moyenne
  Catalogue illustré de 12 variétés numérotées, chacune avec photo, accroche, cinq échelles de notation en pictos (goût, force, rapidité, facilité, productivité), SHU, hauteur, maturation et mention autofertile.
  Messages : 12 variétés notées sur 5 critères en pictos : goût, force, rapidité, facilité, productivité · Chaque carte donne SHU, hauteur, maturation et autofertilité · Présentation dense mais uniquement en mots-clés et pictos, jamais de paragraphe
- **Top Piments Ornementaux — Résistance à la sécheresse & rapidité** — `A4 ChatGPT Image 10 sept. 2026, 16_13_20.png` · A4 · densité élevée
  Classement illustré de 10 variétés de piments ornementaux, notées sur la résistance à la sécheresse, la vitesse de croissance et la tolérance à la négligence, avec conseils pour un massif sans arrosage.
  Messages : 10 piments ornementaux classés pour la sécheresse, la vitesse et la tolérance à la négligence · Chaque variété a une fiche technique complète (taille, fructification, couleur, jauges, source) · Conseils pratiques pour planter un massif qui se passe d'arrosage
- **Placard LED — Gros Pot 40×40×40** — `A4 ChatGPT Image 10 sept. 2026, 16_16_55 (2).png` · A4 · densité moyenne
  Sélection de 4 variétés recommandées pour un gros pot 40×40×40 sous LED : un choix n°1 (Aji Charapita) et trois alternatives (Habanero Mellow, Biquinho Yellow, Citron), chacune avec fiche technique complète.
  Messages : Un choix n°1 et trois alternatives pour un gros pot LED permanent · Fiche technique à 7 critères par variété : goût, arômes, Scoville, taille, précocité, froid, lumière · Cite une raison courte ('Pourquoi ici') pour justifier chaque choix
- **Placard LED — Pépinière 1 L** — `A4 ChatGPT Image 10 sept. 2026, 16_16_55 (4).png` · A4 · densité moyenne
  Sélection de 6 variétés recommandées pour démarrer en pot de 1 L : trois choix (Champion, Aji Cristal, Aji Pineapple) et trois alternatives (Blondie, Bulgarian Carrot, Inferno F1), chacune avec fiche technique complète.
  Messages : Trois choix prioritaires et trois alternatives pour démarrer en pot de 1 L · Fiche technique à 7 critères par variété : goût, arômes, Scoville, taille, précocité, froid, lumière · Pensé pour un semis 2 mois avant mai, objectif rapidité et facilité
- **Superhots — Pour l'étagère de Tylian** — `A4 ChatGPT Image 10 sept. 2026, 16_24_03.png` · A4 · densité moyenne
  Sélection personnalisée de 6 variétés superhots pour étagère LED en pot 7 L taillé à 30 cm, classées et notées sur goût, piquant, facilité, production et rapidité, avec un mascotte et une légende d'icônes.
  Messages : 6 superhots classés et notés sur goût, piquant, facilité, production et rapidité · Pensé pour une conduite en pot 7 L, taillée à moins de 30 cm, sous étagère LED · Fiche personnalisée ('pour l'étagère de Tylian') avec mascotte enfantine
- **Les 6 meilleurs piments — Goût × Satisfaction** — `A4 ChatGPT Image 10 sept. 2026, 16_32_39.png` · A4 · densité moyenne
  Classement de 6 variétés (Habanero Mellow, Aji Jobito, Aji Charapita, Biquinho Yellow, Pot-a-Peño, Aji Fantasy Stripey) pour étagère LED taillée à 30 cm, en coco, notées sur goût, force, compacité, production, rapidité et facilité.
  Messages : 6 variétés classées pour étagère LED, taille ≤ 30 cm, culture en coco · Notation à 6 critères par variété : goût, force, compacité, production, rapidité, facilité · Fiche personnalisée ('le bonheur de Tylian') avec mascotte enfantine, cohérente avec une autre fiche de la série
- **Catalogue de Piments — Des variétés uniques pour des saveurs extraordinaires** — `A4 ChatGPT Image 11 sept. 2026, 20_01_26.png` · A4 · densité moyenne
  Catalogue illustré de 12 variétés numérotées, chacune avec photo, accroche, quatre échelles de notation en pictos (goût, force, rapidité, facilité, productivité), SHU, hauteur, maturation et mention autofertile.
  Messages : 12 variétés notées sur 5 critères en pictos : goût, force, rapidité, facilité, productivité · Éventail large de piquant, du doux (Pot-a-peño) au superhot (Carolina Reaper, Naga Morich) · Chaque carte donne SHU, hauteur, maturation et autofertilité
- **Catalogue de Piments** — `A4 ChatGPT Image 11 sept. 2026, 21_39_41.png` · A4 · densité faible
  Catalogue illustré de 12 variétés de piments en grille 4x3, avec illustration botanique, nom, deux mots-clés de goût et fourchette de SHU ; quatre variétés mises en avant par une étoile comme incontournables.
  Messages : 12 variétés sélectionnées pour le goût et le piquant · 4 incontournables mis en avant par une étoile · Fourchette de SHU indiquée pour chaque variété · Diversité de couleurs et de saveurs mise en scène
- **Piments d'Exception pour le plein air en Auvergne** — `A4 ChatGPT Image 11 sept. 2026, 22_02_17.png` · A4 · densité moyenne
  Classement numéroté de 12 variétés pour la pleine terre en climat frais, chaque carte notant goût (cœurs), piquant (SHU), précocité (jours), tolérance au frais (flocons) et productivité (pots), avec une légende de pictos en tête et quatre variétés étoilées.
  Messages : 12 variétés pour la pleine terre en climat frais (Auvergne) · Chaque variété notée sur 5 critères : goût, piquant, précocité, tolérance au frais, productivité · 4 variétés étoilées en tête de classement · Mélange d'espèces, avec deux rocotos en fin de classement
- **Catalogue de Piments** — `A4 ChatGPT Image 11 sept. 2026, 22_17_06.png` · A4 · densité faible
  Catalogue botanique vintage de 12 variétés adaptées à la culture sous LED, en grille 4x3, avec illustration, nom, trois mots-clés de goût, une échelle de piquant en pictos piment et l'espèce Capsicum de chaque variété.
  Messages : 12 variétés choisies pour la culture sous LED · 4 incontournables étoilées · Piquant illustré par des pictos piment (échelle sur 4) plutôt qu'un chiffre · Espèce Capsicum indiquée pour chaque variété
- **Les 12 meilleurs piments au goût** — `A4 ChatGPT Image 11 sept. 2026, 22_23_49.png` · A4 · densité moyenne
  Classement de 12 piments par goût plutôt que par piquant, chaque carte associant une citation attribuée à une source (obtenteur, communauté, dégustateurs), des mots-clés de saveur, une note en cœurs, la fourchette de SHU, le nombre de jours à maturité, la hauteur de plante et une accroche finale colorée.
  Messages : Classement des piments par goût plutôt que par piquant · Chaque carte cite une source (obtenteur, communauté, dégustateurs) · 4 variétés étoilées en tête · Toujours associé à SHU, précocité et hauteur de plante
- **Piments bonbon - classement final** — `A4 ChatGPT Image 12 sept. 2026, 13_39_44.png` · A4 · densité moyenne
  Classement de 12 piments 'bonbon' pour étagère basse sous LED, en trois paliers Top 4 / Top 8 / Top 12, chaque carte donnant une note de goût, des saveurs, la taille des baies, le SHU, une note de facilité sous 30 cm et le délai avant les premiers piments.
  Messages : Classement en 3 paliers Top4/Top8/Top12 pour piments 'bonbon' compacts · Pensé spécifiquement pour l'étagère LED ~30 cm · 6 critères par variété : goût, saveurs, taille des baies, SHU, facilité, précocité · Note de 'facilité sous 30 cm' propre à cette fiche
- **Les piments du monde** — `ChatGPT Image 13 sept. 2026, 16_09_32 (3).png` · carré · densité faible
  Fiche façon bande dessinée présentant 4 variétés créées par croisement (Carolina Reaper, Aji Chaparita, Aji Fantasy Stripey, QuickFire) : espèces parentes, histoire du croisement ou de la sélection, résultat, et usage aujourd'hui.
  Messages : Toutes les variétés de piments descendent des espèces sauvages d'Amérique · Certaines variétés célèbres sont nées d'un croisement volontaire entre deux espèces · Chaque création a un nom de sélectionneur, un pays et une date
- **Piments bonbon – top 12 final** — `A4 Classement des 12 piments bonbon.png` · A4 · densité moyenne
  Classement de 12 variétés de piments « bonbon » (cible ≈ 5 000–10 000 SHU, agréables à grignoter crus) pour culture en pot de 7 L sous étagère LED, organisé en trois paliers (top 4, top 8, top 12) avec pour chacune : goût, saveurs, taille des baies, SHU, facilité sous 30 cm et délai des premiers piments.
  Messages : Classement en 3 paliers : top 4, top 8, top 12 · Cible goût : 5 000 à 10 000 SHU, piments agréables à grignoter crus · Chaque variété notée sur 7 critères : goût, saveurs, taille, SHU, facilité sous 30 cm, délai de récolte · Pensé pour une culture en pot de 7 L sous étagère LED
- **Chasse aux piments résistants au gel** — `A4 e286e945-9a5f-4e49-a16b-c9f186329b8f.png` · A4 · densité moyenne
  Classement en 8 cartes façon jeu de collection d'espèces et accessions de piment candidates à la résistance au gel, avec espèce, gel estimé, niveau de confiance, atout et où les trouver.
  Messages : Capsicum flexuosum est le seul pari solide pour -10°C · 8 candidats classés par niveau de confiance avec badges · Plusieurs outsiders prometteurs entre -3 et -5°C sous serre froide · Aucun Capsicum n'est garanti à -20°C
- **Piments d'Exception** — `A4 file_000000005ab881f488c6f2b73441d20a.png` · A4 · densité élevée
  Affiche catalogue Fatalii Seeds présentant 6 fiches variété miniatures côte à côte (Sugar Rush Amarillo, Aji Omnicolor, Aji Habanero, Aji Minas Gerais, Trepadeira Werner, Tepin × Lemon Drop F7), chacune avec photo, mots-clés, évaluations en pictos, caractéristiques et un court résumé.
  Messages : Catalogue de 6 variétés Fatalii Seeds sélectionnées pour goût, productivité et compacité · Toutes adaptées à la culture en pot / sous étagère 30 cm en intérieur · Gamme de piquant douce à modérée (5 000–50 000 SHU)
- **Criolla Sella · Fish Pepper · Trinidad Perfume · Aji Omnicolor** — `Guide coloré des piments en quatre variétés.png` · paysage · densité moyenne
  Quatre fiches variétés juxtaposées en colonnes colorées (fond vert, violet, orange, rose), chacune avec photo du plant, badge, scores en pictos, infos clés, saveurs, avantages/inconvénients et tagline finale.
  Messages : Criolla Sella : petite bombe fruitée, idéale petit espace · Fish Pepper : décoratif et productif, feuillage panaché · Trinidad Perfume : goût de habanero sans le piquant · Aji Omnicolor : fruits multicolores sur une même plante
- **Top 12 des pimens faciles et rapides sour 30cm** — `A4 Guide des 12 piments compacts.png` · A4 · densité moyenne
  Classement illustré de 12 variétés de piments compacts adaptés à une étagère LED (pot 7 L), avec tableau détaillé par variété : SHU, taille, jours avant récolte, note de goût, arômes et atouts.
  Messages : Classement de 12 piments compacts pour étagère LED (pot 7 L, hauteur max 30 cm) · Quickfire en tête : le plus rapide et le plus compact · Tableau complet SHU / taille / jours / goût / arômes / atouts
- **12 piments gastronomiques pour l'automne en Auvergne** — `Guide des 12 piments gastronomiques d’automne.png` · paysage · densité moyenne
  Classement numéroté de 1 à 12, en grille de 4 colonnes × 3 rangées, de variétés (rocotos et Aji en tête) choisies pour tenir en extérieur de septembre aux premières gelées sans serre ; chaque carte donne goût /5, profil de saveur, SHU, hauteur, fenêtre de récolte, température minimale de production, tenue au mauvais temps et un atout, avec une phrase en italique.
  Messages : 12 variétés classées, sélectionnées pour tenir dehors jusqu'aux gelées · Rocotos en bonne place (Montufar, Canario) pour la résistance au froid · Chaque carte donne goût, SHU, hauteur, fenêtre de récolte et tenue au mauvais temps · Semer tôt pour espérer une récolte d'automne
- **12 Rocoto d'exception pour l'Auvergne** — `A4 Guide des 12 rocotos d’exception.png` · A4 · densité moyenne
  Classement de 12 variétés de rocoto (Capsicum pubescens) adaptées au climat auvergnat, avec pour chacune : note de goût, SHU, hauteur, calendrier de fruits/récolte, température minimale, résistance météo et vigueur.
  Messages : 12 rocotos sélectionnés pour tenir jusqu'à l'automne en Auvergne · Fiche par variété : goût, SHU, hauteur, calendrier, tolérance au froid, vigueur · Rocoto de Seda et Rocoto Canario : meilleurs scores de goût (4,9/5) · Rocoto Mini Red et Green Olive : les plus tolérants au froid
- **Les meilleurs piments — Goût × Satisfaction · Les meilleurs Superhot — Piquant × Satisfaction** — `Guide des piments compacts et superhots.png` · paysage · densité élevée
  Deux panneaux de classement côte à côte : à gauche (fond vert/crème) un top de piments doux à moyens pour étagère LED en coco taillés sous 30 cm, à droite (fond noir/rouge) un top de superhots compacts, chaque variété en carte numérotée avec photo, sous-titre, description et six lignes de scores en pictos (goût, force, tenue < 30 cm, production, rapidité, facilité) plus taille naturelle et délai semis → fruits.
  Messages : Habanero Mellow et Aji Jobito en tête du classement goût, doux et faciles · Sélection pensée pour étagère LED, coco, taille sous 30 cm · Carolina Reaper reste la référence superhot, mais Primotalii combine goût et puissance · Chaque variété a sa citation d'accroche en plus des scores
- **Choisir le bon piment** — `Mobile Guide des piments pour saison courte.png` · Mobile · densité moyenne
  Classe les quatre espèces de Capsicum selon leur adaptation à une saison courte (précocité, difficulté), donne des repères de durée de maturation, et recommande des variétés de départ.
  Messages : En saison courte, précocité + adaptation + chaleur priment sur la force · Capsicum annuum est le plus simple et le plus adapté · Capsicum chinense est le plus difficile en saison courte · Le meilleur piment n'est pas le plus fort, c'est celui qui mûrit
- **Top 8 – Les meilleurs en goût · Top 5 – Les meilleurs Superhots** — `Guide des piments _ saveurs et superhots.png` · paysage · densité élevée
  Deux tableaux de classement façon feuille de calcul : Top 8 des variétés les meilleures en goût (rang, photo, goût, type de goût, force, tenue en pot compact, production, rapidité, facilité, taille naturelle, délai semis→fruits, points forts) puis Top 5 des meilleurs superhots avec les mêmes colonnes, tous pensés pour une culture sous LED en coco avec taille régulière.
  Messages : Habanero Mellow en tête du classement goût, très productif et facile · Sélection pensée pour étagère LED, coco 7L, taille sous 30 cm · Carolina Reaper en tête des superhots mais Primotalii plus compact et plus facile · Toutes les notes sont des moyennes consolidées de plusieurs sources
- **Guide des variétés — Découvrir les piments** — `A4 Guide des variétés de piments.png` · A4 · densité très faible
  Poster sur fond noir présentant huit variétés emblématiques (Carolina Reaper, Aji Fantasy Stripey, Aji Charapita, Jalapeño, Habanero, Rocoto, Biquinho, Cayenne) annotées par des flèches, avec une légende de 5 critères sur le côté.
  Messages : 8 variétés emblématiques du plus doux au plus fort · 5 critères de sélection : doux, fruité, très fort, colorés, rares
- **12 piments aromatiques pour le bac d'Auvergne** — `A4 Guide illustré des 12 piments aromatiques d’Auvergne.png` · A4 · densité moyenne
  Grille de 12 variétés (surtout Capsicum baccatum de type Aji) recommandées pour un bac en extérieur en Auvergne, 4 marquées d'une étoile, chaque carte affichant goût, SHU, précocité et hauteur.
  Messages : 12 variétés sélectionnées pour un bac en extérieur en Auvergne · 4 coups de cœur étoilés : Aji Cristal, Aji Fantasy Stripey, Blondie, Aji Mango · Chaque carte : goût, SHU, précocité, hauteur
- **12 piments gastronomiques pour serre en Auvergne** — `A4 Guide illustré des 12 piments gastronomiques.png` · A4 · densité moyenne
  Sélection de 12 variétés gastronomiques (Aji, Sugar Rush, Fatalii, MOA…) pour serre non chauffée en Auvergne, chaque carte notant goût en cœurs, arômes, précocité, taille et un argument 'à retenir'.
  Messages : 12 variétés pour serre non chauffée en Auvergne · Score de goût en cœurs, de 4,6/5 à 5/5 · Chaque carte : goût, arômes, précocité, taille, à retenir
- **Les meilleurs piments — Goût × Satisfaction · Les meilleurs piments — Piquant × Satisfaction** — `Guide illustré des meilleurs piments.png` · paysage · densité élevée
  Deux panneaux de classement côte à côte, chacun en grille de 2×4 cartes de variétés : à gauche (fond vert/crème) les meilleurs piments en goût, à droite (fond noir/orange) les meilleurs en piquant, chaque carte avec photo, sous-titre, ligne d'accroche et six lignes de scores en pictos (goût, force, tenue < 30 cm, production, rapidité, facilité) plus taille naturelle et délai semis → fruits.
  Messages : Habanero Mellow en tête du classement goût, Carolina Reaper en tête du classement piquant · Sélection pensée pour étagère LED, coco, taille sous 30 cm · Chaque carte cumule 8 informations (nom, sous-titre, accroche, 6 scores, taille, délai) · Deux légendes identiques répétées, une par panneau
- **Piments de survie extrême** — `A4 Guide illustré des piments résistants.png` · A4 · densité moyenne
  Classement de 12 variétés (dominante noire/violette décorative) priorisant la survie et la production malgré la négligence plutôt que le goût, 4 badgées 'Favori', chaque carte donnant SHU, note de goût sur 5 cœurs et spécificités.
  Messages : 12 variétés classées pour la survie en conditions extrêmes (sécheresse, chaleur, sol pauvre) · 4 favoris badgés : Black Pearl, Black Olive, Black Hawk F1, Basket of Fire · Le classement priorise survie et production avant le goût (goût souvent 2–3/5)
- **Piments en Auvergne — Dehors sans serre** — `Mobile Guide pour cultiver des piments en Auvergne.png` · Mobile · densité moyenne
  Fiche régionale : décrit le climat de montagne d'Auvergne (repères chiffrés), ce qu'il faut en retenir, l'effet de la température sur le piment par palier, un classement de variétés par espèce selon leur adaptation (très adaptées à cas particulier), et la clé du bon microclimat.
  Messages : Le climat auvergnat (montagne, étés chauds, hivers froids, ~190 jours sans gel) permet de cultiver des piments dehors sans serre · Le principal défi est de laisser assez de temps et de chaleur pour la maturation · Capsicum annuum est le plus fiable, chinense le plus exigeant, pubescens un cas particulier tolérant au froid mais lent · Créer un microclimat (soleil, mur, abri du vent, sol réchauffé) est la clé du succès
- **Étagère LED — Sélection Tylian** — `A4 image-gen-1(20260910-141131).png` · A4 · densité moyenne
  Sélection illustrée de six variétés recommandées pour une étagère LED de 30 cm avec substrat coco, chacune présentée en petite fiche (illustration, badge, goût, arômes, Scoville, taille, précocité, froid, lumière, pourquoi la choisir, citation).
  Messages : Sélection de six variétés adaptées à une étagère LED de 30 cm en coco · Un choix n°1 (Aji Charapita), un superhot, deux excellents et deux alternatives · Chaque variété reçoit un score goût, un profil aromatique, une force Scoville et des conditions de culture · Le froid indiqué est la température nocturne minimale prudente
- **11. D'où viennent nos 4 champions ?** — `A4 image-gen-1(20260913-030915).png` · A4 · densité faible
  Fiche de comparaison géographique et botanique de quatre variétés (Carolina Reaper, Quickfire, Aji Fantasy Stripey, Aji Charapita) : origine, espèce et surnom, reliées par des flèches sur une carte des Amériques.
  Messages : 4 variétés modernes, 4 origines différentes · Une variété peut être récente même si son espèce est ancienne · Chaque piment a un surnom marquant : Le superhot légendaire, La fusée, Le bonbon, Le trésor
- **Bureau — Baie vitrée Ouest** — `A4 image-gen-10(5).png` · A4 · densité moyenne
  Sélection de 4 variétés adaptées à une baie vitrée orientée ouest au bureau, sans lampe : deux choix principaux et deux alternatives, chacun avec ses notes et son mini-argumentaire.
  Messages : Sélection pour bureau, baie vitrée ouest, sans LED · 2 choix principaux + 2 alternatives · Chaque carte donne goût, scoville, taille, précocité, froid, lumière et 'pourquoi ce choix'
- **Placard LED — 3 pots de 10 L** — `A4 image-gen-3(20260910-141139).png` · A4 · densité moyenne
  Sélection de 6 variétés (3 choix + 3 alternatives) recommandées pour une pré-culture précoce sous LED dans 3 pots de 10 L, chaque variété présentée en mini-fiche numérotée (illustration, nom, goût, arômes, scoville, taille, précocité, froid, lumière, pourquoi ici, citation).
  Messages : 3 choix + 3 alternatives pour une pré-culture précoce sous LED · Chaque variété résumée par les mêmes 7 critères · Objectif : gros plants déjà avancés à la sortie en mai
- **Bac surélevé extérieur** — `A4 image-gen-5(20260910-141148).png` · A4 · densité moyenne
  Sélection illustrée de 6 variétés recommandées pour un bac surélevé extérieur de 4 m² en plein soleil, classées et notées sur des critères goût / arômes / scoville / taille / précocité / froid / lumière, avec une raison de choix et une citation par variété.
  Messages : 6 variétés classées pour un bac surélevé de 4 m² au soleil · Priorité donnée au goût, à la précocité et à la productivité · Chaque carte donne 7 critères chiffrés + une raison de choix + une citation · Priorité aux piments à manger, pas aux plus décoratifs
- **Bac de terrasse** — `A4 image-gen-6(20260910-141152).png` · A4 · densité moyenne
  Sélection de 6 variétés recommandées pour un bac de terrasse précis (dimensions, exposition, arrosage donnés), classées en 3 choix principaux, un choix fort et deux alternatives, chaque carte donnant goût, arômes, scoville, taille, précocité, froid, lumière et une raison de choix.
  Messages : Sélection contrainte par un bac précis : plein soleil, arrosage auto, séchage rapide · 3 choix principaux + 1 choix fort + 2 alternatives, priorité précocité/esthétique/tenue · Chaque variété documentée par goût, arômes, scoville, taille, précocité, froid, lumière et raison du choix
- **Guide des Variétés — Découvrir les piments** — `Mobile image-gen-6(20260916-094807).png` · Mobile · densité très faible
  Sélection illustrée de sept variétés de piments (Jalapeño, Habanero, Cayenne, Carolina Reaper, Aji Fantasy Stripey, Aji Charapita, Rocoto) annotées sur une même photo, avec une légende de pictos de traits.
  Messages : Sept variétés représentatives, du plus doux au plus explosif · Traits mis en avant : douceur, fruité, force, couleur, rareté
- **Guide des variétés** — `A4 image-gen-6(20260916-100839).png` · A4 · densité très faible
  Poster de sélection présentant huit piments (du plus doux au plus explosif) sur un photomontage réaliste unique, avec étiquettes manuscrites et une légende de pictos (doux, fruité, très fort, colorés, rares).
  Messages : Panorama de huit piments du plus doux au plus explosif · Légende de pictos : doux, fruité, très fort, colorés, rares · Un seul photomontage réaliste remplace plusieurs fiches individuelles
- **Habanero Mix** — `A4 image-gen-6(6).png` · A4 · densité élevée
  Fiche présentant le 'Habanero Mix', un mélange de variétés Capsicum chinense en rouge, orange et jaune : paragraphe de présentation, sept critères notés sur 5, informations de culture, forces et faiblesses (dont la variabilité propre à un mix).
  Messages : Mélange multicolore (rouge, orange, jaune) de Capsicum chinense · Arôme fruité et floral intense · Variabilité importante car c'est un mix, pas une lignée stable
- **Potager mi-ombre** — `A4 image-gen-7(9).png` · A4 · densité moyenne
  Sélection de six variétés de piments adaptées à un potager mi-ombre en climat frais : trois rocotos en tête de classement (Rocoto Orange CAP 867, Rocoto Canario, Rocoto Turbo Pube) puis trois alternatives non-rocoto (Aji Finlandia, Blondie, Aji Fantasy Stripey), chacune notée sur goût, arômes, Scoville, taille, précocité, résistance au froid et besoin en lumière.
  Messages : Sélection de piments pour potager en mi-ombre et climat frais · Trois rocotos en tête de classement, réputés adaptés au froid et à la mi-ombre · Trois alternatives non-rocoto pour varier · Chaque variété notée sur huit critères : goût, arômes, Scoville, taille, précocité, froid, lumière, pourquoi ici
- **FOND DU JARDIN** — `A4 image-gen-8(7).png` · A4 · densité moyenne
  Sélection personnelle de 6 variétés de piments géants pour une bande de fond de jardin de 4×1 m en plein soleil, présentées en fiches de type carte à jouer avec classement 1 à 6 et statistiques (goût, arômes, scoville, taille, précocité, froid, lumière).
  Messages : Sélection de 6 variétés géantes pour une bande de fond de jardin ensoleillée · Starfish en tête de classement pour l'effet spectaculaire · Prévoir beaucoup d'espace, deux Starfish suffisent à remplir la bande
- **Devant la maison** — `A4 image-gen-9(7).png` · A4 · densité moyenne
  Sélection illustrée de 6 variétés recommandées pour un emplacement difficile (sol argileux très sec, sans arrosage) : trois choix classés puis un choix fort et deux alternatives, chacun avec fiche chiffrée et citation.
  Messages : Sélection pour emplacement sec sans arrosage · Hungarian Hot Wax en tête, fiable même sec · De Bresse : choix fort compact · Un arrosage d'installation reste utile au départ
- **Top 20 : les piments les plus forts du monde** — `Mobile Infographie des 20 piments les plus forts.png` · Mobile · densité faible
  Classement des 20 piments les plus forts au monde en SHU, avec pour chacun un niveau de fiabilité de la donnée (preuve forte, bonne donnée, indicatif), regroupés par tranches de 5, plus une légende de lecture et une synthèse finale.
  Messages : Pepper X est le n°1 officiel devant Carolina Reaper · Les valeurs SHU varient selon la variété, la culture et le test, d'où un code couleur de fiabilité · Les rangs 6 à 20 restent tous au-dessus de 750 000 SHU · Certaines valeurs à 2-3 millions de SHU restent mal vérifiées
- **Les Superhots de Tylian** — `A4 Les Superhots de Tylian.png` · A4 · densité élevée
  Classement personnalisé des 7 meilleurs superhots pour l'étagère de Tylian (pot 7 L, LED 200 W, conduite ≤ 30 cm) : Carolina Reaper, Armageddon F1, Naga Morich, Primotalii, 7 Pot Primo, 7 Pot Bubblegum, Trinidad Moruga Scorpion, chacun avec une fiche complète (espèce, origine, goût, force en SHU, rapidité, facilité, taille naturelle et taillée, production en pot, probabilité de satisfaction) et un court avis.
  Messages : Classement de 7 superhots adaptés à une culture compacte en pot 7 L sous LED · Le Carolina Reaper reste la référence, Armageddon F1 le plus facile en pot · Chaque variété est notée sur goût, force (SHU), rapidité, facilité, taille et production · Un court avis qualitatif accompagne chaque fiche
- **Histoire de la création de 4 piments** — `A4 Quatre piments, quatre histoires passionnées.png` · A4 · densité moyenne
  Fiche biographique de quatre variétés (Carolina Reaper, Aji Chaparita, Aji Fantasy Stripey, QuickFire) : créateur, lieu d'origine, méthode d'obtention et jalon marquant pour chacune, avec une carte de localisation par bandeau.
  Messages : Chaque variété a une origine géographique et un créateur identifiables · Carolina Reaper : hybride record du monde de piquant (2013) · Ají Chaparita : variété native péruvienne sans créateur unique · Ají Fantasy Stripey : sélection finlandaise récente, pas encore stable · QuickFire : variété britannique moderne primée en 2022
- **Top 10 piments - étagère LED 30 cm** — `Top 10 piments en étagère LED.png` · paysage · densité faible
  Tableau de classement de 10 variétés de piments adaptées à une culture en étagère LED 30 cm en pot coco 7 L, notées sur 5 en goût, piquant, facilité et productivité, avec un profil aromatique court par variété.
  Messages : Classement de 10 variétés adaptées à une étagère LED de 30 cm en pot coco 7 L · Habanero Mellow en tête pour le goût et le piquant faible · Chaque variété est notée sur 5 en goût, piquant, facilité et productivité · Classement orienté plaisir de culture, pas uniquement performance
- **Top 10 piments pour l'étagère de Tylian** — `Top 10 piments pour Tylian.png` · paysage · densité faible
  Variante enfantine du tableau de classement des 10 variétés pour étagère LED, personnalisée au prénom 'Tylian' avec mascotte enfant et pancartes en bois, même grille de notes que la version adulte mais avec des saveurs détaillées en plus dans la colonne Goût.
  Messages : Même classement que la version générique, personnalisé au prénom de l'enfant · Le goût est présenté comme le critère principal, orienté satisfaction enfant · Habanero Mellow en tête, peu piquant et très parfumé · Petites plantes sous LED 30 cm en pot coco 7 L
- **Top 12 des piments pour l'étagère de Tylian** — `A4 Top 12 des piments pour l’étagère de Tylian.png` · A4 · densité moyenne
  Classement illustré de 12 variétés adaptées à une culture sous LED en pot 7 L et 30 cm de haut, du podium médaillé (1 à 4) à un tableau simple (5 à 12), chacune fichée par goût, arômes, SHU, jours avant récolte et taille naturelle.
  Messages : Classement de 12 piments adaptés à l'étagère sous LED (pot 7 L, hauteur max 30 cm) · Quickfire en tête : ultra rapide et productif, SHU 40 000-50 000 · Chaque variété fichée par goût, arômes, SHU, jours avant récolte et taille naturelle
- **D'où viennent les piments ?** — `Voyage coloré des piments du monde.png` · carré · densité moyenne
  Carte du monde montrant la diffusion historique des piments depuis l'Amérique (centrale, du Sud, du Nord) vers le reste du monde par espèce ancêtre, suivie de quatre encarts façon bande dessinée retraçant l'histoire de Carolina Reaper, Aji Chaparita, Aji Fantasy Stripey et QuickFire.
  Messages : Tous les piments descendent du genre Capsicum, originaire d'Amérique · Quatre espèces ancêtres (chinense, frutescens, annuum, baccatum) ont chacune une origine géographique propre · Chaque variété moderne (Carolina Reaper, Aji Chaparita, Aji Fantasy Stripey, QuickFire) a une histoire de sélection ou de création distincte · Les piments ont ensuite voyagé dans le monde entier
