#!/usr/bin/env node
// Audite les destinations sémantiques des fiches brouillon et produit une table de routage.
// Usage : node scripts/build-draft-card-semantic-audit.mjs [--check]

import { promises as fs } from 'node:fs';
import path from 'node:path';

const root = path.resolve('.');
const cardsDir = path.join(root, 'docs/content/draft-cards');
const guideDir = path.join(root, 'sources/guide');
const routePath = path.join(root, 'docs/content/draft-card-routing.json');
const reportPath = path.join(root, 'docs/content/draft-card-semantic-audit.md');
const sampleManifestPath = path.join(root, 'tmp/draft-card-semantic-audit-manifest.json');
const sourceManifestPath = path.join(root, 'tmp/draft-cards-2026-10-10-manifest.json');
const check = process.argv.includes('--check');
const collator = new Intl.Collator('fr', { sensitivity: 'base', numeric: true });
const compare = (a, b) => collator.compare(a, b);

const KEEP_SEPARATE = new Set([
  'couverture', 'couverture-variante', 'deux-chemins', 'fiche-variete',
  'fiche-variete-variante', 'quatre-etapes', 'variante',
]);

const CATALOGUE_GROUPS = new Set([
  'acariens-predateurs', 'biostimulants-germination', 'cochenilles', 'coquilles-calcium',
  'diversite-especes-capsicum', 'especes-capsicum',
  'fumiers-compostes', 'guanos', 'matieres-premieres-amendements',
  'matieres-premieres-engrais', 'matieres-premieres-engrais-mineral',
  'matieres-premieres-engrais-organique', 'matieres-premieres-sol',
  'matieres-premieres-substrat', 'micronutriments', 'nutriments-majeurs',
  'nutriments-secondaires', 'recettes-pimentees', 'remedes-semis', 'sauces-pimentees',
  'tourteaux', 'traitements-germination',
]);

