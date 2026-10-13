# Présélection des fiches A4 concurrentes

> Généré par `node scripts/build-draft-card-preselection.mjs`. Ne pas modifier à la main.

Cette présélection réduit les sujets à plusieurs variantes sans supprimer de brouillon. Elle juge
la clarté éditoriale décrite pendant la revue visuelle, pas la vérité des affirmations. Chaque
future rédaction doit encore revenir aux sources factuelles.

## Méthode

- une fiche **principale** par sujet ;
- un **complément** quand un sous-angle sémantique distinct doit être conservé ;
- une **alternative** quand deux fiches du même angle sont séparées de deux points ou moins ;
- toutes les autres fiches restent en **réserve**, à leur emplacement actuel ;
- bonus aux comparaisons, étapes, schémas, relations et synthèses ; pénalités aux couvertures,
  redondances, densité excessive et défauts explicitement signalés.

## Revue visuelle des faibles confiances

167 sujets à faible confiance ont été revus sur 38 planches :
181 sous-angles et 420 finalistes comparés côte à côte.
160 choix automatiques ont été confirmés et 21 corrigés.
Cette passe juge la lisibilité et l’utilité éditoriale ; elle ne constitue pas une validation factuelle.

Le fichier `docs/content/draft-card-preselection-review.json` conserve les arbitrages et leurs motifs.

### Contrôles visuels initiaux

| Sujet | Fiches rouvertes | Conclusion |
| --- | ---: | --- |
| `comprendre-l-ec` | 3 | La principale, plus simple, expose immédiatement la notion ; les versions plus denses restent disponibles pour approfondir. |
| `stomates` | 3 | La principale rend le mécanisme lisible en trois étapes ; les variantes détaillées sont correctement conservées hors premier choix. |
| `ga3-et-germination` | 3 | La principale couvre la biologie générale ; les protocoles chiffrés restent des variantes à vérifier factuellement. |
| `terreau-coco-hydro` | 2 | La principale montre clairement le déséquilibre air-eau ; la comparaison explicite des trois systèmes reste une alternative proche. |
| `vpd` | 2 | La principale définit immédiatement le VPD ; la transpiration forme bien un complément distinct. |
| `porosite-substrat` | 2 | La granulométrie est une principale nette ; l’équilibre eau-air est correctement gardé comme complément. |
| `de-la-fleur-au-fruit` | 2 | La principale privilégie le cycle immédiatement lisible ; la coupe anatomique reste une alternative utile. |
| `echelle-de-scoville` | 2 | La principale explique les ordres de grandeur ; la version à quatre piments demeure en réserve pour contrôle factuel ultérieur. |

## Résultat

| Mesure | Total |
| --- | ---: |
| Sujets présélectionnés | 417 |
| Fiches comparées | 1 570 |
| Fiches principales | 417 |
| Compléments sémantiques | 320 |
| Alternatives quasi ex æquo | 239 |
| Liste courte unique | 976 |
| Réserve | 594 |
| Confiance haute / moyenne / revue / basse | 40 / 210 / 167 / 0 |
| Sous-angles confirmés / corrigés après revue | 160 / 21 |

## Répartition par domaine

| Domaine | Sujets | Fiches | Liste courte | Revue | Confiance basse |
| --- | ---: | ---: | ---: | ---: | ---: |
| `01-bases` | 5 | 17 | 11 | 1 | 0 |
| `02-graines-et-germination` | 19 | 62 | 40 | 9 | 0 |
| `03-jeunes-plants` | 8 | 20 | 14 | 2 | 0 |
| `04-racines` | 8 | 47 | 21 | 4 | 0 |
| `05-contenants-et-rempotage` | 8 | 27 | 22 | 4 | 0 |
| `06-lumiere` | 17 | 62 | 39 | 7 | 0 |
| `07-temperature-humidite-et-climat` | 9 | 48 | 31 | 5 | 0 |
| `08-eau-et-arrosage` | 32 | 111 | 73 | 9 | 0 |
| `09-ph-et-ec` | 16 | 91 | 49 | 7 | 0 |
| `10-nutrition` | 34 | 130 | 82 | 17 | 0 |
| `11-terreau` | 8 | 45 | 30 | 3 | 0 |
| `12-coco` | 5 | 14 | 9 | 2 | 0 |
| `13-living-soil-et-no-till` | 20 | 105 | 53 | 9 | 0 |
| `14-hydroponie` | 18 | 71 | 45 | 7 | 0 |
| `15-pleine-terre-et-sol` | 6 | 15 | 12 | 1 | 0 |
| `16-environnements` | 7 | 20 | 17 | 3 | 0 |
| `17-taille-et-conduite` | 3 | 10 | 5 | 1 | 0 |
| `18-fleurs-et-pollinisation` | 3 | 11 | 7 | 2 | 0 |
| `19-fructification-et-maturation` | 4 | 26 | 14 | 2 | 0 |
| `20-recolte-et-conservation` | 3 | 13 | 9 | 2 | 0 |
| `21-cuisine` | 9 | 25 | 21 | 1 | 0 |
| `22-securite` | 4 | 12 | 7 | 1 | 0 |
| `23-diagnostic-lire-la-plante` | 30 | 126 | 76 | 14 | 0 |
| `24-maladies-ravageurs-lutte` | 21 | 79 | 54 | 9 | 0 |
| `25-materiel-et-equipement` | 10 | 27 | 20 | 1 | 0 |
| `26-reproduction-bouturage-hybridation` | 18 | 50 | 37 | 4 | 0 |
| `27-science-du-piquant` | 15 | 87 | 34 | 7 | 0 |
| `28-biologie-de-la-plante` | 6 | 32 | 17 | 4 | 0 |
| `29-botanique` | 13 | 34 | 23 | 1 | 0 |
| `30-histoire` | 1 | 3 | 2 | 1 | 0 |
| `31-a-propos-de-ce-guide` | 5 | 14 | 12 | 1 | 0 |
| `32-glossaire` | 1 | 11 | 2 | 1 | 0 |
| `collections` | 7 | 16 | 9 | 1 | 0 |
| `varietes` | 44 | 109 | 79 | 24 | 0 |

## Présélection exhaustive

### 01-bases

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `choisir-son-mode-de-culture` | 3 | Trois façons de cultiver en pot | Sol vivant vs coco et hydroponie | — | medium | comparaison lisible · niveau de détail équilibré |
| `comparaison-milieux` | 2 | Le même piment, quatre cultures | Le milieu change les règles de culture | — | medium | comparaison lisible · niveau de détail équilibré |
| `la-routine-que-regarder-chaque-jour-chaque-semaine` | 2 | Observer avant de réunir | — | — | high | comparaison lisible · synthèse couvrante |
| `le-cycle-complet-du-piment` | 7 | Le cycle de vie du piment | Cycle du piment — de la graine au fruit mûr ; Une année de piment, de la graine aux fruits ; Du semis au piment mûr | Les étapes de vie du piment | reviewed | progression structurée · relations ou diagnostic explicites |
| `quand-semer` | 3 | Semer à temps, du semis au jardin | — | — | medium | geste ou procédure explicite |

### 02-graines-et-germination

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `aider-germination` | 2 | Guide visuel de germination des piments | Guide progressif de la germination | — | medium | comparaison lisible · geste ou procédure explicite |
| `aloe-vera-germination` | 2 | Guide illustré du gel d’aloe vera pour les graines | — | — | medium | comparaison lisible |
| `bases-germination` | 5 | Les secrets de la germination d’une graine | Guide de germination des graines de piment ; Infographie pédagogique sur la germination | — | medium | niveau de détail équilibré |
| `comment-germe-une-graine` | 4 | Le réveil de la graine | — | La graine de poivron se réveille | reviewed | meilleur équilibre relatif du groupe |
| `comparatif-aides-chimiques-germination` | 2 | Aides à la germination des piments | — | — | medium | niveau de détail équilibré · progression structurée · structure visuelle exploitable |
| `conditions-germination` | 4 | La chaleur guide la germination | — | Germination des piments — la bonne chaleur | reviewed | niveau de détail équilibré |
| `duree-germination` | 2 | Germination des piments — patience et conditions idéales | — | Pourquoi les graines prennent leur temps | reviewed | meilleur équilibre relatif du groupe |
| `eau-coco-germination` | 3 | Eau de coco — réveiller les graines | — | — | medium | comparaison lisible · niveau de détail équilibré |
| `ga3-et-germination` | 12 | Gibbérellines | Guide GA₃ — Germination des piments | Guide visuel — préparation du bain GA₃ frais ; Infographie GA₃ — procédure de germination ; Infographie GA₃ pour la germination des piments ; Guide simple au GA₃ pour piments ; Protocole GA₃ pour piments | reviewed | niveau de détail équilibré |
| `germination-invisible` | 2 | Patience, ça germe ! | — | — | medium | meilleur équilibre relatif du groupe |
| `germination-rocoto` | 2 | Guide de germination du rocoto | — | Infographie colorée — patience pour le rocoto | reviewed | meilleur équilibre relatif du groupe |
| `humidite-germination` | 4 | Guide visuel de la mini-serre humide | Humide, pas détrempé — le bon équilibre | — | medium | comparaison lisible · niveau de détail équilibré · relations ou diagnostic explicites |
| `hydropriming` | 2 | Guide hydropriming des piments | — | Guide d’hydropriming des piments | reviewed | meilleur équilibre relatif du groupe |
| `kno3-germination` | 4 | Infographie KNO₃ pour une germination régulière | — | Guide KNO₃ — trempage et semis réussis | reviewed | geste ou procédure explicite · niveau de détail équilibré |
| `le-germoir-ideal` | 2 | Mini-serre — de la graine à la plantule | — | Mini-serre — humidité maîtrisée et semis réussis | reviewed | niveau de détail équilibré |
| `levees-decalees` | 2 | Guide pratique des levées décalées | — | — | medium | meilleur équilibre relatif du groupe |
| `pourquoi-une-graine-ne-germe-pas` | 2 | Pourquoi mes graines ne germent pas — | — | Pourquoi Mes Graines Ne Germent Pas — (1) | reviewed | comparaison lisible · réserve : titre incomplet |
| `procedure-germination` | 4 | Guide visuel — planter les graines de piment peu profondément | Guide du semis des piments ; Guide de germination des piments(1) | — | medium | comparaison lisible · niveau de détail équilibré |
| `que-faire-juste-apres-la-levee` | 2 | Ça pousse ! Guide des jeunes piments | Après la levée, place à l’air | — | medium | meilleur équilibre relatif du groupe |

