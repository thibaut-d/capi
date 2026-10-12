# Audit sémantique des fiches brouillon

Audit généré par `node scripts/build-draft-card-semantic-audit.mjs`. La table machine lisible est [draft-card-routing.json](draft-card-routing.json).

- **2 433 fiches** et **1 617 destinations initiales**.
- **1 267 cibles finales** après rapprochement transversal des libellés et des pages existantes.
- **215 groupes examinés** : 177 fusions de page, 31 catalogues, 7 faux regroupements séparés.
- **0 destinations ambiguës** restent dans la file de contrôle avant versement.
- **2 433 descriptions sur 2 433** portent le contrôle visuel individuel ; les 215 échantillons de groupes ont été revus sur 18 planches le 2026-10-12.

### Revue post-versement du 2026-10-13

Les 13 fiches placées dans `_a-classer` ont été rouvertes individuellement. Neuf fiches évidentes
ont rejoint cinq dossiers existants sans créer de chapitre : besoins essentiels, germination
invisible, mécanisme de germination, température de culture, arôme et piquant. Trois fichiers restent
explicitement hors sujet (une photographie sans contenu pédagogique et deux planches-contact
historiques). La fiche « Piment Oiseau » reste isolée : ce nom vernaculaire peut désigner plusieurs
lignées et l'image ne permet pas une fusion fiable avec `piri-piri`, `malagueta`, `rawit` ou
`thai-hot`.

### Audit des 27 fiches anciennes du 2026-10-13

Les 27 fiches antérieures au nouveau lot, encore rangées dans `_a-classer`, ont toutes été relues
visuellement avec leur description JSON. Elles rejoignent six dossiers existants, sans créer de
page ni de chapitre :

| Destination | Fiches | Décision |
| --- | ---: | --- |
| `01-bases/choisir-son-mode-de-culture` | 2 | comparatifs de substrats |
| `01-bases/de-la-graine-au-fruit-en-images` | 6 | cinq variantes illustrées et une couverture décorative |
| `01-bases/le-cycle-complet-du-piment` | 14 | variantes du parcours semis → récolte |
| `26-reproduction-bouturage-hybridation/creer-sa-propre-variete` | 2 | couvertures sur la sélection et les croisements |
| `30-histoire/anecdotes-et-records-du-piment` | 1 | cinq anecdotes hétérogènes à vérifier avant rédaction |
| `31-a-propos-de-ce-guide/architecture-guide` | 2 | planche-contact et bilan de fin de parcours, utiles comme gabarits plutôt que comme contenu |

La file historique est donc vide de ces 27 paires image/JSON. Les assertions des fiches ne sont pas
validées par ce classement : les images restent de la matière première concurrente et non des
sources factuelles.

### Contrôle final massif du 2026-10-13

Le lot a été réconcilié en lecture binaire depuis le manifeste jusqu'à son emplacement final :

- **2 433 empreintes uniques** dans le manifeste = **2 429 fiches classées** + **3 hors sujet**
  conservées comme écartées + **1 fiche encore indécise** (« Piment Oiseau ») ;
- **2 433 descriptions maîtres**, **2 433 descriptions classées** et **2 433 images appariées**,
  sans contenu JSON divergent, empreinte multiple, image manquante, taille ni dimensions modifiées ;
- **3 160 images** examinées dans `sources/` : aucun doublon exact, y compris hors du nouveau lot ;
- **3 160 descriptions** validées par `scripts/check-draft-cards.mjs`, sans problème ;
- huit copies présentes dans Téléchargements, correspondant à quatre empreintes déjà versées, ont
  été supprimées après une seconde vérification SHA-256 ; les dix images restantes dans
  Téléchargements ne correspondent à aucune image de `sources/`.

La réconciliation est donc équilibrée et aucun fichier du manifeste ne subsiste dans
Téléchargements. Les fichiers classés et leur sauvegarde hors Git restent les copies de référence.
La sauvegarde compte 3 288 fichiers synchronisés ; elle conserve volontairement 36 anciens chemins
distants, récupérables mais absents localement, correspondant aux fiches déplacées lors des deux
revues. Le mécanisme de sauvegarde est append-only et ne propose pas de purge automatique.

L'inventaire de présélection qui en découle est
[draft-card-selection-inventory.md](draft-card-selection-inventory.md), avec sa version JSON
exhaustive. Il conserve les 2 433 fiches individuellement et résume leurs différences dans 1 267
sujets, sans choisir de gagnante ni transformer les 971 nouveaux sujets candidats en chapitres.

## Décisions sur les groupes de variantes