const ROUTE_OVERRIDES = new Map(Object.entries({
  // Seconde passe transversale : collisions lexicales confirmées par les résumés et messages clés.
  '02-graines-et-germination/aides-germination': ['02-graines-et-germination', 'aider-germination'],
  '02-graines-et-germination/ga3-germination': ['02-graines-et-germination', 'ga3-et-germination'],
  '02-graines-et-germination/humidite-germination': ['02-graines-et-germination', 'humidite-germination'],
  '05-contenants-et-rempotage/espacement-plants': ['05-contenants-et-rempotage', 'espace-plants'],
  '06-lumiere/regler-lampe': ['06-lumiere', 'reglage-lampe'],
  '07-temperature-humidite-et-climat/froid-ou-gel': ['07-temperature-humidite-et-climat', 'froid-et-gel'],
  '07-temperature-humidite-et-climat/fin-saison': ['07-temperature-humidite-et-climat', 'fin-saison'],
  '07-temperature-humidite-et-climat/reveil-printemps': ['07-temperature-humidite-et-climat', 'reprise-printemps'],
  '08-eau-et-arrosage/arrosage-goutte-a-goutte': ['08-eau-et-arrosage', 'goutte-a-goutte'],
  '08-eau-et-arrosage/arrosage-manuel-uniforme': ['08-eau-et-arrosage', 'arrosage-uniforme'],
  '08-eau-et-arrosage/equilibre-eau-air': ['08-eau-et-arrosage', 'equilibre-air-eau-racines'],
  '08-eau-et-arrosage/mesurer-humidite-substrat': ['08-eau-et-arrosage', 'mesure-humidite'],
  '09-ph-et-ec/comprendre-ec': ['09-ph-et-ec', 'comprendre-l-ec'],
  '09-ph-et-ec/ec-concentration': ['09-ph-et-ec', 'comprendre-l-ec'],
  '09-ph-et-ec/ec-culture': ['09-ph-et-ec', 'comprendre-l-ec'],
  '09-ph-et-ec/ec-eau': ['09-ph-et-ec', 'comprendre-l-ec'],
  '09-ph-et-ec/ec-nutrition': ['09-ph-et-ec', 'comprendre-l-ec'],
  '09-ph-et-ec/ec-sol': ['09-ph-et-ec', 'comprendre-l-ec'],
  '09-ph-et-ec/ph-culture': ['09-ph-et-ec', 'comprendre-le-ph'],
  '09-ph-et-ec/ph-culture-piments': ['09-ph-et-ec', 'comprendre-le-ph'],
  '09-ph-et-ec/ph-disponibilite-nutriments': ['09-ph-et-ec', 'comprendre-le-ph'],
  '09-ph-et-ec/ph-sol-nutriments': ['09-ph-et-ec', 'comprendre-le-ph'],
  '10-nutrition/cal-mag': ['10-nutrition', 'calmag'],
  '10-nutrition/engrais-pour-piment': ['10-nutrition', 'choisir-engrais'],
  '10-nutrition/engrais-tomate-piments': ['10-nutrition', 'choisir-engrais'],
  '10-nutrition/macro-microelements': ['10-nutrition', 'macro-micronutriments'],
  '10-nutrition/roles-npk': ['10-nutrition', 'nutriments-majeurs'],
  '11-terreau/choisir-terreau': ['11-terreau', 'choisir-son-terreau'],
  '13-living-soil-et-no-till/composer-sol-vivant': ['13-living-soil-et-no-till', 'composer-sol-vivant'],
  '13-living-soil-et-no-till/construire-sol-vivant': ['13-living-soil-et-no-till', 'composer-sol-vivant'],
  '14-hydroponie/aquaponie-cycle': ['14-hydroponie', 'aquaponie-cultiver-avec-des-poissons'],
  '14-hydroponie/biofiltre': ['14-hydroponie', 'aquaponie-cultiver-avec-des-poissons'],
  '14-hydroponie/nitrites-aquatiques': ['14-hydroponie', 'aquaponie-cultiver-avec-des-poissons'],
  '16-environnements/culture-led': ['16-environnements', 'cultiver-sous-led'],
  '16-environnements/led-sol-vivant': ['16-environnements', 'cultiver-sous-led'],
  '19-fructification-et-maturation/couleur-maturite': ['19-fructification-et-maturation', 'changement-de-couleur'],
  '19-fructification-et-maturation/couleur-maturite-fruit': ['19-fructification-et-maturation', 'changement-de-couleur'],
  '19-fructification-et-maturation/couleur-maturite-frutescens': ['19-fructification-et-maturation', 'changement-de-couleur'],
  '19-fructification-et-maturation/couleurs-maturite-frutescens': ['19-fructification-et-maturation', 'changement-de-couleur'],
  '19-fructification-et-maturation/croissance-fruit': ['19-fructification-et-maturation', 'croissance-du-fruit'],
  '19-fructification-et-maturation/maturation-fruit': ['19-fructification-et-maturation', 'maturation'],
  '19-fructification-et-maturation/maturite-fruit': ['19-fructification-et-maturation', 'maturation'],
  '19-fructification-et-maturation/fleur-au-fruit': ['19-fructification-et-maturation', 'de-la-fleur-au-fruit'],
  '20-recolte-et-conservation/sechage-piments': ['20-recolte-et-conservation', 'secher-des-piments'],
  '20-recolte-et-conservation/secher-piments': ['20-recolte-et-conservation', 'secher-des-piments'],
  '23-diagnostic-lire-la-plante/carence-exces-blocage': ['23-diagnostic-lire-la-plante', 'diagnostic-nutritif'],
  '23-diagnostic-lire-la-plante/carence-ou-exces': ['23-diagnostic-lire-la-plante', 'diagnostic-nutritif'],
  '23-diagnostic-lire-la-plante/carences-exces-npkca': ['23-diagnostic-lire-la-plante', 'diagnostic-nutritif'],
  '23-diagnostic-lire-la-plante/diagnostic-nutrition': ['23-diagnostic-lire-la-plante', 'diagnostic-nutritif'],
  '24-maladies-ravageurs-lutte/dosage-nematodes': ['24-maladies-ravageurs-lutte', 'nematodes-auxiliaires'],
  '24-maladies-ravageurs-lutte/nematodes-entomopathogenes': ['24-maladies-ravageurs-lutte', 'nematodes-auxiliaires'],
  '24-maladies-ravageurs-lutte/nematodes-par-ravageur': ['24-maladies-ravageurs-lutte', 'nematodes-auxiliaires'],
  '27-science-du-piquant/echelle-scoville': ['27-science-du-piquant', 'echelle-de-scoville'],
  '27-science-du-piquant/mesure-scoville': ['27-science-du-piquant', 'echelle-de-scoville'],
  '28-biologie-de-la-plante/cycle-piment': ['01-bases', 'le-cycle-complet-du-piment'],
  '29-botanique/anatomie-fleur-piment': ['29-botanique', 'anatomie-fleur'],
  '29-botanique/diversite-capsicum': ['29-botanique', 'le-monde-des-capsicum'],
  '29-botanique/diversite-capsicum-chinense': ['29-botanique', 'capsicum-chinense'],
  '29-botanique/diversite-capsicum-frutescens': ['29-botanique', 'capsicum-frutescens'],
  '29-botanique/especes-cultivees': ['29-botanique', 'les-especes-cultivees'],
  '29-botanique/signature-especes-capsicum': ['29-botanique', 'differences-entre-especes'],
  'collections/piments-fenetre': ['collections', 'piments-qui-produisent-derriere-une-fenetre-sans-led'],
  'collections/piments-pour-fenetre': ['collections', 'piments-qui-produisent-derriere-une-fenetre-sans-led'],
  '08-eau-et-arrosage/introduction-bon-arrosage': ['08-eau-et-arrosage', 'decision-arrosage'],
  '10-nutrition/introduction-nutriments': ['10-nutrition', 'nutriments-majeurs'],
  '12-coco/introduction-coco': ['12-coco', 'substrat-coco'],
  '21-cuisine/introduction-fermentation': ['21-cuisine', 'sauces-et-fermentation'],
  '27-science-du-piquant/introduction-capsaicine-brulure': ['27-science-du-piquant', 'capsaicine-et-brulure'],
  '28-biologie-de-la-plante/introduction-cycle-plante': ['28-biologie-de-la-plante', 'cycle-vie-piment'],
  '29-botanique/introduction-capsicum-sauvages': ['29-botanique', 'capsicum-sauvages'],
  '30-histoire/introduction-origines-diversite': ['30-histoire', 'origines-et-diversite'],
  '01-bases/decouvrir-piment': ['01-bases', 'de-la-graine-au-fruit-en-images'],
  '01-bases/demarrer-culture': ['01-bases', 'un-premier-piment-facile'],
  '01-bases/pourquoi-cultiver': ['01-bases', 'le-cycle-complet-du-piment'],
  '02-graines-et-germination/apres-la-levee': ['02-graines-et-germination', 'que-faire-juste-apres-la-levee'],
  '02-graines-et-germination/calendrier-semis': ['01-bases', 'quand-semer'],
  '02-graines-et-germination/echec-germination': ['02-graines-et-germination', 'pourquoi-une-graine-ne-germe-pas'],
  '02-graines-et-germination/mecanisme-germination': ['02-graines-et-germination', 'comment-germe-une-graine'],
  '02-graines-et-germination/mini-serre-semis': ['02-graines-et-germination', 'le-germoir-ideal'],
  '02-graines-et-germination/respiration-graine': ['02-graines-et-germination', 'oxygene-et-germination'],
  '02-graines-et-germination/une-graine-par-alveole': ['02-graines-et-germination', 'semer-une-graine-de-piment'],
  '03-jeunes-plants/acclimatation-sortie': ['03-jeunes-plants', 'endurcir-un-plant'],
  '03-jeunes-plants/apres-levee-semis': ['02-graines-et-germination', 'que-faire-juste-apres-la-levee'],
  '03-jeunes-plants/bases-plante-forte': ['03-jeunes-plants', 'les-premieres-vraies-feuilles'],
  '03-jeunes-plants/besoins-jeune-pousse': ['03-jeunes-plants', 'les-premieres-vraies-feuilles'],
  '03-jeunes-plants/lumiere-jeunes-pousses': ['03-jeunes-plants', 'eviter-les-plantules-qui-filent'],
  '03-jeunes-plants/soins-jeune-plant': ['03-jeunes-plants', 'les-premieres-vraies-feuilles'],
  '04-racines/fonctions-racines': ['04-racines', 'comprendre-les-racines'],
  '04-racines/microbes-racines': ['04-racines', 'comprendre-les-racines'],
  '04-racines/microbiome-racinaire': ['04-racines', 'comprendre-les-racines'],
  '04-racines/oxygene-racines': ['04-racines', 'les-racines-ont-besoin-d-oxygene'],
  '04-racines/poils-absorbants': ['04-racines', 'comment-les-racines-absorbent-l-eau'],
  '04-racines/racines-reseau-ramifie': ['04-racines', 'comprendre-les-racines'],
  '04-racines/respiration-racinaire': ['04-racines', 'les-racines-ont-besoin-d-oxygene'],
  '05-contenants-et-rempotage/culture-en-pot': ['05-contenants-et-rempotage', 'choisir-son-pot'],
  '05-contenants-et-rempotage/pot-reserve-eau': ['05-contenants-et-rempotage', 'bac-auto-irrigant-sip-earthbox'],
  '05-contenants-et-rempotage/pots-substrats': ['05-contenants-et-rempotage', 'terre-cuite-plastique-bois-quel-contenant'],
  '05-contenants-et-rempotage/rempoter-semis': ['05-contenants-et-rempotage', 'le-premier-rempotage'],
  '06-lumiere/besoins-lumiere': ['06-lumiere', 'survivre-ou-produire-ce-que-la-lumiere-permet'],
  '06-lumiere/distance-lampe-ppfd': ['06-lumiere', 'distance-entre-lampe-et-plante'],
  '06-lumiere/fenetre-pas-plein-air': ['06-lumiere', 'lumiere-derriere-une-vitre'],
  '06-lumiere/lumiere-saison': ['06-lumiere', 'dli'],
  '06-lumiere/mesurer-lumiere': ['06-lumiere', 'lire-une-carte-ppfd'],
  '06-lumiere/watts-et-ppfd': ['06-lumiere', 'ppf-et-efficacite-d-une-lampe-mol-j'],
  '07-temperature-humidite-et-climat/equilibre-humidite-vpd': ['07-temperature-humidite-et-climat', 'vpd'],
  '07-temperature-humidite-et-climat/taille-hiver': ['17-taille-et-conduite', 'taille-d-hivernage'],
  '07-temperature-humidite-et-climat/transpiration-et-vpd': ['07-temperature-humidite-et-climat', 'vpd'],
  '08-eau-et-arrosage/arrosage-pot': ['08-eau-et-arrosage', 'arroser-un-piment-adulte'],
  '08-eau-et-arrosage/composition-eau': ['08-eau-et-arrosage', 'eau-douce-eau-dure'],
  '08-eau-et-arrosage/eau-disponible-substrat': ['08-eau-et-arrosage', 'comment-la-plante-utilise-l-eau'],
  '08-eau-et-arrosage/membrane-microporeuse': ['08-eau-et-arrosage', 'reserve-d-eau-meches-et-ollas'],
  '08-eau-et-arrosage/pilotage-arrosage': ['08-eau-et-arrosage', 'quand-arroser'],
  '08-eau-et-arrosage/qualite-eau': ['08-eau-et-arrosage', 'eau-douce-eau-dure'],
  '08-eau-et-arrosage/reseau-ollas': ['08-eau-et-arrosage', 'reserve-d-eau-meches-et-ollas'],
  '08-eau-et-arrosage/subirrigation': ['08-eau-et-arrosage', 'autopot-et-sub-irrigation'],
  '08-eau-et-arrosage/trajet-eau-pot': ['08-eau-et-arrosage', 'comment-la-plante-utilise-l-eau'],
  '08-eau-et-arrosage/transport-nutriments-eau': ['08-eau-et-arrosage', 'comment-la-plante-utilise-l-eau'],
  '09-ph-et-ec/analyse-eau': ['09-ph-et-ec', 'mesurer-l-ec'],
  '09-ph-et-ec/ec-definition': ['09-ph-et-ec', 'comprendre-l-ec'],
  '09-ph-et-ec/exces-engrais-sels': ['09-ph-et-ec', 'accumulation-de-sels'],
  '09-ph-et-ec/exces-sels-racines': ['09-ph-et-ec', 'accumulation-de-sels'],
  '09-ph-et-ec/melanger-eaux': ['08-eau-et-arrosage', 'eau-osmosee-et-filtree'],
  '09-ph-et-ec/ph-et-ec': ['09-ph-et-ec', 'comprendre-l-ec'],
  '09-ph-et-ec/tampon-sol': ['09-ph-et-ec', 'pourquoi-le-ph-est-important'],
  '10-nutrition/disponibilite-nutriments': ['10-nutrition', 'comment-la-plante-absorbe-les-nutriments'],
  '10-nutrition/engrais-et-nutriments': ['10-nutrition', 'comprendre-les-engrais'],
  '10-nutrition/equilibre-calcium-magnesium': ['10-nutrition', 'calmag'],
  '10-nutrition/exces-phosphore': ['10-nutrition', 'exces-de-potassium-de-magnesium-de-calcium-de-phosphore'],
  '10-nutrition/fertigation': ['10-nutrition', 'comprendre-les-engrais'],
  '10-nutrition/nourrir-piment': ['10-nutrition', 'comprendre-les-engrais'],
  '10-nutrition/nutriments-essentiels': ['10-nutrition', 'macroelements'],
  '10-nutrition/ratio-dose': ['10-nutrition', 'comprendre-npk'],
  '10-nutrition/sur-fertilisation': ['10-nutrition', 'exces-d-engrais'],
  '10-nutrition/transport-nutriments': ['10-nutrition', 'comment-la-plante-absorbe-les-nutriments'],
  '11-terreau/aerer-terre-en-pot': ['11-terreau', 'ameliorer-un-terreau'],
  '11-terreau/choisir-support-culture': ['11-terreau', 'choisir-son-terreau'],
  '11-terreau/ecorce-substrat': ['11-terreau', 'faire-son-melange'],
  '11-terreau/equilibre-air-eau-substrat': ['11-terreau', 'ameliorer-un-terreau'],
  '11-terreau/evolution-substrat': ['11-terreau', 'reutiliser-le-terreau'],
  '11-terreau/fonctions-substrat': ['11-terreau', 'choisir-son-terreau'],
  '11-terreau/role-substrat': ['11-terreau', 'choisir-son-terreau'],
  '11-terreau/substrat-selon-stade': ['11-terreau', 'faire-son-melange'],
  '11-terreau/terre-ou-terreau': ['11-terreau', 'choisir-son-terreau'],
  '11-terreau/terreau-pot': ['11-terreau', 'cultiver-en-terreau'],
  '11-terreau/vermiculite': ['11-terreau', 'faire-son-melange'],
  '13-living-soil-et-no-till/abri-sol-vivant': ['13-living-soil-et-no-till', 'choisir-son-paillage'],
  '13-living-soil-et-no-till/couches-bac-no-till': ['13-living-soil-et-no-till', 'no-till'],
  '13-living-soil-et-no-till/cycle-sol-vivant': ['13-living-soil-et-no-till', 'vie-biologique-du-sol'],
  '13-living-soil-et-no-till/diversite-sol-vivant': ['13-living-soil-et-no-till', 'vie-biologique-du-sol'],
  '13-living-soil-et-no-till/ecosysteme-sol-vivant': ['13-living-soil-et-no-till', 'qu-est-ce-que-le-living-soil'],
  '13-living-soil-et-no-till/faune-du-sol': ['13-living-soil-et-no-till', 'vie-biologique-du-sol'],
  '13-living-soil-et-no-till/fonctionnement-sol-vivant': ['13-living-soil-et-no-till', 'qu-est-ce-que-le-living-soil'],
  '13-living-soil-et-no-till/maintenir-racines-vivantes': ['13-living-soil-et-no-till', 'couverts-vegetaux'],
  '13-living-soil-et-no-till/matiere-organique': ['13-living-soil-et-no-till', 'rapport-carbone-azote'],
  '13-living-soil-et-no-till/mineralisation': ['13-living-soil-et-no-till', 'vie-biologique-du-sol'],
  '13-living-soil-et-no-till/nourrir-sol': ['13-living-soil-et-no-till', 'nourrir-le-sol-plutot-que-la-plante'],
  '13-living-soil-et-no-till/paillage': ['13-living-soil-et-no-till', 'choisir-son-paillage'],
  '13-living-soil-et-no-till/principes-sol-vivant': ['13-living-soil-et-no-till', 'qu-est-ce-que-le-living-soil'],
  '13-living-soil-et-no-till/structure-sol-vivant': ['13-living-soil-et-no-till', 'reconnaitre-un-sol-en-bonne-sante'],
  '13-living-soil-et-no-till/volume-sol': ['13-living-soil-et-no-till', 'choisir-le-volume-du-bac'],
  '14-hydroponie/aquaponie-cycle-azote': ['14-hydroponie', 'aquaponie-cultiver-avec-des-poissons'],
  '14-hydroponie/dft': ['14-hydroponie', 'dft-et-radeau-flottant'],
  '14-hydroponie/hydroponie': ['14-hydroponie', 'cultiver-en-hydroponie'],
  '14-hydroponie/nitrification-aquaponie': ['14-hydroponie', 'aquaponie-cultiver-avec-des-poissons'],
  '14-hydroponie/suivi-reservoir': ['14-hydroponie', 'completer-un-reservoir'],
  '15-pleine-terre-et-sol/compaction-sol': ['15-pleine-terre-et-sol', 'preparer-le-sol'],
  '15-pleine-terre-et-sol/paillage': ['13-living-soil-et-no-till', 'choisir-son-paillage'],
  '15-pleine-terre-et-sol/pleine-terre': ['15-pleine-terre-et-sol', 'cultiver-en-pleine-terre'],
  '15-pleine-terre-et-sol/sol-respire': ['15-pleine-terre-et-sol', 'connaitre-son-sol-le-test-du-trou-d-eau'],
  '15-pleine-terre-et-sol/tester-infiltration-sol': ['15-pleine-terre-et-sol', 'connaitre-son-sol-le-test-du-trou-d-eau'],
  '15-pleine-terre-et-sol/texture-et-structure-sol': ['15-pleine-terre-et-sol', 'connaitre-son-sol-le-test-du-bocal'],
  '15-pleine-terre-et-sol/volume-sol-tampon': ['15-pleine-terre-et-sol', 'cultiver-en-pleine-terre'],
  '16-environnements/comparer-milieux': ['01-bases', 'choisir-son-mode-de-culture'],
  '16-environnements/culture-exterieure': ['16-environnements', 'cultiver-en-pot-exterieur'],
  '16-environnements/culture-serre': ['16-environnements', 'cultiver-sous-serre'],
  '16-environnements/modes-culture-pot': ['01-bases', 'choisir-son-mode-de-culture'],
  '17-taille-et-conduite/conduire-plante': ['17-taille-et-conduite', 'pourquoi-tailler'],
  '17-taille-et-conduite/tuteurer-avant-casse': ['17-taille-et-conduite', 'tuteurage'],
  '18-fleurs-et-pollinisation/chaleur-chute-fleurs': ['18-fleurs-et-pollinisation', 'temperature-et-pollen'],
  '18-fleurs-et-pollinisation/chute-fleurs': ['18-fleurs-et-pollinisation', 'fleur-fecondee-ou-fleur-perdue'],
  '19-fructification-et-maturation/changements-couleur-maturation': ['19-fructification-et-maturation', 'changement-de-couleur'],
  '19-fructification-et-maturation/couleur-et-maturite-piment': ['19-fructification-et-maturation', 'changement-de-couleur'],
  '19-fructification-et-maturation/cycle-fruit': ['19-fructification-et-maturation', 'de-la-fleur-au-fruit'],
  '19-fructification-et-maturation/precocite': ['19-fructification-et-maturation', 'maturation'],
  '20-recolte-et-conservation/conserver-piments': ['20-recolte-et-conservation', 'que-faire-de-ma-recolte-vue-d-ensemble'],
  '20-recolte-et-conservation/recolter-transmettre': ['20-recolte-et-conservation', 'que-faire-de-ma-recolte-vue-d-ensemble'],
  '20-recolte-et-conservation/secher-conserver': ['20-recolte-et-conservation', 'secher-des-piments'],
  '21-cuisine/cru-poele-roti': ['21-cuisine', 'piment-roti'],
  '21-cuisine/doser-piquant': ['21-cuisine', 'doser-le-piment-dans-un-plat'],
  '21-cuisine/equilibrer-saveurs-sauce': ['21-cuisine', 'sauce-pimentee-simple'],
  '21-cuisine/gouter-piment-cru': ['21-cuisine', 'manger-un-piment-frais'],
  '21-cuisine/piment-et-sel': ['21-cuisine', 'sel-pimente'],
  '21-cuisine/piment-gout-arome-piquant': ['21-cuisine', 'associer-gout-et-force'],
  '21-cuisine/retirer-placenta-reduire-piquant': ['21-cuisine', 'retirer-graines-et-placenta'],
  '21-cuisine/transformations-culinaires-piment': ['21-cuisine', 'quel-piment-pour-quel-usage'],
  '21-cuisine/usages-culinaires-piment': ['21-cuisine', 'quel-piment-pour-quel-usage'],
  '21-cuisine/usages-piment': ['21-cuisine', 'quel-piment-pour-quel-usage'],
  '22-securite/securite-superhots': ['22-securite', 'manipuler-un-superhot'],
  '22-securite/soulager-brulure-piment': ['22-securite', 'que-faire-apres-avoir-mange-trop-fort'],
  '23-diagnostic-lire-la-plante/decrire-symptome': ['23-diagnostic-lire-la-plante', 'lire-les-feuilles-d-un-piment'],
  '23-diagnostic-lire-la-plante/diagnostiquer-proteger': ['23-diagnostic-lire-la-plante', 'lire-les-feuilles-d-un-piment'],
  '23-diagnostic-lire-la-plante/lire-plante': ['23-diagnostic-lire-la-plante', 'lire-les-feuilles-d-un-piment'],
  '23-diagnostic-lire-la-plante/observer-avant-agir': ['23-diagnostic-lire-la-plante', 'corriger-une-carence-verifier-avant-d-agir-ph-arrosage-racines-engrais'],
  '23-diagnostic-lire-la-plante/observer-symptomes': ['23-diagnostic-lire-la-plante', 'lire-les-feuilles-d-un-piment'],
  '23-diagnostic-lire-la-plante/stress-plante': ['23-diagnostic-lire-la-plante', 'croissance-bloquee'],
  '23-diagnostic-lire-la-plante/substrat-trop-sec': ['08-eau-et-arrosage', 'substrat-trop-sec'],
  '23-diagnostic-lire-la-plante/surveillance-plantes': ['01-bases', 'la-routine-que-regarder-chaque-jour-chaque-semaine'],
  '24-maladies-ravageurs-lutte/auxiliaires': ['24-maladies-ravageurs-lutte', 'auxiliaires-coccinelles-chrysopes'],
  '24-maladies-ravageurs-lutte/diversite-allies-jardin': ['15-pleine-terre-et-sol', 'biodiversite-et-auxiliaires-au-jardin'],
  '24-maladies-ravageurs-lutte/espacement-plants': ['15-pleine-terre-et-sol', 'espacement-des-plants'],
  '24-maladies-ravageurs-lutte/identifier-ravageurs': ['24-maladies-ravageurs-lutte', 'quel-ravageur-reconnaitre-en-un-coup-d-il'],
  '24-maladies-ravageurs-lutte/indices-ravageurs': ['24-maladies-ravageurs-lutte', 'quel-ravageur-reconnaitre-en-un-coup-d-il'],
  '24-maladies-ravageurs-lutte/inspection-feuilles': ['24-maladies-ravageurs-lutte', 'quel-ravageur-reconnaitre-en-un-coup-d-il'],
  '24-maladies-ravageurs-lutte/prevenir-propagation-maladies': ['24-maladies-ravageurs-lutte', 'hygiene-du-materiel'],
  '24-maladies-ravageurs-lutte/prevention-biologique': ['24-maladies-ravageurs-lutte', 'prevenir-plutot-que-guerir'],
  '24-maladies-ravageurs-lutte/quarantaine': ['24-maladies-ravageurs-lutte', 'mettre-un-nouveau-plant-en-quarantaine'],
  '24-maladies-ravageurs-lutte/ravageurs-piment': ['24-maladies-ravageurs-lutte', 'quel-ravageur-reconnaitre-en-un-coup-d-il'],
  '24-maladies-ravageurs-lutte/sciarides': ['24-maladies-ravageurs-lutte', 'moucherons-du-terreau-sciarides'],
  '24-maladies-ravageurs-lutte/thrips-vecteur-tswv': ['24-maladies-ravageurs-lutte', 'thrips'],
  '24-maladies-ravageurs-lutte/tswv': ['24-maladies-ravageurs-lutte', 'virus-tmv-tswv'],
  '25-materiel-et-equipement/etagere-led': ['16-environnements', 'cultiver-sur-une-etagere'],
  '26-reproduction-bouturage-hybridation/ensacher-fleur-eviter-croisement': ['26-reproduction-bouturage-hybridation', 'isoler-une-fleur'],
  '26-reproduction-bouturage-hybridation/etiqueter-semis': ['25-materiel-et-equipement', 'etiqueter-ses-plants'],
  '26-reproduction-bouturage-hybridation/heredite': ['26-reproduction-bouturage-hybridation', 'segregation-genetique'],
  '26-reproduction-bouturage-hybridation/hybride-f1': ['26-reproduction-bouturage-hybridation', 'generation-f1'],
  '26-reproduction-bouturage-hybridation/maintenir-une-lignee': ['26-reproduction-bouturage-hybridation', 'suivre-une-lignee'],
  '26-reproduction-bouturage-hybridation/produire-graines': ['26-reproduction-bouturage-hybridation', 'comment-se-forme-une-graine'],
  '26-reproduction-bouturage-hybridation/selection-multicritere': ['26-reproduction-bouturage-hybridation', 'selectionner-un-caractere'],
  '27-science-du-piquant/capsaicine-brulure': ['27-science-du-piquant', 'pourquoi-un-piment-pique'],
  '27-science-du-piquant/capsaicine-placenta': ['27-science-du-piquant', 'ou-se-trouve-la-capsaicine'],
  '27-science-du-piquant/fonction-capsaicine': ['27-science-du-piquant', 'pourquoi-un-piment-pique'],
  '27-science-du-piquant/habituation-piquant': ['27-science-du-piquant', 'le-recepteur-trpv1'],
  '27-science-du-piquant/mecanisme-capsaicine': ['27-science-du-piquant', 'le-recepteur-trpv1'],
  '27-science-du-piquant/mesurer-piquant': ['27-science-du-piquant', 'comment-mesure-t-on-le-piquant'],
  '27-science-du-piquant/profil-piquant': ['27-science-du-piquant', 'stress-et-piquant'],
  '27-science-du-piquant/shu-et-sensation': ['27-science-du-piquant', 'echelle-de-scoville'],
  '27-science-du-piquant/variabilite-piquant': ['27-science-du-piquant', 'pourquoi-deux-fruits-de-la-meme-variete-piquent-differemment'],
  '28-biologie-de-la-plante/croissance-estivale': ['28-biologie-de-la-plante', 'croissance-vegetative'],
  '28-biologie-de-la-plante/cycle-annuel-piment': ['01-bases', 'le-cycle-complet-du-piment'],
  '28-biologie-de-la-plante/cycle-semence-fruit': ['01-bases', 'le-cycle-complet-du-piment'],
  '28-biologie-de-la-plante/cycle-vie-piment': ['01-bases', 'le-cycle-complet-du-piment'],
  '28-biologie-de-la-plante/piment-vivace': ['17-taille-et-conduite', 'cultiver-un-piment-plusieurs-annees'],
  '28-biologie-de-la-plante/plante-vivante': ['28-biologie-de-la-plante', 'croissance-vegetative'],
  '28-biologie-de-la-plante/transpiration': ['28-biologie-de-la-plante', 'stomates'],
  '28-biologie-de-la-plante/transport-eau': ['28-biologie-de-la-plante', 'xyleme-et-phloeme'],
  '28-biologie-de-la-plante/transport-sucres': ['28-biologie-de-la-plante', 'la-seve'],
  '29-botanique/anatomie-piment': ['29-botanique', 'formes-des-fruits'],
  '29-botanique/diversite-piments': ['29-botanique', 'le-monde-des-capsicum'],
  '31-a-propos-de-ce-guide/evaluer-varietes-memes-regles': ['31-a-propos-de-ce-guide', 'comment-sont-calculees-les-notes-des-varietes'],
  '31-a-propos-de-ce-guide/fiabilite-sources': ['31-a-propos-de-ce-guide', 'd-ou-viennent-nos-donnees'],
  '31-a-propos-de-ce-guide/incertitude-donnees': ['31-a-propos-de-ce-guide', 'd-ou-viennent-nos-donnees'],
  '31-a-propos-de-ce-guide/lire-fiche-variete': ['31-a-propos-de-ce-guide', 'comment-marche-la-recommandation'],
  '31-a-propos-de-ce-guide/notation-sur-cinq': ['31-a-propos-de-ce-guide', 'comment-sont-calculees-les-notes-des-varietes'],
  '31-a-propos-de-ce-guide/notation-varietes': ['31-a-propos-de-ce-guide', 'comment-sont-calculees-les-notes-des-varietes'],
  '31-a-propos-de-ce-guide/notes-varietes': ['31-a-propos-de-ce-guide', 'comment-sont-calculees-les-notes-des-varietes'],
  '31-a-propos-de-ce-guide/reperes-annexes': ['31-a-propos-de-ce-guide', 'unites-et-conversions'],
  '32-glossaire/lexique-piment': ['32-glossaire', 'lexique-piment'],
  '01-bases/besoins-essentiels': ['01-bases', 'les-besoins-essentiels-d-une-plante'],
  '02-graines-et-germination/graine-a-plante': ['02-graines-et-germination', 'comment-germe-une-graine'],
  '02-graines-et-germination/patience-germination': ['02-graines-et-germination', 'germination-invisible'],
  '07-temperature-humidite-et-climat/chaleur-piment': ['07-temperature-humidite-et-climat', 'temperature-culture'],
  '27-science-du-piquant/gout-piment': ['27-science-du-piquant', 'arome-et-piquant'],
  'varietes/capsicum-coccineum': ['29-botanique', 'especes-sauvages-de-capsicum'],
  'varietes/habanero-mix': ['collections', 'habaneros'],
  'varietes/piment-oiseau': ['_a-classer', 'piment-oiseau'],
}));