### 03-jeunes-plants

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `apres-levee` | 2 | Réussir la jeune plantule après la levée | — | Guide de la plantule après levée | reviewed | meilleur équilibre relatif du groupe |
| `bases-jeunes-plants` | 2 | Un bon départ pour les piments | Jeunes plants — bien démarrer leur croissance | — | medium | meilleur équilibre relatif du groupe |
| `developpement-jeune-plant` | 2 | Du semis au jeune plant | — | — | medium | meilleur équilibre relatif du groupe |
| `endurcir-un-plant` | 5 | Sortir au grand air | Prêt à sortir — guide d’acclimatation des plants | Retour des piments dehors, progressivement | reviewed | progression structurée |
| `eviter-les-plantules-qui-filent` | 2 | Premières pousses — la lumière fait la différence | — | — | medium | comparaison lisible |
| `les-premieres-vraies-feuilles` | 3 | Fiche pratique du jeune plant de piment | Guide des besoins d’une jeune pousse | — | medium | relations ou diagnostic explicites |
| `reprise-plantation` | 2 | Guide du jardin — nourrir au bon moment | Guide de reprise des plants de piment | — | medium | niveau de détail équilibré · relations ou diagnostic explicites |
| `reprise-repiquage` | 2 | Guide du repiquage réussi | — | — | medium | meilleur équilibre relatif du groupe |

### 04-racines

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `absorption-racinaire` | 4 | Comment les racines absorbent les nutriments | Comment les racines nourrissent le piment | — | medium | meilleur équilibre relatif du groupe |
| `comment-les-racines-absorbent-l-eau` | 2 | Les poils absorbants — plus d’échanges | — | — | medium | niveau de détail équilibré |
| `comprendre-les-racines` | 11 | L’équipe invisible du piment | Les racines, cœur d’une plante saine ; Les microbes au service des racines ; Un réseau racinaire qui se ramifie | Les racines, la force cachée des plantes ; Les racines, essentielles à la plante | reviewed | niveau de détail équilibré · synthèse couvrante |
| `equilibre-air-eau-racines` | 3 | Air et eau — racines heureuses | De l’air pour les racines | Air + eau — racines heureuses | reviewed | comparaison lisible · niveau de détail équilibré |
| `les-racines-ont-besoin-d-oxygene` | 2 | L’oxygène essentiel aux racines | Une racine respire sous terre | — | medium | comparaison lisible · niveau de détail équilibré |
| `mycorhizes` | 5 | Mycorhizes — le réseau souterrain des plantes | — | — | high | comparaison lisible · niveau de détail équilibré |
| `rhizosphere` | 8 | La vie secrète de la rhizosphère(1) | — | La Rhizosphère en pleine activité ; La vie secrète de la rhizosphère | reviewed | niveau de détail équilibré · réserve : variante de titre non nettoyée |
| `terreau-coco-hydro` | 12 | Les racines ont besoin d’air | — | Les racines veulent trois choses ; Les racines — eau, minéraux et air | reviewed | niveau de détail équilibré · relations ou diagnostic explicites |

### 05-contenants-et-rempotage

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `bac-auto-irrigant-sip-earthbox` | 4 | Guide illustré du pot à réserve d’eau | — | Infographie du pot à réserve d’eau ; Le pot à réservoir — l’eau remonte aux racines | reviewed | meilleur équilibre relatif du groupe |
| `choisir-son-pot` | 3 | Guide illustré pour cultiver des piments en pot | Quel pot choisir pour ses plantes — | Quel pot choisir pour tes plantes — | reviewed | relations ou diagnostic explicites |
| `culture-pot` | 2 | Cultiver un piment en pot au soleil | Culture en pot — équilibre eau-air | — | medium | meilleur équilibre relatif du groupe |
| `espace-plants` | 3 | Infographie jardinage — donne-leur de la place | De la graine à l’emplacement final ; Combien de place pour les poivrons — | — | medium | comparaison lisible |
| `forme-contenant` | 3 | La hauteur du pot change tout | Le pot change l’arrosage des piments | Le pot change tout — équilibre eau-air | reviewed | comparaison lisible · niveau de détail équilibré |
| `rempotage` | 6 | Quand rempoter — Guide des racines saines | Infographie — Faut-il rempoter — | Bien rempoter — guide pratique ; Quand changer de pot — | reviewed | comparaison lisible |
| `taille-pot` | 4 | Le bon pot pour chaque plante | Choisir le bon pot pour les racines ; Choisir le pot adapté aux racines | — | medium | comparaison lisible · niveau de détail équilibré |
| `terre-cuite-plastique-bois-quel-contenant` | 2 | Pots et substrats — racines saines | — | — | medium | geste ou procédure explicite · réserve : couverture peu informative |

### 06-lumiere

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `besoins-lumiere` | 2 | La lumière, clé des piments mûrs | La lumière idéale pour vos piments | — | medium | relations ou diagnostic explicites |
| `distance-entre-lampe-et-plante` | 3 | La bonne distance pour vos plantes | À Quelle Distance — Le Guide PPFD | — | medium | comparaison lisible · niveau de détail équilibré |
| `dli` | 7 | Même DLI, lumière différente | Le Soleil et les Saisons des Plantes | La lumière change avec les saisons | reviewed | angle bien détaillé · niveau de détail équilibré |
| `etiolation` | 3 | Infographie sur la lumière des plantes | Pas assez de lumière — les signes chez la plante | — | medium | niveau de détail équilibré |
| `lampes-horticoles` | 10 | Guide PPFD — choisir sa lampe LED | Guide pratique pour choisir sa lampe de culture ; Bien éclairer les piments | — | medium | niveau de détail équilibré · structure visuelle exploitable |
| `lire-une-carte-ppfd` | 6 | Mesurer la lumière pour les poivrons | — | — | medium | comparaison lisible · niveau de détail équilibré · structure visuelle exploitable |
| `lumiere-croissance` | 2 | La lumière, moteur des plantes | — | — | high | niveau de détail équilibré · réserve : couverture peu informative |
| `lumiere-derriere-une-vitre` | 2 | 20 cm ou 1 mètre ? | Une fenêtre n’est pas le dehors | — | medium | angle bien détaillé · comparaison lisible · niveau de détail équilibré |
| `lumiere-fenetre` | 3 | La lumière près de la vitre | La lumière, clé d’un bon emplacement | La bonne fenêtre pour les piments | reviewed | comparaison lisible · niveau de détail équilibré |
| `lumiere-par-stade` | 2 | Infographie de lumière pour piments | — | — | medium | niveau de détail équilibré |
| `mesures-lumiere` | 6 | Guide PPFD — mesurer la lumière des plantes | Guide avancé des mesures lumineuses pour piments ; Guide PPFD pour piments ; Comprendre PPF, PPE et watts pour les piments | — | medium | niveau de détail équilibré · relations ou diagnostic explicites · synthèse couvrante |
| `photoperiode` | 4 | La nuit compte aussi — cycle du piment | Guide visuel de la photopériode des plantes | Photopériode idéale pour les piments ; Le rythme lumineux des piments | reviewed | comparaison lisible · progression structurée |
| `ppf-et-efficacite-d-une-lampe-mol-j` | 2 | Watts et PPFD — la lumière des feuilles | — | Watts ≠ lumière — comprendre le PPFD | reviewed | relations ou diagnostic explicites |
| `ppfd` | 2 | PPFD — La pluie de photons | — | Comprendre le PPFD et la lumière des plantes | reviewed | meilleur équilibre relatif du groupe |
| `reglage-lampe` | 3 | Guide des hauteurs pour lampes horticoles | Régler sa lampe pour les piments ; Distance ou variateur — maîtriser le PPFD | — | medium | comparaison lisible · niveau de détail équilibré |
| `spectre-lumiere` | 2 | Le spectre lumineux au service des plantes | — | Le spectre idéal pour les piments | reviewed | niveau de détail équilibré · synthèse couvrante |
| `survivre-ou-produire-ce-que-la-lumiere-permet` | 3 | Lumière et piments — cultiver pour récolter | — | Lumière idéale du piment cultivé | reviewed | comparaison lisible · relations ou diagnostic explicites · synthèse couvrante |

### 07-temperature-humidite-et-climat

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `fin-saison` | 4 | La course contre l’automne des piments | Prolonger la saison des poivrons cet automne | Prolonger la saison des piments | reviewed | relations ou diagnostic explicites |
| `froid-et-gel` | 3 | Froid ou gel — comprendre la différence | Piments face au froid et au gel | — | medium | comparaison lisible · relations ou diagnostic explicites |
| `hivernage` | 6 | Guide d’hivernage des piments en trois choix | Bien hiverner son piment — guide pratique ; Guide d’hivernage des piments — frais, pas gelé ! ; Le repos d’hiver des piments | Pimentier dormant ou mort — ; Guide d’hivernage des piments | reviewed | niveau de détail équilibré |
| `hivernage-piment` | 7 | Hiverner un poivron en intérieur | Hiverner un piment pour récolter plus tôt | Hiverner un piment, récolter plus longtemps(1) ; Hiverner un piment, une année de plus ! | reviewed | niveau de détail équilibré |
| `hivernage-rocoto` | 3 | Guide d’hivernage du rocoto tamakker | — | Guide illustré pour hiverner un rocoto ; Guide d’hivernage du rocoto en pot | reviewed | synthèse couvrante |
| `reprise-printemps` | 2 | Infographie printanière — faire grandir la plante | Réveiller son piment au printemps | — | medium | meilleur équilibre relatif du groupe |
| `saison-courte` | 5 | Guide du piment au centre de la France | Du semis au piment mûr(1) ; Guide des piments à saison courte ; Cultiver les poivrons en saison courte(1) | — | medium | meilleur équilibre relatif du groupe |
| `temperature-culture` | 6 | Infographie des températures du piment | — | Infographie des températures du piment(1) | reviewed | niveau de détail équilibré |
| `vpd` | 12 | Infographie VPD — la soif de l’air | Infographie sur la transpiration et le VPD ; Transpiration et demande de l’air ; Guide illustré pour calculer le VPD des piments ; Équilibre d’humidité pour les plantes | — | medium | niveau de détail équilibré · relations ou diagnostic explicites |

