# Sources — Les bêtes du terreau (premier lot : cinq fiches)

Fiches : `packages/content/organisms/{sciaride,collembole,enchytreide,stratiolaelaps-scimitus,steinernema-feltiae}.json`.
Lues le 2026-12-02. Grades : A étude primaire ou revue à comité de lecture, B institution ou extension universitaire, C documentation spécialisée, D vendeur ou association de producteurs, E communauté.

## URL lues

| Grade | Source | Ce qu'on en a tiré |
| --- | --- | --- |
| B | UC IPM, Pest Notes : Fungus gnats — https://ipm.ucanr.edu/PMG/PESTNOTES/pn7448.html | larve à tête noire brillante, corps blanchâtre, sans pattes ; adulte 1/16 à 1/8 de pouce, antennes plus longues que la tête (mouche des rivages : antennes courtes) ; dégâts sur semis ; flétrissure plus souvent due à l'arrosage ; Hypoaspis (Stratiolaelaps) probablement peu efficace en pot isolé ; S. feltiae 60-90 °F, plusieurs applications |
| B | University of New Hampshire Extension, Fungus gnats (fact sheet) — https://extension.unh.edu/resource/fungus-gnats-fact-sheet | larve environ 1/4 de pouce (6 mm), tête noire brillante, œufs éclos en 4 à 6 jours ; éviter les composts de moins d'un an ; cartons jaunes et morceaux de pomme de terre |
| B | UConn IPM, Biological control of fungus gnats — https://ipm.cahnr.uconn.edu/ipm-biological-control-of-fungus-gnats/ | S. scimitus beige (tan), moins d'1 mm, rapide ; nématodes en arrosage, larves mortes en 1 à 2 jours, actifs 10 à 14 jours ; test pomme de terre à 2 jours ; nervure alaire en Y du sciaride ; Bti en complément |
| B | Kansas State University, MF3632 *Stratiolaelaps scimitus* (PDF, lu avec pdftotext) — https://bookstore.ksre.ksu.edu/download/stratiolaelaps-scimitus-biological-control-agent-of-fungus-gnats-and-the-western-flower-thrips_MF3632 | femelle 1/64 de pouce (0,4 mm), brun clair ; 1 pouce supérieur du terreau ; actif jusqu'à 30 °C, réduit sous 14 °C ; jusqu'à 30 proies par jour ; cycle 10 à 34 jours ; seul, rarement suffisant ; staphylin Dalotia coriaria le mange |
| B | Kansas State University, MF3649 *Steinernema feltiae* (PDF, lu avec pdftotext) — https://bookstore.ksre.ksu.edu/download/steinernema-feltiae-biological-control-agent-of-fungus-gnat-larvae_MF3649 | 0,5 mm, transparent, difficile à voir à l'œil nu ; mort de la larve en 24 à 48 h ; 8-30 °C, optimum 15-26 °C ; terreau humide mais pas détrempé ; jusqu'à 4 semaines d'effet |
| B | Cornell IPM, Steinernema feltiae, beneficial nematode — https://cals.cornell.edu/integrated-pest-management/outreach-education/fact-sheets/steinernema-feltiae-beneficial-nematode-sf | adulte 0,4-1,5 mm, loupe ou microscope ; seuil bas 10 °C ; humidité deux semaines ; au moins 250 000 par m² en plein champ |
| B | UC IPM, Springtails — https://ipm.ucanr.edu/home-and-landscape/springtails/ | environ 1/16 de pouce ; blanc, bleuté ou gris foncé ; saut grâce à la furca ; ne pique pas ; certains rongent des semis ; réduire l'humidité, pas d'insecticide ; confondu avec la puce |
| B | Colorado State University Extension, Springtails — https://extension.colostate.edu/resource/springtails/ | environ 1,5 mm, gris ou violacé ; dans les plantes d'intérieur : débris morts et micro-organismes, peu ou pas de dégâts ; visibles après l'arrosage |
| C | University at Buffalo, Soil wiki : Enchytraeidae — https://soil.evs.buffalo.edu/index.php/Enchytraeidae | 10 à 20 mm, blancs, terreau de pots et compost, milieux acides ; décomposeurs, porosité du sol ; rien sur les dégâts |
| E | Wikipedia, Springtail — https://en.wikipedia.org/wiki/Springtail (premiers 100 000 caractères lus) | espèces nuisibles (Sminthurus viridis en Australie) ; gamme 1-2 mm / moins de 6 mm ; rôle de détritivores |
| E | Wikipedia, Enchytraeidae — https://en.wikipedia.org/wiki/Enchytraeidae | « quelques millimètres », blancs ou transparents, décomposeurs ; rien sur les dégâts |