const ROUTE_REASONS = new Map(Object.entries({
  '01-bases/besoins-essentiels': 'revue visuelle du 2026-10-13 : variantes élémentaires conservées avec la page existante sans créer de nouveau chapitre',
  '02-graines-et-germination/graine-a-plante': 'revue visuelle du 2026-10-13 : couverture simple du mécanisme de germination déjà traité',
  '02-graines-et-germination/patience-germination': 'revue visuelle du 2026-10-13 : même message que la fiche existante sur la germination invisible',
  '07-temperature-humidite-et-climat/chaleur-piment': 'revue visuelle du 2026-10-13 : introduction élémentaire aux températures de culture déjà traitées',
  '27-science-du-piquant/gout-piment': "revue visuelle du 2026-10-13 : couvertures introductives du dossier existant sur l'arôme et le piquant",
  'varietes/piment-oiseau': "revue visuelle du 2026-10-13 : nom vernaculaire ambigu couvrant plusieurs lignées, fusion refusée sans preuve d'identité",
}));

const VARIETY_OVERRIDES = new Map(Object.entries({
  'seven-pot-douglah': '7-pot-douglah',
  'seven-pot-primo': '7-pot-primo',
  'thai-compact': 'thai-hot-compact',
  'aji-dulce-ajicito': 'aji-dulce',
  'aji-dulce-cachucha': 'aji-dulce',
  'armageddon-f1': 'armageddon',
  'bangalore-whippets-tail': 'bangalore-whippet-s-tail',
  'biquinho-red': 'biquinho',
  'biquinho-vermelho': 'biquinho',
  'brazilian-starfish-orange': 'starfish',
  'brazilian-starfish-red': 'starfish',
  'brazilian-starfish-yellow': 'starfish-yellow',
  'fatalii-yellow': 'fatalii',
  'hungarian-wax-mild': 'hungarian-sweet-wax',
  'inferno-f1': 'inferno',
  'infinity-chilli': '7-pot-infinity',
  'jalapeno-pot-a-peno-f1': 'jalapeno-pot-a-peno',
  'koral-orange': 'koral',
  'padron': 'pimiento-de-padron',
  'purple-tiger-trifetti': 'purple-tiger',
  'quickfire-f1': 'quickfire',
  'rocoto-aji-largo': 'aji-largo',
  'rocoto-giant-red': 'giant-red-peruvian-rocoto',
  'rocoto-mini-brown': 'minirocoto',
  't-rex-chocolate': 't-rex',
}));