### 08-eau-et-arrosage

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `arrosage-capillarite` | 2 | Arrosage par mèche — l’eau aux racines | Arrosage par capillarité — guide pratique | — | medium | meilleur équilibre relatif du groupe |
| `arrosage-grand-pot` | 2 | Plusieurs points d’eau, racines mieux arrosées | — | Arroser un gros pot en profondeur | reviewed | synthèse couvrante |
| `arrosage-par-dessus-ou-dessous` | 2 | Arrosage des piments — deux méthodes, bons réflexes | — | — | medium | comparaison lisible |
| `arrosage-profond` | 4 | Arroser en profondeur — guide pratique | — | Arrosage profond — les racines d’abord | reviewed | comparaison lisible |
| `arrosage-sous-led` | 2 | Arroser les piments sous LED | — | Arroser les piments sous LED(1) | reviewed | relations ou diagnostic explicites |
| `arrosage-uniforme` | 2 | Arrosez uniformément, cultivez mieux | Arroser doucement, partout, en profondeur | — | medium | synthèse couvrante |
| `automatisation-arrosage` | 4 | Automatiser l’arrosage, sans négliger la plante | Automatiser l’arrosage, cultiver mieux ; Arrosage automatique — le bon équilibre ; Aspersion automatique — arrosage uniforme | — | medium | comparaison lisible |
| `autopot` | 2 | Infographie AutoPot — l’eau par le bas | — | — | high | geste ou procédure explicite · structure visuelle exploitable |
| `autopot-et-sub-irrigation` | 2 | Subirrigation à niveau contrôlé | — | — | medium | progression structurée |
| `bac-a-reserve` | 2 | Bac à réserve — l’eau remonte | — | — | high | meilleur équilibre relatif du groupe |
| `calcul-duree-arrosage` | 2 | Calculer la durée d’arrosage efficacement | — | — | medium | relations ou diagnostic explicites |
| `comment-la-plante-utilise-l-eau` | 4 | Toute l’eau n’est pas disponible | Le voyage de l’eau dans le pot | Où va l’eau — Guide d’arrosage | reviewed | niveau de détail équilibré |
| `decision-arrosage` | 6 | Le poids du pot — bien arroser | Infographie jardinage — vérifier avant d’arroser ; La pluie et l’arrosage des plantes ; Arrose selon le pot, pas le calendrier ; Avant d’arroser — regarde, soulève, touche | — | medium | comparaison lisible · niveau de détail équilibré |
| `drainage-pot` | 7 | Infographie sur le drainage des plantes | Le drainage ne dit pas tout | Le drainage des plantes expliqué visuellement | reviewed | comparaison lisible · niveau de détail équilibré |
| `eau-douce-eau-dure` | 4 | L’eau, bien plus que H₂O | Qualité de l’eau au jardin | — | medium | niveau de détail équilibré |
| `eau-osmosee-et-filtree` | 2 | Mélanger les eaux pour des piments équilibrés | — | — | medium | comparaison lisible · niveau de détail équilibré · synthèse couvrante |
| `equilibre-air-eau-racines` | 4 | Infographie de l’arrosage équilibré des plantes | Trop d’eau, racines étouffées(1) | Trop d’eau, moins d’air — racines en difficulté ; Trop d’eau, racines étouffées | reviewed | comparaison lisible |
| `goutte-a-goutte` | 10 | Infographie du goutte-à-goutte alignée | Le goutte-à-goutte gravitaire expliquée ; Infographie des goutteurs d’irrigation ; Infographie — réservoir et goutte-à-goutte ; Arrosage goutte à goutte — racines bien hydratées | — | medium | geste ou procédure explicite · structure visuelle exploitable |
| `irrigation-capillaire` | 6 | Le cycle naturel du Blumat | L’irrigation par mèches expliquée ; Infographie des mèches capillaires | — | medium | niveau de détail équilibré · progression structurée |
| `irrigation-poreuse` | 3 | Irrigation poreuse à pression négative | Capsules poreuses interconnectées ; Cône céramique sur bouteille | — | medium | meilleur équilibre relatif du groupe |
| `irrigation-technique` | 2 | Comprendre pression et débit d’irrigation | De la cuve aux racines | — | medium | relations ou diagnostic explicites |
| `mesure-humidite` | 4 | Infographie sur la soif du sol | Mesurer l’humidité du substrat ; Infographie — Vérifier l’humidité du terreau | — | medium | niveau de détail équilibré |
| `methodes-irrigation` | 2 | Irrigation — les chemins de l’eau | — | — | high | comparaison lisible · réserve : couverture peu informative |
| `mouiller-toute-la-motte` | 2 | Arrosez toute la motte ! | — | Arroser toute la motte, simplement | reviewed | comparaison lisible |
| `olla` | 3 | Infographie pédagogique — l’olla au jardin | — | — | medium | niveau de détail équilibré |
| `qualite-eau` | 3 | Choisir l’eau d’arrosage des piments | Comprendre la dureté de l’eau pour les plantes | Eau douce ou eau dure — guide pratique | reviewed | comparaison lisible |
| `quand-arroser` | 8 | Pilotage connecté de l’arrosage intelligent | Quand arroser — Le pot décide | Pilotage météorologique de l’arrosage ; Quand arroser les plantes — Guide pratique ; Quand arroser — Regardez le sol | reviewed | meilleur équilibre relatif du groupe |
| `rehumidification-progressive` | 2 | Arrosage progressif d’un terreau trop sec | Trop sec — réhydrater progressivement la motte | — | medium | synthèse couvrante |
| `reserve-d-eau-meches-et-ollas` | 4 | Membrane microporeuse enterrée — guide pratique | Réseau d’Ollas — Irrigation Intelligente | — | medium | comparaison lisible · niveau de détail équilibré |
| `strategie-arrosage` | 2 | Infographie — une humidité régulière | Infographie — fréquence ou quantité d’arrosage — | — | medium | comparaison lisible |
| `substrat-trop-humide` | 2 | Trop humide — comprendre et agir | — | — | high | niveau de détail équilibré |
| `trop-plein-reservoir` | 5 | Infographie du trop-plein pour jardinières auto-arrosantes | — | — | medium | niveau de détail équilibré |

### 09-ph-et-ec

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `accumulation-de-sels` | 9 | Accumulation de sels | L’eau part, les sels restent ; Trop d’engrais, trop de sels(1) ; Trop de sel, racines assoiffées | Les sels s’accumulent dans le pot ; Trop d’engrais — lire les signes ; Trop d’engrais, trop de sels | reviewed | comparaison lisible · niveau de détail équilibré · relations ou diagnostic explicites |
| `alcalinite-eau` | 9 | Mesurer l’alcalinité pour des plantes en santé | Guide de l’alcalinité pour piments | — | medium | comparaison lisible · niveau de détail équilibré |
| `analyse-eau-de-drainage` | 2 | Analyser le drainage hydro — coco | Analyser l’eau de drainage des plantes | — | medium | comparaison lisible · synthèse couvrante |
| `comprendre-l-ec` | 22 | Infographie sur la conductivité de l’eau | Infographie L’EC et nutrition des plantes ; Comprendre l’EC du sol ; Guide de l’EC pour piments ; Comprendre le pH et l’EC des plantes ; Comprendre l’EC pour cultiver les poivrons ; Comprendre l’EC de l’eau ; Comprendre l’EC et les sels dissous | Comprendre l’EC pour des piments nourris ; pH & EC — Deux mesures, deux questions ; pH et EC — deux mesures essentielles | reviewed | comparaison lisible · niveau de détail équilibré |
| `comprendre-le-ph` | 7 | Guide visuel du pH pour plantes | Comprendre le pH du sol et des plantes ; Comprendre le pH des piments ; Infographie — Comprendre le pH des plantes ; Comprendre le pH et les nutriments | Quel pH pour le piment — | reviewed | comparaison lisible |
| `derive-ec` | 2 | Comprendre la dérive de l’EC en hydroponie | Quand rincer son substrat — | — | medium | meilleur équilibre relatif du groupe |
| `durete-eau` | 5 | Infographie — comprendre la dureté de l’eau | — | Mesurer la dureté de l’eau pour les plantes | reviewed | comparaison lisible · niveau de détail équilibré |
| `ec-fertilisation` | 2 | EC et engrais — comprendre la différence | Eau et engrais — tout change | — | medium | niveau de détail équilibré · relations ou diagnostic explicites |
| `mesure-ph-eau` | 6 | Mesurer le pH de l’eau d’arrosage | Guide pratique pour mesurer le pH en hydroponie | Guide pratique du pH d’arrosage ; Guide pratique pour mesurer le pH ; Guide pH pour piments hydroponiques | reviewed | niveau de détail équilibré |
| `mesure-ph-sol` | 3 | Guide visuel — mesurer le pH du sol | Guide visuel pour mesurer le pH du substrat | Mesurer le pH du sol — méthode fiable | reviewed | geste ou procédure explicite · niveau de détail équilibré |
| `mesurer-alcalinite` | 3 | Guide illustré — comprendre l’alcalinité de l’eau | — | — | high | comparaison lisible · relations ou diagnostic explicites |
| `mesurer-ec-eau` | 3 | Mesure d’abord, dose ensuite | — | — | high | angle bien détaillé · niveau de détail équilibré |
| `mesurer-ec-sol` | 2 | Mesurer l’EC du sol — méthode en quatre étapes | — | Guide pratique pour mesurer l’EC du sol | reviewed | niveau de détail équilibré · progression structurée |
| `mesurer-l-ec` | 3 | Lire une analyse d’eau pour des plantes | — | — | high | geste ou procédure explicite · niveau de détail équilibré · relations ou diagnostic explicites |
| `ph-disponibilite` | 11 | Guide pH du Piment — Nutriments Disponibles | — | — | medium | comparaison lisible · niveau de détail équilibré · relations ou diagnostic explicites |
| `pourquoi-le-ph-est-important` | 2 | Le sol amortit les variations de pH | — | — | high | comparaison lisible · niveau de détail équilibré |

