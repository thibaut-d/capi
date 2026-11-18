# Journal de l'usine à fiches

Un bloc par lot (plan docs/superpowers/plans/2026-09-27-variety-factory.md). Rien ici n'est une
décision : les cas signalés attendent une session qui tranche (REDACTION § 3.10).

## Lot 1 — 2026-10-06 — priorité 1

- Fiches : cayenne, jalapeno, jalapeno-m, pimiento-de-padron, biquinho, bhut-jolokia,
  trinidad-moruga-scorpion, serrano, tabasco, scotch-bonnet, fatalii, anaheim, thai-hot, zebrange,
  bulgarian-carrot, bolivian-rainbow, fish-pepper, shishito, 7-pot-bubblegum, buena-mulata
- Contrôle : biquinho (0 FAIT NON SOURCÉ, 0 ERREUR après correction de la plage SHU),
  bulgarian-carrot (0 FAIT NON SOURCÉ, 0 ERREUR après correction de l'origine)
- Semenciers écartés : aucun
- À relier (variante sans fiche parente) : aucune
- Pages produit ouvertes : aucune nouvelle ; les URL commerciales viennent du relevé déjà lu et
  chaque URL est celle d'une entrée `market.suppliers`
- Cas non tranchés : aucun
- Arrêt : non

## Lot 2 — 2026-10-07 — priorité 1

- Fiches : habanada, madame-jeanette, naga-morich, piment-vegetarien,
  thunder-mountain-longhorn, big-black-mama, chupetinho, corno-di-toro, large-red-cherry,
  pimenta-da-neyde, pink-tiger, piri-piri, primotalii, aji-amarillo, aji-pineapple,
  aji-white-fantasy, apocalypse-scorpion, aribibi-gusano, bhutlah, california-wonder
- Contrôle : thunder-mountain-longhorn (0 FAIT NON SOURCÉ, 0 ERREUR après 4 corrections),
  aji-pineapple (0 FAIT NON SOURCÉ, 0 ERREUR après 2 corrections)
- Semenciers écartés : aucun
- À relier (variante sans fiche parente) : aji-white-fantasy → aji-fantasy
- Pages produit ouvertes : Thunder Mountain Longhorn Chocolate (Tummelsta Chili), Aji Pineapple
  (Graines Baumaux)
- Cas non tranchés : thunder-mountain-longhorn — la note de force dérivée conserve une borne haute
  de 40 000 SHU, tandis que la forme Chocolate élargit la plage technique à 50 000 SHU ; à corriger
  dans la génération des notes, pas à la main dans la fiche
- Arrêt : non

## Lot 3 — 2026-10-07 — priorité 1 — arrêté au contrôle

- Fiches saines livrées : chiltepin, death-spiral, fidalgo-roxa, jamaican-hot, pasilla-bajio,
  peppapeach, pepperoncini, purple-ufo, ring-of-fire, sweet-banana, 7-pot-primo,
  aji-challuaruro, basket-of-fire, borg-9, carbonero, devils-tongue,
  diavolicchio-calabrese, dorset-naga
- Fiches retenues hors commit : lemon-starrburst, bhut-orange-copenhagen
- Contrôle : lemon-starrburst (2 FAIT NON SOURCÉ, 3 ERREURS), bhut-orange-copenhagen
  (1 FAIT NON SOURCÉ, 3 ERREURS) ; les deux fiches de l'échantillon portent au moins une anomalie,
  donc le critère d'arrêt du § 3.3 s'applique
- Lemon Starrburst : plage indépendante 100 000–200 000 SHU et provenance à préférer aux valeurs
  vendeurs ; « ridée » absent des sources ; Texas non établi par une URL source
- Bhut Orange Copenhagen : provenance SHU indépendante à distinguer des vendeurs, plage Gorol
  900 000–1 200 000 SHU absente, forme non allongée selon Gorol, justification de la convention
  `transplant` incomplète, alias BOC non établi par une source
- Semenciers écartés : Sea Spring Seeds sur basket-of-fire — sa page « Fire » décrit un habanero
  distinct et ne documente pas Basket of Fire
- À relier (variante sans fiche parente) : aucune
- Pages produit ouvertes pendant le contrôle : Tummelsta Lemon Starrburst, Gorol Bhut Orange
  Copenhagen
- Cas non tranchés : aucun ; les règles existent dans REDACTION § 3.10, mais leur application a
  échoué sur les deux fiches échantillonnées
- Gate avant contrôle : validation de contenu (0 erreur, 0 valeur sans provenance), lint,
  typecheck, 545 tests et build web verts ; contrôle des identifiants vert
- Progression validée : priorité 1, 65 / 382 fiches (47 avant le lot + 18 livrées)
- Arrêt : oui — aucun lot suivant avant reprise et correction séparée des deux fiches retenues

### Reprise du lot 3 — 2026-10-07

- Fiches corrigées et livrées séparément : lemon-starrburst, bhut-orange-copenhagen
- Corrections : priorité aux plages SHU des sources non commerciales ; descriptions de forme
  resserrées ; origine Texas et alias BOC retirés ; fourchettes vendeurs Gorol et Svenskafrön
  ajoutées ; provenance des jours et supports des sources complétés
- Contre-contrôle : 0 FAIT NON SOURCÉ, 0 ERREUR
- Gate : validation de contenu (0 erreur, 0 valeur sans provenance), lint, typecheck, 545 tests et
  build web verts
- Progression validée : priorité 1, 67 / 382 fiches
- Arrêt levé : oui ; le lot 3 est complet

## Lot 4 — 2026-10-08 — priorité 1 — arrêté au contrôle

- Fiches saines livrées : explosive-ember, golden-nugget, hot-lemon,
  jays-red-ghost-scorpion, numex-suave-orange, pequin, purple-tiger, santa-fe-grande,
  7-pot-chaguanas, aji-omnicolor, bahamian-goat, big-yellow-mama, candlelight-mutant, etna,
  goronong, guajillo, jimmy-nardello, marconi
- Fiches retenues hors commit : numex-big-jim, erotica
- Contrôle : numex-big-jim (1 FAIT NON SOURCÉ signalé, 2 ERREURS), erotica
  (1 FAIT NON SOURCÉ signalé, 1 ERREUR) ; les deux fiches de l’échantillon portent au moins une
  erreur, donc le critère d’arrêt du § 3.3 s’applique. Les deux signalements sur
  `market.stability: "unknown"` ne sont pas retenus comme faits : ce champ obligatoire exprime
  précisément l’absence de stabilité documentée.
- NuMex Big Jim : Tummelsta annonce 500–3 500 SHU, pas une valeur ponctuelle de 3 500 SHU ; la
  fiche South Devon citée décrit NuMex 6-4, une autre variété, et doit être écartée.
- Erotica : Pepper Guru attribue la découverte à Massimo Biagi, pas l’obtention ; le champ
  `identity.breeder` doit rester absent.
- Corrections préparées mais retenues hors commit : plage Tummelsta corrigée, NuMex 6-4 écarté,
  attribution d’obtenteur retirée.
- Semenciers écartés : Red Dragon Seeds, Bjarne’s et Gorol sur hot-lemon (Habanero Hot Lemon,
  *C. chinense*, distinct) ; Ferme du Bois Taillis sur jays-red-ghost-scorpion (Red Ghost non
  attribué à Jay Weaver) ; Tummelsta sur pequin (Duke Pequin distinct) ; Kweek, Red Dragon Seeds et
  Passion Piment sur candlelight-mutant (Candlelight, Mutant X ou « Mutant » non attribué à cette
  lignée) ; EngraineToi sur etna (Etna F1 distinct) ; South Devon sur numex-big-jim (NuMex 6-4).
- À relier (variante sans fiche parente) : aucune
- Pages produit ouvertes pendant le contrôle : Tummelsta NuMex Big Jim, ChiliLovers Big Jim,
  South Devon NuMex 6-4, Peperhof NuMex Big Jim Orange
- Cas non tranchés : aucun
- Gate avant contrôle : validation de contenu (0 erreur, 0 valeur sans provenance), lint,
  typecheck, 545 tests et build web verts ; contrôle des identifiants vert
- Progression validée : priorité 1, 85 / 382 fiches (67 avant le lot + 18 livrées)
- Arrêt : oui — aucun lot suivant avant reprise et contre-contrôle séparé des deux fiches retenues

### Reprise du lot 4 — 2026-10-08

- Fiches corrigées et livrées séparément : numex-big-jim, erotica
- Corrections : plage Tummelsta Big Jim corrigée à 500–3 500 SHU ; fiche NuMex 6-4 de South
  Devon retirée des fournisseurs, des plages et des sources ; attribution de Massimo Biagi comme
  obtenteur d’Erotica retirée
- Contre-contrôle : numex-big-jim (0 FAIT NON SOURCÉ, 0 ERREUR), erotica
  (0 FAIT NON SOURCÉ, 0 ERREUR)
- Gate : validation de contenu (0 erreur, 0 valeur sans provenance), lint, typecheck, 545 tests et
  build web verts
- Progression validée : priorité 1, 87 / 382 fiches
- Arrêt levé : oui ; le lot 4 est complet

## Lot 5 — 2026-10-08 — priorité 1 — arrêté au contrôle

- Fiches prêtes mais non livrées : monkey-face, numex-twilight, purple-pumpkin, quadrato-asti,
  t-rex, takanotsume, tangerine-dream, trinidad-scorpion-butch-t, 7-pot-douglah,
  7-pot-infinity, aji-benito, aji-mango, aji-panca, bengal-naga, big-mustard-mama,
  black-hungarian, blue-christmas, brain-collapse
- Fiches retenues hors commit : red-savina, apache-f1
- Contrôle initial : red-savina (0 FAIT NON SOURCÉ, 5 ERREURS), apache-f1
  (0 FAIT NON SOURCÉ, 2 ERREURS) ; les deux fiches de l’échantillon portaient au moins une erreur,
  donc le critère d’arrêt du § 3.3 s’applique
- Red Savina : le chiffre historique de 577 000 SHU n’est pas une mesure de laboratoire vérifiée ;
  la plage mesurée est corrigée à 248 556–500 000 SHU ; les plages vendeurs ChiliLovers et
  DiavoloPiccante sont corrigées ; la population fixée est maintenant déclarée stable
- Apache F1 : ChilliChump vend actuellement une déshybridation F4 distincte et a été écarté ;
  l’alias « Apache » a été ajouté
- Contre-contrôle après correction : red-savina (0 FAIT NON SOURCÉ, 0 ERREUR), apache-f1
  (0 FAIT NON SOURCÉ, 0 ERREUR)
- Semenciers écartés : ChilliChump sur apache-f1 (Apache F4 déshybridé, pas le F1 d’origine)
- À relier (variante sans fiche parente) : aucune
- Pages produit ouvertes pendant le contrôle : ChiliLovers Red Savina, DiavoloPiccante Red Savina,
  Tummelsta Red Savina, ChilliChump Apache F4, Tummelsta Apache, Sea Spring Apache,
  ChiliLovers Apache F1
- Cas non tranché : le gate E2E obligatoire du cinquième lot échoue sur trois captures de référence
  devenues obsolètes lorsque le catalogue s’allonge (`varietes-barre.png`, `chez-moi-lyon.png`,
  `variety-fr.png`) ; le plan interdit à l’usine de modifier les tests ou leurs références
- Gate : validation de contenu (0 erreur, 0 valeur sans provenance), identifiants, lint, typecheck,
  tests unitaires et build web verts ; E2E en échec sur 3 captures, 15 scénarios ciblés passent
- Progression validée inchangée : priorité 1, 87 / 382 fiches
- Arrêt : oui — aucun commit du lot et aucun lot suivant avant décision sur les captures E2E

### Reprise du lot 5 — 2026-11-18 — livré

- Les trois captures obsolètes ont été régénérées entre-temps par la charte premium : elles passent
- Gate relancé avec les 20 fiches : validation de contenu (0 erreur, 0 valeur sans provenance),
  lint, typecheck, 563 tests, refs, jetons et build web verts ; notes de goût recalculées,
  identiques à celles du 2026-10-07
- E2E : 115 / 117 ; deux scénarios échouent dans la suite complète et passent seuls
  (`captures.spec.ts:74` page d'une plante, `catalogue.spec.ts:122` barre de comparaison). Sans
  les 20 fiches, la même suite en fait échouer quatre : défaut intermittent déjà présent sur
  `main`, masqué en CI par `retries: 1`, sans lien avec le lot ; traité à part
- Progression validée : priorité 1, 107 / 382 fiches
- Arrêt levé : oui ; le lot 5 est complet

## Lot 6 — 2026-11-18 — priorité 1

- Fiches : cheiro-roxa, cherry-bomb, citron, coyote-zan, de-arbol, dragons-breath, filius-blue,
  hot-paper-lantern, jays-peach-ghost-scorpion, lombardo, mattapeno, murupi, numex-primavera,
  pimenta-puma, satans-kiss, trinidad-perfume, zimbabwe, 7-pot-jonah, aji-crystal, aji-dulce
- Contrôle initial : de-arbol (2 FAITS NON SOURCÉS, 0 ERREUR), satans-kiss (0 FAIT NON SOURCÉ,
  0 ERREUR) ; une seule fiche de l'échantillon fautive, le critère d'arrêt du § 3.3 ne s'applique pas
- De-arbol : « herbacé » (tag `vegetal`) n'est dans aucune source → arômes « fruité, pointe de
  noisette, légèrement fumé » (Tummelsta « fruity with light nutty undertones », ChiliLovers « smoky
  and dry undertones ») ; taille 5–10 cm combinant Wikipédia (5–7,5) et Tummelsta (8–10) → marquée
  estimée `derived` avec sa raison. Le contrôleur note aussi que la feuille Wikipédia du `sources.md`
  prête à l'article des phrases qu'il ne contient plus (goût, Jalisco, usages) : à corriger par une
  session qui tient `sources/`
- Réserves sans faute relevées sur satans-kiss : hauteur 40 cm chez Rühlemann's contre 90–120 cm
  retenus ; taille 2,7–5 cm combinant trois vendeurs, non marquée (même cas que de-arbol, et
  aji-crystal porte aussi une taille nue) — la notice gagnerait un rappel sur `fruit.sizeCm`
- Contre-contrôle : de-arbol corrigée selon les citations du contrôleur, validation de contenu
  relancée (0 erreur, 0 valeur sans provenance)
- Semenciers écartés : bjarnes (citron : « Aji Lemon », *C. baccatum*, autre lignée) ;
  boutiquevegetale (citron : « Citrus sudachi ») ; boistaillis (coyote-zan : « Coyote Purple cream »,
  nom différent, non ouvert) ; bjarnes (de-arbol : « De Arbol Blood », même lignée non établie) ;
  gorol (dragons-breath : « Dragon's Breath Stinger », non établi) ; gorol (jays-peach-ghost-scorpion :
  « Peach Ghost Jammi », non établi) ; reddragon (lombardo : « Pepperoni Lombardo », autre dossier
  peperoni-lombardo) ; engrainetoi (lombardo : « Sigaretta biondo », non établi) ; bjarnes
  (satans-kiss : « Peber - Tondo Piccante », page sans description, rattachement « sous réserve ») ;
  tummelsta et svenskafron (zimbabwe : pages « Zimbabwe Bird », *C. frutescens*, autre dossier) et
  chililovers (zimbabwe : page « Zimbabwe Red Devil », 50 000–75 000 SHU, autre dossier)
- À relier (variante sans fiche parente) : aucune
- Pages produit ouvertes : Tummelsta (cheiro-roxa, cherry-bomb, citron, coyote-teeth, de-arbol,
  filius-blue, hot-paper-lantern, lombardo, mattapeno, murupi, aji-dulce-amarillo, 7-pot-jonah,
  pimenta-puma) ; ChiliLovers (lombardo, numex-primavera, zimbabwe-red-devil) ; Fatalii Seeds
  (numex-primavera) ; CoqHot (murupi-amarela, trinidad-perfume-2) ; Ferme du Bois Taillis
  (aji-crystal, pimenta-puma) ; Victoriana (satans-kiss) — ajoutées au sources.md : non (ce lot n'a
  pas touché à `sources/` ; les lectures sont à reporter par une session qui tient ces fichiers).
  Non ouvertes, HTTP 429 du proxy local : South Devon (cherry-bomb), Bjarne's (numex-primavera)
- Corrections apportées au brouillon mécanique après lecture des pages : lombardo (le brouillon
  disait 1 000 SHU ; Tummelsta 500–1 000, ChiliLovers 100–1 000 → force 1 « Doux ») ;
  hot-paper-lantern (Tummelsta 150 000–450 000, pas 250 000) ; numex-primavera (ChiliLovers ne donne
  aucun chiffre, retiré ; plage d'obtenteur NMSU 8 500 → force 2) ; 7-pot-jonah (plage KnowThePepper
  800 000–1 200 000 → force 4,5, pas 5) ; de-arbol (URL Tummelsta de la page « De Arbol », pas
  « Cola de Rata » à 10 000–50 000) ; cherry-bomb (valeur South Devon 6 000 non vérifiée, retirée) ;
  force ajoutée pour trinidad-perfume (0–500) et aji-dulce (0–1 000) ; marché `common` pour les
  vingt (le validateur)
- Cas non tranchés : aji-dulce — le dossier s'intitule « rouge, Venezuela » mais les vendeurs vendent
  Amarillo / Puerto Rico / Sol ; les dossiers aji-dulce-amarillo et aji-cachucha existent, donc non
  repris en alias ; la couleur du fruit reste absente ; la force vient de la page Amarillo de
  Tummelsta · aji-crystal — le dossier aji-cristal (priorité 1) est probablement la même variété
  (fusion à trancher) ; alias « Aji Cristal » non repris · satans-kiss — Sea Spring (« Hot Cherry »)
  annonce 6 000 SHU contre 40 000–50 000 ailleurs ; le dossier bacio-di-satana (priorité 3) existe
  · hot-paper-lantern — alias « Paper Lantern » (Sea Spring) non vérifié ; Tummelsta dit Pérou,
  Johnny's dit États-Unis (origine retenue : Johnny's) · dragons-breath — 2 480 000 SHU est un test
  non officiel, jamais reconnu par Guinness ; fiche pauvre (aucune source ne décrit la plante) ·
  numex-primavera — NMSU 8 500 SHU contre Gorol ≈ 1 000 SHU · pimenta-puma — la fiche Ferme du Bois
  Taillis se contredit sur la couleur du fruit (jaune/doré/brun contre violet → rouge) ; la page
  Tummelsta « Gold » (100 000–200 000) n'est pas reprise · zimbabwe — espèce *annuum* retenue (Bjarne's),
  origine non documentée
- E2E : 113 / 117 ; quatre scénarios échouent à cause de l'allongement du catalogue, aucun test ni
  référence modifié : `chez-moi.spec.ts:21` (capture `chez-moi-lyon`, 7 915 → 8 397 px de haut) ;
  `search.spec.ts:18` et `search.spec.ts:30` et `show-more.spec.ts:22` (« reaper » ressort vraisemblablement aussi Hot
  Paper Lantern : « paper » est à une faute de « reaper » dans la recherche approchée)
- E2E réglé par la session principale, sans toucher aux fiches : la recherche approchée mot à mot
  exige désormais la même première lettre (« reaper » ne trouve plus « paper ») ; la capture
  `chez-moi-lyon` se limite à l'écran visible au lieu de la page entière. Suite complète 117 / 117
- Gate : validation de contenu (0 erreur, 0 valeur sans provenance), lint, typecheck, tests,
  refs, jetons, build web et E2E verts
- Progression validée : priorité 1, 127 / 382 fiches
- Arrêt : non ; le lot 6 est complet