const STOP = new Set([
  'a', 'au', 'aux', 'avec', 'de', 'des', 'du', 'et', 'la', 'le', 'les', 'l', 'ou',
  'pour', 'un', 'une', 'comprendre', 'choisir', 'faire', 'fiche', 'guide', 'introduction',
  'piment', 'piments', 'plante', 'plantes', 'poivron', 'poivrons', 'role', 'roles',
]);

function normalize(value) {
  return String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ').trim();
}

function tokens(value) {
  return new Set(normalize(value).split(/\s+/).filter((token) => token.length > 1 && !STOP.has(token)));
}

function trigrams(value) {
  const compact = ` ${normalize(value).replaceAll(' ', '-')} `;
  const result = new Set();
  for (let index = 0; index <= compact.length - 3; index += 1) result.add(compact.slice(index, index + 3));
  return result;
}

function jaccard(left, right) {
  if (!left.size || !right.size) return 0;
  let shared = 0;
  for (const item of left) if (right.has(item)) shared += 1;
  return shared / (left.size + right.size - shared);
}

function similarity(left, right) {
  return Math.max(jaccard(tokens(left), tokens(right)), jaccard(trigrams(left), trigrams(right)));
}

function semanticContainment(left, right, documentFrequency, documentCount) {
  const leftTokens = tokens(left);
  const rightTokens = tokens(right);
  if (!leftTokens.size || !rightTokens.size) return 0;
  let total = 0;
  let shared = 0;
  for (const token of leftTokens) {
    const weight = Math.log((documentCount + 1) / ((documentFrequency.get(token) ?? 0) + 1)) + 1;
    total += weight;
    if (rightTokens.has(token)) shared += weight;
  }
  return total ? shared / total : 0;
}