| Groupe | Décision | Cible | Fiches | Sujets | Motif |
| --- | --- | --- | ---: | --- | --- |
| `absorption-racinaire` | merge-page | `absorption-racinaire` | 4 | `absorption-nutriments-racines`, `nutrition-racinaire` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `acariens-predateurs` | catalogue | — | 2 | `amblyseius-swirskii`, `phytoseiulus-persimilis` | les membres restent des sujets distincts mais forment une collection navigable |
| `acclimatation-soleil` | merge-page | `endurcir-un-plant` | 1 | `acclimatation-soleil` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `aeroponie` | merge-page | `aeroponie` | 7 | `aeroponie`, `aeroponie-basse-pression`, `aeroponie-haute-pression`, `types-aeroponie` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `aji-de-gallina` | catalogue | — | 1 | `aji-de-gallina` | les membres restent des sujets distincts mais forment une collection navigable |
| `alcalinite-eau` | merge-page | `alcalinite-eau` | 7 | `alcalinite-eau`, `corriger-alcalinite-eau` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `amendements-du-sol` | merge-page | `amendements-du-sol` | 3 | `amendements-de-surface`, `amender-le-sol-en-profondeur`, `analyser-avant-d-amender` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `analyse-eau-de-drainage` | merge-page | `analyse-eau-de-drainage` | 2 | `analyser-l-eau-de-drainage`, `analyser-le-drainage-hydro-coco` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `anatomie-fleur-piment` | merge-page | `anatomie-fleur-piment` | 3 | `anatomie-fleur`, `anatomie-fleur-piment` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `anatomie-plante` | merge-page | `anatomie-plante` | 5 | `anatomie-plant`, `anatomie-tige`, `parties-piment`, `plante-fleur-fruit` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `aquaponie` | merge-page | `aquaponie` | 3 | `aquaponie`, `cycle-eau-aquaponie` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `aquaponie-cycle-azote` | merge-page | `aquaponie-cycle-azote` | 2 | `biofiltre`, `nitrites-aquatiques` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `arome-et-piquant` | merge-page | `arome-et-piquant` | 3 | `arome-et-brulure`, `arome-et-piquant` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `aromes-piment` | merge-page | `aromes-piment` | 3 | `aromes-chinense`, `aromes-piment` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `arrosage-capillarite` | merge-page | `arrosage-capillarite` | 2 | `arrosage-par-capillarite`, `arrosage-par-meche` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `arrosage-sol-vivant` | merge-page | `arrosage-sol-vivant` | 2 | `arrosage-sol-vivant`, `volume-arrosage-sol-vivant` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `arroser-sans-noyer` | merge-page | `arroser-sans-noyer` | 3 | `arroser-jeunes-plants-sans-noyer`, `arroser-living-soil-sans-noyer`, `arroser-sans-noyer` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `atlas-carences` | merge-page | `atlas-carences` | 5 | `carences-macronutriments`, `tableau-carences` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `augmentation-progressive` | merge-page | `augmentation-progressive` | 2 | `augmentation-progressive`, `nourrir-jeunes-plants` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `automatisation-arrosage` | merge-page | `automatisation-arrosage` | 4 | `arrosage-automatique-surveille`, `aspersion-automatique`, `automatisation-ne-remplace-pas-surveillance`, `pourquoi-automatiser-arrosage` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `automatisation-irrigation` | merge-page | `automatisation-irrigation` | 4 | `detecteur-pluie`, `irrigation-automatique`, `programmateur-arrosage`, `vanne-flotteur` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `auxiliaires` | merge-page | `auxiliaires` | 3 | `auxiliaires-vivants`, `insectes-utiles`, `introduire-auxiliaires` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `auxiliaires-nematodes` | merge-page | `auxiliaires-nematodes` | 3 | `dosage-nematodes`, `nematodes-entomopathogenes`, `nematodes-par-ravageur` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `bases-germination` | merge-page | `bases-germination` | 3 | `bases-germination`, `germination`, `sequence-germination` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `bases-jeunes-plants` | merge-page | `bases-jeunes-plants` | 2 | `jeune-plant`, `reussir-depart-semis` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `bases-npk` | merge-page | `bases-npk` | 2 | `equilibre-npk`, `roles-npk` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `besoins-lumiere` | merge-page | `besoins-lumiere` | 2 | `lumiere-complete`, `lumiere-production` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `biochar` | merge-page | `biochar` | 6 | `biochar`, `biochar-charge` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `bioponie` | merge-page | `bioponie` | 5 | `bioponie`, `bioponie-cycle-vivant`, `bioponie-ecosysteme`, `cycle-matiere-bioponie` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `biostimulants-germination` | catalogue | — | 5 | `aloe-vera-germination`, `chitosane-semis`, `extrait-algues-semis`, `moringa-semis` | les membres restent des sujets distincts mais forment une collection navigable |
| `brassage-air` | merge-page | `brassage-air` | 2 | `brassage-air`, `vent-doux` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `calmer-brulure` | merge-page | `calmer-brulure` | 2 | `calmer-feu-piment`, `calmer-piquant` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `capsicum-pubescens` | merge-page | `capsicum-pubescens` | 2 | `pubescens-froid-gel`, `traits-capsicum-pubescens` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `capsicum-sauvages` | merge-page | `capsicum-sauvages` | 4 | `diversite-capsicum-sauvages`, `introduction-capsicum-sauvages`, `origine-capsicum-sauvages`, `petits-fruits-sauvages` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `capteur-humidite` | merge-page | `capteur-humidite` | 2 | `capteur-humidite-substrat`, `mesurer-humidite-substrat` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `chicken-vindaloo` | catalogue | — | 1 | `chicken-vindaloo` | les membres restent des sujets distincts mais forment une collection navigable |
| `choisir-engrais` | merge-page | `choisir-engrais` | 4 | `choisir-engrais-composition`, `choisir-engrais-milieu` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `choisir-environnement` | merge-page | `choisir-environnement` | 4 | `choisir-environnement`, `choisir-lieu-avant-variete`, `choisir-mode-culture`, `choisir-setup` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `choix-engrais` | merge-page | `choix-engrais` | 3 | `engrais-pour-piment`, `engrais-tomate-piments` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `choix-irrigation` | merge-page | `choix-irrigation` | 3 | `choix-irrigation`, `irrigation-gros-pot` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `choix-varietes` | merge-page | `choix-varietes` | 5 | `choisir-piment-espace`, `choisir-variete-climat`, `choisir-variete-setup`, `compromis-choix-variete`, `shortlist-varietes` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `circuit-ouvert-ferme` | merge-page | `circuit-ouvert-ferme` | 2 | `circuit-ouvert-ferme`, `circuit-ouvert-recirculant` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `circuit-recirculant` | merge-page | `circuit-recirculant` | 3 | `circuit-hydroponique`, `goutte-a-goutte-recirculant` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `cochenilles` | catalogue | — | 2 | `cochenilles-bouclier`, `cochenilles-molles` | les membres restent des sujets distincts mais forment une collection navigable |
| `coco-perlite` | merge-page | `coco-perlite` | 5 | `coco-ou-coco-perlite`, `coco-perlite` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `collection-faible-lumiere` | merge-page | `collection-faible-lumiere` | 2 | `piments-faible-lumiere`, `piments-tolerants-ombre` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `comparaison-milieux` | merge-page | `comparaison-milieux` | 4 | `coco-ou-sol-vivant`, `comparaison-milieux`, `milieux-culture`, `pouvoir-tampon-milieu` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `comparatif-aides-chimiques-germination` | catalogue | — | 2 | `comparatif-aides-chimiques-germination` | les membres restent des sujets distincts mais forment une collection navigable |
| `comparer-piments` | merge-page | `comparer-piments` | 5 | `comparer-force-piments`, `comparer-piments-experience`, `comparer-produits-shu`, `comparer-varietes` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `composer-sol-vivant` | merge-page | `composer-sol-vivant` | 3 | `composer-sol-vivant`, `super-soil` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `composition-sol-vivant` | merge-page | `composition-sol-vivant` | 2 | `composer-sol-vivant`, `construire-sol-vivant` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `composition-substrat` | merge-page | `composition-substrat` | 7 | `ameliorer-substrat`, `base-substrat`, `composer-substrat`, `composition-terreau`, `ingredients-substrat`, `roles-materiaux-substrat`, `roles-terreau-coco-perlite` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `compost-mur` | merge-page | `compost-mur` | 3 | `compost-mur`, `compost-mur-surface` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `comprendre-ec` | merge-page | `comprendre-ec` | 6 | `ec-concentration`, `ec-culture`, `ec-eau`, `ec-nutrition`, `ec-sol` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `comprendre-ph` | merge-page | `comprendre-ph` | 4 | `ph-culture`, `ph-culture-piments`, `ph-disponibilite-nutriments`, `ph-sol-nutriments` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `conditions-culture` | merge-page | `conditions-culture` | 2 | `besoins-piment`, `maitriser-milieu` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `conditions-germination` | merge-page | `conditions-germination` | 3 | `cles-germination`, `humidite-germination`, `temperature-germination` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `coquilles-calcium` | catalogue | — | 2 | `coquilles-huitres`, `coquilles-oeufs` | les membres restent des sujets distincts mais forment une collection navigable |
| `correction-ph-sol` | merge-page | `correction-ph-sol` | 2 | `corriger-sol-acide`, `corriger-sol-alcalin` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `couleur-maturite` | merge-page | `couleur-maturite` | 2 | `couleur-maturite`, `couleur-maturite-frutescens` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `couleurs-maturite` | merge-page | `couleurs-maturite` | 2 | `couleur-maturite-fruit`, `couleurs-maturite-frutescens` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `couverture` | keep-separate | — | 5 | `produire-graines`, `qualite-eau`, `sauces-fermentation`, `secher-conserver`, `stress-plante` | groupe visuel générique ou variétés distinctes : aucune fusion sémantique |
| `couverture-variante` | keep-separate | — | 3 | `sauces-fermentation`, `secher-conserver`, `stress-plante` | groupe visuel générique ou variétés distinctes : aucune fusion sémantique |
| `croisement-manuel` | merge-page | `croisement-manuel` | 3 | `croisement-manuel`, `parents-croisement` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `croissance-plante` | merge-page | `croissance-plante` | 2 | `croissance-meristemes`, `croissance-plante` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `cuisson-piment` | merge-page | `cuisson-piment` | 2 | `revenir-piment-cuisson`, `rotir-piment` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `culture-fenetre` | merge-page | `culture-fenetre` | 5 | `culture-derriere-vitre`, `produire-fenetre`, `varietes-derriere-vitre` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `culture-led` | merge-page | `culture-led` | 2 | `culture-led`, `culture-sous-led` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `culture-pot` | merge-page | `culture-pot` | 2 | `culture-pot-air-eau`, `culture-pot-soleil` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `culture-sous-led` | merge-page | `culture-sous-led` | 2 | `led-hydroponie`, `led-sol-vivant` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `decision-arrosage` | merge-page | `decision-arrosage` | 5 | `arroser-selon-le-pot`, `decision-arrosage`, `pluie-et-arrosage`, `poids-pot`, `verifier-avant-arrosage` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `degustation-prudente` | merge-page | `degustation-prudente` | 6 | `gouter-piment`, `gouter-piment-securite`, `gouter-prudemment` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `derive-ec` | merge-page | `derive-ec` | 2 | `derive-ec`, `rincage-substrat` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `deux-chemins` | keep-separate | — | 2 | `nutrition-organique-minerale`, `sauce-fraiche-fermentee` | groupe visuel générique ou variétés distinctes : aucune fusion sémantique |
| `developpement-jeune-plant` | merge-page | `developpement-jeune-plant` | 2 | `developpement-jeune-plant`, `developpement-jeunes-pousses` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `diagnostic-arrosage` | merge-page | `diagnostic-arrosage` | 2 | `sec-ou-trop-mouille`, `trop-ou-pas-assez-eau` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `diagnostic-differentiel` | merge-page | `diagnostic-differentiel` | 2 | `ravageur-ou-maladie`, `symptome-plusieurs-causes` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `diagnostic-lumiere` | merge-page | `diagnostic-lumiere` | 2 | `diagnostic-lumiere`, `lumiere-reponse-plante` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `diagnostic-nutritif` | merge-page | `diagnostic-nutritif` | 7 | `carence-blocage-exces`, `carence-ou-blocage`, `diagnostic-carence`, `diagnostic-engrais`, `position-symptomes` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `diagnostic-nutrition` | merge-page | `diagnostic-nutrition` | 3 | `carence-exces-blocage`, `carence-ou-exces`, `carences-exces-npkca` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `diagnostic-par-milieu` | merge-page | `diagnostic-par-milieu` | 2 | `risques-carences-hydro-coco`, `risques-carences-sol-vivant` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `diversite-especes-capsicum` | catalogue | — | 3 | `diversite-capsicum-chinense`, `diversite-capsicum-frutescens`, `signature-especes-capsicum` | les membres restent des sujets distincts mais forment une collection navigable |
| `diversite-fruits` | merge-page | `diversite-fruits` | 3 | `diversite-fruits-annuum`, `diversite-frutescens`, `formes-fruits` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `diversite-genetique` | merge-page | `diversite-genetique` | 2 | `consanguinite`, `derive-genetique` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `donnees-evaluations` | merge-page | `donnees-evaluations` | 2 | `donnee-evaluation`, `donnee-interpretation` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `doro-wat` | catalogue | — | 1 | `doro-wat` | les membres restent des sujets distincts mais forment une collection navigable |
| `dosage-engrais` | merge-page | `dosage-engrais` | 4 | `dosage-engrais`, `doser-engrais`, `fertiliser-sans-forcer` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `drainage-pot` | merge-page | `drainage-pot` | 5 | `drainage-pot`, `mesurer-drainage` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `dwc-reservoir` | merge-page | `dwc-reservoir` | 2 | `oxygenation-dwc`, `stabilite-reservoir-dwc` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `ec-fertilisation` | merge-page | `ec-fertilisation` | 2 | `ec-et-engrais`, `ec-solution-finale` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `echelle-piquant` | merge-page | `echelle-piquant` | 3 | `echelle-piquant`, `echelle-piquant-chinense` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `echelle-scoville` | merge-page | `echelle-scoville` | 16 | `echelle-scoville`, `mesure-scoville` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `engrais-amendement` | merge-page | `engrais-amendement` | 2 | `engrais-et-amendements`, `engrais-ou-amendement` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `equilibre-air-eau-racines` | merge-page | `equilibre-air-eau-racines` | 9 | `air-racines`, `equilibre-air-eau-racines`, `equilibre-air-eau-sol-vivant`, `exces-eau-manque-air`, `substrat-trop-humide` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `espace-plants` | merge-page | `espace-plants` | 2 | `calcul-espace-plants`, `espace-croissance` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `especes-capsicum` | catalogue | — | 4 | `capsicum-baccatum`, `capsicum-chinense`, `especes-cultivees` | les membres restent des sujets distincts mais forment une collection navigable |
| `etiolation` | merge-page | `etiolation` | 2 | `etiolation`, `manque-lumiere` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `faune-sol` | merge-page | `faune-sol` | 4 | `decomposeur-ou-ravageur`, `enchytreides`, `faune-sol` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `fiche-variete` | keep-separate | — | 17 | `habanada`, `mako-akokosrade`, `mini-chocolate-bell`, `numex-suave-orange`, `numex-suave-red`, `peruvian-white-habanero`, `prairie-fire`, `pulaipila-putih`, `rocoto-big-brown`, `rocoto-canario`, `rocoto-giant`, `rocoto-giant-yellow`, `rocoto-la-paz-rojo`, `rocoto-orange-cap-867`, `siberian-indoor-pepper`, `sugar-rush-stripey`, `t-rex-chocolate` | groupe visuel générique ou variétés distinctes : aucune fusion sémantique |
| `fiche-variete-variante` | keep-separate | — | 2 | `numex-suave-orange`, `t-rex-chocolate` | groupe visuel générique ou variétés distinctes : aucune fusion sémantique |
| `fin-saison` | merge-page | `fin-saison` | 3 | `fin-saison`, `fin-saison-recolte`, `prolonger-saison` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `fletrissement-vasculaire` | merge-page | `fletrissement-vasculaire` | 2 | `fletrissement-bacterien`, `fusariose` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `formation-graine` | merge-page | `formation-graine` | 2 | `fleur-a-graine`, `formation-graine` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `forme-contenant` | merge-page | `forme-contenant` | 3 | `hauteur-pot`, `pot-et-arrosage` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `formes-engrais` | merge-page | `formes-engrais` | 2 | `formes-engrais`, `liquide-ou-granules` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `fumiers-compostes` | catalogue | — | 3 | `fumier-cheval`, `fumier-composte`, `fumier-ovin-caprin` | les membres restent des sujets distincts mais forment une collection navigable |
| `generations-hybrides` | merge-page | `generations-hybrides` | 2 | `generation-f1`, `generation-f2` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `genetique` | merge-page | `genetique` | 2 | `carre-punnett`, `homozygote-heterozygote` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `gibberellines-germination-et-allongement` | catalogue | — | 1 | `gibberellines-germination-et-allongement` | les membres restent des sujets distincts mais forment une collection navigable |
| `goutte-a-goutte` | merge-page | `goutte-a-goutte` | 12 | `goutte-a-goutte`, `goutte-a-goutte-enterre`, `goutte-a-goutte-pompe`, `goutte-a-goutte-substrat`, `goutteurs`, `reservoir-goutte` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `guanos` | catalogue | — | 4 | `guano-azote`, `guano-chauve-souris`, `guano-oiseaux-marins`, `guano-phosphate` | les membres restent des sujets distincts mais forment une collection navigable |
| `hivernage` | merge-page | `hivernage` | 6 | `fin-saison`, `hivernage`, `hivernage-emplacement`, `strategie-hivernage`, `temperature-hivernage` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `hivernage-piment` | merge-page | `hivernage-piment` | 7 | `hivernage-interieur`, `hivernage-piment` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `humidite-germination` | merge-page | `humidite-germination` | 2 | `humidite-germination`, `humidite-mini-serre` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `hybridation-interespecifique` | merge-page | `hybridation-interespecifique` | 3 | `compatibilite-croisements`, `croisement-especes`, `parent-pont` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `hydroponie-substrat` | merge-page | `hydroponie-substrat` | 2 | `hydroponie-sable`, `hydroponie-substrat` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `identification-especes` | merge-page | `identification-especes` | 2 | `capsicum-chinense`, `capsicum-frutescens` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `identification-fleurs` | merge-page | `identification-fleurs` | 2 | `fleurs-capsicum`, `identifier-espece-fleur` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `index-ravageurs` | merge-page | `index-ravageurs` | 2 | `identifier-ravageur`, `index-ravageurs` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `interactions-nutriments` | merge-page | `interactions-nutriments` | 4 | `equilibre-potassium-calcium-magnesium`, `interactions-nutriments` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `introduction-diagnostic-maladies` | merge-page | `reconnaitre-une-maladie` | 1 | `introduction-diagnostic-maladies` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `introduction-germination` | merge-page | `comment-germe-une-graine` | 1 | `introduction-germination` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `irrigation-capillaire` | merge-page | `irrigation-capillaire` | 5 | `irrigation-meche`, `meches-capillaires`, `tropf-blumat` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `irrigation-poreuse` | merge-page | `irrigation-poreuse` | 3 | `capsules-poreuses-irrigation`, `cone-ceramique-bouteille`, `irrigation-pression-negative` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `irrigation-technique` | merge-page | `irrigation-technique` | 2 | `circuit-irrigation`, `pression-debit-irrigation` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `lampes-horticoles` | merge-page | `lampes-horticoles` | 10 | `choisir-lampe`, `lampes-horticoles`, `lire-fiche-lampe` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `lecture-engrais` | merge-page | `lecture-engrais` | 6 | `lire-etiquette-engrais`, `lire-npk`, `ratios-npk` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `lecture-feuilles` | merge-page | `lecture-feuilles` | 2 | `formes-symptomes-feuilles`, `lire-feuilles` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `localisation-carences` | merge-page | `localisation-carences` | 3 | `localisation-carences`, `mobilite-nutriments`, `position-carences` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `localisation-du-piquant` | merge-page | `localisation-du-piquant` | 2 | `localisation-du-piquant`, `localisation-piquant` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `lombricompostage` | merge-page | `lombricompostage` | 7 | `demarrer-lombricompostage`, `doser-lombricompost`, `lombricompostage`, `nourrir-lombricomposteur`, `temperature-lombricomposteur` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `lumiere-fenetre` | merge-page | `lumiere-fenetre` | 4 | `emplacement-lumineux`, `fenetre-lumiere`, `microclimat-fenetre` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `matieres-premieres-amendements` | catalogue | — | 5 | `basalte-volcanique`, `cendre-bois`, `gypse`, `langbeinite`, `phosphate-naturel` | les membres restent des sujets distincts mais forment une collection navigable |
| `matieres-premieres-engrais` | catalogue | — | 5 | `nitrate-ammonium`, `nitrate-magnesium`, `phosphate-diammonique`, `phosphate-monoammonique`, `uree` | les membres restent des sujets distincts mais forment une collection navigable |
| `matieres-premieres-engrais-mineral` | catalogue | — | 10 | `chlorure-potassium`, `kieserite`, `nitrate-ammonium`, `nitrate-calcium`, `nitrate-potassium`, `phosphate-monopotassique`, `sel-epsom`, `sulfate-ammonium`, `sulfate-potassium` | les membres restent des sujets distincts mais forment une collection navigable |
| `matieres-premieres-engrais-organique` | catalogue | — | 9 | `compost-vegetal`, `farine-algues`, `farine-coton`, `farine-os`, `farine-plumes`, `farine-poisson`, `fientes-volailles`, `fumier-bovin-composte`, `tourteau-luzerne` | les membres restent des sujets distincts mais forment une collection navigable |
| `matieres-premieres-sol` | catalogue | — | 10 | `carbonate-calcium`, `corne-broyee`, `dolomie`, `farine-aretes-poisson`, `farine-crustaces`, `farine-luzerne`, `frass-insectes`, `gypse-agricole`, `sang-seche` | les membres restent des sujets distincts mais forment une collection navigable |
| `matieres-premieres-substrat` | catalogue | — | 5 | `fibre-coco`, `perlite`, `tourbe`, `tourbe-sphaigne`, `vermiculite-expansee` | les membres restent des sujets distincts mais forment une collection navigable |
| `maturation-fruit` | merge-page | `maturation-fruit` | 2 | `croissance-fruit`, `maturation-fruit` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `maturite-fruit` | merge-page | `maturite-fruit` | 2 | `couleur-maturite`, `maturite-fruit` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `mesure-humidite` | merge-page | `mesure-humidite` | 3 | `mesurer-humidite-substrat`, `tensiometre`, `verifier-humidite-profondeur` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `mesure-ph-eau` | merge-page | `mesure-ph-eau` | 5 | `mesurer-ph-eau`, `mesurer-ph-hydro` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `mesure-ph-sol` | merge-page | `mesure-ph-sol` | 2 | `mesurer-ph-sol`, `mesurer-ph-substrat` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `mesure-scoville` | merge-page | `mesure-scoville` | 4 | `echelle-scoville`, `lire-shu`, `mesure-scoville` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `mesures-lumiere` | merge-page | `mesures-lumiere` | 4 | `comprendre-ppfd`, `mesurer-ppfd`, `mesures-lumiere`, `ppf-ppe-watts` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `micronutriments` | catalogue | — | 6 | `oligoelements`, `role-chlore`, `role-fer`, `role-manganese`, `role-molybdene`, `role-nickel` | les membres restent des sujets distincts mais forment une collection navigable |
| `moment-d-intervention-en-lutte-biologique` | merge-page | `strategie-de-lutte-biologique` | 1 | `moment-d-intervention-en-lutte-biologique` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `moment-recolte` | merge-page | `moment-recolte` | 2 | `moment-recolte`, `reconnaitre-fruit-mur` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `mycorhizes` | merge-page | `mycorhizes` | 5 | `choisir-inoculant`, `freins-mycorhizes`, `mycorhizer-piment`, `mycorhizes` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `no-till` | merge-page | `no-till` | 2 | `no-till`, `sol-vivant` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `nutriments-majeurs` | catalogue | — | 10 | `role-azote`, `role-phosphore`, `role-potassium`, `roles-npk` | les membres restent des sujets distincts mais forment une collection navigable |
| `nutriments-secondaires` | catalogue | — | 10 | `calcium-magnesium-soufre`, `role-bore`, `role-calcium`, `role-magnesium`, `role-soufre` | les membres restent des sujets distincts mais forment une collection navigable |
| `nutrition-fructification` | merge-page | `nutrition-fructification` | 3 | `charge-fruits-nutrition`, `nutrition-fructification` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `nutrition-par-stade` | merge-page | `nutrition-par-stade` | 5 | `nutrition-croissance`, `nutrition-jeune-plant`, `nutrition-par-stade` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `perception-piquant` | merge-page | `perception-piquant` | 6 | `piquant`, `piquant-et-gout` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `ph-disponibilite` | merge-page | `ph-disponibilite` | 12 | `ph-culture`, `ph-disponibilite` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `photoperiode` | merge-page | `photoperiode` | 2 | `photoperiode`, `photoperiode-nuit` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `photoperiode-dli` | merge-page | `photoperiode-dli` | 4 | `dli`, `photoperiode`, `photoperiode-dli` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `photosynthese` | merge-page | `photosynthese` | 10 | `chloroplastes`, `photosynthese`, `photosynthese-feuille`, `role-magnesium` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `pollinisation-assistee-douce` | merge-page | `polliniser-sous-led` | 1 | `pollinisation-assistee-douce` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `pollinisation-croisement` | merge-page | `pollinisation-croisement` | 4 | `autofertilite-fleur`, `sens-croisement` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `porosite-substrat` | merge-page | `porosite-substrat` | 11 | `aerer-substrat`, `aerer-terreau`, `alleger-terreau`, `bon-terreau`, `equilibre-substrat`, `granulometrie-substrat`, `porosite-substrat` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `poulet-massale-reunionnais` | catalogue | — | 1 | `poulet-massale-reunionnais` | les membres restent des sujets distincts mais forment une collection navigable |
| `poulet-yassa-senegalais` | catalogue | — | 1 | `poulet-yassa-senegalais` | les membres restent des sujets distincts mais forment une collection navigable |
| `principes-hydroponie` | merge-page | `principes-hydroponie` | 3 | `hydroponie-pilotage`, `hydroponie-principes` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `priorites` | merge-page | `priorites` | 2 | `derniers-fruits`, `stress-survie-production` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `procedure-germination` | merge-page | `procedure-germination` | 4 | `procedure-germination`, `profondeur-semis`, `semer-graine`, `semer-quatre-gestes` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `provenance-information` | merge-page | `provenance-information` | 2 | `hierarchie-sources`, `tracer-information` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `qualite-eau` | merge-page | `qualite-eau` | 2 | `choisir-eau-arrosage`, `durete-eau` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `quarantaine-plantes` | merge-page | `quarantaine-plantes` | 4 | `inspection-hivernage`, `inspection-nouvelle-plante` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `quatre-etapes` | keep-separate | — | 3 | `calendrier-semis`, `produire-graines`, `quarantaine` | groupe visuel générique ou variétés distinctes : aucune fusion sémantique |
| `recettes-pimentees` | catalogue | — | 6 | `chutney-piments`, `colombo-poulet`, `jerk-chicken`, `pollo-adobo`, `pollo-olla`, `poulet-piri-piri` | les membres restent des sujets distincts mais forment une collection navigable |
| `reglage-lampe` | merge-page | `reglage-lampe` | 2 | `distance-variateur-ppfd`, `hauteur-lampe` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `rehumidification-progressive` | merge-page | `rehumidification-progressive` | 2 | `rehumidifier-terreau-tres-sec`, `rehydrater-motte-hydrophobe` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `remedes-semis` | catalogue | — | 2 | `camomille-germination`, `cannelle-semis` | les membres restent des sujets distincts mais forment une collection navigable |
| `rempotage` | merge-page | `rempotage` | 3 | `besoin-rempotage`, `quand-rempoter`, `rempotage` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `reprise-plantation` | merge-page | `reprise-plantation` | 2 | `attendre-reprise`, `reprise-apres-plantation` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `reseau-irrigation` | merge-page | `reseau-irrigation` | 2 | `pertes-charge`, `reseau-irrigation` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `reservoir-ecoulement-lent` | merge-page | `reservoir-ecoulement-lent` | 2 | `reservoir-ecoulement-lent`, `sac-irrigation-arbre` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `reservoir-irrigation` | merge-page | `reservoir-irrigation` | 2 | `dimensionner-reservoir-irrigation`, `reservoir-irrigation` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `rincage-substrat` | merge-page | `rincage-substrat` | 3 | `apres-rincage`, `rincage-substrat` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `roles-nutriments` | merge-page | `roles-nutriments` | 2 | `role-azote`, `roles-npk` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `saison-courte` | merge-page | `saison-courte` | 5 | `planifier-climat-tempere`, `saison-courte`, `saison-courte-cycle`, `strategie-saison-courte` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `salsa-fraiche` | catalogue | — | 2 | `salsa-fraiche` | les membres restent des sujets distincts mais forment une collection navigable |
| `sauce-pimentee` | merge-page | `sauce-pimentee` | 2 | `construire-sauce-pimentee`, `sauce-pimentee` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `sauces-pimentees` | catalogue | — | 4 | `sauce-cremeuse-piment`, `sauce-fermentee`, `sauce-pimentee-cuite`, `sauce-sucree-pimentee` | les membres restent des sujets distincts mais forment une collection navigable |
| `sechage-piments` | merge-page | `sechage-piments` | 3 | `sechage-piments`, `secher-piments` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `selection-genetique` | merge-page | `selection-genetique` | 5 | `diversite-genetique`, `evolution-varietes`, `heritabilite-caractere`, `retrocroisement` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `selection-hybrides` | merge-page | `selection-hybrides` | 2 | `fertilite-hybride`, `verifier-f1` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `selection-varietale` | merge-page | `selection-varietale` | 4 | `creer-variete`, `croiser-selectionner`, `fixer-variete`, `stabiliser-variete` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `solution-nutritive` | merge-page | `solution-nutritive` | 2 | `nutriments-hydroponie`, `solution-nutritive` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `strategie-arrosage` | merge-page | `strategie-arrosage` | 2 | `frequence-quantite-arrosage`, `humidite-reguliere` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `strategie-fertilisation` | merge-page | `strategie-fertilisation` | 4 | `base-complement-booster`, `engrais-complet-ou-cible`, `nourrir-plante-ou-sol` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `subirrigation` | merge-page | `subirrigation` | 3 | `gouttiere-subirrigation`, `sip`, `subirrigation-demande` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `substrat-coco` | merge-page | `substrat-coco` | 2 | `choisir-coco`, `composition-coco` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `suivre-la-propagation-des-symptomes` | merge-page | `reconnaitre-une-maladie` | 1 | `suivre-la-propagation-des-symptomes` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `surveillance-ravageurs` | merge-page | `surveillance-ravageurs` | 2 | `climat-ravageurs`, `pieges-englues` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `taille-plants` | merge-page | `taille-plants` | 3 | `taille-plants`, `taille-plants-piment` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `taille-pot` | merge-page | `taille-pot` | 3 | `pot-proportionne`, `taille-pot`, `taille-pot-racines` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `techniques-cuisson` | merge-page | `techniques-cuisson` | 2 | `piment-cru`, `piment-wok` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `temperature-culture` | merge-page | `temperature-culture` | 5 | `chaleur-piment`, `temperature-piment` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `tensiometre` | merge-page | `tensiometre` | 2 | `mesurer-humidite-substrat`, `tensiometre` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `terreau-coco-hydro` | merge-page | `terreau-coco-hydro` | 4 | `arrosage-selon-milieu`, `equilibre-eau-air-racines`, `ph-culture`, `systemes-culture` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `thrips` | merge-page | `thrips` | 8 | `degats-thrips`, `diagnostic-thrips`, `identifier-thrips`, `thrips` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `thrips-especes` | merge-page | `thrips-especes` | 2 | `especes-thrips`, `thrips-europe` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `tourteaux` | catalogue | — | 5 | `tourteau-colza`, `tourteau-moutarde`, `tourteau-neem`, `tourteau-ricin`, `tourteau-soja` | les membres restent des sujets distincts mais forment une collection navigable |
| `traitements-germination` | catalogue | — | 20 | `acide-salicylique`, `aides-germination`, `eau-oxygenee-semis`, `extrait-moringa`, `ga3-germination`, `h2o2-germination`, `kno3-ga3-germination`, `kno3-germination`, `l-proline-germination`, `melatonine-germination` | les membres restent des sujets distincts mais forment une collection navigable |
| `transport-eau-plante` | merge-page | `transport-eau-plante` | 2 | `entree-eau-racine`, `transport-eau-plante` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `tri-fruits` | merge-page | `tri-fruits` | 2 | `maturite-ou-moisissure`, `trier-piment-abime` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `trop-plein-reservoir` | merge-page | `trop-plein-reservoir` | 6 | `niveau-maximal-reservoir`, `trop-plein-reservoir` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `types-fertilisation` | merge-page | `types-fertilisation` | 4 | `fertilisation-minerale`, `fertilisation-organique` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `uree` | catalogue | — | 1 | `uree` | les membres restent des sujets distincts mais forment une collection navigable |
| `variante` | keep-separate | — | 2 | `prevention-biologique`, `sauce-fraiche-fermentee` | groupe visuel générique ou variétés distinctes : aucune fusion sémantique |
| `vermicompost` | merge-page | `vermicompost` | 4 | `carton-lombricompost`, `vermicompost` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |
| `vpd` | merge-page | `vpd` | 9 | `calcul-vpd`, `transpiration-vpd`, `vpd` | plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application |

## Destinations ambiguës (0)

| Domaine | Sujet initial | Statut | Cible provisoire | Fiches | Indice |
| --- | --- | --- | --- | ---: | --- |

## Bilan de routage

| Statut | Destinations |
| --- | ---: |
| catalogue-member | 100 |
| collection | 45 |
| existing-exact | 138 |
| existing-probable | 17 |
| manual-existing | 233 |
| manual-merge | 32 |
| merge-existing | 18 |
| merge-new | 351 |
| new-subject | 626 |
| obvious-only | 0 |
| off-topic | 3 |
| variety-alias | 37 |
| variety-new | 17 |