### 10-nutrition

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `calcium-magnesium-soufre` | 2 | Au-delà du NPK — nutriments essentiels | — | — | medium | relations ou diagnostic explicites |
| `calmag` | 4 | Adapter son engrais à son eau | Nutrition du piment — Ca — Mg équilibrés ; Guide Cal-Mag pour plantes équilibrées | Nutrition du piment — Ca — Mg explicado | reviewed | meilleur équilibre relatif du groupe |
| `choisir-engrais` | 7 | Engrais tomate pour piments heureux | Guide pratique pour choisir son engrais à piments ; Choisir le bon engrais pour piments ; Guide des engrais pour piments | Choisir son engrais — guide du piment ; Guide pratique pour choisir son engrais | reviewed | niveau de détail équilibré |
| `comment-la-plante-absorbe-les-nutriments` | 3 | Le voyage du potassium dans la plante | Nutriments disponibles pour les piments | Présent ≠ Disponible — nutrition végétale | reviewed | relations ou diagnostic explicites · synthèse couvrante |
| `comprendre-les-engrais` | 8 | La plante fabrique ses sucres | Infographie sur la fertigation des poivrons ; Nourrir la plante — guide NPK | Infographie pédagogique sur les engrais et nutriments ; Infographie pédagogique sur la fertigation | reviewed | niveau de détail équilibré · relations ou diagnostic explicites |
| `comprendre-npk` | 4 | Nutrition du piment — ratio et dose | Nutrition du piment — le rôle des NPK | NPK et dose — comprendre la concentration | reviewed | comparaison lisible · niveau de détail équilibré |
| `croissance-besoins` | 2 | Croissance des plantes — les besoins augmentent | — | — | medium | relations ou diagnostic explicites |
| `dosage-engrais` | 4 | Guide pratique pour doser l’engrais | Doser l’engrais, cultiver mieux ; Infographie — fertiliser sans surdoser | Infographie jardinage — la bonne dose | reviewed | niveau de détail équilibré |
| `engrais-amendement` | 2 | Engrais ou amendement — | — | — | medium | comparaison lisible · relations ou diagnostic explicites · réserve : titre incomplet |
| `exces-d-engrais` | 2 | Plus d’engrais, pas plus de fruits | — | Nutrition équilibrée du piment | reviewed | comparaison lisible · niveau de détail équilibré |
| `formes-azote` | 3 | Guide naturel de l’azote du piment | — | — | medium | niveau de détail équilibré · progression structurée · relations ou diagnostic explicites |
| `formes-engrais` | 2 | Guide des engrais pour piments(2) | Guide des engrais — liquide, poudre ou granulés — | — | medium | comparaison lisible · réserve : variante de titre non nettoyée |
| `interactions-nutriments` | 5 | Le triangle de l’équilibre minéral | — | — | medium | niveau de détail équilibré |
| `lecture-engrais` | 8 | Guide visuel pour comprendre les engrais NPK | Comprendre une étiquette d’engrais ; Comprendre les ratios N-P-K | Guide pratique pour lire une étiquette d’engrais ; Guide NPK pour fertiliser les piments ; Infographie NPK — lire les engrais facilement | reviewed | comparaison lisible · relations ou diagnostic explicites |
| `macro-micronutriments` | 4 | Macronutriments et micronutriments essentiels | Infographie des nutriments essentiels des plantes | Nutrition des piments — macro et micronutriments ; image-gen-2(20261002-205858) | reviewed | relations ou diagnostic explicites |
| `macroelements` | 2 | Les minéraux essentiels des plantes | — | image-gen-1(20261002-205854) | reviewed | niveau de détail équilibré · relations ou diagnostic explicites |
| `nitrate-ammonium` | 3 | Infographie du nitrate d’ammonium pour piments | — | Guide du nitrate d’ammonium pour piments ; Guide visuel du nitrate d’ammonium | reviewed | meilleur équilibre relatif du groupe |
| `npk-par-stade` | 2 | Guide nutrition du piment, stade par stade | — | Guide NPK du piment, étape par étape | reviewed | niveau de détail équilibré |
| `nutriments-dissous` | 2 | Les nutriments dissous nourrissent les racines | — | — | high | niveau de détail équilibré · relations ou diagnostic explicites |
| `nutriments-majeurs` | 5 | Guide NPK pour cultiver les piments | — | — | medium | niveau de détail équilibré · relations ou diagnostic explicites |
| `nutrition-floraison` | 4 | Floraison du piment — équilibre nutritif | — | — | high | comparaison lisible · niveau de détail équilibré |
| `nutrition-fructification` | 5 | Guide du piment — fruits et nutrition | Guide de fructification du piment(1) | — | medium | niveau de détail équilibré |
| `nutrition-par-stade` | 10 | Infographie sur la nutrition du jeune plant de piment | Les besoins des piments évoluent ; Infographie sur la nutrition du piment | Les besoins de la plante évoluent ; Infographie nutritionnelle du piment ; Infographie du cycle nutritif du piment | reviewed | comparaison lisible · niveau de détail équilibré |
| `oligoelements` | 3 | Microéléments — petits mais essentiels ! | Guide visuel des oligoéléments végétaux | — | medium | niveau de détail équilibré · synthèse couvrante |
| `photosynthese` | 3 | Infographie sur le magnésium et les piments | — | Magnésium au cœur de la chlorophylle | reviewed | relations ou diagnostic explicites · synthèse couvrante |
| `rincage-substrat` | 3 | Le rinçage selon le système de culture | Infographie — après un rinçage, que faire — | — | medium | comparaison lisible · niveau de détail équilibré |
| `role-calcium` | 4 | Infographie sur le calcium et le piment | — | Le calcium, bâtisseur des jeunes tissus ; Le calcium, bâtisseur des piments sains | reviewed | niveau de détail équilibré |
| `role-phosphore` | 4 | Le phosphore — l’énergie de la croissance | — | Infographie pédagogique sur le phosphore végétal | reviewed | relations ou diagnostic explicites |
| `role-potassium` | 4 | Infographie sur le potassium végétal | — | — | medium | niveau de détail équilibré |
| `role-soufre` | 2 | Le soufre, allié des plantes et des protéines | — | — | high | niveau de détail équilibré · relations ou diagnostic explicites |
| `roles-nutriments` | 3 | L’azote au service de la croissance végétale | — | — | medium | niveau de détail équilibré · relations ou diagnostic explicites |
| `strategie-fertilisation` | 4 | Guide des engrais pour piments中文日韩 | Engrais complet ou ciblé — (1) ; Base d’abord, récolte de piments ! | Engrais complet ou ciblé — | reviewed | comparaison lisible · niveau de détail équilibré |
| `types-fertilisation` | 5 | Infographie sur l’engrais minéral soluble | — | — | medium | niveau de détail équilibré |
| `uree` | 2 | Urée | — | — | high | niveau de détail équilibré |

### 11-terreau

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `ameliorer-un-terreau` | 9 | Terre du jardin en pot — le bon mélange | Un bon substrat — eau et air | Équilibre entre eau et air végétal | reviewed | niveau de détail équilibré |
| `choisir-son-terreau` | 5 | Un substrat aux quatre fonctions | Terre ≠ Terreau — comprendre la structure ; Terre, terreau et coco — comprendre les substrats ; Quel terreau acheter — | — | medium | meilleur équilibre relatif du groupe |
| `composition-substrat` | 8 | Les briques du substrat pour piments | Comprendre le substrat — l’équilibre parfait ; Chaque matériau a un rôle ; Choisir la base du substrat au jardin ; Guide des ingrédients du substrat végétal ; Dans le terreau — mélange gagnant ; Guide des amendements pour substrat | — | medium | niveau de détail équilibré · relations ou diagnostic explicites |
| `faire-son-melange` | 4 | Vermiculite — la réserve d’eau du sol | Écorces idéales pour un substrat aéré ; Un substrat pour chaque âge | — | medium | meilleur équilibre relatif du groupe |
| `perlite` | 2 | Infographie perlite — légère et aérée | — | — | medium | niveau de détail équilibré |
| `porosite-substrat` | 12 | Infographie sur la granulométrie des substrats | Le bon substrat — eau et air aux racines ; Infographie — aérer le terreau naturellement ; Infographie — substrat aéré pour racines saines ; image-gen-1(20261006-223006) ; Le bon terreau — léger et aéré ; Infographie — alléger un terreau compact | Le bon substrat — eau, air, racines | reviewed | comparaison lisible · niveau de détail équilibré |
| `reserve-terreau` | 3 | Comprendre la réserve du terreau | — | Le terreau, réserve pour les racines ; Le terreau, une réserve variable | reviewed | comparaison lisible |
| `reutiliser-le-terreau` | 2 | Le substrat vieillît — comprendre son évolution | — | — | medium | niveau de détail équilibré |

### 12-coco

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `arrosage-coco` | 2 | Guide du coco — arrosage et nutrition | — | Guide du Coco — Humide et Aéré | reviewed | meilleur équilibre relatif du groupe |
| `coco-nutrition` | 2 | Le coco, allié des piments sains | — | — | medium | niveau de détail équilibré |
| `coco-perlite` | 5 | Guide coco-perlite pour piments | Coco ou coco-perlite — le guide visuel | — | medium | niveau de détail équilibré |
| `culture-coco` | 2 | Cultiver en coco — la méthode hydroponique | — | Cultiver en coco — le repas des racines | reviewed | meilleur équilibre relatif du groupe |
| `substrat-coco` | 3 | Infographie coco — matière, eau et air | Guide pratique du coco horticole | — | medium | niveau de détail équilibré |

### 13-living-soil-et-no-till

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `arrosage-sol-vivant` | 2 | Guide pratique — 5–10 % d’eau pour un sol vivant | Guide d’arrosage pour un sol vivant(1) | — | medium | niveau de détail équilibré · relations ou diagnostic explicites |
| `biochar` | 6 | Biochar — des pores pleins de vie | Biochar — un sol vivant durable | Infographie Biochar pour un Sol Vivant ; Biochar — un sol plus vivant ; Guide du biochar pour un sol vivant | reviewed | comparaison lisible |
| `choisir-son-paillage` | 11 | JAMAIS À NU — Un sol vivant couvert | Un abri pour la vie du sol | Infographie Le paillage, toit du sol | reviewed | comparaison lisible · niveau de détail équilibré · relations ou diagnostic explicites |
| `composer-sol-vivant` | 8 | Infographie Super Soil au jardin | Les 3 briques du sol vivant ; Construire un sol vivant équilibré | La recette du sol vivant | reviewed | geste ou procédure explicite · niveau de détail équilibré |
| `compost` | 3 | Le compost nourrit les piments | — | — | medium | comparaison lisible · niveau de détail équilibré |
| `compost-mur` | 3 | Compost mûr — prêt pour le sol | Compost mûr, sol vivant | — | medium | meilleur équilibre relatif du groupe |
| `dolomie` | 3 | Guide illustré de la dolomie au jardin | — | — | medium | comparaison lisible |
| `faune-sol` | 3 | Les recycleurs invisibles du sol vivant | — | — | medium | niveau de détail équilibré · progression structurée |
| `fumier-composte` | 2 | Fumier composté pour piments en pleine santé | — | — | high | comparaison lisible · niveau de détail équilibré |
| `lombricompost` | 2 | Guide du lombricompost pour piments | — | — | medium | comparaison lisible |
| `lombricompostage` | 7 | Guide pratique du lombricompostage | Bien démarrer le lombricompostage ; Guide du lombricompostage idéal ; Guide visuel du lombricompostage ; Guide illustré du lombricompostage | Du déchet à la terre — le lombricompostage | reviewed | niveau de détail équilibré |
| `mycorhizes` | 4 | Ce qui freine les mycorhizes | Guide pour choisir un inoculant végétal ; Guide illustré pour mycorhizer un piment ; Favoriser les mycorhizes du piment | — | medium | meilleur équilibre relatif du groupe |
| `no-till` | 10 | No-till — le sol vivant continue | Sol vivant, piments heureux(1) ; Un bac no-till, couche par couche | No-till — un sol vivant, des piments toute l’année | reviewed | niveau de détail équilibré · progression structurée |
| `nourrir-le-sol-plutot-que-la-plante` | 4 | Nourrir le sol — le cycle vivant | — | Nourrir le sol vivant(1) ; Infographie du sol vivant sous paillage | reviewed | progression structurée |
| `qu-est-ce-que-le-living-soil` | 8 | Infographie pédagogique sur le sol vivant | Un sol vivant au travail ; Un sol vivant — l’écosystème sous nos pieds | — | medium | niveau de détail équilibré · progression structurée · relations ou diagnostic explicites |
| `rapport-carbone-azote` | 3 | Infographie sur le rapport C — N du sol | Nourris le sol, fais vivre la terre | — | medium | comparaison lisible · niveau de détail équilibré |
| `reconnaitre-un-sol-en-bonne-sante` | 6 | Le sol vivant — matière, eau et air | — | Infographie du sol vivant en no-till | reviewed | niveau de détail équilibré |
| `types-fertilisation` | 3 | Infographie sur les engrais organiques | — | — | high | niveau de détail équilibré · relations ou diagnostic explicites |
| `vermicompost` | 10 | Lombricompost — le travail des vers | Le carton, allié du lombricompostage | Lombricompostage — les vers ont besoin d’air | reviewed | niveau de détail équilibré |
| `vie-biologique-du-sol` | 7 | La boucle du vivant au jardin | Minéraliser — nourrir les racines ; Un petit monde sous nos pieds | Les microbes transforment le sol vivant | reviewed | relations ou diagnostic explicites |