function mode(values) {
  const counts = new Map();
  for (const value of values.filter(Boolean)) counts.set(value, (counts.get(value) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || compare(a[0], b[0]))[0]?.[0] ?? null;
}

function escapeCell(value) {
  return String(value ?? '—').replaceAll('|', '/').replaceAll('\n', ' ');
}

async function listGuideFolders() {
  const folders = [];
  for (const domainEntry of await fs.readdir(guideDir, { withFileTypes: true })) {
    if (!domainEntry.isDirectory()) continue;
    const domainDir = path.join(guideDir, domainEntry.name);
    for (const subjectEntry of await fs.readdir(domainDir, { withFileTypes: true })) {
      if (!subjectEntry.isDirectory()) continue;
      const folderPath = path.join(domainDir, subjectEntry.name);
      const readme = await fs.readFile(path.join(folderPath, 'readme.md'), 'utf8').catch(() => '');
      const title = readme.split(/\r?\n/).find((line) => /^#\s+/.test(line))?.replace(/^#\s+/, '').trim() ?? '';
      folders.push({ domain: domainEntry.name, subject: subjectEntry.name, title, text: readme.slice(0, 5000) });
    }
  }
  return folders;
}

const files = (await fs.readdir(cardsDir)).filter((name) => name.endsWith('.json')).sort(compare);
const cards = [];
for (const filename of files) {
  const card = JSON.parse(await fs.readFile(path.join(cardsDir, filename), 'utf8'));
  if (card.sorting) cards.push({ ...card, filename });
}

const folders = await listGuideFolders();
const folderKeys = new Set(folders.map((folder) => `${folder.domain}/${folder.subject}`));
const folderDocumentFrequency = new Map();
for (const folder of folders) {
  for (const token of tokens(`${folder.subject} ${folder.title} ${folder.text}`)) {
    folderDocumentFrequency.set(token, (folderDocumentFrequency.get(token) ?? 0) + 1);
  }
}
const foldersByDomain = new Map();
for (const folder of folders) {
  const list = foldersByDomain.get(folder.domain) ?? [];
  list.push(folder);
  foldersByDomain.set(folder.domain, list);
}

const varietyIds = JSON.parse(await fs.readFile(path.join(root, 'docs/content/variety-ids.json'), 'utf8')).ids;
const varietyAliases = new Map();
for (const [id, details] of Object.entries(varietyIds)) {
  varietyAliases.set(id, id);
  for (const alias of details.aliases ?? []) varietyAliases.set(alias, id);
}

const variantGroups = new Map();
for (const card of cards) {
  const id = card.sorting.variant_group;
  const group = variantGroups.get(id) ?? {
    id, cards: [], canonicalSubjects: new Set(), explicitTargets: new Set(), catalogues: new Map(),
  };
  group.cards.push(card);
  group.canonicalSubjects.add(card.sorting.canonical_subject);
  if (card.sorting.merge_candidate) group.explicitTargets.add(card.sorting.merge_candidate.subject);
  if (card.sorting.thematic_catalogue) {
    group.catalogues.set(card.sorting.thematic_catalogue.id, card.sorting.thematic_catalogue.label);
  }
  variantGroups.set(id, group);
}

const decisions = new Map();
for (const group of variantGroups.values()) {
  if (group.canonicalSubjects.size < 2 && group.explicitTargets.size === 0) continue;
  let action = 'merge-page';
  let rationale = 'plusieurs formulations ou sous-angles d’un même sujet peuvent partager une page d’application';
  if (KEEP_SEPARATE.has(group.id)) {
    action = 'keep-separate';
    rationale = 'groupe visuel générique ou variétés distinctes : aucune fusion sémantique';
  } else if (CATALOGUE_GROUPS.has(group.id) || group.catalogues.size > 0) {
    action = 'catalogue';
    rationale = 'les membres restent des sujets distincts mais forment une collection navigable';
  }
  const target = action === 'merge-page'
    ? ([...group.explicitTargets].sort(compare)[0] ?? group.id)
    : null;
  decisions.set(group.id, {
    group: group.id,
    action,
    target,
    subjects: [...group.canonicalSubjects].sort(compare),
    cards: group.cards.length,
    catalogues: [...group.catalogues.entries()].sort((a, b) => compare(a[0], b[0]))
      .map(([id, label]) => ({ id, label })),
    rationale,
    visual_sample: group.cards[0].source_sha256,
  });
}

const targetGroups = new Map();
for (const card of cards) {
  const target = card.sorting.primary_target;
  const key = `${target.domain}/${target.subject}`;
  const group = targetGroups.get(key) ?? {
    source_domain: target.domain,
    source_subject: target.subject,
    cards: [],
    kinds: new Set(),
  };
  group.cards.push(card);
  group.kinds.add(target.kind);
  targetGroups.set(key, group);
}

const routes = [];
for (const group of targetGroups.values()) {
  const key = `${group.source_domain}/${group.source_subject}`;
  const editorial = new Set(group.cards.map((card) => card.sorting.editorial_value));
  const variants = [...new Set(group.cards.map((card) => card.sorting.variant_group))].sort(compare);
  const mergeDecisions = variants.map((variant) => decisions.get(variant)).filter(Boolean);
  let targetDomain = group.source_domain;
  let targetSubject = group.source_subject;
  let status = 'new-subject';
  let confidence = 'reviewed';
  let reason = 'nouveau sujet issu de la revue visuelle';
  let catalogue = null;
  const override = ROUTE_OVERRIDES.get(key);

  if (override) {
    [targetDomain, targetSubject] = override;
    status = folderKeys.has(`${targetDomain}/${targetSubject}`) ? 'manual-existing' : 'manual-merge';
    confidence = 'reviewed';
    reason = ROUTE_REASONS.get(key) ?? 'arbitrage de l’audit global sur un conflit de regroupement ou une couverture introductive';
  } else if (editorial.size === 1 && editorial.has('hors sujet')) {
    targetDomain = '_a-classer';
    targetSubject = 'hors-sujet';
    status = 'off-topic';
    confidence = 'certain';
    reason = 'toutes les fiches de cette destination sont marquées hors sujet';
  } else if (editorial.size === 1 && editorial.has('évidente') && group.kinds.has('new-subject')) {
    targetDomain = '_a-classer';
    targetSubject = 'evidentes';
    status = 'obvious-only';
    confidence = 'certain';
    reason = 'conservée sans créer une proposition de page';
  } else if (folderKeys.has(key)) {
    status = 'existing-exact';
    confidence = 'certain';
    reason = 'un dossier porte déjà exactement ce domaine et cet identifiant';
  } else if (group.kinds.has('variety')) {
    const canonical = VARIETY_OVERRIDES.get(group.source_subject) ?? varietyAliases.get(group.source_subject);
    if (canonical) {
      targetDomain = 'varietes';
      targetSubject = canonical;
      status = canonical === group.source_subject ? 'variety-known' : 'variety-alias';
      confidence = 'certain';
      reason = canonical === group.source_subject ? 'identifiant présent dans variety-ids.json' : 'alias déclaré dans variety-ids.json';
    } else {
      status = 'variety-new';
      confidence = 'reviewed';
      reason = 'nom absent du référentiel après comparaison des alias : dossier de sources provisoire à créer';
    }
  } else if (group.kinds.has('computed-collection')) {
    targetDomain = 'collections';
    status = 'collection';
    confidence = 'certain';
    reason = 'destination explicitement marquée comme collection calculée';
  } else if (group.kinds.has('unclassified')) {
    targetDomain = '_a-classer';
    targetSubject = group.source_subject;
    status = 'unclassified';
    confidence = 'ambiguous';
    reason = 'destination non classée lors de la revue visuelle';
  } else {
    const applicable = mergeDecisions.filter((decision) => decision.action === 'merge-page');
    const catalogueDecision = mergeDecisions.find((decision) => decision.action === 'catalogue');
    if (applicable.length === 1) {
      targetSubject = applicable[0].target;
      status = folderKeys.has(`${targetDomain}/${targetSubject}`) ? 'merge-existing' : 'merge-new';
      confidence = 'reviewed';
      reason = `regroupement sémantique ${applicable[0].group}`;
    } else if (applicable.length > 1) {
      status = 'merge-conflict';
      confidence = 'ambiguous';
      reason = `plusieurs regroupements possibles : ${applicable.map((item) => item.group).join(', ')}`;
    } else if (catalogueDecision) {
      status = 'catalogue-member';
      confidence = 'reviewed';
      catalogue = catalogueDecision.catalogues[0]?.id ?? catalogueDecision.group;
      reason = `membre distinct du catalogue ${catalogue}`;
    } else if (group.kinds.has('existing-page')) {
      const sourceText = [
        group.source_subject,
        ...group.cards.flatMap((card) => [
          card.subtitle, card.plan_page_guess, card.summary, ...(card.key_messages ?? []),
        ]),
      ].filter(Boolean).join(' ');
      const candidates = (foldersByDomain.get(group.source_domain) ?? [])
        .map((folder) => {
          const lexical = Math.max(
            similarity(group.source_subject, folder.subject),
            similarity(sourceText, `${folder.subject} ${folder.title}`),
            similarity(mode(group.cards.map((card) => card.subtitle || card.plan_page_guess || card.title)) ?? '', folder.title),
          );
          const semantic = semanticContainment(sourceText, `${folder.subject} ${folder.title} ${folder.text}`, folderDocumentFrequency, folders.length);
          return { subject: folder.subject, lexical, semantic, score: Math.max(lexical, semantic) };
        })
        .sort((a, b) => b.score - a.score || compare(a.subject, b.subject));
      const best = candidates[0];
      if (best && (best.lexical >= 0.6 || best.semantic >= 0.78)) {
        targetSubject = best.subject;
        status = 'existing-probable';
        confidence = 'probable';
        reason = `dossier existant proche (${best.score.toFixed(2)})`;
      } else {
        status = 'existing-review';
        confidence = 'ambiguous';
        reason = best ? `page déclarée existante, meilleur dossier ${best.subject} (${best.score.toFixed(2)})` : 'page déclarée existante sans dossier candidat';
      }
    }
  }

  routes.push({
    source_domain: group.source_domain,
    source_subject: group.source_subject,
    target_domain: targetDomain,
    target_subject: targetSubject,
    status,
    confidence,
    reason,
    catalogue,
    kinds: [...group.kinds].sort(compare),
    variants,
    card_count: group.cards.length,
    useful_count: group.cards.filter((card) => card.sorting.editorial_value === 'utile').length,
    obvious_count: group.cards.filter((card) => card.sorting.editorial_value === 'évidente').length,
    label: mode(group.cards.map((card) => card.subtitle || card.plan_page_guess || card.title)),
    visual_sample: group.cards[0].source_sha256,
    source_sha256: group.cards.map((card) => card.source_sha256).sort(compare),
  });
}
routes.sort((a, b) => compare(a.source_domain, b.source_domain) || compare(a.source_subject, b.source_subject));

const statusCounts = Object.fromEntries([...new Set(routes.map((route) => route.status))].sort(compare)
  .map((status) => [status, routes.filter((route) => route.status === status).length]));
const finalTargetCount = new Set(routes.map((route) => `${route.target_domain}/${route.target_subject}`)).size;
const visuallyReviewedCards = cards.filter((card) => card.sorting.visual_reviewed).length;
const routing = {
  version: 1,
  batch: '2026-10-10-downloads',
  source_cards: cards.length,
  source_destinations: routes.length,
  final_targets: finalTargetCount,
  visual_audit: {
    descriptions_reviewed: visuallyReviewedCards,
    semantic_group_samples_reviewed: decisions.size,
    contact_sheets_reviewed: Math.ceil(decisions.size / 12),
    reviewed_on: '2026-10-12',
  },
  status_counts: statusCounts,
  group_decisions: [...decisions.values()].sort((a, b) => compare(a.group, b.group)),
  routes,
};
const renderedJson = `${JSON.stringify(routing, null, 2)}\n`;

const lines = [
  '# Audit sémantique des fiches brouillon',
  '',
  'Audit généré par `node scripts/build-draft-card-semantic-audit.mjs`. La table machine lisible est [draft-card-routing.json](draft-card-routing.json).',
  '',
  `- **${cards.length.toLocaleString('fr-FR')} fiches** et **${routes.length.toLocaleString('fr-FR')} destinations initiales**.`,
  `- **${finalTargetCount.toLocaleString('fr-FR')} cibles finales** après rapprochement transversal des libellés et des pages existantes.`,
  `- **${decisions.size.toLocaleString('fr-FR')} groupes examinés** : ${[...decisions.values()].filter((item) => item.action === 'merge-page').length} fusions de page, ${[...decisions.values()].filter((item) => item.action === 'catalogue').length} catalogues, ${[...decisions.values()].filter((item) => item.action === 'keep-separate').length} faux regroupements séparés.`,
  `- **${routes.filter((route) => route.confidence === 'ambiguous').length} destinations ambiguës** restent dans la file de contrôle avant versement.`,
  `- **${visuallyReviewedCards.toLocaleString('fr-FR')} descriptions sur ${cards.length.toLocaleString('fr-FR')}** portent le contrôle visuel individuel ; les ${decisions.size.toLocaleString('fr-FR')} échantillons de groupes ont été revus sur ${Math.ceil(decisions.size / 12)} planches le 2026-10-12.`,
  '',
  '### Revue post-versement du 2026-10-13',
  '',
  'Les 13 fiches placées dans `_a-classer` ont été rouvertes individuellement. Neuf fiches évidentes',
  'ont rejoint cinq dossiers existants sans créer de chapitre : besoins essentiels, germination',
  'invisible, mécanisme de germination, température de culture, arôme et piquant. Trois fichiers restent',
  'explicitement hors sujet (une photographie sans contenu pédagogique et deux planches-contact',
  'historiques). La fiche « Piment Oiseau » reste isolée : ce nom vernaculaire peut désigner plusieurs',
  'lignées et l’image ne permet pas une fusion fiable avec `piri-piri`, `malagueta`, `rawit` ou',
  '`thai-hot`.',
  '',
  '## Décisions sur les groupes de variantes',
  '',
  '| Groupe | Décision | Cible | Fiches | Sujets | Motif |',
  '| --- | --- | --- | ---: | --- | --- |',
];
for (const decision of routing.group_decisions) {
  lines.push(`| \`${decision.group}\` | ${decision.action} | ${decision.target ? `\`${decision.target}\`` : '—'} | ${decision.cards} | ${decision.subjects.map((subject) => `\`${subject}\``).join(', ')} | ${escapeCell(decision.rationale)} |`);
}

const ambiguous = routes.filter((route) => route.confidence === 'ambiguous');
lines.push('', `## Destinations ambiguës (${ambiguous.length})`, '',
  '| Domaine | Sujet initial | Statut | Cible provisoire | Fiches | Indice |',
  '| --- | --- | --- | --- | ---: | --- |');
for (const route of ambiguous) {
  lines.push(`| ${route.source_domain} | \`${route.source_subject}\` | ${route.status} | \`${route.target_domain}/${route.target_subject}\` | ${route.card_count} | ${escapeCell(route.reason)} |`);
}

lines.push('', '## Bilan de routage', '', '| Statut | Destinations |', '| --- | ---: |');
for (const [status, count] of Object.entries(statusCounts)) lines.push(`| ${status} | ${count} |`);
const renderedReport = `${lines.join('\n')}\n`;

if (check) {
  const currentJson = await fs.readFile(routePath, 'utf8').catch(() => '');
  const currentReport = await fs.readFile(reportPath, 'utf8').catch(() => '');
  if (currentJson !== renderedJson || currentReport !== renderedReport) {
    console.error('audit sémantique non à jour');
    process.exit(1);
  }
  console.log(`audit à jour : ${routes.length} destinations, ${ambiguous.length} ambiguës`);
} else {
  await fs.writeFile(routePath, renderedJson);
  await fs.writeFile(reportPath, renderedReport);

  const sourceManifest = JSON.parse(await fs.readFile(sourceManifestPath, 'utf8'));
  const entryByHash = new Map(sourceManifest.entries.map((entry) => [entry.sha256, entry]));
  const samples = new Set([
    ...routing.group_decisions.map((decision) => decision.visual_sample),
    ...routes.filter((route) => ['ambiguous', 'reviewed'].includes(route.confidence)).map((route) => route.visual_sample),
  ]);
  const entries = [...samples].map((sha) => entryByHash.get(sha)).filter(Boolean);
  await fs.mkdir(path.dirname(sampleManifestPath), { recursive: true });
  await fs.writeFile(sampleManifestPath, `${JSON.stringify({ root: sourceManifest.root, entries }, null, 2)}\n`);
  console.log(`audit écrit : ${routes.length} destinations, ${ambiguous.length} ambiguës, ${entries.length} échantillons visuels`);
}
