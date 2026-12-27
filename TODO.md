# TODO — Chantiers ouverts

## Retrouver un chantier

| Travail | Point de reprise |
| --- | --- |
| Produit, parcours, mobile | [Parcours et critères](docs/product/parcours-2026-12-18.md) · [Dernier bilan du 21 décembre](docs/product/reliquats-2026-12-21.md) |
| Catalogue | [Fiche](#chantier-1) · [Variétés](#chantier-2) · [Familles](#chantier-6) · [Tri](#chantier-8) |
| Notes | [Goût](#chantier-3) · [Autres axes](#chantier-4) · [Sources et contrôles](docs/reprise.md) |
| Développement | [Socle](#chantier-0) · [Données de référence](#chantier-5) · [Cultures](#chantier-7) · [Spécifications](docs/superpowers/specs/) |
| Images ou avis Reddit | [Consignes de collecte](TODO-CODEX.md) · [Liste des images](TODO-IMAGES.md) à filtrer par identifiant |

Localiser les rubriques avec `rg -n '^## ' TODO.md`, puis chercher le numéro, le chemin ou le slug dans les relevés récents. Vérifier la dernière décision avant de reprendre une ancienne case. Pour chaque lot, conserver ici un seul point de reprise avec lien vers le détail, critère restant et éventuel blocage. Une fois le lot vérifié, garder la preuve dans son bilan et retirer les rappels devenus inutiles.

## Reprise des dossiers ouverts · 21 décembre 2026

[Résultats, maquette et commandes](docs/product/reliquats-2026-12-21.md).
Le classement du guide couvre 9 214 notices dont 1 902 réaffectées dans
le référentiel actuel. Les 3 188 descriptions passent le contrôle. Le
fichier dérivé du guide est modifié dans une autre session, donc la
régénération commune de P6 reste en attente. Aucun original déplacé.

Le relevé des meilleures ventes reste prévu en février-mars. Le report
de Copernicus est maintenu. Les autres tâches partielles conservent
leur marque dans chaque chantier.

## Chantiers lancés le 18 décembre 2026

Le propriétaire demande de traiter les oublis du contrôle mobile et de lancer les
quatre chantiers de fond. [Constats, maquette et critères](docs/product/parcours-2026-12-18.md).
Cette liste précise la feuille de route du 13 décembre. Les anciennes cases ne
remettent pas en cause les décisions déjà prises.

- [x] **Référencement** — restaurer l’indexation publique, contrôler le plan du site
  et refuser une préversion lors d’un envoi sur Brindilo. Garder le jardin hors index.
- [x] **Emplacements** — chercher, parcourir par lots, agir au niveau de la variété
  choisie. Annuler les choix invisibles après changement de liste ou de recherche,
  y compris au semis.
- [x] **Portraits** — reprendre les vignettes du catalogue, crédit et repli hors ligne
  dans Mes graines, J’ai semé et les emplacements. Poursuivre les images manquantes
  dans [TODO-IMAGES](TODO-IMAGES.md).
- [x] **Plantes passées** — retrouver les cultures terminées, leurs événements et
  leurs photos en lecture seule, y compris après la dernière culture.
- [x] **Photo** — afficher les noms localisés des plants, différencier deux plants
  d’une variété et écarter les cultures terminées.
- [x] **Familles** — [26 pistes et quatre témoins](docs/content/variety-families.json)
  croisés avec les catalogues. [33 fiches 7 Pot triées](docs/content/variety-families-notes.md).
  - [x] Le 20 décembre, expliquer les deux paires de noms voisins et la F2 instable.
    Voir le [tri des cinq cas](docs/content/variety-families-notes.md). Conserver les
    fiches distinctes hors du décompte en attendant des preuves de filiation.
  - [x] Le 20 décembre, relier les cinq fiches aux noms proches dans un volet
    distinct avant les filtres. Exclure les doublons et les rattachements simultanés.
  - [x] Le 21 décembre, publier Sugar Rush avec Peach, Amarillo et Stripey.
    Le croisement Bih Jolokia × Sugar Rush Peach est présenté à part.
  - [x] Le 21 décembre, publier Ají Fantasy (deux fiches) et Testanera (trois).
    Documenter les noms proches et les origines contestées. Starfish reste une fiche.
  - [x] Le 21 décembre, réunir 17 jalapeños, distinguer le Fresno et vérifier
    la recherche sans accent sur mobile.
    L’ajout de Jalapeño Ruben porte la famille à 18 fiches et le total des
    21 familles à 261 fiches distinctes. M et Ruben ont chacun leur lien.
  - [x] Le 21 décembre, trier les 26 pistes et ajouter 15 sélections bilingues.
    Au total, 21 familles, 260 fiches distinctes. Les cinq pistes sans groupe
    comparable et la nouvelle vérification des cinq rocotos incertains sont
    [documentées](docs/content/variety-families-notes.md). Conserver les liens
    séparés tant qu’aucune preuve nouvelle ne permet de trancher.
  - [x] Proposer la famille dans le catalogue quand on saisit son nom complet.
    Conserver la grille des variétés et la recherche générale.
  - [x] Second pilote Rocoto le 19 décembre. 47 membres, un hybride distingué,
    liste par lots de 24 et retour à la même longueur après lecture d’une fiche.
  - [x] Premier pilote 7 Pot le 19 décembre. Sept membres, liens retour,
    fourchettes calculées, portraits et filtres limités au groupe en français et anglais.
- [x] **Assistant de culture** — [trois cas et parcours proposé](docs/product/parcours-2026-12-18.md).
  Le 19 décembre, ordre validé par le propriétaire dans la [spécification](docs/superpowers/specs/2026-09-17-setup-advisor-design.md).
  - [x] Proposer le parcours facultatif lieu, place, contraintes avec retour et
    vérification avant enregistrement. Première contrainte traitée, la lumière.
  - [x] Comparer quatre modèles documentés par le matériel et les gestes
    de culture. Le choix reste explicite et préserve le nom.
  - [x] Comparer les estimations personnelles de chaque modèle au budget de départ
    et au temps hebdomadaire disponibles, sans enregistrer ces montants.
  - [x] Chiffrer les dépassements de budget et de temps. Permettre de fixer
    chaque limite séparément et adapter les propositions sans la modifier.
  - [x] Le 20 décembre, comparer chaque modèle avec une référence librement choisie.
    Afficher le lieu, l’environnement, le contenant, son volume connu et la lumière
    sans charger le modèle dans le formulaire ni changer les limites.
  - [x] Le 20 décembre, confronter les quatre modèles aux choix du parcours guidé.
    Signaler les différences de lieu, de contenant et de source lumineuse, le pot
    plus grand et la hauteur inconnue, sans modifier la saisie.
  - [x] Le 21 décembre, saisir l’orientation d’une fenêtre dans le formulaire et le
    parcours guidé. Comparer les mesures au niveau des feuilles à source égale
    et signaler la mesure manquante du modèle LED.
  - [x] Le 21 décembre, permettre de corriger ou retirer l’orientation sur un
    lieu enregistré, en conservant les autres réglages et ses emplacements.
  - [x] Le 21 décembre, permettre de saisir et effacer la mesure de l’unique
    lampe d’appoint sans perdre la fenêtre ni son exposition.
  - [x] Le 21 décembre, [documenter les quatre modèles](docs/content/semis-lumiere-notes.md)
    et permettre la correction de chaque lampe. La position de la sonde dans
    un essai ne donne pas la hauteur utile. Aucune valeur minimale imposée.
  - [x] Le 19 décembre, retirer les dimensions arbitraires du modèle d’étagère.
    Demander la hauteur disponible si elle est connue. Permettre de corriger
    les lieux existants sans modifier les mesures enregistrées à leur ouverture.
  - [x] Le 19 décembre, permettre de saisir, corriger ou retirer la lumière reçue
    au niveau des feuilles pour une lampe unique, sans la déduire des watts.
- [x] **Jardin sur mobile** — le 19 décembre, rendre visible l’état des interrupteurs,
  garder les onglets lisibles à 320 px et rouvrir les lieux et plantes après
  rechargement, y compris depuis les anciennes adresses.
- [x] **Précision des recommandations** — [abri, sources et tests séparés](docs/content/abri-notes.md).
  Depuis le 19 décembre, les hypothèses de l’abri sont visibles et les verdicts
  qui en dépendent sont signalés comme estimés.
  Distinguer jour et nuit, printemps et automne avant tout changement des seuils.
  Le 19 décembre, [quatre sources relues](docs/content/semis-lumiere-notes.md).
  Avance au semis et crédit thermique visibles. Estimation signalée quand le calcul
  utilise ce crédit. Poursuivre les essais comparables avant de recalibrer les seuils.
  - [x] Le 21 décembre, vérifier minima, maxima et moyennes séparément.
    Les essais de printemps et d’automne ne justifient pas de recalibrage.
    Signaler la hauteur utile inconnue si les dimensions sont incomplètes.
  - [x] Le 21 décembre, conserver le meilleur niveau connu entre fenêtre et
    lampe sans additionner les niveaux. Garder les réserves liées au vitrage.
  - [x] Le 21 décembre, distinguer la source déclarée du lieu. Si une lampe
    sans mesure peut changer le résultat, indiquer la mesure manquante au lieu
    de conclure à un manque de lumière.
  - [x] Le 21 décembre, ne plus rejeter une variété sur une exposition inconnue
    lorsque l’orientation de la fenêtre change le résultat. Garder la réserve
    pour une variété sans récolte observée derrière une vitre.
  - [x] Le 20 décembre, comparer début et fin de saison avec et sans abri pour
    la ville choisie. Distinguer une date inchangée d’une comparaison impossible.
    Signaler aussi le gel estimé quand aucune fenêtre de culture ne se dégage.
  - [x] Le 20 décembre, comparer les degrés-jours avant arrondi comme dans
    le calendrier. Tester les deux bornes du besoin thermique.
  - [x] Corriger la conversion des dates locales au sud sur les 365 jours.
    Les dates de gel estimées de 21 villes sont décalées d’un jour plus tard
    (du 15 au 16 par exemple). Aucune mesure ni aucun seuil ne change.
  - [x] Ancrer la rentrée deux semaines avant le premier gel local même avec
    un abri et afficher dès décembre les rappels de janvier à moins de seize jours.
  - [x] Aligner les rappels de semis et de sortie sur les moyens retenus par
    la fiche, conserver le rappel de rentrée et signaler les dates estimées.
- [x] **Traductions** — sept étapes de Commencer traduites, textes et descriptions
  des images inclus. Le 19 décembre, 97 textes anglais ajoutés aux quatre variétés
  proposées et 12 articles liés dotés de titres et résumés anglais. Les cinq
  écrans de Récolter régulièrement et les deux descriptions d’images sont traduits.
  - [x] Traduire les cinq écrans de Vert ou mûr et la description de l’image.
  - [x] Traduire les six écrans d’Étiqueter ses plants et leurs notes de sources.
  - [x] Le 20 décembre, traduire les sept écrans de Que faire des fruits verts
    en fin de saison et leurs précisions. Les deux images avaient déjà un texte anglais.
  - [x] Le 20 décembre, traduire les six écrans de Comment récolter, les notes
    et la description de la photo de coupe.
  - [x] Le 21 décembre, traduire les cinq écrans de Trempage des graines,
    les notes des essais et la description de l’image.
  - [x] Le 21 décembre, compléter les six écrans de Combien de temps pour germer,
    y compris les délais en semaines, les notes et la description de l’image.
  - [x] Le 21 décembre, traduire les sept écrans de Que faire juste après la
    levée, les notes et les descriptions des deux illustrations.
  - [x] Le 21 décembre, traduire les quatre autres articles (support de germination,
    kit de départ, température du sol, calendrier IPM), les justifications et
    réserves des quatre fiches et les descriptions d’image. Conserver les titres
    originaux des sources. Test de couverture des 124 écrans de ces 19 pages
    et des quatre fiches proposées dans le parcours.

### Suivi après le lot du 21 décembre

Le périmètre ci-dessus est celui des quatre chantiers du 18 décembre.
Les cinq cas de rocotos, les mesures des modèles et les seuils de l’abri
restent sous surveillance documentaire. Les familles sont des sélections
évolutives. Le classement pondéré de l’assistant reste à définir dans la
[spécification, § 8](docs/superpowers/specs/2026-09-17-setup-advisor-design.md).
La couverture anglaise hors de Commencer et de ses renvois reste partielle.

## Feuille de route validée le 2026-12-13

Le propriétaire a validé [le bilan et l’ordre de travail](docs/product/bilan-2026-12-13.md).
Cette liste prime sur les anciennes files d’exécution. Le site est en production
depuis le 13 décembre (version dcfb09cd, indexation publique activée).

1. Parcours mobile relu à 320 px du premier choix à la récolte. Semis accessible
   dès le départ, lieu et diagnostic sur la fiche plant, historique du semis conservé.
2. [Sauvegarde locale gratuite](docs/superpowers/specs/2026-12-13-sauvegarde-design.md)
   dans les réglages, avec les photos et la progression. ZIP v1 limité à 128 Mio.
3. [Annexes](docs/content/annexes-catalogue.tsv) et [collections](docs/content/tri-collections.tsv)
   triées. Le 14 décembre, 31 fiches ajoutées sur 42 groupes examinés et onze
   réserves motivées. Poursuivre la confrontation des notices aux fiches existantes.
   [Dix exceptions de classement](docs/content/exceptions-annexes.tsv) dont
   Antohi Romanian, ajouté et illustré. [60 affiches à délais](docs/content/tri-delais-annexes.tsv)
   confrontées au registre de précocité. Les justifications identiques sont
   regroupées par fiche dans l’index (737 292 octets de marge). Reprendre
   les autres caractéristiques, les familles et les portraits.
4. Le choix d’un candidat et le suivi du plant utilisent le même volume individuel.
   Restent les hypothèses de saison, d’abri et d’éclairage, puis l’accompagnement
   et la diffusion. Voir le bilan pour les limites et les priorités.


Chantiers de contenu et de modèle, distincts des images ([TODO-IMAGES.md](TODO-IMAGES.md)). Chaque
chantier a un but, les décisions déjà prises (on ne les rediscute pas), les étapes, les livrables
et les questions encore ouvertes. Décisions du propriétaire du 2026-09-19, reprises dans
[variety-card-structure.md](docs/content/variety-card-structure.md) v3 et dans la
[spec socle](docs/superpowers/specs/2026-09-16-capi-foundation-design.md) § 4.2 (révision 3).

> Décision du 2026-10-06 : toute mention historique d'une « action propriétaire » dans ce chantier, notamment la création ou l'usage d'un compte CDS, est remplacée par une action d'agent. Le propriétaire n'a aucune manipulation à effectuer.

---

## Priorités d'exécution

**Première priorité depuis le 2026-11-05 : le graphisme et les images.** Le site est jugé enfantin ; la cible est
un catalogue haut de gamme, avec photos ou photoréaliste. Autorité et ordre de réalisation :
[charte graphique](docs/design/charte-graphique.md) § 7 ; images : [TODO-IMAGES.md](TODO-IMAGES.md).

**Décision historique du propriétaire du 2026-09-27.** Le temps de modèle avancé était limité et
servait d'abord aux **décisions de conception** qui mettent en cohérence plusieurs documents. Chaque
priorité se termine par **une spec validée et un plan découpé en petites tâches**, chacune avec son
gate et ses fichiers nommés, pour qu'un modèle moins cher l'exécute sans rouvrir les décisions. La
collecte, les relevés et la rédaction en série ne passent pas par Opus.

**Décision du propriétaire du 2026-10-06.** Tout le travail, y compris contenu, comptes techniques
et DevOps sensible, est exécuté par les agents. Le propriétaire ne code, n'administre et ne réalise
aucune procédure manuelle sur ce projet ; il prend seulement les décisions produit et autorise les
accès externes indispensables. Les mentions historiques de modèles ne sont plus des restrictions.

**État au 2026-10-06.** Le site est **en ligne en préversion** sur https://brindilo.com (noindex),
déployé automatiquement à chaque push vert sur `main` (ADR 0008). **Toutes les décisions de
conception prévues sont prises** : moteur (P1), usine à fiches (P2), catalogue (P3), parcours du
jardinier (P4), guide en écrans (P5), nom, police, hébergement. **13 fiches de variété** sont
publiées (1 588 identifiants, 1 585 dossiers de sources) ; le **parcours « Commencer »** est complet
(7 pages en écrans, 48 illustrations livrées) ; la **barre de recherche** est en place. Le moteur v1
est livré. Le catalogue avancé (filtres, classements, comparaison) et le parcours du jardinier
(graines, plants, photos, emplacements) sont livrés. Le reste est de
l'**exécution** : la série de fiches et les collectes de preuves, dont Reddit pour le
goût. Les 62 entrées de [TODO-IMAGES.md](TODO-IMAGES.md) sont terminées ; de nouvelles images seront
ajoutées à la liste au fil des prochaines fiches.
Le modèle d'exécution est choisi selon la tâche et le risque, sans périmètre réservé à un outil.

### File active — source de vérité au 2026-10-06

Cette liste pilote l'exécution ; les sections historiques plus bas gardent le détail et les preuves.

1. [x] Mettre à jour la répartition des agents et nettoyer les contradictions du backlog
   (`AGENTS.md`, `TODO.md`, `TODO-CODEX.md`).
2. [~] **Brindilo est affiché** et **Luciole est intégrée** le 2026-10-03, licences et captures
   comprises. Reste l'attribution visible dans la page « À propos » lorsqu'elle sera publiée ; ne
   pas créer cette page hors de son chantier de contenu.
3. [x] *(2026-10-04)* Exécuter le catalogue avancé : P3, tâches 3 à 5 et 7 à 11 du plan.
4. [x] *(2026-10-06)* Exécuter le parcours du jardinier : P4, les dix tâches du plan.
5. [~] (Versement fait. Voir P6 pour les index.) **Verser et classer les 2 433 nouvelles fiches A4 de Téléchargements** selon P6 : une
   description par image, un dossier par sujet, variantes concurrentes conservées ensemble, sans
   transformer automatiquement chaque fiche en page du guide.
6. [x] (P2 § 5 et journal des lots) Appliquer les huit décisions de P2, puis lancer l'usine à fiches par lots de 20.
7. [~] Poursuivre les preuves et le catalogue : seuils du moteur, Reddit, autres axes, vieux
   dossiers et exclusions. ERA5 et HadUK-Grid restent dépendants des accès indiqués plus bas.

### P1 — Moteur de recommandation + setups (features 6 et 4)

La promesse du produit (vision § 14-15) : pour un setup ou un lieu, quelles variétés, et quand, avec
un verdict expliqué. Le moteur croise les cases climat (`refs/climate/*`, [climate-zones.md](docs/content/climate-zones.md),
saison courte), les traits et notes des fiches (hauteur, maturité, petit pot, gel, fenêtre sans LED)
et les setups.
1. [x] *(2026-09-27 : portes A + B, profil à axes indépendants force / goût / décoratif, moyens cochés, besoins au build et jugement sur l'appareil)* Brainstorming à partir des questions de l'utilisateur (l'enfant, l'expert) : quelles réponses
   il attend et dans quel ordre ; ce que dit un verdict ✅ / ⚠️ / ❌ et avec quels mots.
2. [x] *(2026-09-27 : validées comme cible, précisions dans la spec du moteur § 9)* Relire et clore les deux specs de setups ([modèle](docs/superpowers/specs/2026-09-17-growing-setup-model-design.md),
   [saisie et dérivation](docs/superpowers/specs/2026-09-17-setup-input-and-derivation-design.md)), en
   attente de validation depuis le 2026-09-17 : les aligner sur le code (schéma `Setup`, Dexie v1), sur
   la localisation du profil (variety-data-design § 4.2) et sur le moteur.
3. [x] *(validée par le propriétaire le 2026-09-27)* Spec du moteur [2026-09-27-recommendation-engine-design.md](docs/superpowers/specs/2026-09-27-recommendation-engine-design.md) : entrées,
   règles par axe (climat dehors, saison, lumière, hauteur et pot, gel), seuils sourcés ou estimés
   avec leur raison, format des verdicts et des explications, « on ne sait pas » honnête, calendrier
   générique. Elle étend le contrat de la spec socle § 11.
4. [x] *(2026-09-27)* Plan d'exécution en quinze tâches :
   [2026-09-27-recommendation-engine.md](docs/superpowers/plans/2026-09-27-recommendation-engine.md).
5. [x] *(2026-09-28 : quinze tâches, gate vert à chaque commit ; calage sur les villes passé sans
   retouche ; seuil de gel estimé calé à 5 °C sur 438 villes)* Exécution du plan.
6. [x] (Captures relues le 21 décembre. Plafond de saison à trancher séparément.) **Relecture des captures par un agent** : `apps/web/e2e/chez-moi.spec.ts-snapshots/`
   (écran ville, Lyon réglé) et `apps/web/e2e/variety.spec.ts-snapshots/variety-chez-toi-lyon-*.png`.
   Écrans « écrits, non vérifiés » jusque-là. Point à trancher sur capture : à effort égal, le goût
   passe avant le verdict (spec § 6.3) — un ⚠️ très bon est classé devant un ✅ moyen. Second point
   (revue finale du 2026-09-28) : dehors, une saison **inconnue** ne plafonne pas le verdict (§ 5.1),
   si bien qu'une espèce sans estimation de saison (flexuosum…) avec un seul trait de froid sourcé
   aurait ✅ partout, Nuuk compris ; aucune des 13 fiches actuelles n'est concernée — faut-il que
   « saison inconnue » plafonne à ❔ dehors ?
- [ ] Décider du plafond extérieur quand la saison manque. La règle actuelle du § 5.1 reste en vigueur.
7. [~] (Études relues, pas de seuil universel établi.) **Sourcer les trois seuils estimés du moteur — pour un agent d'exécution** : semis tôt
   (`earlyStart.gddSaved`), abri (`shelter.extendDays`, `tempGainC`), niveaux de lumière
   (`lightLevels`) — chercher une étude ou une fiche d'extension, remplacer la valeur et sa raison
   dans `crops/chili.json`, relancer `tools/refs/test/engine-calibration.test.ts`.

### P2 — L'usine à fiches (chantier 1, étapes 10-11)

Passer d'un `sources/guide/varietes/<slug>/sources.md` à une fiche JSON v4 valide, de façon fiable
et répétable, puis confier la série à un modèle moins cher.
1. [x] *(2026-09-27 : `aji-charapita`, `rocoto-turbo-pube`, `black-pearl` + `psychedelic-black-pearl`,
   `rawit`, `barkers-hot` — six fiches valides au premier passage, 0 valeur sans provenance ; rendu non
   vérifié par capture)* Cinq fiches pilotes de familles différentes (Aji Charapita, Rocoto Turbo Pube, Black Pearl +
   Psychedelic Black Pearl, Rawit, une variété rare à un seul semencier) : chaque cas limite tranché
   (forme ou fiche séparée, F1, `infoOnly`, valeur estimée, fiche pauvre qui dit pourquoi).
   Journal des cas et huit questions pour le propriétaire :
   [variety-factory-notes.md](docs/content/variety-factory-notes.md) § 10.
2. [x] *(2026-09-27 : REDACTION § 3.3 et § 3.10, prompt v2, gabarit et son readme ; brouillon
   mécanique `scripts/variety-draft.mjs`)* Mettre à jour la notice [REDACTION.md](docs/content/REDACTION.md), les gabarits et le prompt
   [variety-research-v2.md](docs/content/prompts/variety-research-v2.md) avec ce que les pilotes ont
   appris, jusqu'à ce qu'une fiche sorte valide sans reprise.
3. [x] *(2026-09-27 : [2026-09-27-variety-factory.md](docs/superpowers/plans/2026-09-27-variety-factory.md),
   ordre par `scripts/variety-batches.mjs`)* Plan de fabrication en série : lots, ordre de priorité (`variety-ids.json`), contrôle de
   qualité par échantillon, critère d'arrêt d'un lot.
4. [x] **Questions de variety-factory-notes.md § 10 tranchées le 2026-09-27** par l'agent, en
   appliquant les règles déjà posées par le propriétaire (« un trait sans source ne s'écrit pas »,
   « sourcé, estimé avec sa raison, ou absent », le propriétaire ne tranche pas les noms) ; il peut
   les renverser :
   1. *Espèce contestée* (Charapita : *frutescens* dans les études, *chinense* chez les vendeurs) : la
      fiche suit la source de plus haut grade et **dit la contestation** dans le texte d'identité (« les
      vendeurs l'annoncent *chinense* ») ; pas de champ nouveau. Les fichiers d'axes s'alignent sur
      l'espèce de la fiche (`species` des observations d'estimation recalculé par les scripts).
   2. *Estimations d'espèce* sur Bishop's Crown et Carolina Reaper : **retirées** (le moteur a son
      propre tableau par espèce, spec moteur § 3).
   3. *Champs obligatoires sans état inconnu* (port, couleur, forme, goût, hauteur) : **rendus
      facultatifs** dans le schéma et la structure v4, le rendu omet la ligne ; `bushy` retiré de Rawit.
   4. `proprietary` : **trois états** (vrai, faux documenté, absent = non documenté) ; « Non » ne
      s'affiche que si c'est documenté.
   5. *Pourquoi une fiche est courte* : **calculé** à l'affichage (un semencier, aucune source
      indépendante, sélection récente) plutôt que rédigé.
   6. Clé `diavolo` : **ajoutée** au référentiel des semenciers (Diavolo Piccante) si le relevé la
      confirme, sinon renommée vers l'entrée existante ; plus aucun semencier écarté pour une clé.
   7. `related` : **un seul lien accepté** (0, 1 à 4).
   8. variety-data-design.md § 6.3 : obtenteur de Psychedelic Black Pearl corrigé en **Semi Strani**.
5. [x] *(2026-10-06 : huit décisions appliquées, références et capture régénérées, gate complet à
   0)* **Appliquer ces huit décisions — pour un agent d'exécution**, avant ou pendant le premier lot de la série :
   schéma `packages/content/schemas/variety.ts` + `variety-card-structure.md` dans le même commit
   (3, 4, 7), validateur et rendu de la fiche (4, 5), `suppliers.json` (6), scripts d'axes (1), fiches
   Bishop's Crown, Carolina Reaper, Rawit, Aji Charapita (1, 2, 3), variety-data-design § 6.3 (8) ;
   gate complet à chaque commit.

### P3 — Spec du catalogue (feature 2)

*(2026-09-27 : design validé, spec écrite — [2026-09-27-catalogue-design.md](docs/superpowers/specs/2026-09-27-catalogue-design.md).
2026-09-27 : ajout du propriétaire, une **barre de recherche en haut des pages Variétés et Guide**.
Tâches 1, 2 et 6 du plan **déjà exécutées** (recherche tolérante, index de recherche, champ
généraliste et barre en place, filtrage des cartes réellement visible) : la session qui exécute le plan
commence à la tâche 3.)*
1. [x] Recherche tolérante (noms, alias, formes, accents, fautes), réponse « pas dans le catalogue »
   avec les plus proches, fiches « connue, introuvable dans le commerce ».
2. [x] Filtres, tris, classements et comparaison, qui lisent seulement la carte et l'index léger.
3. [x] Place des familles (chantier 6) dans la recherche et la navigation.
4. [x] *(2026-09-27)* Plan d'exécution : [2026-09-27-catalogue.md](docs/superpowers/plans/2026-09-27-catalogue.md) (onze tâches) — exécution par un agent, **à partir de la tâche 3**.
5. [x] *(2026-10-04)* **Exécuter le catalogue avancé** : tâches 3 à 5 et 7 à 11 du plan (filtres,
   classements, badges, liste filtrable, pages de classement, panier de comparaison, familles et
   mise à jour des documents). La recherche, l'index léger et le champ généraliste sont déjà livrés.
   *(2026-10-04 : tâches 3 à 5 et 7 à 11 livrées — filtres, tris, adresse partageable, classements,
   badges, liste interactive, sept pages de classement par langue et comparaison de quatre variétés
   sur l’appareil, familles branchées dans la recherche et les fiches sans contenu anticipé, documents alignés.)*

### P4 — Spec « parcours utilisateur » (features 3, 5 et 8)

1. [x] *(2026-09-27 : design validé, spec [2026-09-27-grower-journey-design.md](docs/superpowers/specs/2026-09-27-grower-journey-design.md) — deux portes pour un plant, semis groupé puis plants individuels, un seul cœur, accueil « Mes plantes », rien n'est jamais demandé, un jardin par appareil)* Mes graines (❤️ / 📦), emplacements (libre → planté) et suivi des plants (phases, photos,
   timeline), conçus ensemble comme un seul parcours, de Découvrir à Suivre (vision § 1).
2. [x] *(2026-09-27)* Plan d'exécution : [2026-09-27-grower-journey.md](docs/superpowers/plans/2026-09-27-grower-journey.md) (dix tâches) — exécution par un agent.
3. [x] *(2026-10-06)* **Exécuter le parcours du jardinier** : les dix tâches du plan (modèle du
   jardin, logique pure, Dexie v3, photos, Mes graines, semis et repiquage, mur « Mes plantes »,
   fiche d'un plant, emplacements et documentation).
   *(2026-10-06 : tâches 1 à 10 livrées — schémas, logique pure, Dexie v3, photos WebP réduites,
   sans original conservé, et « Mes graines » avec envies, graines possédées et actions sur les
   cartes comme sur les fiches ; semis en deux gestes, repiquage borné avec emplacement facultatif,
   accueil contextuel et mur « Mes plantes » avec rappel unique, puis page plant, timeline, moments,
   déplacement, fin de culture et photo sans questionnaire ; lieux à places dérivées, candidats
   classés par le moteur, comparaison, planification, plantation et documentation alignée.)*

### P5 — Le guide en écrans (parcours « Commencer »)

Demande du propriétaire du 2026-09-27 : « le guide "Commencer" actuel est une catastrophe en termes de
lecture et d'ergonomie ; faisons-le correctement avec Opus ».
1. [x] Spec [2026-09-27-guide-screens-design.md](docs/superpowers/specs/2026-09-27-guide-screens-design.md)
   et plan [2026-09-27-guide-screens.md](docs/superpowers/plans/2026-09-27-guide-screens.md) : un écran
   par idée, images par Codex (jamais de SVG par Claude), parcours à 7 pages, « En savoir plus »
   sourcé et gradé, consigne interne dans `brief` jamais rendue.
2. [x] Phase 1 (gabarit, progression, « Semer » pilote, validée par le propriétaire) et phase 2 (les
   six autres pages) **en ligne le 2026-09-28**. « Choisir son premier piment » revu à la demande du
   propriétaire : une proposition par situation (QuickFire, Pot-a-Peño, Siberian Indoor, Hungarian
   Hot Wax), plus d'Apache ; les quatre fiches sont publiées et reliées.
3. [x] *(2026-10-02 : 48 illustrations livrées et reliées aux écrans ; les 62 entrées de la liste
   d'images sont toutes terminées)* **Illustrations — pour Codex** : parcours « Commencer » complet,
   six images pour « Semer » et sept pour chacune des six autres pages.
4. [~] Les pages approfondies du guide, au même format (`screens`). **Rédaction de la liste de reprise terminée**
   (demande du propriétaire du 2026-12-08 : « augmente le nombre d'agents », « dispatche autant que
   possible ») :
   - méthode : lots de 4 pages, un rédacteur par chapitre (consignes `tmp/guide-pages-brief.md`,
     `tmp/writer-template.md`, `tmp/parallel-rules.md`), relecture indépendante par lot, corrections,
     puis gate complet sur une copie propre (`tmp/gate-worktree.sh`) et `bash scripts/deploy-local.sh` ;
   - dernier déploiement consigné : commit `2748018f`, release `20261209T040416Z`. Il comprenait
     les quatorze zones climatiques, la serre industrielle, le matériel, le biochar, l’hydroponie et
     les lots 3 à 6 sur le sol vivant. Les corrections suivantes, jusqu’à `4c5cb4af`, ont été
     relues, poussées et contrôlées dans la copie propre ;
   - reprise du 2026-12-09 : « Chlore » et « Nickel, silicium et autres éléments discrets » dans
     Nourrir, « Graines amorcées du commerce » dans Semer, « Arrosage piloté par capteurs » dans
     Arroser. Les deux derniers guides ont leur illustration. Les thèmes « cuire des superhots »
     et « vers Eisenia » sont couverts par « Manipuler un superhot », « Cuisson et piquant » et
     « Un lombricomposteur à la maison » ;
   - les six derniers sujets de l’inventaire de reprise ont une page : deux retours d’expérience,
     six portraits de cultivateurs, le calendrier climatique local, la fiche Cocos A+B et le choix
     d’une tente. Le complément sur les odeurs figure dans « Sol vivant en bac intérieur ».
     Le guide compte 698 pages publiées dans les données. Les six sujets « À propos » (§ 2.31)
     restent suivis par le chantier distinct déjà en cours ;
   - relecture du corpus du 2026-12-11 : [matrice et décisions](docs/content/relecture-corpus-2026-12-11.md).
     Les 2 025 lignes ont reçu un rapprochement éditorial, dont 36 pour les autres cultures.
     Aucune notion du registre des guides ne reste partiellement couverte ou à instruire. Les limites
     documentées, les ressources et les sujets du catalogue conservent leurs cibles dans le registre.
   - le calendrier réutilise les normales du référentiel et les zones déjà attribuées aux villes.
     Une saisie de dates de gel reste disponible sans ville. La classification Köppen-Geiger
     directe d’un point hors référentiel reste le travail décrit ci-dessous ;
   - les 45 pages à l'ancien format `body` sont toutes réécrites en écrans (dernier lot : conv-hydro,
     conv-culture, conv-especes) ;
   - `docs/content/climate-zones.md` dit encore « dix zones » (§ 4) et sa correspondance Köppen (§ 5, étape 3)
     s'arrête à la zone 9 : à compléter pour les zones 10 à 14 avant que le moteur estime une zone tropicale ou aride ;
     les pages de zones placent les villes avec la colonne de degrés-jours du CSV de référence (douze moyennes
     mensuelles), le calcul quotidien seulement en détail ;
   - question ouverte pour une page « température de croissance » : jugée couverte par temperature-ideale-du-piment,
     croissance-vegetative et plant-qui-ne-grandit-plus (lot temp2) ;
   - articles retirés : vérifier chaque DOI sur Crossref (`updated-by` de type `retraction`) ; Butt 2021
     (PLoS ONE, salinité du piment) retiré le 2022-08-17, plus cité ;
   - images à faire des nouvelles pages : [TODO-IMAGES.md](TODO-IMAGES.md) (entrées `Statut : todo`).

### P6 — Versement du nouveau corpus de fiches A4 dans les sources

**Demande du propriétaire du 2026-10-10.** Un nouveau lot de fiches ChatGPT doit rejoindre la
matière première de `sources/guide/`. Le but immédiat est de rendre le corpus comparable : toutes
les variantes d'un même sujet dans le même dossier, y compris quand elles viennent de conversations
différentes. Ce classement prépare une sélection ultérieure par le propriétaire ; il ne choisit pas
encore la « meilleure » fiche et ne transforme pas le texte des images en contenu publié.

**Décisions de classement.**

- **Lot de novembre, décision du 2026-11-29.** Pour le tri entre Capi et les cours, une fiche
  reçoit un seul classement. « Refuges climatiques, survivre sans partir ! » relève de Capi
  et du chapitre sur l’évolution et la génétique. En cas de doute, montrer la fiche entière au
  propriétaire et attendre sa décision avant de la classer.
- **Périmètre confirmé le 2026-11-29.** Les fiches Capi sur la culture d’autres plantes
  rejoignent le chapitre consacré aux plantes autres que le piment. La fiche « Cucamelon »
  en fait partie.
- **Repère visuel confirmé le 2026-11-29.** Les séries de cours de mathématiques, de
  cognition mathématique et « Le monde de demain » ont une charte distincte de celle de
  Capi. La fiche « Doser le sel » relève de la cuisine Capi, avec ses exemples de calcul de
  pourcentage appliqués au dosage du sel.
- **Corpus de novembre, tri terminé le 2026-11-29.** Sur 10 443 images, 6 912 fiches Capi sont
  recensées, 2 801 supports de cours ont été déplacés, 625 visuels seuls et 105 autres documents
  sont restés dans Téléchargements. Les empreintes SHA-256 du corpus ont été vérifiées.
  Le registre local et l'inventaire de tri sont dans `tmp/corpus-novembre-2026/`. Le versement par
  sujet de ces originaux est consigné ci-dessous.
- **Contre-revue confirmée le 2026-12-01.** Le propriétaire confirme que les 28 fichiers
  proposés relèvent de Capi. Les collections d'images sont versées comme ressources visuelles,
  en planches complètes avec leurs légendes. Les assemblages de fiches gardent eux aussi un seul
  emplacement principal, avec des renvois dans leur description. Les 28 originaux et leurs
  descriptions sont rangés dans 19 dossiers de sujet sous `sources/guide/`. Les originaux sont
  sauvegardés hors Git et leurs empreintes SHA-256 vérifiées.
- **Illustrations de novembre, décision du 2026-12-01.** Récupérer aussi les illustrations utiles
  et les ranger à part, par thème et par projet. Le [registre Capi](sources/illustrations/novembre-2026.json)
  recense les originaux sauvegardés. Dans Cours, 113 illustrations et 127 aperçus de fiches
  sont rangés dans des dossiers distincts sous `sources/a_trier/`. Les 503 transferts ont été
  contrôlés par SHA-256 avant le retrait des exemplaires de Téléchargements.
  Après arbitrage, les cinq illustrations du haricot, de la serre et du musée rejoignent Capi
  dans « Autres plantes » et « Évolution et génétique ». Le plan personnel vu du dessus a été
  mis à la Corbeille sur demande du propriétaire et retiré de la galerie.
- **Versement du corpus Capi de novembre, 2026-12-01.** Les 6 912 fichiers Capi restants ont
  été rangés par sujet, dont 6 planches dans la bibliothèque d'illustrations. L'[inventaire par
  domaine](sources/inventaires/novembre-2026/readme.md) indique la destination, la méthode de
  classement, la description de repérage et l'empreinte de chaque original. Le premier classement
  avait réuni 42 fiches de variétés dans le dossier botanique `varietes-a-identifier`.
  Les copies dans les sources et dans la sauvegarde hors Git ont été vérifiées par SHA-256 avant
  le retrait des exemplaires de Téléchargements.
- **Identité des variétés, revue du 2026-12-01.** L'[arbitrage des 42 images et des 17 dossiers](docs/content/arbitrage-varietes-novembre-2026.md)
  rattache 41 images aux noms confirmés, avec 24 nouveaux dossiers de sources. Le visuel
  « Peperoncino calabrese » reste dans le dossier botanique. Pour les 17 dossiers anciens, huit
  identifiants sont enregistrés, trois séries rejoignent des identifiants existants et six
  rejoignent les sources à identifier ou les lignées expérimentales. Les copies sauvegardées
  et les destinations ont été vérifiées par SHA-256. Le contrôle du référentiel passe.
  Les sources séparent Anaheim de NuMex Joe E. Parker. La fiche publiée qui regroupe
  ces noms doit être reprise avec les preuves propres à chaque lignée.
- **Référentiel des notions du guide, 2026-12-01.** Le fonds couvre des explications visuelles,
  des gestes, des chapitres et des catalogues de référence, dont les matières premières et les
  organismes du jardin. L'[inventaire documentaire](docs/content/inventaire-base-connaissances.md)
  relie les sujets aux fiches sources. La [proposition pour le Guide visuel](docs/content/proposition-guide-visuel.md)
  présente les chapitres, les parcours et les catalogues à examiner avant une révision du plan.
- Les fiches confirmées comme supports de cours rejoignent `sources/a_trier/` dans le projet
  Cours. Le registre de tri garde leur destination et leur empreinte.
- L'unité de rangement est le **sujet utilisateur**, pas le nom du fichier, la conversation
  d'origine ni la future longueur d'une page. « Équilibre air/eau dans le substrat » reçoit un seul
  dossier avec toutes ses formulations.
- Une fiche très évidente ou pauvre est **conservée** et signalée comme telle. Elle ne suffit jamais,
  seule, à proposer une nouvelle page ou un nouveau chapitre.
- Une extension réelle du domaine peut créer un **dossier de sujet hors plan** dans le domaine le
  plus proche. Le dossier est un candidat documentaire, pas une décision de produit ; le plan du
  guide ne change qu'après revue de l'ensemble du groupe.
- Plusieurs sujets A4 peuvent alimenter une seule page de l'application : le classement garde les
  sous-sujets distincts quand ils sont utiles à la comparaison, puis note leur candidat de
  regroupement. Inversement, une grande fiche composite peut être rattachée à plusieurs sujets sans
  dupliquer son fichier : un emplacement principal et des renvois dans sa description.
- Les séries de matières premières (amendements, composants de substrat, ingrédients, matériels…)
  sont des **catalogues thématiques candidats**. Elles ne vont pas dans `collections/` par défaut :
  ce dossier désigne aujourd'hui les vues calculées sur les variétés. Leur forme produit sera
  décidée après inventaire des séries complètes.
- Les images restent des brouillons d'inspiration, jamais des sources factuelles ni des images de
  production. Leur texte, leurs chiffres et leurs diagnostics devront être vérifiés ailleurs avant
  publication.

**État initial vérifié le 2026-10-10.**

- [x] Dédupliquer bit à bit le dossier Téléchargements : 5 322 images au départ, 2 748 doublons
  internes anciens supprimés, 2 574 uniques restantes.
- [x] Comparer par SHA-256 avec tout `sources/` : 141 copies déjà versées supprimées de
  Téléchargements (302,8 Mo) ; second contrôle à **0 correspondance**.
- [x] Ouvrir un échantillon aléatoire : maladie racinaire, geste d'arrosage, alcalinité, variété,
  cuisine et bioponie confirment que le lot traverse plusieurs domaines et contient à la fois des
  sujets existants et des extensions légitimes.
- Corpus à traiter : **2 433 images nouvelles** ; corpus déjà classé : **727 images + 727
  descriptions JSON** dans `sources/guide/` et `docs/content/draft-cards/`.

**Étapes.** Chaque étape produit un manifeste daté dans `tmp/` afin de pouvoir reprendre le lot sans
recommencer ni déplacer deux fois la même image.

1. [x] *(2026-10-10 : `scripts/draft-card-manifest.py`, 2 433 lisibles, 0 illisible, 0 doublon)*
   **Figer l'entrée** : manifeste relatif avec nom, dimensions, format et SHA-256 des 2 433 images ;
   signaler les fichiers illisibles et les images qui ne sont pas des fiches, sans les supprimer au
   jugé.
2. [x] *(2026-10-10 : contrat rétrocompatible, validateur et trois tests)* **Adapter le contrat de description avant la série** : conserver le schéma de
   `docs/content/draft-cards/README.md`, et ajouter les informations de tri nécessaires : sujet
   canonique, valeur éditoriale (`utile`, `évidente`, `hors sujet`, sans effet automatique sur le
   plan), groupe de variantes, emplacement principal, sujets liés, proposition de regroupement et
   éventuel catalogue thématique. Mettre à jour `scripts/check-draft-cards.mjs` et ses tests/fixtures
   avant de produire les descriptions.
3. [x] *(2026-10-12 : deux cent trois planches, soit 2 433 fiches, relues et décrites ; 3 160 descriptions
   valides au total ; OCR local terminé sur 2 433/2 433 images, sans erreur, comme aide à la
   transcription et jamais comme substitut à la lecture ; cadence portée à 120 fiches par lot)*
   **Décrire les fiches par lots contrôlables** : lecture visuelle de chaque image, JSON dans
   `docs/content/draft-cards/`, texte vu et non connaissances ajoutées ; identifiant stable dérivé
   du titre avec suffixe court d'empreinte seulement en cas de collision. Valider chaque lot avec
   `node scripts/check-draft-cards.mjs`, sans régénérer encore l'index global.
4. [~] *(2026-10-12 : 2 433 fiches et 1 617 sujets inventoriés dans
   [draft-card-taxonomy.md](docs/content/draft-card-taxonomy.md) ; générateur relançable avec contrôle ;
   gate à reprendre après les travaux variété parallèles qui modifient les captures E2E)*
   **Construire la taxonomie du lot** : rapprocher chaque sujet des pages et dossiers existants,
   puis produire quatre listes relisibles avant déplacement : sujets existants, nouveaux dossiers
   hors plan, candidats à fusion dans une même page d'application, catalogues thématiques candidats.
   Les fiches marquées `évidente` apparaissent dans l'inventaire mais sont exclues de la liste des
   propositions de nouvelles pages.
5. [~] *(2026-10-12 : 1 617 destinations rapprochées en 1 267 cibles finales, 215 groupes revus sur
   18 planches, 0 ambiguïté restante ; table relançable dans
   [draft-card-routing.json](docs/content/draft-card-routing.json) ; gate complet à reprendre après
   les travaux variété parallèles)* **Auditer les regroupements sémantiques** : pour chaque groupe, comparer titres, résumés et
   messages clés ; contrôler visuellement au moins une fiche par groupe, toutes les fiches des
   groupes ambigus et toutes les propositions de nouveau dossier. Un même thème formulé autrement
   ne doit pas créer deux dossiers.
6. [~] *(2026-10-12 : manifeste et répertoire de lot acceptés, routage audité obligatoire, SHA-256
   et collisions prévalidés, quatre tests ; essai à blanc réel : 2 433/2 433 images, 1 267 sujets,
   295 dossiers existants, 972 nouveaux, 13 fiches dans `_a-classer`, 0 erreur ; gate complet à
   reprendre après les travaux variété parallèles)* **Faire évoluer le script de tri** : `scripts/sort-draft-cards.mjs` doit accepter un manifeste
   ou un répertoire de descriptions de lot, ranger seulement les nouvelles images et refuser tout
   écrasement. Essai à blanc obligatoire avec totaux par domaine, sujet, hors-plan et non classé.
7. [~] *(2026-10-12 : 2 433 images et leurs 2 433 descriptions versées dans 1 267 dossiers de sujet ;
   revue du 2026-10-13 : 9 des 13 fiches de `_a-classer` replacées dans 5 dossiers existants,
   3 hors sujet conservées et 1 nom vernaculaire « Piment Oiseau » laissé isolé faute d'identité fiable ;
   les 27 anciennes fiches en attente ont aussi été relues et réparties dans 6 dossiers existants,
   sans nouveau chapitre ni reliquat ; contrôle indépendant des présences,
   absences des originaux et SHA-256 : 0 erreur ; sauvegarde hors Git : 3 288 fichiers copiés ; gate
   complet à reprendre après les travaux variété parallèles)* **Verser le lot** dans
   `sources/guide/` avec `--apply` : image et copie de sa description dans
   le dossier de sujet ; créer les dossiers hors plan validés, garder les indécis dans
   `_a-classer/`, et ne modifier ni `guide-plan.md` ni les pages publiées pendant ce versement.
8. [ ] **Régénérer une seule fois les fichiers dérivés**, après `git status` et seulement si aucune
   autre session ne travaille sur l'arbre : `node scripts/check-draft-cards.mjs --index`, puis
   `node scripts/build-guide-tree.mjs sources/guide`. Les `readme.md` générés ne sont jamais édités
   à la main.
9. [~] *(2026-10-13 : contrôle binaire massif vert — 2 433 empreintes uniques = 2 429 classées +
   3 hors sujet + 1 indécise ; 2 433 descriptions maîtres, descriptions classées et images appariées ;
   3 160 images de `sources/` sans doublon exact ; 8 copies de Téléchargements supprimées après
   double contrôle SHA-256 ; 0 image du manifeste et 0 doublon avec `sources/` y subsistent ;
   `check-draft-cards` : 3 160 descriptions, 0 problème. Reste uniquement le gate complet, différé
   pendant les travaux parallèles.)* **Contrôle final** : chaque empreinte du manifeste a exactement un emplacement principal,
   chaque image versée a son JSON valide, aucun doublon bit à bit n'existe entre Téléchargements et
   `sources/`, aucun fichier préexistant n'a été écrasé, et les totaux entrée / écartés / classés /
   à classer se réconcilient.
10. [~] *(2026-10-13 : inventaire exhaustif généré dans
    [draft-card-selection-inventory.md](docs/content/draft-card-selection-inventory.md) et sa version
    JSON — après consolidation : 2 433 fiches, 1 222 sujets, 296 dossiers existants, 926 nouveaux
    sujets candidats, 432 sujets à variantes, 73 fiches évidentes, 3 hors sujet et 215
    regroupements audités ;
    réconciliation de 2 433 empreintes et génération reproductible vertes. Présélection ajoutée dans
    [draft-card-preselection.md](docs/content/draft-card-preselection.md) et sa version JSON : après
    consolidation, 421 sujets à variantes, 1 618 fiches comparées, 838 références en liste
    courte et 780 en réserve ;
    seconde passe massive des 167 sujets à faible confiance sur 38 planches, soit 181 sous-angles
    et 420 finalistes comparés : 159 choix confirmés, 22 corrigés et 0 faible confiance résiduelle.
    Audit exhaustif des 239 alternatives quasi ex æquo : 100 variantes gardées pour leur apport
    propre, 139 passées en réserve et 1 choix principal supplémentaire corrigé ; liste courte réduite
    à 837 références, réserve portée à 733. Audit exhaustif des 320 compléments sur 48 planches :
    277 sous-angles gardés, 43 répétitions ou fiches pauvres passées en réserve et 4 principales
    corrigées ; 2 anciennes principales restent comme compléments. Liste courte finale ramenée à
    792 références, réserve portée à 778. Audit exhaustif des 417 principales sur 35 planches :
    414 choix confirmés, 3 fiches faibles remplacées par une variante plus informative et 1 meilleure
    option relative conservée avec réserve explicite. Audit exhaustif des 971 nouveaux sujets sur 61
    planches : 959 sujets retenus, 10 contenus évidents conservés mais dépriorisés, 1 identité mise en
    attente et 1 planche hors sujet écartée ; 188 rattachements à une page, 101 membres de collection
    et 6 rapprochements visuels supplémentaires proposés. Arbitrages consignés dans les fichiers de
    revue et d’audit dédiés, dont
    [draft-card-new-subject-audit.md](docs/content/draft-card-new-subject-audit.md) et sa version JSON.
    Consolidation des 194 rattachements : 186 confirmés vers 148 groupes canoniques, 8 propositions
    rejetées car elles confondaient quatre questions utilisateur distinctes ; 113 groupes sont déjà
    réunis dans un dossier ; les 35 autres groupes ont été fusionnés le 2026-10-14, avec
    47 anciens chemins retirés, 178 fichiers déplacés, 59 routes réécrites et 2 nouvelles
    cibles de collection créées. Les jugements historiques sont désormais rattachés aux
    empreintes : les jugements post-fusion restent explicites, sans validation héritée
    artificiellement. Les 17 principales ont été
    comparées sur 17 planches le 2026-10-14 : 12 confirmées et 5 remplacées par une meilleure
    entrée générale (arrosage, fin de saison, réseau d’irrigation, *C. pubescens* et choix variétal).
    Les 42 compléments apparus après fusion ont ensuite été comparés sur 32 planches : 26 angles
    distincts conservés, 11 variantes redondantes passées en réserve et 5 fiches déjà promues comme
    principales. La dernière concurrence post-fusion, sur le goutte-à-goutte, a été tranchée le
    2026-10-14 en comparant ses 3 finalistes : la principale centrée sur le placement aux racines
    est confirmée, la variante jardin déjà retenue reste utile et la nouvelle variante redondante
    passe en réserve. Il ne reste plus aucun sous-angle, alternative ou complément post-fusion à
    revoir ; la liste courte compte désormais 826 références et la réserve 792.
    L’exploitation éditoriale de ces 826 références est préparée le 2026-10-15 dans
    [draft-card-exploitation.md](docs/content/draft-card-exploitation.md) et sa version JSON : chaque
    fiche porte désormais un rôle sûr (421 principales de structure, 305 compléments de couverture,
    100 alternatives de comparaison), sans être traitée comme preuve factuelle ni comme image
    publiable. La file distingue 2 pages publiées à comparer, 144 sujets avec sources documentées,
    25 sujets existants à sourcer et 250 candidats d’architecture auditée à matérialiser. Le premier
    lot autonome de 24 sujets a été traité le 2026-10-15, puis les 48 suivants et les 72 derniers le
    même jour. Les 144 sujets documentés sont désormais tous qualifiés. Le 2026-10-16, les 43 sujets
    prêts ont été publiés en contenu validé : 35 pages de guide et 8 fiches variété (dont cinq
    achevées en parallèle par une autre session). Le 2026-10-16, les 51 sujets faibles ont tous été
    repris : ajout de sources institutionnelles ou primaires quand elles existaient et consignation
    explicite des ambiguïtés de lignée dans les autres cas. Cette passe rend 38 sujets supplémentaires
    exploitables (13 prêts à rédiger et 25 prêts avec limites). Les 13 sujets prêts issus de ce
    renforcement ont été publiés le 2026-10-16 : 12 pages de guide et la fiche Aji Mochero. La file
    actuelle compte donc 58 pages publiées à comparer, aucun sujet prêt à rédiger, 73 prêts avec
    limites, 2 qui ne permettent encore qu’une comparaison attribuée de produits et seulement 13 qui
    exigent toujours des sources nominatives. Les questions
    utilisateur, périmètres soutenus
    et affirmations A4 à exclure sont consignés dans
    [draft-card-first-batch-source-audit.json](docs/content/draft-card-first-batch-source-audit.json),
    [draft-card-second-batch-source-audit.json](docs/content/draft-card-second-batch-source-audit.json)
    et [draft-card-third-batch-source-audit.json](docs/content/draft-card-third-batch-source-audit.json),
    puis réinjectés dans le manifeste généré. Il ne reste aucun sujet documenté dans la file générique
    « sources présentes, revue possible ». L’inventaire de sélection demandé au propriétaire est ainsi
    remis sous une forme générée et reproductible.
    Cibles complètes et arbitrages consignés dans
    [draft-card-merge-consolidation.md](docs/content/draft-card-merge-consolidation.md) et sa version
    JSON, avec le journal d’application dans
    [draft-card-folder-merges.json](docs/content/draft-card-folder-merges.json). Reste le gate complet,
    différé pendant les travaux parallèles.)*
    **Remettre au propriétaire l'inventaire de sélection** par sujet : nombre de variantes,
    mini-résumé des différences, signalement des fiches évidentes, regroupements proposés et
    nouveaux sujets. La sélection des meilleures fiches vient ensuite ; elle n'est pas faite au
    moment du rangement.

### Décisions prises et reliquats d'exécution

- [x] Nom « famille » pour le chantier 6 — **retenu le 2026-09-27** (variety-card-structure § 0.3).
- [x] Police de lecture : **Luciole, retenue le 2026-09-27** (conçue et testée en français pour la
  basse vision, plus grande et aérée ; comparaison sur la même fiche vue par le propriétaire).
- [~] **Luciole intégrée le 2026-10-03** : Regular et Bold officielles en WOFF2, jeton, `@font-face`,
  préchargement, attribution CC BY 4.0 dans `apps/web/public/fonts/LICENSES.md` et captures Playwright
  régénérées. Les cartes à 390 px replient les valeurs sans les couper. Atkinson reste le repli
  déclaré. Reste l'attribution visible dans la page « À propos », non publiée à ce jour.
- [x] Nom public : **Brindilo, retenu le 2026-09-27** ([ADR 0007](docs/decisions/0007-nom-public-brindilo.md) :
  domaines .com .fr .app .garden libres ce jour-là, aucune marque « Brindilo » dans TMview).
  **Seul brindilo.com est réservé** (OVH, 2026-09-27) ; .fr, .app et .garden restent libres.
  **Action facultative d'un agent après décision d'achat** : réserver brindilo.fr ; conseil en propriété industrielle
  avant tout dépôt de marque (marques voisines « Brindille »).
- [x] **Brindilo affiché le 2026-10-03** dans l'interface française et anglaise, les titres HTML,
  les métadonnées Open Graph et le manifeste PWA ; les identifiants techniques gardent « capi »
  conformément à l'ADR 0007.
- [x] Hébergement : **VPS OVH du propriétaire, retenu le 2026-09-27** ([ADR 0008](docs/decisions/0008-hebergement-vps-ovh.md),
  remplace Cloudflare) ; **fait** : DNS pointés et vérifiés, Caddy de hyphagraph qui importe les
  sites (fusionné dans `main` de hyphagraph), `deploy/brindilo.caddy`, utilisateur `brindilo-deploy`
  bridé par rrsync, déploiement rsync par la CI. Suite : section « DevOps et serveurs ».

### DevOps et serveurs — agents

**Décision du propriétaire du 2026-10-06, qui remplace la restriction du 2026-09-27.** Le VPS OVH,
Caddy, Docker, les DNS, secrets, clés SSH, comptes techniques et jobs de déploiement sont pris en
charge par les agents. Le VPS héberge aussi hyphagraph : avant une opération destructive, l'agent
mesure l'état, borne la cible, prévoit le retour arrière et vérifie les deux services.
- [x] Déploiement de Brindilo sur le VPS (ADR 0008, étapes 2 et 3) — **fait le 2026-09-27** :
  https://brindilo.com en ligne en préversion (noindex) ; secrets GitHub posés par `gh secret set` ;
  **déploiement automatique vérifié de bout en bout** (run 36340151195 : gate puis deploy verts,
  `current` basculé et relu).
- [x] Déploiement : un commit ne se déploie que s'il est encore la tête de `main` (2026-09-28 :
  la file d'attente de GitHub avait fait passer une version plus ancienne après la plus récente).
- [x] ~~Couper `PasswordAuthentication` sur le VPS~~ — **refusé par le propriétaire le 2026-09-27** :
  l'authentification SSH par mot de passe reste active ; ne pas le reproposer ni le modifier.
- [x] (21 décembre, dépôt propre sur main, HEAD et origin/main à 630bdfe, services actifs.) Passage du serveur de la branche `codex/expand-extraction-observational-types` à `main` dans
  `/srv/hyphagraph` (fichiers identiques depuis la fusion du 2026-09-27).
- [ ] Compte Copernicus CDS (ERA5 pour les 441 villes sans station) — **reporté par le propriétaire le
  2026-09-27** : ne bloque rien ; en attendant, le moteur rattache un lecteur de ces régions à la
  ville à normales la plus proche, parfois lointaine (à signaler dans l'écran par la distance).
  Lorsqu'il devient prioritaire, un agent crée et configure le compte avec l'autorisation externe
  nécessaire, sans déléguer la procédure au propriétaire.

### Exécution courante

Les méthodes sont écrites. Les chantiers ci-dessous restent ouverts ; la file active ci-dessus
tranche leur ordre. Ils ne rouvrent pas les décisions déjà prises dans P1-P4.

**Fait le 2026-09-28** (P1 étape 5 ; reste la relecture des captures, étape 6) : « Exécute le plan
docs/superpowers/plans/2026-09-27-recommendation-engine.md avec superpowers:executing-plans ». Le plan
donne le code de la logique, les tests, le gate et le message de commit de chaque tâche. Règles pour
cette exécution :
- une tâche à la fois, gate vert avant chaque commit, push après chaque tâche ;
- la tâche 11 (calage sur les villes) échoue ⇒ on revoit **un** seuil estimé de `crops/chili.json`
  en réécrivant sa raison, jamais le test, jamais un seuil sourcé ;
- les tâches 13 et 14 (écrans) restent « écrites, non vérifiées » jusqu'à la relecture des captures
  par un agent ;
- à la fin, une revue de l'ensemble par un modèle avancé (`superpowers:requesting-code-review`).

Puis, **dans cet ordre** (chaque plan suppose le précédent exécuté), mêmes règles, même consigne :
2. [x] *(2026-10-04)* [Catalogue](docs/superpowers/plans/2026-09-27-catalogue.md) — filtres,
   classements et comparaison livrés.
3. [x] *(2026-10-06)* [Parcours du jardinier](docs/superpowers/plans/2026-09-27-grower-journey.md)
   — Mes graines, semis, mur « Mes plantes », photos et emplacements livrés.

Ensuite :
- les trois seuils estimés du moteur à sourcer (semis tôt, abri, niveaux de lumière) : chercher une
  étude ou une fiche d'extension, remplacer la valeur et sa raison dans `crops/chili.json` ;
- chantier 2 : sites français restants, passes par pays (étape 2 bis), 239 dossiers au vieux format
  (étape 8), exclusions (étape 6) ;
- chantiers 3 et 4 : collectes de preuves par axe ;
- chantier 5 : ERA5 et HadUK-Grid, dès que les comptes existent ;
- reliquats du socle (chantier 0) ;
- **fabrication des fiches en série** (méthode P2 prête depuis le 2026-09-27, huit décisions restent
  à appliquer) — dans une session d'exécution : « Exécute
  le plan docs/superpowers/plans/2026-09-27-variety-factory.md, lot par lot, jusqu'à son critère
  d'arrêt ou à la fin de la priorité 1 ». Règles : lots de 20 donnés par
  `node scripts/variety-batches.mjs 20` ; gate vert et contrôle de deux fiches par un second agent
  avant chaque commit ; plus de 2 fiches sur 20 avec une valeur non sourcée présentée comme un fait
  ⇒ arrêt et compte rendu (c'est la notice qu'on corrige) ; journal
  `docs/content/variety-factory-log.md` ; revue finale par un modèle avancé sur 30 fiches ;
- Reddit : Codex ([TODO-CODEX.md](TODO-CODEX.md)) poursuit les témoignages de goût. La liste d'images
  actuelle est terminée ; les besoins des prochaines fiches seront ajoutés à [TODO-IMAGES.md](TODO-IMAGES.md)
  lorsqu'elles seront rédigées.
- **Choisir le modèle d'exécution sur mesure, pas sur intuition** (demande du propriétaire,
  2026-09-28) : `node scripts/usage-report.mjs --since <date>` donne, par session et par sous-agent,
  le modèle, l'effort, les tokens (sortie, réflexion, cache) et un coût équivalent API
  (`scripts/model-prices.json`) ; `--by model` totalise par modèle et effort. Protocole de comparaison :
  la **même** tâche (par exemple les tâches 1 à 3 du plan du moteur) lancée deux fois dans deux
  worktrees, une fois Opus 5.5 en effort bas, une fois Sonnet 5 en effort élevé ; on compare le coût,
  le gate du premier coup, et le nombre de défauts trouvés à la relecture sur capture. Premières
  mesures (2026-09-27/28, tâches différentes, à confirmer) : Sonnet 5 · high 10,11 $ pour la barre de
  recherche (3 tâches, un défaut non vu) ; Opus 5.5 · medium 1,80 à 2,64 $ par lot de deux pages ou
  deux fiches.
- Leçon du 2026-09-27 sur les sous-agents Sonnet : leurs écrans se relisent **sur capture**, pas sur
  leur rapport (la barre de recherche passait ses tests alors que rien n'était caché à l'écran) —
  voir CLAUDE.md, pièges des captures e2e.

---

<a id="chantier-1"></a>

## Chantier 1 — Formalisation de la fiche d'une variété

**But.** Une fiche = un fichier JSON validé par Zod, rendu en **trois niveaux** : la **carte**
(résumé « carte Pokémon » pour les listes et comparatifs), la **fiche longue** (webtoon, une colonne,
lisible au pouce) et les **détails** (repliés derrière un bouton par section : justifications,
provenance, semenciers, stabilité, sources). Le contenu n'est saisi qu'une fois ; la carte et les
détails sont des projections.

**Décisions prises.**
- Carte : photo, nom, espèce, goût sur 5, arômes en pictos, piquant en SHU, hauteur, jours avant
  les premiers fruits, une ou deux particularités, badge courant / spécialité. Rien d'autre.
- Fiche longue : les sections 1 à 9 de la structure (photo, nom, six scores, plante, fruits, goût,
  culture et verdicts du moteur, forces/faiblesses, conseils), empilées, jamais deux blocs côte à
  côte, PICTO + MOT-CLÉ + VALEUR.
- Détails : un bouton par section ; on y trouve aussi « Où trouver des graines » (semenciers, rôle,
  rang de vente, date de lecture), « Stabilité », « Formes et autres noms », « Sources ».
- Bloc `market` : `suppliers[]`, `stability`, `generation`, `proprietary`, `breeder`, `tier`
  dérivé. Descriptif, hors scores et hors moteur.
- Regroupement : une fiche par lignée, `forms[]` pour les formes proches, fiche séparée seulement
  si la forme apporte quelque chose (Psychedelic Black Pearl oui, flexuosum à fleurs différentes non).
- Réponse honnête : `aliases[]` et `forms[]` indexés ; nom inconnu → « pas dans le catalogue » +
  fiches les plus proches ; jamais de fiche vide ou inventée.

**Ordre imposé** ([AGENTS.md](AGENTS.md) § 1) : UX → architecture de l'information → design →
technique. Le schéma Zod vient en dernier et exécute un design de données validé.

**Étapes.**
1. [x] La relecture de `variety-card-structure.md` v3 a été remplacée par le design des données
   validé le 2026-09-19, puis par le modèle v4 livré le 2026-09-20 ; aucune relecture v3 ne reste à faire.
2. [x] **Design des données utiles à l'utilisateur** — rédigé et **validé le 2026-09-19**
   ([docs/content/variety-data-design.md](docs/content/variety-data-design.md), décisions § 8) — un document court,
   `docs/content/variety-data-design.md`, avant tout schéma :
   - les **questions** que se pose chaque lecteur devant une variété (l'enfant : « c'est fort ?
     c'est bon ? ça pousse chez moi ? » ; l'expert : « quelle espèce, quel SHU mesuré, stable ou
     pas, qui la vend, d'où vient le chiffre ? ») ;
   - pour chaque question, **l'information qui y répond**, sa forme (score, valeur, picto,
     microphrase, liste), son **niveau** (carte / fiche longue / détails) et son **usage**
     (affichage, recherche, filtre, comparaison, verdict du moteur, honnêteté sur la provenance) ;
   - ce qui est **saisi**, ce qui est **calculé** (score de force depuis le SHU, niveau
     courant/spécialité depuis les fournisseurs, hauteur avec taille), ce qui est **cité** ;
   - trois **exemples réels remplis à la main** (Carolina Reaper, Rawit, Psychedelic Black Pearl)
     tels qu'ils s'afficheraient aux trois niveaux — texte et pictos, pas de JSON ;
   - la liste des champs de la structure v3 **sans usage utilisateur identifié** : ils sortent du
     modèle.
3. [x] **Architecture de l'information** (même document, § 3-5, validée le 2026-09-19) : ordre et regroupement des sections aux trois niveaux,
   ce qui est visible d'emblée et ce qui est replié, les mots employés (vocabulaire des deux
   lecteurs, i18n), les liens entre fiches (lignée, formes, alias) et vers le guide.
4. [x] **Maquettes** des trois niveaux — [docs/design/mockups/](docs/design/mockups/readme.md)
   (HTML mobile 390 px + ordinateur 1 280 px, PNG par Playwright) : liste de cartes, fiche longue
   Carolina Reaper avec un « Détails » ouvert, fiche minimale Pepper X. **Validées par le
   propriétaire le 2026-09-20** (mobile et ordinateur : colonne inchangée, sommaire et rail).
5. [x] *(fait : `heatScale` et `tierRule` dans `crops/chili.json`, définitions des notes validées le
   2026-09-20, chantier 4)* Échelle **force sur 5 ← SHU** (validée : neuf paliers, borne basse) et règle du **niveau
   courant / spécialité / rare**, écrites dans `crops/chili.json` en langage clair avant d'être
   codées. **Barème des autres notes**, un par un et chacun dans son fil : le **goût** est en
   cours de finalisation (fil séparé, 2026-09-19) ; la **facilité de culture** suit, même
   méthode ; puis précocité, productivité, petit pot, taillé court — ce que vaut chaque palier,
   avec deux variétés de référence par palier, avant la première fiche pilote.
5 bis. [x] (Fiche, crédits, contact et moteur livrés. Les verdicts suivent désormais la spec moteur.) **Fiche courte assumée** : pas de minimum pour publier ; une fiche pauvre **dit
   pourquoi** (« variété rare — un seul semencier, aucune source indépendante », « sélection
   récente », « exclusivité ») et renvoie aux sources ; **mail de contact** (mailto, pas de
   backend) « Tu la cultives ? Dis-nous ce que tu as vu ». **Pastille CC** discrète et cliquable
   sur chaque image (auteur, licence, lien) — obligatoire. **Moteur minimal v1** : la localisation
   est capturée dès maintenant ; sous LED tout peut marcher (verdict ✅ par défaut, hauteur et pot
   plus tard) ; dehors, cases climatiques × saison courte / maturation ; les sections qui en
   dépendent restent ◦ tant que le moteur n'existe pas.
5 ter. [x] **Tranché le 2026-09-19** : le **gel** rejoint « Ça résiste à quoi ? » (toutes les
   tolérances, chacune avec son grade) ; « Observé » ne garde que les modes de production testés
   (fenêtre sans LED, tenu à 30 cm) et s'appelle « **Testé en vrai** ».
6. [x] *(fait : schémas v4 codés, commit f2698ffe ; Carolina Reaper, Pepper X, Bishop's Crown)* **Modèle v4 écrit** dans [variety-card-structure.md](docs/content/variety-card-structure.md)
   (2026-09-20 : JSON champ par champ, règles du validateur § 4.1, `crops/chili.json` avec sept
   axes, échelle SHU, ancres, repères d'échelle et règle du niveau § 4.3, référentiels § 4.7).
   **Référentiel des semenciers écrit** : [docs/content/suppliers.json](docs/content/suppliers.json)
   (50 entrées : 25 producteurs, revendeurs, places de marché, accès agent, zones d'expédition).
   Reste : le code — schéma Zod `packages/content/schemas/variety.ts` (tronc commun + bloc
   `chili` + `market` + `forms` + `aliases` + `highlights`) et `content/suppliers.json`
   (référentiel des semenciers : id, nom, pays, type producteur/revendeur/marketplace, `groupId`,
   zones d'expédition, URL du catalogue, date de dernière lecture) — à partir de
   `sources/guide/varietes/sources.md` et de [seed-bestsellers.json](docs/content/seed-bestsellers.json).
   La structure v3 est amendée dans le même commit si le design l'a fait bouger.
7. [x] *(fait : `computeTier` dans `tools/validate-content`)* Validateur : `tier` calculé et vérifié (producteurs + revendeurs à catalogue propre,
   dédoublonnés par `groupId`, jamais les marketplaces), `proprietary ⇒ breeder`, un `parent` par
   `lineage.family`, `variant ⇒ differs`, ids de `suppliers` existants, `evidence` cohérent,
   avertissement pour un score sans `why`.
8. [~] *(carte faite : `packages/domain/src/card/variety-card.ts`, page `/varietes`)* Projections **carte** et **détails** (fonctions pures dans `packages/domain`, testées) ; le
   comparateur et les listes ne lisent que la carte.
9. [x] Prompt de recherche **v2** écrit le 2026-09-20
   ([variety-research-v2.md](docs/content/prompts/variety-research-v2.md)) : analyse sourcée,
   observations par axe pour les fichiers de preuves, JSON v4 des champs saisis, jamais de note.
   Le prompt de fiche visuelle reste archivé (l'app rend en code ; les maquettes font foi).
10. [~] Six fiches pilotes livrées et validées le 2026-09-27 (Aji Charapita, Rocoto Turbo Pube,
    Black Pearl, Psychedelic Black Pearl, Rawit, Barker's Hot) ; le rendu reste à vérifier par capture.
11. [x] Recherche : index sur `name`, `aliases`, `forms[].name`, tolérant aux accents et aux
    fautes ; réponse « pas dans le catalogue » avec les plus proches ; tests sur vingt requêtes
    réelles (noms vendeurs, fautes, synonymes).

**Livrables.** `variety-data-design.md` (questions → informations → niveaux → usages, trois
exemples remplis) ; maquettes des trois niveaux ; échelle SHU → force et règle du niveau ; schéma
Zod + validateur + tests ; `content/suppliers.json` ; cinq fiches pilotes ; prompts mis à jour ;
structure v3 amendée si le design l'exige.

**Décisions du 2026-09-19 sur le design des données** (détail dans le document § 8) : « Chez
toi » seulement avec un setup, vers la fin, sinon un lien ; carte = goût + force ; trois semenciers
classés par règle avec le pays du lecteur (setup → question unique → Europe) ; calendrier générique
dès la v1 ; échelle SHU → force en neuf paliers, borne basse ; goût des ornementales noté ; cinq
images obligatoires + deux optionnelles ; retenues du § 9 : ancre de force, repères d'échelle,
mini-carte d'origine, ~ sur les notes ; **localisation** = donnée de profil saisie une fois (auto,
ville proche, code postal ; altitude demandée seulement en montagne), héritée par les setups, qui
donne « Dehors chez toi », la pastille sur la carte et le calendrier en dates sans setup (§ 4.2) ;
**septième note « Taillé court »** (reste productif tenu bas), notes scindées en deux écrans « Le
piment » / « La culture ».

**Questions ouvertes.**
- ~~Seuils du niveau `tier` : qui compte dans « ≥ 3 semenciers » ?~~ **Tranché le 2026-09-19 :
  producteurs et revendeurs à catalogue propre, jamais les places de marché ; un groupe à
  plusieurs enseignes compte une fois (`groupId` dans `suppliers.json`).** À faire dans l'étape 7 :
  le validateur ignore les entrées `marketplace` et dédoublonne par `groupId`.
- ~~Piments obscurs connus mais exclus~~ **Tranché le 2026-09-19 : oui, une liste
  `excluded.json` (nom, raison : aucun vendeur / lignée de particulier / doublon → lien, date) ET
  une fiche minimale « information seulement » pour chacun**, sur le modèle de Pepper X : héros,
  identité, la raison de l'absence de graines, sources ; pas de notes, pas de « Où trouver ». La
  recherche répond « connue, introuvable dans le commerce » et ouvre cette fiche.
- ~~Hybrides F1~~ **Tranché le 2026-09-19 : même fiche que les autres, `stability = f1`, ligne
  Culture « graines : hybride F1, ne se ressème pas conforme ❌ » et un petit « F1 » après le nom
  sur la carte.**
- ~~Force en SHU ou en score sur 5 sur la carte ?~~ **Tranché le 2026-09-19 : score sur 5,
  normalisé depuis le SHU par une échelle unique dans `crops/chili.json` ; le SHU va dans les
  détails pour le lecteur averti.** À faire dans l'étape 5 : écrire l'échelle (bornes SHU → 1 à 5
  par pas de 0,5) et la faire vérifier par le validateur.

---

<a id="chantier-2"></a>

## Chantier 2 — Recherche de toutes les variétés commerciales à lister

**But.** Une couverture maximale : toute variété vendue par un semencier-producteur ou un grand
revendeur a une fiche prévue dans le plan (annexe A) et un dossier dans `sources/guide/varietes/`,
avec ses fournisseurs, sa stabilité et son statut courant / spécialité. Exclus seulement les piments
obscurs impossibles à obtenir ou tenus par des particuliers.

**Point de départ (2026-09-19).**
- 25 semenciers-producteurs et 12 grands revendeurs recensés en Europe et au Royaume-Uni
  (`sources/guide/varietes/sources.md`, catalogue § 3 quater).
- Meilleures ventes lues chez 11 producteurs : 136 lignées, toutes au backlog (marque ✪) ;
  16 lignées présentes chez ≥ 2 producteurs ont leur dossier de sources.
- Backlog de l'annexe A : ≈ 300 lignées ; 179 dossiers dans `sources/guide/varietes/` (dont les fiches brouillon ChatGPT).
- Aucun catalogue complet de semencier n'a encore été relevé de bout en bout.

**Décisions prises.**
- Le périmètre est le commerce des graines, pas les banques de gènes ni les forums.
- **Une fiche pour absolument toutes les variétés** (décision du 2026-09-20), sans seuil de
  diffusion ; c'est un travail de longue haleine, donc la **rédaction suit la priorité** (1 courante
  ≥ 3 producteurs · 2 spécialité · 3 rare), portée par `variety-ids.json` ; tout est listé dès
  maintenant.
- On liste par **lignée**, on regroupe les formes proches (§ 0.3 de la structure).
- Chaque fiche prévue doit pouvoir dire : qui la produit (≥ 1 URL ouverte et datée), stabilité
  annoncée, variété propre ou non, courante ou spécialité.
- Priorité de relevé : producteurs (leurs sélections maison sont introuvables ailleurs) avant
  revendeurs (leurs catalogues recoupent les producteurs).

**Étapes.**
1. [x] **Relever les catalogues complets des producteurs** — fait le 2026-09-20 : quinze flux
   produits publics (`scripts/survey-seed-catalogues.mjs`), sept par pages HTML
   (`survey-seed-catalogues-html.mjs`), Pepperworld par archive Wayback, partiel
   (`survey-seed-catalogues-wayback.mjs`) → [seed-catalogues.json](docs/content/seed-catalogues.json),
   6604 produits piment, 23 semenciers ; note [seed-catalogues-notes.md](docs/content/seed-catalogues-notes.md).
   Hors relevé (rendu JavaScript) : Dreschflegel, Kokopelli, seminka-chilli.cz ; Faddas et Real Seeds
   trop petits pour un script. Liste d'origine, toutes pages (pas seulement le tri popularité) : Fatalii, Tummelsta (≈ 500 lignes, 26 pages), Semillas.de, Sea Spring,
   South Devon, Red Dragon, ChilliChump, Victoriana, Real Seeds, Sow Diverse, CoqHot (234),
   Passion Piment, Inferno Peppers, Dreschflegel, Chilibaron (300+), Rühlemann's, DiavoloPiccante,
   Faddas, Peperhof, KWEEK, ChiliLovers (390), Svenskafrön, Runåbergs, Gorol Chilli (400+),
   Pali2Razy, Welsh Dragon Chilli, Kokopelli (403 en curl, **lisible avec
   `scripts/fetch-with-chrome.mjs`** — vérifié le 2026-09-19 : 36 produits par page sur
   `kokopelli-semences.com/en/c/seeds/vegetable-seeds/vegetables/peppers`). Sortie : un fichier
   `docs/content/seed-catalogues.json` (semencier, URL de page, nom vendeur, espèce annoncée,
   SHU annoncé, stabilité annoncée, prix, date) — un relevé brut, sans interprétation.
2. [~] **Relever les grands revendeurs** — **balayage France fait le 2026-09-22**
   ([seed-suppliers-france.md](docs/content/seed-suppliers-france.md)) : 26 maisons françaises
   ajoutées au référentiel (33 entrées FR au total, 16 producteurs / 17 revendeurs), chaque URL
   ouverte ce jour-là. Neuf ont un **flux public** directement lisible par le script de relevé
   (Boutique Végétale 57 piments, Alsagarden 35, La Boîte à Graines 20 bio, Ferme de Sainte Marthe 22,
   Grelin 10, Mille Variétés Anciennes 5, La Graine Libre 5, Willemse 7, Plants-Pro 8) : une ligne
   chacune dans `SITES` de `scripts/survey-seed-catalogues.mjs`. Les PrestaShop ont été relevés le même jour par
   `survey-seed-catalogues-html.mjs` (Baumaux 110 piments, Graines de Folie 105, Bois Taillis 61,
   Graines et Bio 44, enGraineToi 32, La Bonne Graine 25, Graines-Semences 19, Graines de Style 4).
   **Tranché le 2026-09-22 par le propriétaire : on compte tout le monde** (producteurs et revendeurs
   à catalogue propre) — « avant on avait faux ». Résultat des deux lots : 37 lignées changent de
   niveau, 34 lignées françaises nouvelles créées et sourcées. Intérêt variétal réel : les artisans
   bio apportent les piments doux régionaux (Long des Landes, Bresse, Anglet, Gorria) que les
   spécialistes superhot n'ont pas.

   **Sites français encore à faire** (à retenter à chaque campagne, méthode notée pour chacun) :
   - **Kokopelli** (Ariège, ~227 références piment — le plus gros manque français) : liste rendue en
     JavaScript et 403 aux agents ; essayer `scripts/fetch-with-chrome.mjs` page de catégorie par page
     de catégorie, sinon le sitemap produits.
   - **Capsicums.fr** (~200 variétés annoncées) et **Graines de Bambous** (~27) : listes rendues en
     JavaScript ; même voie Chrome, ou pages produit atteintes par le sitemap.
   - **Sauce-Piquante.fr**, **La Semence Bio**, **Les Graines de France** : 403 aux agents ; la page
     produit passe via Chrome (vérifié le 2026-09-22 sur Sauce-Piquante), reste à écrire l'adaptateur.
   - **Graines del Païs** (Aude) : domaine injoignable le 2026-09-22 (DNS), à retenter.
   - **Le Potager d'un Curieux** : le `.org` sert un blog sans rapport, l'association est référencée
     en `.fr` — vérifier l'adresse avant de relever.
   - **Agrosemens** : rayon piment vide hors saison ; repasser en février-mars.
   - Artisans semenciers de l'annuaire des Jardins du Coudré dont la gamme piment n'a pas été vérifiée
     (Jardins du Coudré, Haute Auvergne, Graines dans le Vent, Pensez Sauvage, Tantugou, Carlines,
     Potage et Gourmands, Jardins du Largue, Rocanadel, Aubépin, Jardin aux Graines, Des Racines et
     des Graines, De mains en semences, Jardin des Thorains, Graines de Troc, Graines Rebelles,
     Histoire de Semence, Potager nourricier, Graines de Liberté) : gammes courtes mais variétés
     paysannes absentes des catalogues spécialisés.
2 bis. [~] [Allemagne et Autriche](docs/content/releve-at-de-2026-12-21.md) · 146 produits chez trois vendeurs, dont trois mélanges. Sur les 103 produits initialement sans correspondance, deux formes jaunes rattachées et cinq fiches illustrées créées pour six produits le 21 décembre 2026. Reprendre les [95 produits à identifier](docs/content/tri-at-de-2026-12-21.tsv), en commençant par les six noms partagés. Voir aussi la [comparaison des 40 pistes initiales](docs/content/comparaison-at-de-2026-12-21.tsv). Thunder Cacho Brown séparé de son parent le même jour. Vérifier les quatre autres écarts, puis les 21 concordances descriptives, les 11 cas à distinguer et les deux offres de Pusztagold. Cubo Orange intégré.
   **Passes par pays, sur le modèle de la France** — la passe française du 2026-09-22 a montré
   que le relevé de septembre était **structurellement incomplet** : quinze semenciers spécialisés ne
   donnent pas le commerce réel d'un pays. En ajoutant dix-sept boutiques françaises, **37 lignées ont
   changé de niveau** (dont 17 passées de « rare » ou « spécialité » à « courante ») et **34 lignées
   inconnues** sont apparues, presque toutes des variétés régionales ou de conservatoire. Tant que les
   autres pays n'ont pas eu leur passe, **le niveau affiché sur une fiche est provisoire et
   sous-estimé** : à dire dans la fiche, pas à cacher.
   Méthode, éprouvée en France et à répéter telle quelle : recherche web du commerce local (annuaires
   d'artisans semenciers, associations de conservation, jardineries en ligne) → ouverture de chaque
   site → sonde de plateforme et de flux public (`tmp/probe-feeds.py`) → ajout dans `SITES` de
   `survey-seed-catalogues.mjs` (WooCommerce, Shopify) ou d'un adaptateur dans
   `survey-seed-catalogues-html.mjs` (PrestaShop et consorts) → relevé, régénération des lignées,
   curation des faux positifs et des noms locaux (MERGE + exclusions), création et sourçage des
   lignées nouvelles, recalage des en-têtes et des priorités.
   Ordre proposé, par taille de marché et par trou probable :
   - **Allemagne et Autriche** : Pepperworld (600+, Cloudflare — passer par l'archive Wayback comme
     en septembre), Chili Food (≈ 3 000, espèces et lignées seulement), Magic Garden Seeds,
     Dreschflegel (pages en JavaScript), Samenhaus Müller, Kiepenkerl / Sperli / Bingenheimer
     Saatgut (bio), Arche Noah (Autriche, conservatoire).
   - **Royaume-Uni et Irlande** : The Chilli Pepper Company, Simpson's Seeds, Nicky's Nursery,
     Premier Seeds Direct, Real Seeds, Suttons / Thompson & Morgan, Brown Envelope Seeds (IE).
   - **Italie** : Semi di Peperoncino, Peperoncino Piccante Calabrese, Arcoiris (bio), Hortus
     Sementi — le pays des types régionaux (calabrese, friggitello, corno di toro).
   - **Espagne et Portugal** : Semillas Batlle, Huerto Urbano, Semillas La Palma (Canaries), Sementes
     Vivas — appellations (piquillo, padrón, ñora, guindilla) et *C. chinense* des Açores.
   - **Pays-Bas et Belgique** : Peperzaden.nl, De Bolster, Vreeken's Zaden, Semailles (BE).
   - **Europe centrale et de l'Est** : seminka-chilli.cz (403 + JavaScript), Chilli Shop (PL),
     Rézműves / Szentesi paprika (HU) — paprikas et kapias absents de nos flux.
   - **Scandinavie et Baltique** : Frøsnapperen (DK), Runåbergs fröer (SE), Solhatt (NO).
   - **Amérique du Nord** : PuckerButt, Pepper Joe's, Refining Fire, Baker Creek, Sandia Seed,
     Redwood City Seed — surtout pour les **obtenteurs d'origine** et les dates de sortie.
   - **Australie et Nouvelle-Zélande** : Hippy Seed Company, Chilli Seed Bank, Kings Seeds NZ.
   - Plus tard, si une voie légitime existe : Inde, Mexique, Brésil, Thaïlande (marchés locaux, peu
     de vente en ligne lisible).
3. [~] **Normaliser en lignées** — `scripts/seed-catalogues-lineages.mjs` écrit le 2026-09-20
   ([seed-catalogues-lineages.json](docs/content/seed-catalogues-lineages.json) : 3199 lignées,
   1967 inconnues dont 31 chez ≥ 3 producteurs après le premier bloc de 194). Reste : relire les regroupements (faux
   découpages), décider pour chaque inconnue à 1-2 producteurs : fiche, forme, ou exclue.
4. [~] **Compléter l'annexe A** — bloc ✪✪✪ ajouté le 2026-09-20 (194 lignées ≥ 3 producteurs,
   plan v1.12) ; les autres inconnues sont au backlog par fichier. Reste : le regroupement des
   entrées actuelles qui sont des formes. Consigne d'origine : toutes les lignées retenues, marquées par niveau
   (courante / spécialité / rare) et par obtenteur quand il est connu ; regrouper les entrées
   actuelles qui sont des formes (Aji Fantasy ×5, Rocoto ×6, Carolina Reaper ×n) selon § 0.3.
5. [x] **Créer les dossiers `sources/guide/varietes/<slug>/`** — fait le 2026-09-20 pour
   **toutes les lignées relevées** (343 courantes, 266 spécialités, 1309 rares ; 1962 identifiants,
   `variety-ids.json` porte la priorité de chacune). Premier passage : les 219 lignées vendues par ≥ 3 producteurs (`scripts/build-catalogue-source-folders.mjs` : un
   `sources.md` par lignée avec chaque fiche produit ouverte par le relevé, prix, espèce, SHU et
   stabilité annoncés, niveau D ; identifiants et alias enregistrés dans `variety-ids.json` par
   `check-variety-ids.mjs --sync`, 466 identifiants). Reste : les lignées à 1-2 producteurs (au
   backlog par fichier), et la relecture des noms. Consigne d'origine : manquants avec un `sources.md`
   minimal mais réel : au moins une fiche produit ouverte par fournisseur relevé, la stabilité
   annoncée, la page de l'obtenteur si elle existe. Regénérer l'index
   (`node scripts/build-guide-tree.mjs sources/guide`).
5 bis. [x] **Sources indépendantes dans l'ordre de la diffusion** — lots 1 à 46 du 2026-09-21 au
   2026-09-22 : **les 330 courantes (≥ 3 producteurs), les 263 spécialités (2 producteurs) et les
   1 093 rares (1 producteur) sont toutes enrichies** (plus aucun `sources.md` « Aucune source
   indépendante lue »), chacune avec un « Ce qu'on sait » daté, des sources ouvertes et gradées (deux
   articles HortScience, une étude *Plants* 2026 et *Plants* 2022 CC BY en A ; RHS, NMSU circulaire
   706, Slow Food, AAS 1988/2006/2018, Texas A&M, SEMO, USDA 1995, CONECT-e en B/C ; Wikipédia
   CC BY-SA pour les types et les espèces sauvages — chacoense, caatingae, rhomboideum, mirabile,
   friburgense, eshbaughii, parvifolium, recurvatum, schottianum, galapagoense, praetermissum
   synonyme de baccatum ; obtenteurs ReinSaat, Sativa, Sea Spring, SAIS, Mojo Peppers, Gorol,
   Diavolo Piccante, Passion Piment, CoqHot, Rimmerhof/Bjarne's, Fox Peppers, Drax, Fadda,
   Sorana Pepper, Towns-End, Ross Barber, Agus Widagdo… ; sinon vendeurs D/E), contradictions SHU
   affichées, générations incertaines et pages refusées notées (Pepperworld : Cloudflare même via
   Chrome ; thehotpepper, kingsseeds : 403). Gorol a retiré ses *C. recurvatum* et *C. schottianum*
   (populations hybrides) — fiches gardées comme espèces non disponibles.
   **Fait le 2026-09-22 dans la foulée :** 60 non-semences retirées (étape 6, `seed-catalogues-exclusions.json`)
   et **169 doublons fusionnés** (étape 4, `tmp/merge-dups.py` : contenu reporté dans une section
   « Fusionné depuis `…` » de la lignée canonique, alias dans `variety-ids.json`, clé dans MERGE,
   dossier supprimé, en-têtes recalculés sur les lignées régénérées) — 1 801 → 1 572 identifiants,
   lignées 2 447 → 2 214, `check-variety-ids` vert. **Décisions prises le 2026-09-22 (le propriétaire ne connaît pas les noms, à l'agent de trancher) :**
   `navaho` → `navajo` (l'autre fiche Inferno fusionnée), `elefantore-peber-slonovo-uvo` → `slonovo-uvo`
   (elephant-ear, elephants-ear, elephants-ear-red-038 fusionnés ; `elefant` reste : piment liégé
   distinct), `sweet-pimientos` → `piquillo`, `yatsu` + `yatsufusa-japanese-irish-grown` → `yatsufusa`,
   pj-ice → pimenta-jolokia-ice, pulla → puya, 7-pot-gigantic-congo-sr → 7-pot-congo-sr-gigantic,
   serpia-serpent / sweet-julie-sod-snack-peber / tangarine-tiger / rocto-montufar fusionnés dans les
   canoniques existantes ; 39 slugs renommés (graphie ou préfixe vendeur : pinocchios-nose,
   pinot-noir-f1, puerto-rican-yellow, tesuque-pueblo, tianjin, siling-labuyo, topepo-rosso,
   serpent-noir, rainforest, pickersgills-orange, pimiento-choricero, peach-x, royal-black, sangria,
   loran, ora-long, snacking-red, thor-f1, redskin-f1, corno-di-capra, friariello-di-nocera,
   sativa-rosso…, ancien slug en alias) ; 5 génériques sans cultivar exclus (poivron chocolat,
   Bell Pepper Red Sativa, Spaanse peper, Sweet Spanish, Tomaatpaprika ; raison `genericNoCultivar`) ;
   aji-rainforest / rainforest déclarés jumeaux acceptés (baccatum ≠ chinense). Bilan :
   1 555 identifiants, `check-variety-ids` vert.
   - *Doublons et faux identifiants* — méthode et liste d'origine (règle MERGE + alias + suppression du
     dossier) dans les messages de commit « Rares, lot 20 » à « lot 46 » et, pour chaque fusion, dans
     la section « Fusionné depuis » de la canonique ; les plus nombreux : préfixes de Bjarne's
     (`peber-*`, `peberfrugt-*`, `chilipeber-*`, `jannen-chilipensas-*`), suffixes Pepperworld
     (`*-chilliseeds`), graphies (`praire-fire`, `tazmanian`, `passillia-bajio`, `rocto-montufar`,
     `pickergills`, `satan-39-s-kiss`, `yala-038-rela`), formes de couleur (Peter Pepper ×3,
     Purple Ghost Scorpion ×3, Reaper of Death ×3, Pimenta de Neyde Red/Yellow), lignes ISO de
     Gorol. Lignées-mères les plus rejointes : satans-kiss, friggitello, cayenne, chiltepin,
     piri-piri, large-red-cherry, pimiento-de-padron, piquillo, puya, goats-weed, acrata, etna,
     pasilla-bajio, rezha-macedonian, jamaican-yellow-mushroom, primotalii, primo-butch-t.
   - *Homonymes à séparer* : tinkerbell (baccatum ailé de Sea Spring ≠ annuum rond de Chilibaron),
     boldog vs boldog-whp, testarossa vs testa-rossa-drax, macarena (poivron de Stuard) vs
     pimenta-la-macarena (chinense sauvage).
   - *Parentés contradictoires à afficher, pas à trancher* : Scotch Brains × CP (× inconnu selon
     Gorol, × Bhutlah Scorpion selon Peperhof), SRTSL (Sara Ragoonan vs « Long Shaped Red »),
     Pimenta Bela (→ rouge selon CoqHot, → pêche selon Gorol), croisements interspécifiques douteux
     (Poblano × VSRP, Pineapple Ghost, Rimmerhus Purple Lemon).
   - *Non-semences à exclure* (étape 6, à retirer de `variety-ids.json`) : sauces (Bistruck,
     Chilli World : cosanostra, flamenco, gentleman, gunslinger, shiva, timberman, venus, xalapa
     rojo/verde), condiments (moutardes, ketchup de betterave, oignons caramélisés, confiture de
     lard, caponata, pâte de tomate, Thai Sweet Chili), sels (Anapurna, Drakkar, Spaanse peper),
     engrais et matériel (Bionova ×4, Atami, Plagron Vita Race, Shogun CalMag, SUPERthrive, lampe
     ViparSpectra, étiquettes PVC), textiles (casquettes ×9, T-shirts capsicainist, national,
     Pew Pew Tontolitos, Skull), packs et mélanges (Best of Brazil/India/Peru, balicek-l, Gorol
     silver/gold, Rocotopaketet, Rainbow Blend, Mini Bell Multi Colour, Peber ornamentale in
     miscuglio, green-chile-exclusive-special-2017, vrac White Ghost), page d'avertissement Pepper X
     (contenu à reporter dans `pepper-x`), racine `eshop`, kale Dwarf Blue Curled ; génériques sans
     cultivar (poivron chocolat / anaconda géant, Sativa Rosso / Bell Pepper / Corno di Bue, Pynte
     Peber, Snacking Red, Spaanse peper, Sweet Spanish, Tomaatpaprika) à renommer ou exclure.
   - *Renommages d'identifiants* signalés dans les fiches (`pinocchios-nose`, `pinot-noir-f1`,
     `puerto-rican-yellow`, `tesuque-pueblo`, `tianjin`, `siling-labuyo`, `ora-long`,
     `topepo-rosso`, `serpent-noir`, `sepia-serpent`, `rocoto-montufar`, `rainforest`…).
6. [~] (Quatre noms ambigus isolés. Reste la réponse publique pour ces noms.) **Ficher les exclusions** : `docs/content/varieties-excluded.json` (nom, pourquoi : aucun
   vendeur, lignée de particulier, doublon d'une lignée existante) pour la réponse « connu, non
   listé ».
7. [ ] **Refaire les meilleures ventes en février-mars** (pic de saison) et comparer avec
   septembre ; noter les entrées et sorties.
7 bis. [x] (Fusion et alias de recherche le 21 décembre) **Doublon probable** (vu en rédigeant la fiche, 2026-09-28) : `sibirischer-hauspaprika` a son
   dossier, alors que les preuves « fenêtre » et les fils de forum sur la « Sibirische Hauspaprika »
   sont rattachés à `siberian-indoor-pepper` (fiche publiée). Fusionner le premier dans le second
   (règle MERGE + alias + section « Fusionné depuis ») — décision de nom laissée à l'agent.
8. [~] (217 synthèses ajoutées et 25 dossiers sans fiche triés le 21 décembre.) **Les 239 fiches au vieux format** — audit du 2026-09-22 (`scripts/audit-variety-folders.py`) : ce sont
   les dossiers nés des campagnes d'axes (piments doux 85, réputation gustative 79, fenêtre sans
   LED 59, gel 15, increvables 5), écrits avant le relevé des catalogues ; ils n'ont ni en-tête
   « lignée relevée », ni « Ce qu'on sait ». **Ce n'est pas un trou de couverture : 200 d'entre eux
   sont bien vendus** et rattachés à une lignée du relevé (38 chez 1 semencier, 24 chez 2, et
   jusqu'à 17 semenciers pour les plus courants : Ají Dulce, Corbaci, Cherry Bomb, Early Jalapeño,
   Aconcagua…). Pour ceux-là : regénérer l'en-tête et le bloc semenciers, garder les sources d'axes
   telles quelles, ajouter un « Ce qu'on sait » quand la fiche est maigre (70 des 239 ont zéro ou
   un seul lien, la plupart parce qu'un axe les citait en passant).
   **Les 39 vraiment absents du relevé**, à traiter un par un — la plupart méritent une fiche, aucun
   n'est imaginaire :
   - *formes d'une lignée déjà relevée* (le relevé les compte sous la mère) : aji-dulce-amarillo,
     bolivian-rainbow-sweet-giant, cayenne-gold, golden-limon, habanero-mild-orange,
     scotch-bonnet-brown, starfish-yellow, sugar-rush-peach, rocoto-mini-red, tam-mild-jalapeno,
     gabi-hot-wax, jasmina-white, ata-small, riot → rattacher ou garder comme forme (§ 0.3).
   - *landraces et appellations européennes*, absentes de nos quinze flux mais vendues par des
     semenciers locaux (à chercher à l'étape 2) : gernika (Gernikako piperra), guindilla-de-ibarra
     (piparra), piquillo-de-lodosa (DOP), peperone-di-senise (IGP), piment-d-anglet / doux des
     Landes, zitava-sweet-paprika (Slovaquie), cubanelle, westlandia.
   - *landraces du Sud-Ouest américain*, conservatoires plutôt que catalogues (NMSU, Native
     Seeds/SEARCH) : canoncito-new-mexico, san-felipe.
   - *sauvages et pages d'espèce* : putapario (*C. chacoense*, 14 liens, déjà solide),
     pequin-de-ischia ; capsicum-chinense et capsicum-annuum-var-minimum ne sont pas des variétés —
     ce sont des **familles** au sens du [chantier 6](#chantier-6--fiches-de-famille--air-de-famille).
   - *accessions de collection ou de recherche*, pas des produits : rocoto-cap-1492,
     rocoto-orange-cap-867, rocoto-m2, rocoto-vasco-strain, brs-mari (cultivar Embrapa),
     super-chinense-yellow, rocopica, dedo-de-mocha.
   - *connues mais introuvables en graines* → fiche « information seulement » (§ 0.1) : pepper-x
     (PuckerButt, jamais diffusé), jindungo (Angola), peruvian-white-habanero.
   **Règle retenue (propriétaire, 2026-09-22) : une lignée sauvage ou rare mérite sa fiche même si
   personne ne la vend en catalogue industriel ; on n'écarte que ce qui est imaginaire ou dupliqué.**
   L'absence de vendeur se dit dans la fiche (`kind: infoOnly`, « connue, introuvable dans le
   commerce »), elle ne justifie jamais de supprimer la fiche.

**Ordre conseillé (2026-09-22).** Le recensement ne bloque plus rien : finir d'abord la mécanique du
[chantier 1](#chantier-1--formalisation-de-la-fiche-dune-variété) (échelle force ← SHU, modèle v4,
validateur `tier`, projections carte/détails, fiches pilotes), parce que fabriquer 1 500 fiches avant
d'avoir la mécanique reviendrait à tout refaire. L'étape 2 (grands revendeurs) enrichit la
disponibilité et les noms : elle peut venir après. État au 2026-09-22 : 2 197 lignées, 0 inconnue,
1 555 identifiants, 1 551 dossiers de sources, 1 309 fiches avec « Ce qu'on sait » daté — mais
**2 fiches JSON de catalogue** (`packages/content/varieties/`) sur 1 551 : la matière est là, le
produit non.

**Livrables.** `seed-catalogues.json` ; script de normalisation ; annexe A complète et regroupée ;
un dossier de sources par fiche prévue ; liste des exclusions ; note de synthèse
`docs/content/seed-catalogues-notes.md` (combien de lignées, combien de spécialités par semencier,
qui copie qui, trous géographiques).

**Questions ouvertes.**
- ~~Profondeur chez Chili Food et les gros revendeurs~~ **Tranché le 2026-09-19 : lignées et
  formes nommées (Carolina Reaper Chocolate compte), jamais les mélanges ni les kits.**
- ~~Variétés vendues seulement en plants~~ **Tranché le 2026-09-19 : elles comptent comme
  disponibles**, fournisseur en rôle producteur avec un drapeau `plantsOnly`, mention « disponible
  en plant chez X (pas de graines) » ; elles comptent pour le niveau courant/spécialité.
- ~~Amérique du Nord et Australie~~ **Tranché le 2026-09-19 : les obtenteurs d'abord** (PuckerButt,
  Pepper Joe's, Refining Fire, Baker Creek, Hippy Seed Company, Chilli Seed Bank) pour l'origine,
  la stabilité et l'histoire des variétés déjà présentes en Europe ; le relevé complet de leurs
  catalogues après le premier lot européen.
- ~~Sites bloqués aux agents~~ **Tranché le 2026-09-19 : voies de contournement légitimes dans
  l'ordre — `scripts/fetch-with-chrome.mjs` (le Chrome installé, piloté par CDP : passe les 403
  « robots sans JS » de Kokopelli, Pepperworld, seminka-chilli.cz, journals.ashs.org, OSU ; ne passe
  ni les défis Cloudflare complets — thehotpepper, wildflower.org — ni Reddit, bloqué au niveau
  réseau), sitemap.xml et flux produits publics, archive Wayback, cache de recherche, pages produit
  atteintes via un moteur de recherche ; si rien ne passe, le semencier est noté « inaccessible aux
  agents » dans `suppliers.json`, ses variétés viennent des autres vendeurs, on retente à chaque
  campagne. Jamais de relevé à la main par le propriétaire (AGENTS.md § 5).**

---

<a id="chantier-3"></a>

## Chantier 3 — Scores dérivés des preuves (le goût d'abord)

**But.** Qu'un score affiché sur une fiche ne soit jamais l'avis de l'agent qui l'a remplie, et
qu'un « 4 » veuille dire la même chose sur toutes les fiches. Premier axe : `scores.taste`.

**Décisions prises (2026-09-19).**
- Définition affichée : intérêt gustatif = à quel point des sources indépendantes, qui ne vendent
  pas la graine, disent que la variété vaut d'être cultivée pour sa saveur.
- Une observation par source lue, signal typé O / S / P / E / G / V, polarité, citation, descripteurs
  dans `aromaTag` : [taste-reputation-evidence.json](docs/content/taste-reputation-evidence.json).
- Score, label (liste fermée), `why` et `caveat` **dérivés** par `scripts/build-taste-scores.mjs`
  dans [taste-scores.json](docs/content/taste-scores.json) ; grade A-E affiché à côté du score.
- Une source unique ne fait jamais un 4 ; pas de source = « non noté », jamais un 3 par défaut ;
  les vendeurs ne sont jamais indépendants ; les brouillons ChatGPT ne comptent jamais.
- Ancres à score fixé (charapita 5, Espelette 5, Habanero Orange 4, Jimmy Nardello 4,
  Diavolicchio 3, Black Pearl 2, NuMex Twilight 1 — toutes confirmées le 2026-09-19) ; le script
  échoue si une ancre bouge ; recalibrage à l'usage par décision datée.
- Un 5 exige un signal officiel ou sensoriel (grade A) ; un avis négatif seul donne 1.
- `form` (cru / vert / séché / cuisiné) et `variant` sur chaque observation : « réputé séché, pas
  cru », « profil différent selon la forme » ; filiation (`lineageFallbacks`) pour les rocotos,
  étiquetée « estimé », pas de profil d'espèce global pour les baccatum.
- Hors MVP : note personnelle de l'utilisateur (pas de communauté). Force : pas de pipeline, la
  fourchette SHU à côté du score suffit.
- Texte de la page « Comment sont calculées les notes » rédigé (notes § 9), à publier tel quel.
- Règles et vocabulaire : [taste-reputation-notes.md](docs/content/taste-reputation-notes.md) ;
  structure de fiche § 3.1 et § 4.5 (`evidence.tasteReputation`).

**Étapes.**
1. [x] Axe, données (61 observations, 29 fiches), script, notes, structure v3.1, brief de la page
   « Comment sont calculées les notes ».
2. [x] Radars INIA lus en image (PyMuPDF, pages 93-131) : descripteurs entrés pour charapita,
   amarillo, limo, rocotos ; le limo rouge n'est pas citronné pour le panel (notes § 7).
3. [~] Signaux **négatifs** : Black Pearl (2, ancre proposée) et NuMex Twilight (1, ancre proposée)
   lus, ancres **confirmées par le propriétaire le 2026-09-19** (recalibrage possible à l'usage) ;
   reste Thai Hot, Cayenne standard, autres ornementales.
4. [~] Sources déjà lues par d'autres sessions : Wikipédia Espelette et Jimmy Nardello relues et
   entrées (Espelette passe à 5 A) ; reste la campagne « piments doux » (Sea Spring, Tummelsta,
   CoqHot = V) — une observation par `sources.md` de variété.
5. [~] **Témoignages Reddit** · 21 décembre, ajout d’un avis pour Ají Rico. Voir la liste actualisée pour les grades E/D/C et les
   classiques sans observation — brief complet dans [TODO-CODEX.md](TODO-CODEX.md) § 2.
6. [~] Étendre aux fiches à brouillon : au 2026-09-19 (soir), 89 fiches avec observation, 11
   rocotos par filiation, 200 observations, 145 sources (six passes : Wikipédia, PepperScale, Pepper
   Geek, forums allemands Hot-Pain / Chili-Pepper.de, Arche du goût, radars INIA) ; reste ~120
   dossiers sans avis, surtout les variétés propres de semenciers (Fatalii, Tummelsta, CoqHot) et
   les rares — pour celles-là, Reddit (Codex) est la seule piste hors vendeurs.
7. [x] Arômes fermés dans Zod. Le validateur croise les notes avec les références générées pour chaque axe et refuse tout écart de goût.
7 bis. [x] Pictos des vingt arômes + mots d'enfant livrés le 2026-10-02 : [TODO-CODEX.md](TODO-CODEX.md) § 1.
8. [~] Précocité, facilité, productivité et petit pot ont leurs registres de preuves.
   Pour la force, conserver la distinction entre mesure et annonce commerciale.
   Le registre séparé des mesures HPLC reste à établir.

**Questions ouvertes.**
- Un signal P tiré d'une seule phrase de Wikipédia (« popular in chiles rellenos ») vaut-il autant
  qu'une fiche Arche du goût ? Aujourd'hui oui (base 4, mais plafonné à 3 tant qu'il est seul).
- Faut-il un score « goût » différent pour le fruit frais et pour le produit séché (Urfa, Aleppo,
  Senise : la réputation vient du procédé) ? Proposition : un descripteur `dried` sur l'observation,
  et l'écran qui dit « réputé séché ».

---

<a id="chantier-4"></a>

## Chantier 4 — Normaliser les autres axes comme le goût

**But.** Chaque score affiché (précocité, productivité, facilité, petit pot, taille) sort d'un fichier
de preuves et d'une règle publique, avec un grade A-E et une réserve, comme `scores.taste`
(chantier 3). Aucun score saisi à la main, sur aucun axe. Décision du propriétaire du 2026-09-19 :
à faire **après** la passe de données sur le goût ; le goût sert de gabarit et ses seuils seront
revus une fois après la première passe Reddit.

**Décisions prises.**
- Même architecture par axe : `docs/content/<axe>-evidence.json` (observations typées, sources,
  règles, ancres), `scripts/build-<axe>-scores.mjs`, `<axe>-notes.md`, bloc `evidence.<axe>` sur la
  fiche ; le validateur refuse un score qui diffère du fichier généré.
- Rien n'est refusé pour imprécision : le script classe précis / vague, le vague compte pour la
  présence, pas pour l'excellence.
- Force : pas d'axe de preuves, la fourchette SHU affichée suffit (décision 2026-09-19).
- Codex intervient sur Reddit, les images et le développement logiciel ; la collecte éditoriale
  hors Reddit reste faite par Claude Code (décision du 2026-10-02, reportée le 2026-10-03).

**Axes à traiter, et ce qui existe déjà.**
1. [~] **Précocité** (`earliness`) — axe ouvert le 2026-09-19 : `earliness-evidence.json` (39
   observations reprises des `sources.md`, 32 fiches + 11 rocotos par filiation), script, notes,
   ancres QuickFire 5 / Pot-a-Peño 5 / rocoto Manzano 1 ; presque tout est « annoncé » (vendeurs) —
   reste la collecte indépendante (lauréats AAS, essais, growlogs datés). Le plus objectif : jours à maturité depuis semis ou repiquage,
   avec la base (semis / repiquage / floraison) toujours dite ; sources : essais AAS et RHS,
   semenciers (chiffres à confronter entre eux), observations de cultivateurs datées. Des chiffres
   sont déjà dans les `sources.md` (Hungarian Hot Wax 58-83 j, QuickFire 65 j, Pot-a-Peño 45-65 j).
2. [~] **Taille** (`scores.pruning`, « taillé court ») — ouvert le 2026-09-19 :
   `pruning-evidence.json` (rattachement des 24 observations existantes aux fiches + 83 estimations
   espèce × taille de fruit), `build-pruning-scores.mjs`, `pruning-notes.md` ; barème de
   variety-data-design § 7 ; aucun 5 (il faut un plant tenu ≤ 35 cm par la taille avec fruits, B) ;
   reste la collecte (bonchi et étagère : Hot-Pain, Fatalii, Spicemad) et la relecture des trois
   observations « verified: false ». L'axe de preuves existait déjà
   ([compact-pruning-evidence.json](docs/content/compact-pruning-evidence.json),
   [compact-pruning-notes.md](docs/content/compact-pruning-notes.md) : `heightHeldCm`, `heightLever`,
   `fruitAfterPruning`) ; il manque la règle qui en dérive un score et la distinction « tient sans
   taille » / « supporte la taille » / « produit après taille ».
3. [~] **Petit pot** (`smallContainer`) — ouvert le 2026-09-19 : `small-container-evidence.json`
   (alias, ancres), `build-small-container-scores.mjs` sur les 35 observations à volume de pot des
   axes fenêtre et taille compacte + estimations d'espèce ; 95 fiches dont 22 observées (Spicemad
   surtout) ; reste la collecte de growlogs « pot + fruits mûrs » et un référentiel unique des slugs.
4. [~] **Productivité** — ouvert le 2026-09-19 : unité choisie par l'agent = fruits par plant jugés
   par classe de taille de fruit (pas les kilos) ; `productivity-evidence.json` (30 observations : INIA,
   AAS, RHS, forums, vendeurs) + comptages de l'axe fenêtre ; 32 fiches dont 16 comptées ;
   ancres Charapita 5, Ají amarillo 5, Carolina Reaper 2. **À valider par le propriétaire.**
5. [~] **Facilité** — ouvert le 2026-09-19 : note composée (base espèce, −1 cycle long, ±1 témoignages
   indépendants, prix AGM/AAS comptent +) ; `ease-evidence.json` (27 témoignages), 99 fiches dont 18
   avec témoignage ; ancres Hungarian Hot Wax 4, Ají amarillo 3, Rocoto Canario 1. **Base par espèce
   et règle à valider par le propriétaire.**

**Étapes.**
1. [ ] Finir la passe de données goût (chantier 3, étapes 4-6) et revoir ses seuils une fois.
2. [x] Moteur commun `scripts/lib/evidence-engine.mjs` (validation, grade, ancres, filiation, tableau
   généré) ; `build-taste-scores.mjs` et `build-earliness-scores.mjs` ne portent que leur règle.
3. [x] Un axe à la fois, dans l'ordre ci-dessus : les cinq sont ouverts le 2026-09-19 avec leur
   définition, leur règle, leurs ancres et une première collecte reprise des axes existants.
4. [x] Définitions validées par le propriétaire le 2026-09-20 (productivité en fruits par classe de
   taille ; facilité composée ; bases par espèce) ; seuils gelés jusqu'à recalibrage à l'usage.
5. [x] Référentiel unique des identifiants (2026-09-20) : [variety-ids.json](docs/content/variety-ids.json)
   (246 identifiants, alias, jumeaux acceptés), `scripts/check-variety-ids.mjs` (--sync), canonicalisation
   dans le moteur ; reste à créer cinq dossiers cités sans dossier (aji-guaguao, candlelight-mutant,
   lotha-bih, paprika-oro, rocoto-gelber-riese) et à corriger `kashmiri-mirch` dans l'axe fenêtre.
6. [~] Collectes ciblées (2026-09-20) : tops et flops 2018 / 2019 / 2023 / 2025 des forums allemands
   entrés dans quatre axes ; AAS épuisé pour le backlog (Aji Rico, Cayennetta, Giant Marconi, QuickFire,
   Pot-a-Peño) ; Texas A&M pour les jalapeños (75-85 j) ; premier bonchi d'habanero refructifiant (4).
   Reste : essais universitaires chiffrés (Purdue derrière Cloudflare), Erntethreads avec pot et
   comptage, growlogs de bonchi avec hauteur tenue — et les fils Reddit (Codex).

---

<a id="chantier-0"></a>

## Chantier 0 — Socle technique (tranche verticale)

**But.** Prouver toutes les couches une fois, sur le web, avec la stack de la
[spec socle](docs/superpowers/specs/2026-09-16-capi-foundation-design.md) révision 4 (2026-09-20).
**Décisions prises** : monorepo pnpm ; `packages/content` (JSON + Zod), `packages/domain` (TS pur),
`packages/tokens` ; `apps/web` en Astro statique + îlots React 19, application sous `/app/*` avec
TanStack Router, PWA via @vite-pwa/astro, Dexie ; collections de contenu Astro sur nos schémas Zod ;
routage i18n natif d'Astro ; contenu en deux niveaux (index léger + fiches à la demande) ;
Pagefind, sitemap, images OG ; axe + Lighthouse dans le gate ; Cloudflare Workers (assets
statiques) + R2 ; `de` avant `es`. Plan d'implémentation :
[2026-09-20-foundation-vertical-slice.md](docs/superpowers/plans/2026-09-20-foundation-vertical-slice.md).

**Étapes** (spec § 9).
1. [x] Scaffold du monorepo, TypeScript strict, ESLint (règles de couches), Prettier, Vitest, Astro + React + PWA, CI.
2. [x] `packages/tokens` → variables CSS ; composants de la fiche dans `apps/web/src/ui`, police de lecture choisie sur capture.
3. [x] `packages/content` : schémas Zod, `crops/chili.json`, `carolina-reaper.json` + images et licences, parcours « Commencer », un terme de glossaire, `tools/validate-content` ; `tools/refs` avec le pipeline climat migré depuis `scripts/`, `pnpm build:refs`.
4. [x] Fiche `/fr/varietes/carolina-reaper` et `/en/…`, `/fr/guide` et `/fr/guide/[parcours]` depuis les collections Astro ; sitemap, Pagefind, images OG ; capture Playwright, axe, Lighthouse.
5. [x] `/app` : TanStack Router, Dexie (`setups` v1) derrière `SetupRepo`, schéma `Setup`, `SetupForm` minimal, liste réactive, un modèle de setup.
6. [x] `packages/domain` : `usablePlantHeightCm`, `checkHeight`, refus de `volumeL` en pleine terre — testés.
7. [x] PWA : manifeste, icônes, service worker (app + index + pages de la tranche), `navigator.storage.persist()`, hors ligne vérifié.
8. [x] Store Zustand de langue persisté, `/app/reglages`.
9. [x] Tests de la spec § 9.9 (contenu, domaine, dépôt sur fake-indexeddb, `RatingRow`, `SetupForm`, parcours Playwright hors ligne).
10. [x] `AGENTS.md`, `CLAUDE.md`, `SPEC.md`, `README.md`, six ADR, déploiement Cloudflare Workers de `main`.

**Questions ouvertes.** ~~Nom public et domaine~~ Brindilo (ADR 0007, 2026-09-27) ; police de lecture : Luciole (2026-09-27) ;
position → zone hors ligne (feature 6).

**Livré le 2026-09-21** (commits 8350e29..052c3a5, revue finale propre). Les anciennes actions
Cloudflare listées ici ont été remplacées par l'hébergement VPS (ADR 0008). Toute opération de
compte, secret ou déploiement restante est exécutée par un agent ; la police de lecture est déjà
tranchée (Luciole).

**Reliquats du socle** (relevés en revue, reportés — à prendre dans le chantier concerné) :
- [x] Guide · Consignes positives et négatives distinctes. Les résumés de travail sont masqués dans les parcours, les pages et les métadonnées.
- [x] Pages planifiées listées dans le sitemap et indexables (pas de `noindex`) alors qu'exclues de Pagefind — 2026-09-22 : `noindex` et filtre du sitemap (`src/lib/planned-pages.ts`).
- [x] Fiche : `highlights[0].value` (« 1,6 M SHU ») rendu sous l'en-tête ; kicker « Espèce non précisée » pour `species: 'other'` ; RatingRow par `Intl` (« 3,5 » / "3.5") ; jours avec unité — 2026-09-22.
- [x] Fruit · Couleur, taille et forme ont chacune leur ligne. Le schéma exige 3 à 5 éléments par section renseignée. Les 382 listes de points forts et 194 listes de faiblesses publiées respectent cette règle.
- [x] Validateur : nom de fichier === `id` (`loadDir`) ; doublons de `path` dans le manifeste d'images — 2026-09-22.
- [x] `/app` : `ErrorBoundary` (écran d'erreur spec § 10) ; repli `client:only` ; caches runtime bornés (60 entrées / 30 j) ; manifeste avec `id`/`description` ; Pagefind pré-caché réduit au chargeur (index en cache d'exécution) — 2026-09-22.
- [x] Jardin · Une saisie déclenche une demande avant rechargement. Sans saisie, la mise à jour reste automatique.
- [x] Outils : `pnpm build:tokens` (`--check` sur `dist/tokens.css`) dans le gate et la CI ; `playwright.config.ts`/`e2e/**` typés par `tsconfig.e2e.json` — 2026-09-22.
- [x] Outils · `pnpm --filter @capi/refs climate:classify` classe les villes à partir des normales locales.
- [ ] Ajouter les références de capture Playwright sous Linux.
- [x] Lighthouse · SEO public bloquant à 90. Pour le jardin, non-indexation obligatoire et autres critères SEO bloquants séparément.
- [~] Déploiement · Cloudflare Pages a été remplacé par le VPS. Aucun en-tête CSP sur `/fr/` au contrôle du 21 décembre. Étudier une politique compatible avec le site puis la réutilisation de la compilation validée depuis une copie propre. Revérifier la compatibilité de `@vite-pwa/astro` à la prochaine montée de version.
- [x] Spec socle : « quinze features » en § 8 ; plus de budget « PWA » (§§ 2.2, 8.1, 9.4) ; composants `Page`/`ModeCard`/`FactCard` et `schemas/collection.ts` notés non construits dans SPEC.md — révision 5, 2026-09-22.
- [x] AGENTS.md § 2 : lignes SPEC.md / CLAUDE.md / README.md / `docs/decisions/` ajoutées le 2026-10-03.

<a id="chantier-5"></a>

## Chantier 5 — Pipelines de données (`tools/refs`)

**But.** Toute donnée de référence du moteur ou des fiches est produite par un script testé, depuis
une source dont la licence permet la réutilisation commerciale, et vit dans `packages/content/refs`.
**Décisions prises** : jamais WorldClim, E-OBS, Open-Meteo, FICHECLIM, Infoclimat ; normales
nationales ouvertes quand elles existent, ERA5-Land / AgERA5 sinon ; les scores des fiches
(goût, précocité, petit pot, productivité, facilité) sont dérivés des preuves par script, jamais
saisis ([chantiers 3 et 4](#chantier-3--scores-dérivés-des-preuves-le-goût-dabord)).

**Étapes.**
1. [x] Villes de référence : 1 150 villes classées (`scripts/climate-city-classify.mjs`, `-append.mjs`), [climate-reference-cities.csv](docs/content/climate-reference-cities.csv).
2. [x] Normales quotidiennes France (Météo-France, Licence Ouverte 2.0) : `tools/refs` (`pnpm --filter @capi/refs normals:fr`, ex-`scripts/meteofrance-normals.mjs`) → [climate-normals-fr.json](docs/content/climate-normals-fr.json), 76 villes.
3. [x] Normales quotidiennes Allemagne (DWD, CC BY 4.0) : `tools/refs` (`pnpm --filter @capi/refs normals:de`, ex-`scripts/dwd-normals.mjs`) → [climate-normals-de.json](docs/content/climate-normals-de.json), 51 villes ; Berlin, Dresde, Stuttgart, Munich reclassés en zone 5.
4. [x] Royaume-Uni : séries mensuelles « historic station data » du Met Office (OGL v3) : `tools/refs` (`pnpm --filter @capi/refs normals:uk`, `sources/metoffice.ts`, cœur `normals-monthly.ts`, `resolution: monthly` dans le schéma) → [climate-normals-uk.json](docs/content/climate-normals-uk.json), 22 villes sur 58 (37 stations OGL seulement ; ≤ 30 km, ≥ 20 années complètes ; 36 villes `missing` avec la raison). Tranché sur mesures : Leeds reste 9 (Bradford 662 GDD, limite E3/E4), Glasgow reste 9 (Paisley 640, confirmé), Midlands : Nottingham E3 et Shrewsbury E4 confirmés, Leicester probablement E3 (station à 23 km, non reporté), Birmingham/Coventry sans station ; CSV mis à jour pour Leeds, Glasgow, Margate (24 cellules, aucune zone changée) — 2026-09-22. Reste : HadUK-Grid (compte CEDA) pour les 36 villes sans station.
5. [x] Canada : données climatiques quotidiennes ECCC (Licence du gouvernement ouvert – Canada) : `tools/refs` (`pnpm --filter @capi/refs normals:ca`, `sources/eccc.ts`, cœur `normals.ts`, sites regroupés par Climate ID avec fusion des successeurs des aéroports passés en AWOS) → [climate-normals-ca.json](docs/content/climate-normals-ca.json), 33 villes sur 35 (site ≤ 30 km avec ≥ 20 années complètes vérifiées sur les données ; London (ON) et Fredericton `missing`). Tranché sur mesures : Québec régional reste 8 (Sherbrooke 983, Québec 886, Saguenay 773, Rimouski 792 ; Trois-Rivières 1 124 limite), Prairies restent 8 (Regina 790, Edmonton 740, Lethbridge 849 ; Saskatoon 713 à 13 GDD de E4 ; Winnipeg : aéroport 899 retenu contre The Forks 1 138 au centre), Calgary 9, Ottawa 7 gardé à 6 GDD de la limite, Hamilton reste 8 (aéroport 1 193 contre RBG 1 297 au bord du lac) — règle aéroport (station urbaine et aéroport à ≤ 15 km, ≥ 20 années complètes, écart > 100 GDD → aéroport) ; CSV mis à jour pour 21 villes (libellés anciens harmonisés, aucune zone changée sur mesure) — 2026-09-22. Reste : London (ON) et Fredericton (stations trouées), altitude des villes de plaine (Edmonton) à trancher dans climate-zones.md.
6. [~] Filet mondial : **GHCN-Daily d'abord** (NOAA NCEI, domaine public ; `tools/refs` `pnpm --filter @capi/refs normals:ghcn -- --country XX`, `sources/ghcn.ts`, `sources/geonames.ts`, `normals-ghcn.ts`, cœur `normals.ts`, liste `data/normals-cities-ghcn.json` par pays → [climate-normals-ghcn.json](docs/content/climate-normals-ghcn.json), `country` sur chaque ville) pour toute ville sans source nationale ayant une station à ≤ 30 km avec ≥ 20 années complètes vérifiées sur les données, règle aéroport-d'abord (un aéroport à ≤ 15 km avec ≥ 20 années complètes — nom, préfixe USW ou identifiant OMM — est la référence quelle que soit la station la plus proche ; revue du 2026-09-22, appliquée aussi au Canada : Montréal, Vancouver, Ottawa, Québec, Saguenay, Kitchener, Prince George passés sur leur aéroport, aucune zone changée) ; ERA5-Land / AgERA5 calculé hors ligne seulement pour les villes sans station ; jamais le raster embarqué. **US fait** (2026-09-22 : 102 villes sur 102, 58 lignes du CSV mises à jour, 12 zones changées dont 7 libellés anciens harmonisés et 5 sur mesure — San Antonio 12, Austin 2, Des Moines 10, Rapid City 7, Eureka 14 ; placements gardés contre la règle : San Francisco, Cleveland, Dallas, Miami, Spokane, Portland (OR), San Diego, St. Louis — voir climate-reference-cities.md), **GHCN mondial fait : 323/928** (2026-09-22, quatre lots, commits f3d2f17, c53e20c, 97f2f84, 05447f6 ; règle d'égalité — la valeur du pipeline tranche à un seuil, Örebro zone 8 : **221 villes couvertes sur 826** hors FR/DE/UK/CA/US — Amériques + Océanie 49/201, Europe + Russie 138/272, Asie + Moyen-Orient 34/228, Afrique 0/125 ; 107 lignes du CSV, 28 zones changées dont 8 sur mesure ; hémisphère Sud passé à `normals()`, `airportTier()` multilingue, garde-fou d'altitude ± 300 m ; la couverture suit les réseaux nationaux versés dans GHCN — AU, MX, CN, ES, RU, SE, FI, NL, NO — et tombe à zéro là où GHCN n'a que des stations synoptiques à TAVG complet mais TMIN/TMAX un jour sur deux : Amérique du Sud, Japon, Inde, Corée, Asie du Sud-Est, Italie, Pologne, Turquie, Afrique). **Voie synoptique faite** (2026-09-22, étape 6c, commits 856a551, c995866, 41b3892, 8db4478, revue e733c7e : `normals-synoptic.ts`, `resolution: synoptic` — TAVG quotidien complet → GDD, TMIN/TMAX mensuels sur les jours observés sous plancher ≥ 10 j/mois et ≥ 20 années, gelées non mesurées, pluie null si PRCP incomplet ; tentée seulement quand aucune station n'est complète en TMIN + TMAX) : **+164 villes, couverture finale GHCN 487/928** (Asie 34 → 110 — Japon 26/27, Inde 11/35 —, Amériques / Océanie 151 → 184, Afrique 0 → 24, Europe 138 → 169). **Règle (revue e733c7e) : les 12 moyennes officielles des pages gardent la main dans le CSV** — une normale synoptique n'y apporte que `gdd_base10_ete_quotidien` (TAVG), la station, la source, la licence et une remarque « Tn X (page Y) — biais d'échantillonnage, page gardée » (les TMIN synoptiques sortent 0,3-1,9 °C sous les normales JMA) : 148 villes synoptiques à ≤ 15 km ainsi complétées (107 lignes d'abord mises à jour puis restaurées, 41 ajoutées à la seconde revue), 7 libellés anciens harmonisés (Naha, Durban, Rome, Athènes, Bruxelles, La Valette, Prague), **0 zone changée sur mesure** ; les mesures contraires aux pages (Prague, Durban, Windhoek, Arequipa, Córdoba, Lima, Tabriz, Brno, Ubon Ratchathani, Khon Kaen, Saint-Denis…) sont lisibles dans la remarque et dans climate-normals-ghcn.json. **Reste : ERA5-Land** pour les 441 villes sans station (224 sans candidate GHCN à l'inventaire, 217 à séries trop clairsemées dont 33 à 18-19 années ; Inde 24, Brésil 23, Italie 22, Mexique 14, Turquie 11… ; liste = `missing` dans climate-normals-ghcn.json ; compte CDS = action propriétaire).
7. [x] Migration de `scripts/` vers `tools/refs` : cœur `src/climate/normals.ts`, sources `sources/{meteofrance,dwd}.ts`, CLI `normals-cli.ts`, listes `data/normals-cities-{fr,de}.json` (DE géolocalisé par GeoNames), 43 tests ; équivalence prouvée sur les caches (valeurs identiques ; dates de gelées FR arrondies au lieu de tronquées, `rrAprSep` → `rrWarmHalf`, voir climate-reference-cities.md 2026-09-22) ; `scripts/*-normals.mjs` retirés — 2026-09-22.
8. [x] Sorties dans `packages/content/refs/climate/` : `cities.json` (index léger des villes de référence, cases, modificateurs), `fr.json`, `de.json` ; `variety-selected-at.json` et `breeders-geography.json` dans `refs/` (schémas `breederSchema`, `varietySelectedAtSchema`, copie + `--check`, cohérence `breederId`/`refCity` testée, `loadRefs()`, avertissement `validate:content` sur un `breederId` inconnu) — 2026-09-22 ; `ca.json` ajouté le même jour. `ghcn.json` (filet mondial, US) le même jour. `ghcn.json` porte aussi la résolution synoptique (2026-09-22). Reste : ERA5 pour les 441 villes sans station (étape 6), HadUK-Grid pour le reste du Royaume-Uni.

---

<a id="chantier-6"></a>

## Chantier 6 — Fiches de famille (« air de famille »)

**But.** Beaucoup de noms de piments partagent une base qui veut dire quelque chose : *Rocoto*,
*Habanero*, *Ají Fantasy*, *Starfish*, *7 Pot*, *Bhut Jolokia*, *Scotch Bonnet*, *NuMex*,
*Sugar Rush*. Derrière la base, des dizaines de fiches très proches que les sélectionneurs ont
déclinées (couleur, taille, productivité, force). Une **fiche de famille** apprend à lire le nom :
ce que la base annonce (espèce, forme, force, goût, usage, climat), d'où elle vient, qui l'a
travaillée, ce qui change d'un membre à l'autre, et la liste des fiches variété qui en font partie.
L'enfant retient « Rocoto = gros, charnu, graines noires, tient le frais » ; l'expert y trouve le
groupe de cultivars, l'obtenteur, les dates et les limites du nom. Demandé par le propriétaire le
2026-09-22 : « on trouve sous le même nom des piments très légèrement différents (…) ça commence par
Ají Fantasy, on va s'attendre à quelque chose ; ça commence par Rocoto, à autre chose ».

**Nom à trancher.** Proposition de l'agent : **« famille »** côté lecteur (fiche de famille, titre de
page « air de famille »), `kind: "family"` côté modèle, en réutilisant `lineage.family` déjà prévu
(§ 4.1 de [variety-card-structure.md](docs/content/variety-card-structure.md)) ; « groupe de
cultivars » (ICNCP, *C. annuum* 'New Mexico Group') donné dans les détails pour le lecteur averti.
Écartés : « méta-variété » (jargon), « lignée » (déjà pris : une fiche = une lignée), « tribu » et
« groupe » seuls (rangs botaniques), « clan », « galaxie » (jolis mais faux amis). **À confirmer par
le propriétaire.**

**Trois sortes de familles, à ne pas mélanger.**
- **Type ou espèce** : Rocoto (*C. pubescens*), Habanero, Scotch Bonnet, Jalapeño, Cayenne, Pasilla,
  Piquillo, Friggitello — une forme, un usage, une région, souvent des siècles.
- **Série d'obtenteur** : NuMex (NMSU, 22 fiches), Sugar Rush et Peppa… (Chris Fowler), Fatalii's,
  MAMP / BBG, Fadda, Drax, Khang Starr — une signature, une méthode, des dates.
- **Base de croisement moderne** : 7 Pot (31 fiches), Bhut / Naga, Scorpion, Reaper, Bhutlah — une
  génétique qui se décline sans fin, souvent instable.

**Pièges repérés (comptage du 2026-09-22 sur `variety-ids.json`).** « Ají » sort en tête (92 fiches)
mais veut dire « piment » en espagnol : ce n'est pas une famille, pas plus que *Pimenta*, *Chile*,
*Peber*, *Chilli*. Les couleurs (Black 29, Purple 27, Red 14, Orange, White, Peach) ne sont pas des
familles non plus. Vraies bases à regarder d'abord : Rocoto 39, 7 Pot 31, NuMex 22, Trinidad 13,
Naga 9, Fadda 8, plus les séries repérées pendant l'enrichissement (Peppa…, Sugar Rush, Aji Fantasy,
Starfish, Bode, Cheiro, Testanera, Jay's…).

**Décisions à prendre à l'ouverture.**
- Seuil : à partir de combien de fiches une famille mérite la sienne ? (proposition : 3 fiches, ou 2
  si le nom revient chez ≥ 3 semenciers).
- Scores : **non** sur une famille (pas de note de goût ni de force), mais une **fourchette** et la
  dispersion assumée ; les scores restent sur les fiches variété (règle des chantiers 3 et 4).
- Membres : dérivés par script (base du nom + `lineage.family` + alias) puis corrigés à la main dans
  un fichier de familles, jamais saisis deux fois.
- Affichage : bloc « Famille » sur la fiche variété **et** page de famille listant les membres, ou
  page seulement ?
- Badge : une famille n'a pas de niveau courant/spécialité/rare ; afficher plutôt « 12 membres, dont
  4 courants ».

**Étapes.**
1. [x] *(2026-09-27 : « famille »)* Trancher le nom avec le propriétaire, l'écrire dans `variety-card-structure.md` § 0.3 (à côté
   de la règle « une fiche par lignée », qui ne change pas).
2. [x] *(18 décembre 2026, 26 pistes et quatre témoins)* Lister les familles candidates par script (bases de nom de `variety-ids.json` croisées avec
   `seed-catalogues-lineages.json` : nombre de fiches, de formes, de semenciers) →
   `docs/content/variety-families.json`.
3. [x] Trier les vraies familles, les homonymes et les couleurs. [Revue des 26 pistes](docs/content/variety-families-notes.md).
4. [x] [Structure de lecture du 19 décembre](docs/content/variety-card-structure.md) — écrire la structure de la fiche de famille (ce que le nom annonce · d'où ça vient · qui l'a
   travaillée · ce qui change entre les membres · fourchettes force et taille · membres · à ne pas
   confondre avec · sources), sur le même principe que la fiche variété : saisie une fois, carte et
   détails projetés.
5. [x] Deux familles pilotes de nature différente — **Rocoto** (type, *C. pubescens*, déjà bien
   sourcé) et **7 Pot** (série moderne très déclinée) — rédigées à partir des
   `sources.md` existants.
6. [x] Liens dans les deux sens et recherche. Saisir « rocoto » propose un lien vers
   la famille dans la recherche et le catalogue. Chaque membre renvoie à sa famille.
7. [x] (265 formes et 260 membres contrôlés.) Vérifier que ça ne double pas `forms[]` : une **forme** reste dans la fiche variété (couleur
   d'une même lignée), une **famille** regroupe des fiches qui se justifient séparément.

**Livrables.** `variety-families.json` (candidats + tri), section « fiche de famille » dans
`variety-card-structure.md`, deux fiches de famille pilotes, bloc « Famille » sur la fiche variété.

---

<a id="chantier-7"></a>

## Chantier 7 — Au-delà du piment : un sélecteur de cultures

**But.** Capi ne restera pas un site sur le seul piment. Décision du propriétaire du 2026-12-01 :
la base de connaissances reste orientée piment, plante d'exemple choisie parce qu'elle est
difficile à cultiver ; à terme, un **sélecteur** permet de choisir ce qu'on cultive (piments,
tomates, potagères classiques, aromatiques, médicinales, petits fruits…).

**Décisions prises.**
- **Deux niveaux de détail.** Catalogue complet de variétés là où il y a des passionnés (piment,
  tomate). Cultures **regroupées**, sans lister toutes les variétés au début, pour le reste : par
  exemple un chapitre des plantes médicinales, un chapitre des petits arbustes à fruits (de la
  framboise à la baie de goji).
- **L'organisation suit la demande.** Le kiwi tient aujourd'hui en deux ou trois planches (jaune,
  vert, mini-kiwi), pas cinquante ; si les gens veulent toutes ses variétés, on les proposera.
- Le Guide visuel reste lisible sans sélecteur ; voir [guide-plan.md](docs/content/guide-plan.md)
  § 1 bis.

**Étapes.**
1. [x] ([252 notices dans 15 dossiers](docs/content/inventaire-autres-cultures.md)) Inventorier les fiches déjà construites hors piment (environ 200 notices, dont un groupe de
   132 dans `15-pleine-terre-et-sol/culture-des-plantes-autres-que-le-piment`, d'après
   [inventaire-base-connaissances.md](docs/content/inventaire-base-connaissances.md)).
2. [x] (Premiers signaux documentés et limites précisées.) Relever les intérêts des jardiniers : quelles cultures ont des passionnés qui veulent
   toutes les variétés, lesquelles se regroupent.
3. [~] (Proposition rédigée, première question sur les tomates.) Proposer la liste des cultures du sélecteur et leur niveau de détail, à valider par le
   propriétaire question par question.

---

<a id="chantier-8"></a>

## Chantier 8 — Trier les fiches visuelles selon le guide, puis le grand PDF

**But.** Décision du propriétaire du 2026-12-01 : les fiches visuelles servent de source
d'inspiration et d'information pour le site (complétées par nos recherches). À la fin, elles
sont rangées selon l'organisation du guide ([guide-plan.md](docs/content/guide-plan.md) § 1 bis),
puis réunies dans un grand PDF où l'on cherche l'unité graphique.

**Étapes.**
1. [x] *(2026-12-01 : [referentiel-tri.md](docs/content/referentiel-tri.md) et [referentiel-notions.json](docs/content/referentiel-notions.json) — 9 214 notices, 2 025 lignes après découpage des 28 gros groupes, 1 683 notices changent de chapitre)* Dans le Référentiel des notions, attribuer chaque groupe de fiches au chapitre où le
   lecteur le chercherait, le dossier d'origine restant noté comme provenance. Un simple tableau :
   aucun fichier déplacé à ce stade.
2. [x] Seize chapitres arrêtés le 2 décembre, voir `guide-plan.md` § 1 bis.
3. [~] (Sommaire local par chapitre réalisé, attribution individuelle des planches restantes à poursuivre.) Une fois les chapitres arrêtés, ranger les fiches selon cette organisation (sans gêner
   les sessions qui travaillent dans `sources/`).
4. [ ] Chantier à part : le grand PDF des fiches, ordonné comme le guide, avec une unité
   graphique conforme à la [charte](docs/design/charte-graphique.md).

**Notes du pilote « Guide visuel » (2026-12-02).**
- [x] *(2026-12-03)* Plant Doctor : écran « Qu'est-ce que tu vois ? » et les 23 pages de symptômes
  écrites, chacune relue par un agent indépendant puis corrigée (sources dans
  `sources/guide/plant-doctor/sources.md`). Reste : validation à l'écran par le propriétaire ;
  photos manquantes (pictos) ; fiches d'éléments nutritifs vers lesquelles renvoyer.
- Suites des essais pilotes décidées le 2026-12-02 ([guide-plan.md](docs/content/guide-plan.md) § 1 bis) :
  source pour « sable » et « arrosage par le dessous », fiche drosophile, question « Dans quoi
  poussent tes plants ? » dans le lieu de culture, licences CC BY-SA 2.0 et 3.0 DE avec deux
  photos à remplacer. Pas de récapitulatif à cocher en fin de parcours (abandonné).
- Page à écrire : « Sol vivant en intérieur : moucherons, humidité, odeurs ». Le parcours des
  moucherons n'y renvoie plus ; il dit seulement qu'en sol vivant ces petites bêtes sont normales.