### 14-hydroponie

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `aeroponie` | 9 | Infographie pédagogique sur l’aéroponie | Infographie sur l’aéroponie basse pression ; Infographie sur l’aéroponie haute pression ; Infographie — trois types d’aéroponie | — | medium | niveau de détail équilibré · progression structurée |
| `aquaponie` | 3 | Le cycle de l’eau en aquaponie | Infographie pédagogique sur l’aquaponie | — | medium | niveau de détail équilibré · progression structurée |
| `aquaponie-cultiver-avec-des-poissons` | 8 | Les nitrites en aquaponie — comprendre et agir | Nitrification — le cycle de l’azote ; Les nitrates au cœur de l’aquaponie ; Le biofiltre, maison des bactéries્રીય ; AQUAPONIE — Tout est connecté ! | Les déchets des poissons — le cycle aquaponique | reviewed | niveau de détail équilibré · progression structurée |
| `bioponie` | 5 | La chaîne du vivant en hydroponie | Bioponie — un écosystème vivant ; Infographie éducative sur la bioponie ; Bioponie — le lien vivant des racines | — | medium | niveau de détail équilibré · relations ou diagnostic explicites |
| `circuit-ouvert-ferme` | 2 | Circuit ouvert ou fermé — le parcours de l’eau | Circuit ouvert ou recirculant — où va l’eau — | — | medium | comparaison lisible |
| `circuit-recirculant` | 3 | Le circuit goutte-à-goutte recirculant | Le circuit hydroponique en boucle | Le goutte-à-goutte recirculant expliqué | reviewed | meilleur équilibre relatif du groupe |
| `completer-un-reservoir` | 2 | Surveiller le niveau d’eau et l’EC | — | Surveiller son réservoir hydroponique | reviewed | réserve : description visuelle courte |
| `dft-et-radeau-flottant` | 2 | Infographie hydroponique — le système DFT | — | Infographie hydroponique — flux nutritif profond | reviewed | comparaison lisible |
| `dwc` | 7 | Infographie DWC — Racines dans l’eau oxygénée(2) | — | — | medium | niveau de détail équilibré · réserve : variante de titre non nettoyée |
| `dwc-reservoir` | 2 | DWC — stabilité et contrôle du réservoir | DWC — L’oxygène au cœur des racines | — | medium | comparaison lisible |
| `ebb-flow` | 5 | Infographie hydroponique — le cycle des marées | — | Infographie hydroponique — cycle ebb & flow ; Infographie de marée hydroponique ; Guide visuel de l’hydroponie Ebb & Flow | reviewed | progression structurée |
| `hydroponie-substrat` | 2 | Guide visuel de l’hydroponie sur coco | Hydroponie sur sable — guide illustré | — | medium | meilleur équilibre relatif du groupe |
| `kratky` | 7 | Kratky — le bon volume pour piments | — | — | medium | comparaison lisible · niveau de détail équilibré · relations ou diagnostic explicites |
| `laine-roche` | 2 | Infographie sur la laine de roche végétale | — | — | medium | niveau de détail équilibré |
| `nft` | 5 | Infographie NFT — la fine lame d’eau | — | NFT — Le film nutritif en hydroponie ; Infographie NFT — le film nutritif | reviewed | niveau de détail équilibré |
| `principes-hydroponie` | 3 | Hydroponie — accès direct aux racines | Hydroponie — les racines au cœur de l’eau | — | medium | comparaison lisible · niveau de détail équilibré |
| `rdwc` | 2 | Hydroponie RDWC — une eau en circulation | — | Guide visuel de l’hydroponie RDWC | reviewed | synthèse couvrante |
| `solution-nutritive` | 2 | Hydroponie — tout passe par la solution | Infographie des nutriments du piment hydroponique | — | medium | niveau de détail équilibré |

### 15-pleine-terre-et-sol

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `amendements-du-sol` | 2 | Analyser avant d’amender — guide du sol | Amendements — améliorer le sol en profondeur | — | medium | comparaison lisible |
| `connaitre-son-sol-le-test-du-trou-d-eau` | 2 | Un bon sol respire | Tester l’infiltration du sol | — | medium | meilleur équilibre relatif du groupe |
| `correction-ph-sol` | 2 | Corriger un sol alcalin avec méthode | Corriger l’acidité du sol progressivement | — | medium | relations ou diagnostic explicites |
| `cultiver-en-pleine-terre` | 4 | Un Grand Bac, Plus Tranquille | Guide du piment en pleine terre ; Poivrons en pleine terre, soleil et paillage | Pleine terre, racines libres au jardin | reviewed | niveau de détail équilibré |
| `preparer-le-sol` | 3 | Le sol compacté — moins de passages | — | — | high | niveau de détail équilibré |
| `texture-sol` | 2 | Infographie de la texture des sols | — | — | high | comparaison lisible · niveau de détail équilibré · relations ou diagnostic explicites |

### 16-environnements

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `abri-microclimat` | 2 | Infographie jardin — le rôle d’un abri | — | Infographie jardinage — commencer plus tôt | reviewed | comparaison lisible · niveau de détail équilibré |
| `brassage-air` | 2 | Faire bouger l’air autour des plantes | Guide du vent doux pour plants solides | — | medium | relations ou diagnostic explicites |
| `choisir-environnement` | 5 | Choisir le lieu, réussir ses piments | Choisir le bon environnement pour son piment ; Choisir son setup pour piments ; image-gen-5(20261004-212748) | — | medium | comparaison lisible · relations ou diagnostic explicites |
| `cultiver-sous-led` | 2 | Culture sous LED et sol vivant | Guide de culture intérieure sous LED | — | medium | meilleur équilibre relatif du groupe |
| `culture-fenetre` | 4 | Guide des quatre étapes du piment à la fenêtre | Derrière une fenêtre — piments florissants | — | medium | comparaison lisible · progression structurée |
| `culture-sous-tunnel` | 3 | Guide de culture des piments sous tunnel | — | Guide pratique — culture des piments sous tunnel ; Sous tunnel, des piments protégés | reviewed | meilleur équilibre relatif du groupe |
| `espacement-plants` | 2 | Donnez de l’espace à vos plants | — | Donne-leur de la place ! | reviewed | structure visuelle exploitable |

### 17-taille-et-conduite

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `cultiver-un-piment-plusieurs-annees` | 5 | La longévité du piment en images | — | — | medium | niveau de détail équilibré · synthèse couvrante |
| `taille-d-hivernage` | 2 | Tailler les poivriers selon l’hivernage | — | Tailler les piments pour l’hiver | reviewed | meilleur équilibre relatif du groupe |
| `tuteurage` | 3 | Tuteurer les poivrons avant la casse | Infographie — tuteurer les poivrons | — | medium | geste ou procédure explicite · niveau de détail équilibré |

### 18-fleurs-et-pollinisation

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `anatomie-fleur-piment` | 3 | La fleur du piment expliquée | — | — | medium | niveau de détail équilibré |
| `fleur-fecondee-ou-fleur-perdue` | 6 | Pourquoi une fleur de piment tombe — | — | Quand la fleur tombe, sans fruit ; Pourquoi les fleurs de piment tombent-elles — ; Pourquoi les fleurs de piment tombent — | reviewed | comparaison lisible · réserve : titre incomplet |
| `pollinisation-nouaison` | 2 | Guide visuel de la pollinisation du piment | — | Infographie de la pollinisation du piment | reviewed | meilleur équilibre relatif du groupe |

### 19-fructification-et-maturation

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `changement-de-couleur` | 7 | Infographie colorée des piments mûrs | Toutes les couleurs du piment ; Toutes les couleurs du piment(1) ; Du vert au rouge — maturité du piment ; Comprendre la maturité des poivrons ; Capsicum frutescens — une plante multicolore | — | medium | niveau de détail équilibré |
| `croissance-du-fruit` | 2 | Infographie du piment en croissance | — | Comment un fruit grandit — du bourgeon au piment | reviewed | comparaison lisible · relations ou diagnostic explicites |
| `de-la-fleur-au-fruit` | 12 | De la fleur au fruit — le cycle du piment | Illustration du cycle du piment en 4 étapes | De la fleur au piment mûr | reviewed | niveau de détail équilibré · progression structurée |
| `maturation` | 5 | Infographie — la maturité des piments | Récolter plus tôt les piments ; Infographie du mûrissement des piments | — | medium | niveau de détail équilibré |

### 20-recolte-et-conservation

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `moment-recolte` | 3 | Guide de récolte des piments | Guide illustré — récolter les piments mûrs | Récolter les piments au bon moment | reviewed | comparaison lisible |
| `que-faire-de-ma-recolte-vue-d-ensemble` | 3 | Conserver les piments du jardin | — | — | medium | meilleur équilibre relatif du groupe |
| `secher-des-piments` | 7 | Du piment frais au piment sec | Guide illustré pour sécher les piments ; Sécher et conserver les piments (1) | Sécher et conserver les piments ; Guide illustré pour sécher les piments(1) | reviewed | relations ou diagnostic explicites |

### 21-cuisine

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `cuisson-piment` | 2 | Guide illustré pour rôtir les piments | Guide illustré — faire revenir le piment | — | medium | comparaison lisible |
| `fermentation-piments` | 3 | La fermentation des piments expliquée(1) | — | — | medium | niveau de détail équilibré · progression structurée · réserve : variante de titre non nettoyée |
| `piment-roti` | 2 | Un piment, trois textures délicieux | Piment rôti au four — guide fondant | — | medium | comparaison lisible |
| `quel-piment-pour-quel-usage` | 3 | Un piment, cinq expériences gustatives | — | — | medium | meilleur équilibre relatif du groupe |
| `retirer-graines-et-placenta` | 2 | Adoucir un piment | Trop fort — Adoucis ton piment | — | medium | geste ou procédure explicite · niveau de détail équilibré |
| `sauce-fermentee` | 7 | Guide de la sauce piment fermentée | Sauce fraîche ou fermentée — (1) ; Sauces et fermentation du piment | Infographie sauce fermentée maison ; Sauce fraîche ou fermentée — ; Sauces et fermentation des piments ; Sauces et fermentation des piments(1) | reviewed | geste ou procédure explicite |
| `sauce-pimentee` | 2 | Infographie de sauce pimentée maison | Construire une sauce pimentée soi-même | — | medium | geste ou procédure explicite |
| `sauce-pimentee-simple` | 2 | Salsa fraîche | Équilibrer les goûts d’une sauce | — | medium | niveau de détail équilibré |
| `techniques-cuisson` | 2 | Le piment au wok — méthode express | Le piment cru en salade | — | medium | meilleur équilibre relatif du groupe |