Aucun chiffre vendeur (grade D) n'est repris : les doses de produits et les prix sont renvoyés au fournisseur.

## Tentés sans succès

- https://entnemdept.ufl.edu/creatures/BENEFIC/mites/Stratiolaelaps_scimitus.htm et https://entnemdept.ufl.edu/creatures/nematode/Steinernema_feltiae.htm (UF/IFAS Featured Creatures) : redirigées (301) vers l'index des fiches ; non lues, non citées.
- https://extension.umn.edu/yard-and-garden-insects/springtails (Université du Minnesota) : 403.
- https://extension.missouri.edu/publications/g7363 (Université du Missouri) : 403.
- https://ucanr.edu/node/109684 (UC ANR, enchytréides) : 403 à WebFetch ; `scripts/fetch-with-chrome.mjs` : « not captured ». Non citée : le point « sans danger pour les plantes » des enchytréides n'a donc pas de page d'extension derrière lui.
- Autres pages d'extension (UMass, UConn nématodes, Virginia Tech ENTO-23, UF IG124…) vues dans des résultats de recherche : non ouvertes, non citées.

## Limites connues

- Taille de *Stratiolaelaps scimitus* : K-State écrit 0,4 mm, UConn « moins d'1 mm » ; la fiche donne 0,4 à 1 mm.
- Taille des enchytréides : 10 à 20 mm (Buffalo) contre « quelques millimètres » (Wikipedia) ; la fiche donne 3 à 20 mm.
- Aucune source lue ne chiffre le seuil de larves à partir duquel un sciaride devient nuisible, ni ne teste les auxiliaires dans un pot de plante isolé.
- Le caractère inoffensif de l'enchytréide repose sur son rôle de décomposeur (grade C et E), sans page d'extension lue sur les dégâts éventuels.

## Images (Wikimedia Commons, licence lue via l'API par fichier)

Conversion : original Commons, côté le plus long ≤ 1 200 px, WebP qualité 80, comme `apps/web/scripts/build-images.mjs` (qui ne les retélécharge pas : elles sont dans le paquet de contenu).

| Fiche | Fichier | Licence | Auteur | Ce que la photo montre |
| --- | --- | --- | --- | --- |
| sciaride | File:Личинка сциариды.jpg | CC-BY-4.0 | Sciara fly fan | larve blanche, tête noire, au microscope (fond de glace, qualité moyenne) |
| collembole | File:Folsomia candida - Soil Fauna Diversity.jpeg | CC-BY-3.0 | Cristina Menta | *Folsomia candida*, collembole blanc du sol, 598 × 480 |
| enchytreide | File:Potworm (Enchytraeidae) - Guelph, Ontario 2017-04-09.jpg | CC-BY-SA-4.0 | Ryan Hodnett | un ver clair sur feuilles mortes humides |
| stratiolaelaps-scimitus | File:1-Stratiolaelaps dors female1 BMOC 08-807-006.jpg | domaine public (Commons : pd) | Pavel Klimov, Bee Mite ID | femelle du genre Stratiolaelaps, vue de dessous ; pas d'espèce confirmée, pas de photo libre de *S. scimitus* entière trouvée |
| steinernema-feltiae | File:Nematode Steinernema feltiae.jpg | CC-BY-SA-4.0 | Dirk8B | nématode sur une pièce d'un euro, avec l'échelle ; microscope nécessaire pour le reconnaître |

Écartées : photos Andy Murray (collembole, CC-BY-SA-2.0) et Ethan Yeoman (acarien, CC-BY-4.0, genre Gaeolaelaps, vue de dos peu parlante) ; l'énumération des licences du manifeste n'accepte pas CC-BY-SA-2.0. *Enchytraeus albidus* (Paul Bachhausen) sur terreau noir, très parlante, mais en CC-BY-SA-3.0-DE, hors énumération.