### 22-securite

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `calmer-brulure` | 2 | Calmer le feu des piments | Comment calmer le piquant — | — | medium | comparaison lisible · niveau de détail équilibré |
| `degustation-prudente` | 6 | Guide visuel pour goûter un piment | Comment goûter un piment — | — | medium | progression structurée |
| `manipuler-un-superhot` | 2 | Guide pratique — manipuler les piments forts en sécurité | — | — | medium | niveau de détail équilibré |
| `que-faire-apres-avoir-mange-trop-fort` | 2 | Ça brûle ! Les bons réflexes | — | Ça brûle — Le guide anti-piquant | reviewed | geste ou procédure explicite |

### 23-diagnostic-lire-la-plante

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `atlas-carences` | 5 | Guide visuel des carences du poivron | Guide visuel des carences nutritives des piments | — | medium | niveau de détail équilibré · relations ou diagnostic explicites · structure visuelle exploitable |
| `carence-azote` | 9 | Infographie — carence en azote chez les plantes | — | Guide illustré sur la carence en azote des piments ; image-gen-1(20261005-191313) ; Infographie — carence en azote chez le poivron ; Guide visuel — carence en azote des piments | reviewed | meilleur équilibre relatif du groupe |
| `carence-bore` | 5 | Infographie — carence en bore des plantes | — | image-gen-9(20261005-191345) ; Diagnostic de carence en bore du piment(1) ; Carence en bore du piment ; Diagnostic de carence en bore du piment | reviewed | meilleur équilibre relatif du groupe |
| `carence-calcium` | 4 | Diagnostic visuel de la carence en calcium | — | — | medium | comparaison lisible · relations ou diagnostic explicites |
| `carence-cuivre` | 2 | Infographie — carence en cuivre du piment(1) | — | image-gen-3(20261005-192245) | reviewed | réserve : variante de titre non nettoyée |
| `carence-fer` | 6 | Guide illustré sur la carence en fer unerquicklich | — | image-gen-7(20261005-191337) ; Carence en fer — les jeunes feuilles jaunissent ; Carence en fer du piment | reviewed | meilleur équilibre relatif du groupe |
| `carence-magnesium` | 9 | Diagnostic de carence en magnésium chez le piment | — | Guide du magnésium pour piments ; Guide visuel — carence en magnésium du piment ; Guide visuel de la carence en magnésium ; image-gen-6(20261005-191333) | reviewed | relations ou diagnostic explicites |
| `carence-manganese` | 5 | Infographie sur la carence en manganèse | — | — | high | niveau de détail équilibré · relations ou diagnostic explicites |
| `carence-molybdene` | 2 | Diagnostic de carence en molybdène du piment | — | image-gen-4(20261005-192248) | reviewed | relations ou diagnostic explicites |
| `carence-phosphore` | 5 | Diagnostic du phosphore chez le piment | — | image-gen-3(20261005-191321) | reviewed | relations ou diagnostic explicites |
| `carence-potassium` | 6 | Reconnaître la carence en potassium | — | image-gen-4(20261005-191325) | reviewed | meilleur équilibre relatif du groupe |
| `carence-soufre` | 3 | image-gen-8(20261005-191341) | — | — | medium | meilleur équilibre relatif du groupe |
| `carence-zinc` | 5 | Diagnostic du zinc chez le piment | — | Diagnostic de la carence en zinc du piment | reviewed | relations ou diagnostic explicites |
| `croissance-bloquee` | 4 | Plante stressée — reconnaître les signes | — | Repérer le stress d’un plant de poivron | reviewed | synthèse couvrante |
| `diagnostic-arrosage` | 3 | Manque d’eau ou trop d’eau — | Guide d’arrosage des piments — trop ou pas assez — ; Feuilles molles — deux causes opposées | — | medium | niveau de détail équilibré · relations ou diagnostic explicites · réserve : titre incomplet |
| `diagnostic-differentiel` | 2 | Diagnostic des problèmes du piment | Diagnostic des plantes — symptôme ou cause — | — | medium | comparaison lisible · relations ou diagnostic explicites |
| `diagnostic-nutritif` | 12 | Guide des carences en nutriments des piments | Infographie sur la nutrition des poivriers ; Manque ou blocage — comprendre les feuilles jaunes ; Infographie — doser l’engrais des piments ; image-gen-5(20261005-192253) ; Carence, blocage ou excès — ; Trop ou pas assez — ; Diagnostic des carences — haut ou bas — ; Guide des carences du poivron | — | medium | comparaison lisible · niveau de détail équilibré · structure visuelle exploitable |
| `diagnostic-par-milieu` | 2 | Diagnostic des carences du piment en hydroponie | Diagnostic des carences du piment en sol vivant | — | medium | relations ou diagnostic explicites |
| `diagnostic-systeme-pot` | 2 | Diagnostic du pot — eau, racines et substrat | — | — | medium | comparaison lisible · niveau de détail équilibré · relations ou diagnostic explicites |
| `exces-azote` | 6 | Excès d’azote chez le poivron | — | Excès d’azote chez le poivrier ; Infographie — excès d’azote du piment(1) ; image-gen-2(20261005-191316) | reviewed | comparaison lisible |
| `exces-bore` | 3 | image-gen-5(20261005-194913) | — | — | medium | meilleur équilibre relatif du groupe |
| `exces-calcium` | 2 | Diagnostic — excès de calcium du piment | — | image-gen-3(20261005-194906) | reviewed | relations ou diagnostic explicites |
| `exces-magnesium` | 2 | Excès de magnésium chez le piment(1) | — | image-gen-4(20261005-194909) | reviewed | relations ou diagnostic explicites · réserve : variante de titre non nettoyée |
| `exces-manganese` | 2 | Infographie — excès de manganèse du piment | — | — | medium | meilleur équilibre relatif du groupe |
| `exces-phosphore` | 2 | Infographie — l’excès de phosphore et l’équilibre nutritif | — | — | medium | relations ou diagnostic explicites |
| `exces-potassium` | 3 | Infographie — l’équilibre du potassium dans les piments | — | — | medium | niveau de détail équilibré |
| `fletrissement-vasculaire` | 2 | Flétrissement bactérien du jeune piment | Fusariose du jeune poivron | — | medium | meilleur équilibre relatif du groupe |
| `lecture-feuilles` | 2 | Guide des symptômes des feuilles de piment | Diagnostiquer les feuilles du poivrier | — | medium | comparaison lisible |
| `lire-les-feuilles-d-un-piment` | 7 | Les premiers signes du poivron | image-gen-1(20261005-211056) ; Regarde le symptôme — guide du jardinier | Maladies du poivrier — signes à observer | reviewed | niveau de détail équilibré · progression structurée · relations ou diagnostic explicites |
| `localisation-carences` | 4 | Décrypter les feuilles du piment | Guide des carences du piment(1) ; Infographie — comprendre les carences des plantes | — | medium | comparaison lisible · niveau de détail équilibré · relations ou diagnostic explicites |

### 24-maladies-ravageurs-lutte

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `aleurodes` | 2 | Infographie illustrée sur les aleurodes | — | — | high | niveau de détail équilibré |
| `auxiliaires` | 3 | Guide des auxiliaires au jardin | Guide illustré des alliés du jardin ; Identifier les insectes utiles du piment | — | medium | progression structurée |
| `auxiliaires-acariens-predateurs-et-parasitoides` | 4 | Acariens prédateurs contre les thrips | — | Acariens prédateurs — alliés naturels | reviewed | niveau de détail équilibré |
| `auxiliaires-coccinelles-chrysopes` | 3 | Les alliés du piment | — | Les auxiliaires du piment — alliés du jardin ; Les chasseurs du feuillage | reviewed | comparaison lisible |
| `efficacite-auxiliaires` | 2 | Les auxiliaires au secours des plantes | — | — | medium | niveau de détail équilibré |
| `faune-sol` | 2 | Guide des enchytréides au potager | Décomposeur ou ravageur — | — | medium | relations ou diagnostic explicites |
| `fonte-semis` | 2 | La fonte des semis de piment | — | — | medium | niveau de détail équilibré |
| `index-ravageurs` | 2 | Guide visuel des ravageurs du piment | Index des ravageurs du piment | — | medium | meilleur équilibre relatif du groupe |
| `mettre-un-nouveau-plant-en-quarantaine` | 3 | Quarantaine — installer un nouveau piment | — | — | medium | geste ou procédure explicite |
| `moucherons-du-terreau-sciarides` | 2 | Mouches du terreau — le danger sous terre | — | — | high | niveau de détail équilibré · progression structurée · relations ou diagnostic explicites |
| `nematodes-auxiliaires` | 11 | Multiplier ses nématodes SF naturellement | Infographie des nématodes au jardin ; Guide naturel — multiplier les nématodes SF ; Guide visuel des nématodes au jardin | Nématodes — le bon moment pour agir | reviewed | geste ou procédure explicite · niveau de détail équilibré |
| `nematodes-galles` | 2 | Nématodes à galles du piment | — | Guide des nématodes à galles | reviewed | meilleur équilibre relatif du groupe |
| `prevenir-plutot-que-guerir` | 4 | Prévention biologique au jardin | — | Alliés naturels pour protéger les piments | reviewed | geste ou procédure explicite |
| `prevention-ravageurs` | 2 | La meilleure défense contre les ravageurs | — | Prévenir les ravageurs des piments | reviewed | meilleur équilibre relatif du groupe |
| `pucerons` | 2 | Guide pratique des pucerons sur piments | — | Infographie — repérer les pucerons sur les poivrons | reviewed | meilleur équilibre relatif du groupe |
| `quarantaine-plantes` | 7 | Inspecter le piment sous tous les angles | Guide de quarantaine des plantes ; Inspection hivernale des plants de piment | Inspecter une nouvelle plante ; Inspecte avant d’entrer — ravageurs des plantes | reviewed | meilleur équilibre relatif du groupe |
| `quel-ravageur-reconnaitre-en-un-coup-d-il` | 7 | Les indices des ravageurs du poivron | Les ravageurs du piment en gros plan ; Regarde dessous — les secrets des feuilles ; Guide des ravageurs du piment | — | medium | comparaison lisible · niveau de détail équilibré · relations ou diagnostic explicites |
| `reconnaitre-une-maladie` | 2 | Maladies : ça se propage ? | — | — | medium | niveau de détail équilibré · relations ou diagnostic explicites |
| `surveillance-ravageurs` | 4 | Les pièges colorés au jardin | Le climat change, la surveillance aussi | — | medium | comparaison lisible · niveau de détail équilibré |
| `thrips` | 11 | Guide visuel — identifier les thrips sur poivriers | Guide visuel — reconnaître les thrips ; Comment le thrips vide les cellules ; Guide visuel — identifier les thrips du piment ; Thrips et TSWV — le danger invisible | Guide des dégâts de thrips sur feuilles ; Quand les thrips affaiblissent le piment ; Guide visuel — identifier les thrips du piment(1) ; Le cycle du thrips sur le piment ; Le cycle explosif des thrips | reviewed | niveau de détail équilibré |
| `thrips-especes` | 2 | Guide des thrips du piment | Guide des thrips du piment en Europe | — | medium | comparaison lisible · relations ou diagnostic explicites |

### 25-materiel-et-equipement

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `automatisation-irrigation` | 3 | Infographie du flotteur et de la vanne de niveau | Infographie du détecteur de pluie ; Infographie du programmateur horaire d’arrosage | — | medium | niveau de détail équilibré |
| `capteur-humidite` | 2 | Guide du capteur d’humidité du substrat | Guide d’humidité pour piments | — | medium | meilleur équilibre relatif du groupe |
| `choix-irrigation` | 3 | Guide des systèmes d’irrigation pour potagers | Guide d’irrigation pour gros pots | — | medium | comparaison lisible · niveau de détail équilibré |
| `goutte-a-goutte` | 6 | Guide du goutte-à-goutte au potager | Guide du goutte-à-goutte avec pompe ; Goutte-à-goutte sur substrat ; Goutte-à-goutte enterré — guide illustré | Guide goutte-à-goutte au jardin | reviewed | niveau de détail équilibré |
| `irrigation-automatique` | 2 | Guide d’irrigation automatique des piments | — | — | medium | réserve : description visuelle courte |
| `materiel-germination` | 3 | Guide essentiel du matériel de germination | — | — | medium | geste ou procédure explicite · synthèse couvrante |
| `reservoir-ecoulement-lent` | 2 | Guide du réservoir à écoulement lent | Guide du sac d’irrigation pour arbre | — | medium | comparaison lisible |
| `subirrigation` | 2 | Guide de la gouttière de subirrigation | Guide illustré de la subirrigation automatique | — | medium | geste ou procédure explicite |
| `tapis-capillaire` | 2 | Guide du tapis capillaire pour plantes | — | — | high | geste ou procédure explicite · synthèse couvrante |
| `tuyau-suintant` | 2 | Guide du tuyau suintant au potager | — | — | medium | geste ou procédure explicite |

### 26-reproduction-bouturage-hybridation

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `accelerer-les-generations` | 2 | Accélérer les générations | — | — | medium | niveau de détail équilibré |
| `comment-se-forme-une-graine` | 3 | Produire ses graines — le cycle du piment | — | Produire ses graines de piments(1) | reviewed | progression structurée |
| `conserver-graines` | 2 | Guide des graines de piment durables | — | — | medium | geste ou procédure explicite · niveau de détail équilibré |
| `croisement-manuel` | 3 | Guide illustré du croisement manuel des piments | Infographie du croisement des piments | — | medium | niveau de détail équilibré |
| `diversite-genetique` | 2 | La diversité des plantes face au hasard | La consanguinité des piments expliquée | — | medium | niveau de détail équilibré |
| `dominant-recessif` | 2 | Dominant ou récessif — comprendre les caractères cachés | — | — | medium | meilleur équilibre relatif du groupe |
| `formation-graine` | 2 | De la fleur à la graine — cycle du piment | De la fleur à la graine de poivron | — | medium | progression structurée |
| `generation-f1` | 3 | L’hybride se trouve dans les graines | La F1 — première génération de poivrons | — | medium | niveau de détail équilibré · relations ou diagnostic explicites |
| `genetique` | 2 | Infographie génétique des piments | Le carré de Punnett des piments | — | medium | relations ou diagnostic explicites |
| `hybridation-interespecifique` | 4 | Le pollen voyage — croiser les Capsicum | Le parent-pont — sélection des piments ; Guide illustré du croisement des piments | Infographie sur la compatibilité des piments | reviewed | meilleur équilibre relatif du groupe |
| `hybridation-selection` | 2 | Hybridation des poivrons — créer, croiser, sélectionner | — | — | high | meilleur équilibre relatif du groupe |
| `pollinisation-croisement` | 4 | Le sens du croisement végétal | Le piment, maître de sa pollinisation | La fleur du piment — reproduction et sélection | reviewed | comparaison lisible · niveau de détail équilibré |
| `segregation-genetique` | 2 | L’héritage génétique des poivrons | — | L’héritage génétique de chaque parent | reviewed | niveau de détail équilibré · relations ou diagnostic explicites |
| `selection-froid` | 2 | Créer des piments résistants au froid | — | — | high | comparaison lisible |
| `selection-genetique` | 6 | La sélection héréditaire des piments | Le piment, une diversité en évolution ; Le rétrocroisement des piments expliqué ; Infographie sur la diversité génétique des piments | — | medium | comparaison lisible · synthèse couvrante |
| `selection-hybrides` | 2 | Infographie sur la sélection végétale et les F1 | Infographie sur la fertilité des hybrides de piments | — | medium | niveau de détail équilibré · relations ou diagnostic explicites |
| `selection-varietale` | 5 | De la diversité à la variété stable | Créer sa propre variété de piments ; Guide pour fixer une variété de piments ; Croiser et sélectionner — les nouvelles lignées | — | medium | comparaison lisible |
| `selectionner-un-caractere` | 2 | Sélectionner les bons caractères du piment | — | — | medium | synthèse couvrante · réserve : description visuelle courte |

### 27-science-du-piquant

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `arome-et-piquant` | 5 | Capsaïcine — piquant et arômes | Arômes et piquant du piment | Arôme ou brûlure du piment — | reviewed | comparaison lisible |
| `aromes-piment` | 3 | Infographie des arômes du piment | Le parfum des chinense — bien plus que du piquant | — | medium | niveau de détail équilibré |
| `capsaicine-definition` | 2 | Capsaïcine — chaleur, piquant et arômes | — | — | medium | relations ou diagnostic explicites |
| `comment-mesure-t-on-le-piquant` | 4 | Mesurer le piquant avec Scoville | — | — | medium | niveau de détail équilibré · relations ou diagnostic explicites |
| `comparer-piments` | 4 | Comparer les piments autrement | Comparer le piquant, au-delà des SHU ; Comparer deux piments — jalapeño et habanero | Comparer deux piments | reviewed | comparaison lisible · progression structurée |
| `echelle-de-scoville` | 27 | L’échelle de Scoville — du doux au volcan | Même SHU, sensations différentes — ; Comprendre le piquant du Scoville | — | medium | niveau de détail équilibré · relations ou diagnostic explicites · synthèse couvrante |
| `echelle-piquant` | 3 | Du doux à l’extrême — échelle des piments | Du doux au superhot — échelle des piments | Du doux à l’extrême — guide du piquant | reviewed | comparaison lisible |
| `le-recepteur-trpv1` | 8 | Pourquoi le piment pique sans chaleur | S’habituer au piquant — même piment, nouvelle tolérance | Pourquoi le piment brûle sans chaleur ; Pourquoi le piment brûle en bouche | reviewed | relations ou diagnostic explicites |
| `localisation-du-piquant` | 2 | Demi-piment débarrassé de ses graines | Anatomie du piquant — le placenta révélé | — | medium | comparaison lisible |
| `mesure-scoville` | 2 | Comprendre les unités Scoville 马会 | — | — | high | relations ou diagnostic explicites |
| `ou-se-trouve-la-capsaicine` | 6 | Les graines ne font pas piquer le piment | — | — | high | niveau de détail équilibré |
| `perception-piquant` | 6 | Infographie Piquant ≠ Goût — Arômes et Saveurs | Le piquant expliqué simplement | Le piquant n’est pas un goût | reviewed | comparaison lisible · niveau de détail équilibré · relations ou diagnostic explicites |
| `pourquoi-deux-fruits-de-la-meme-variete-piquent-differemment` | 6 | Même plant, piquants différents | — | Même variété, piquant variable | reviewed | niveau de détail équilibré |
| `pourquoi-un-piment-pique` | 7 | Pourquoi les piments piquent-ils — | Le piment pique sans chaleur | La capsaïcine — pourquoi ça pique — | reviewed | niveau de détail équilibré · réserve : titre incomplet |
| `stress-et-piquant` | 2 | Les sensations du piquant | — | — | high | comparaison lisible · niveau de détail équilibré · relations ou diagnostic explicites |

### 28-biologie-de-la-plante

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `architecture-piment` | 2 | Infographie — croissance d’un piment | — | Infographie — la croissance du piment | reviewed | meilleur équilibre relatif du groupe |
| `croissance-plante` | 2 | Infographie — la croissance de la plante | Infographie — comment grandit le piment — | — | medium | relations ou diagnostic explicites |
| `la-seve` | 3 | Le voyage du sucre dans la plante | — | Le voyage des sucres dans la plante | reviewed | comparaison lisible · relations ou diagnostic explicites |
| `photosynthese` | 9 | Infographie pédagogique sur la photosynthèse | Infographie — les chloroplastes à l’œuvre ; Comment une feuille fabrique du sucre | — | medium | niveau de détail équilibré · relations ou diagnostic explicites · synthèse couvrante |
| `stomates` | 13 | Les stomates — petites portes des feuilles(1) | La plante transpire — le voyage de l’eau | Les stomates du piment — portes de la feuille ; Les stomates, portes de la feuille ; Le voyage de l’eau dans la plante | reviewed | niveau de détail équilibré · relations ou diagnostic explicites · synthèse couvrante |
| `xyleme-et-phloeme` | 3 | L’eau monte dans la plante | Xylème et phloème du piment | Tout circule dans la plante | reviewed | meilleur équilibre relatif du groupe |

### 29-botanique

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `anatomie-fleur` | 2 | Infographie botanique — la fleur de piment | Biologie de la fleur du piment | — | medium | meilleur équilibre relatif du groupe |
| `anatomie-plante` | 5 | La Tige et les Branches — Tout s’Accroche | Infographie botanique du piment éducative ; Infographie botanique du plant de piment | — | medium | meilleur équilibre relatif du groupe |
| `capsicum-annuum` | 3 | Une espèce, mille formes de piments | — | — | high | niveau de détail équilibré |
| `capsicum-chinense` | 3 | Guide visuel pour reconnaître un chinense | Capsicum chinense — du doux à l’extrême | — | medium | synthèse couvrante |
| `capsicum-frutescens` | 2 | Guide visuel du piment dressé | Capsicum frutescens — petits piments, grand caractère | — | medium | meilleur équilibre relatif du groupe |
| `capsicum-sauvages` | 2 | Capsicum sauvages — la diversité en image | — | — | medium | comparaison lisible · réserve : description visuelle courte |
| `diversite-fruits` | 3 | Guide des piments Capsicum frutescens | Du mini au géant — les poivrons expliqués ; La diversité fascinante des piments | — | medium | comparaison lisible |
| `espece-ou-variete` | 2 | Espèce et variétés de piments | — | — | high | relations ou diagnostic explicites · synthèse couvrante |
| `identification-fleurs` | 2 | Guide pratique de la fleur du piment | Infographie botanique des fleurs de Capsicum | — | medium | comparaison lisible |
| `identifier-especes` | 2 | Reconnaître Frutescens ou Annuum | — | — | medium | relations ou diagnostic explicites · synthèse couvrante |
| `le-monde-des-capsicum` | 4 | Le monde fascinant des piments | Capsicum — une grande famille de piments | — | medium | meilleur équilibre relatif du groupe |
| `les-especes-cultivees` | 2 | Infographie botanique des cinq espèces de piments | — | Guide illustré des cinq espèces de piments | reviewed | comparaison lisible |
| `taille-plants` | 2 | Guide des tailles des plants de piment | — | — | medium | comparaison lisible · niveau de détail équilibré |

### 30-histoire

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `diffusion-mondiale-du-piment` | 3 | Le grand voyage du piment | — | Le voyage mondial du piment | reviewed | meilleur équilibre relatif du groupe |

### 31-a-propos-de-ce-guide

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `comment-sont-calculees-les-notes-des-varietes` | 4 | Guide des notes de piments | Guide visuel pour noter les variétés de piments ; Évaluer les variétés de piments | — | medium | niveau de détail équilibré |
| `croiser-sources` | 3 | Croiser les sources — info confirmée | — | Copies et preuves — vérifier les origines ; Croiser les sources pour mieux comprendre | reviewed | comparaison lisible |
| `d-ou-viennent-nos-donnees` | 3 | Infographie jardin — l’incertitude des piments | Évaluer la fiabilité des sources horticoles | — | medium | niveau de détail équilibré · relations ou diagnostic explicites |
| `donnees-evaluations` | 2 | Donnée ou évaluation — les piments expliqués | Donnée ou interprétation — guide des piments | — | medium | relations ou diagnostic explicites · synthèse couvrante |
| `provenance-information` | 2 | D’où vient l’info — Vérifions-la | D’où vient l’information sur les piments — | — | medium | niveau de détail équilibré |

### 32-glossaire

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `lexique-piment` | 11 | Lexique illustré du piment | — | Lexique du jardinage en images | reviewed | niveau de détail équilibré |

### collections

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `choisir-variete` | 2 | Guide ultime pour choisir vos piments | — | — | medium | comparaison lisible · niveau de détail équilibré · synthèse couvrante |
| `collection-fenetre` | 2 | Les 12 champions de la fenêtre | — | — | medium | comparaison lisible · niveau de détail équilibré |
| `duree-cycle-varietes` | 3 | Guide des temps de croissance des piments | — | — | medium | comparaison lisible · niveau de détail équilibré |
| `habaneros` | 2 | Guide du Habanero Mix coloré | — | Habanero Mix — surprise tropicale multicolore | reviewed | meilleur équilibre relatif du groupe |
| `piments-ete-court` | 2 | Guide des piments pour été court | — | — | medium | comparaison lisible |
| `piments-qui-produisent-derriere-une-fenetre-sans-led` | 2 | Guide des 12 piments de fenêtre | Top 12 piments pour fenêtre | — | medium | niveau de détail équilibré |
| `varietes-adaptees-setup` | 3 | Variétés adaptées aux conditions difficiles | — | — | high | meilleur équilibre relatif du groupe |

### varietes

| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |
| --- | ---: | --- | --- | --- | --- | --- |
| `aji-cristal` | 2 | Guide visuel de l’Ají Cristal gourmand | — | — | medium | meilleur équilibre relatif du groupe |
| `aji-dulce` | 4 | Guide du piment Ají Dulce Cachucha | Guide illustré de l’ají dulce, cœur du sofrito | Guide illustré de l’ají dulce ; Fiche variétale du piment Ají Dulce Cachucha | reviewed | meilleur équilibre relatif du groupe |
| `aji-fantasy-stripey` | 2 | Guide Aji Fantasy Stripey pour fenêtre | — | — | high | meilleur équilibre relatif du groupe |
| `aji-largo` | 3 | Guide du Rocoto Aji Largo en intérieur | Aji Largo, le rocoto des fenêtres | Guide botanique du Rocoto Aji Largo | reviewed | meilleur équilibre relatif du groupe |
| `aji-mango` | 2 | Aji Mango — le piment exotique | — | Aji Mango — le piment mangue encensé | reviewed | meilleur équilibre relatif du groupe |
| `aji-mochero` | 3 | Aji Mochero, le piment péruvien incontournable | — | Guide complet de l’Ají Mochero ; Guide du piment Aji Mochero | reviewed | meilleur équilibre relatif du groupe |
| `aji-norteno` | 2 | Aji Norteño, géant fruité du Pérou | — | — | medium | meilleur équilibre relatif du groupe |
| `aribibi-gusano` | 2 | Guide du piment Aribibi Gusano en fenêtre | — | — | medium | meilleur équilibre relatif du groupe |
| `biquinho` | 4 | Biquinho, le piment-bonbon de fenêtre | Guide du Biquinho rouge brésilien ; Guide du piment Biquinho Vermelho | Guide botanique du piment Biquinho | reviewed | meilleur équilibre relatif du groupe |
| `capsicum-eximium` | 2 | Guide du piment sauvage des Andes | — | — | medium | meilleur équilibre relatif du groupe |
| `carolina-reaper` | 2 | Infographie du Carolina Reaper | — | Guide infographique du Carolina Reaper | reviewed | relations ou diagnostic explicites |
| `fatalii` | 2 | Guide du piment Fatalii Yellow | — | Guide du Fatalii Yellow aux notes d’agrumes | reviewed | meilleur équilibre relatif du groupe |
| `habanada` | 4 | Habanada — zéro feu, plein d’arômes ! | — | Profil du poivron Habanada sans feu | reviewed | meilleur équilibre relatif du groupe |
| `habanero-mellow` | 2 | Infographie du piment Habanero Mellow(1) | — | Infographie du piment Habanero Mellow(2) | reviewed | réserve : description visuelle courte · réserve : variante de titre non nettoyée |
| `habanero-orange` | 2 | Guide de culture de l’Orange Habanero | Habanero — guide complet du piment légendaire | — | medium | meilleur équilibre relatif du groupe |
| `hungarian-sweet-wax` | 2 | Guide du piment Hungarian Wax | — | — | high | meilleur équilibre relatif du groupe |
| `jalapeno` | 3 | Jalapeño — guide botanique mexicain | — | — | medium | relations ou diagnostic explicites |
| `jalapeno-pot-a-peno` | 2 | Guide du Jalapeño en Pot | — | — | high | meilleur équilibre relatif du groupe |
| `lemon-drop-aji-limon` | 2 | Infographie Aji Limón — guide de culture | — | Infographie du piment Aji Lemon Drop | reviewed | meilleur équilibre relatif du groupe |
| `mako-akokosrade` | 3 | Mako Akokosrade — guide complet du piment ghanéen | — | — | high | niveau de détail équilibré |
| `malawi-birds-eye` | 3 | Guide du Malawi Bird’s Eye en pot | — | — | medium | niveau de détail équilibré |
| `moa-scotch-bonnet-yellow` | 2 | Guide du Scotch Bonnet jaune de Jamaïque | — | Guide du piment jamaïcain MOA Yellow | reviewed | meilleur équilibre relatif du groupe |
| `naga-morich` | 2 | Fiche infographique du piment Naga Morich | — | Fiche infographic du piment Naga Morich | reviewed | meilleur équilibre relatif du groupe |
| `numex-suave-orange` | 3 | Numex Suave Orange — le habanero doux | — | — | medium | comparaison lisible |
| `peruvian-white-habanero` | 3 | Fiche PepperLab du Habanero blanc péruvien | — | — | high | comparaison lisible · niveau de détail équilibré |
| `pimiento-de-padron` | 3 | Guide des Piments de Padrón | — | Guide du piment Padrón en Espagne | reviewed | meilleur équilibre relatif du groupe |
| `prairie-fire` | 5 | Prairie Fire — mini piment flamboyant | — | Fiche variétale du piment Prairie Fire ; Guide illustré du piment Prairie Fire ; Infographie du piment Prairie Fire | reviewed | meilleur équilibre relatif du groupe |
| `quickfire` | 2 | Fiche variétale du piment Quickfire F1 | Guide QuickFire — piment facile en pot | — | medium | meilleur équilibre relatif du groupe |
| `rocotillo` | 2 | Guide du Rocotillo, petit piment fruité | — | Guide Rocotillo — Petit Piment Péruvien | reviewed | meilleur équilibre relatif du groupe |
| `rocoto-arequipa` | 2 | Guide du Rocoto Arequipa Giant aux Fruits XXL | — | — | medium | meilleur équilibre relatif du groupe |
| `rocoto-brown` | 2 | Guide du Rocoto Brown des Andes | — | Guide illustré du Rocoto Brun 亚洲国产 | reviewed | meilleur équilibre relatif du groupe |
| `rocoto-canario` | 2 | Fiche variétale du Rocoto Canario | — | — | high | progression structurée |
| `rocoto-mini-red` | 2 | Guide du Rocoto Mini Red | — | Fiche du poivron Rocoto Mini Red | reviewed | meilleur équilibre relatif du groupe |
| `rocoto-peru` | 2 | Infographie PepperLab — Rocoto Peru | — | — | high | relations ou diagnostic explicites |
| `rocoto-turbo-pube` | 2 | Fiche variétale du Rocoto Turbo Pube | — | Infographie du piment Rocoto Turbo Pube | reviewed | meilleur équilibre relatif du groupe |
| `serrano` | 2 | Infographie du piment Serrano mexicain | — | Infographie du piment serrano mexicain(1) | reviewed | réserve : description visuelle courte |
| `siberian-indoor-pepper` | 2 | Guide du piment sibérien d’intérieur | — | Sibirian Indoor Pepper — le piment idéal en intérieur | reviewed | meilleur équilibre relatif du groupe |
| `starfish` | 3 | Guide botanique du piment brésilien étoilé | Fiche variété du piment Starfish Orange | — | medium | niveau de détail équilibré |
| `starfish-yellow` | 2 | Fiche variétale du piment étoile jaune | — | — | high | meilleur équilibre relatif du groupe |
| `sugar-rush-peach` | 3 | Fiche infographique du Sugar Rush Peach | — | Guide Sugar Rush Peach — le piment tropical | reviewed | meilleur équilibre relatif du groupe |
| `t-rex` | 4 | Guide du piment T-Rex Chocolate | — | T-Rex Chocolate — le superhot légendaire | reviewed | meilleur équilibre relatif du groupe |
| `thai-hot` | 2 | Fiche Infographique du Piment Thai Hot | — | Guide du piment Thaï Hot | reviewed | meilleur équilibre relatif du groupe |
| `trinidad-perfume` | 2 | Trinidad Perfume | — | — | high | niveau de détail équilibré |
| `wild-purple-guatemala` | 2 | Wild Purple Guatemala — fiche du piment sauvage | — | Wild Purple Guatemala — piment sauvage violet | reviewed | réserve : description visuelle courte |
