# Modèle des setups de culture : design

Date : 2026-09-17. **Statut au 2026-09-27 : validé comme cible**, avec les précisions du [moteur de recommandation](2026-09-27-recommendation-engine-design.md) § 9. Statut d'origine : proposition en réponse au cahier des charges du propriétaire
(16 cas réels), complétée le même jour par la [vision produit](../../product/vision.md) (§9 à §13 :
presets, niveaux de PPFD, hauteur végétale utile, taille acceptée, localisation approximative,
emplacements). En attente de validation. Remplace la section 5 « zones » de la
[spec du socle](2026-09-16-capi-foundation-design.md) et le modèle Plant → Setup unique.

## 1. Ce que le modèle actuel ne sait pas faire

Le modèle du 2026-09-16 est une table `zones` — une combinaison fermée d'énumérations (`kind`,
`light`, `climate`, `shelter`, `compact`, `medium`) — et un plant (`grows`) rattaché à **une** zone
pour toute sa vie, avec un `setup` JSON sans structure. Contre les 16 cas :

| Cas | Ce qui coince |
| --- | --- |
| 11 — pot dehors puis rentré, 12 — rocoto, 9 — mini-serre temporaire | un plant n'a qu'une zone ; aucune notion de phase ni de changement d'emplacement |
| 16 — pleine terre | rien n'empêche d'exiger un volume de pot ; `medium` ne dit pas « pas de contenant » |
| 7 — conditions difficiles, 14 — bonchi, 13 — vivace | nulle part où dire **ce qu'on cherche** (survie, esthétique, pluriannuel) ; le moteur ne peut pas savoir qu'une faible production est un succès |
| 2 — mini hydro 12 places, 5 — living soil, 1 — étagère 4 pots | contenant, substrat, nutrition, irrigation écrasés dans un seul `medium` ; pas de volume, pas de partage, pas de comptage |
| 1, 4 — LED | lumière réduite à `natural | led` ; ni puissance, ni distance, ni photopériode, ni PPFD |
| 3 — baie vitrée | rien ne distingue *survivre* de *produire* ; pas d'orientation, pas d'heures de soleil |
| 6, 8 — extérieur | climat réduit à `shortSummer | longSummer` ; ni gel, ni vent, ni surchauffe |

C'est exactement « un pot + du terreau + une lampe ». On le remplace.

## 2. Principes

1. **Un setup est une composition de blocs indépendants et tous optionnels.** Emplacement,
   environnement, lumière, contenant, substrat, irrigation, nutrition, climat, ventilation,
   contraintes, objectifs. Un bloc absent signifie « non renseigné », jamais « valeur par défaut ».
2. **Énumérations ouvertes.** Chaque `kind` accepte une valeur connue *ou* n'importe quelle chaîne.
   Les valeurs connues sont proposées à l'utilisateur et comprises par le moteur ; une valeur
   inconnue est acceptée, affichée telle quelle, et traitée comme neutre par le moteur. Ajouter une
   valeur connue ne demande aucune migration.
3. **Un plant traverse des phases ; chaque phase utilise un setup.** Le setup est réutilisable
   (quatre pots sur la même étagère, dix plants dans la même serre) ; la phase est ce qui relie un
   plant, un setup et une période.
4. **Les objectifs font partie du setup.** « Production maximale » et « survie avec intervention
   minimale » ne se jugent pas avec les mêmes critères ; le moteur doit les lire, pas les deviner.
5. **Document validé plutôt que tables normalisées.** Les blocs d'un setup sont un document JSON
   validé par Zod et stocké dans une colonne ; les entités (setup, plant, phase, événement, photo)
   sont des tables. Un utilisateur a des dizaines de setups, pas des milliers : le moteur les charge
   en mémoire, on n'a pas besoin de SQL sur les blocs. Ajouter un champ à un bloc = modifier un
   schéma Zod, pas une migration SQL.
6. **Des modèles pour entrer simplement.** La composabilité est la puissance ; les modèles de setup
   (contenu du repo, un par cas typique) sont la simplicité : l'utilisateur part d'« Étagère LED
   basse en coco » et ajuste, il ne remplit pas onze blocs à blanc.

## 3. Le setup

### 3.1 Énumération ouverte

```ts
// src/domain/setup/openEnum.ts
export type Open<K extends string> = K | (string & {});
export const openEnum = <K extends string>(known: readonly K[]) =>
  z.string().min(1).max(60) as unknown as z.ZodType<Open<K>>;
export const isKnown = <K extends string>(known: readonly K[], v: string): v is K =>
  (known as readonly string[]).includes(v);
```

Chaque bloc expose sa liste `known` ; l'UI la propose, le moteur la teste avec `isKnown`.

### 3.2 Les blocs

Tous optionnels, tous les champs internes optionnels sauf `kind` quand le bloc est présent.
Unités : cm, L, W, µmol·m⁻²·s⁻¹ (PPFD), mol·m⁻²·j⁻¹ (DLI), heures.

```ts
type Setup = {
  schemaVersion: 1;
  location?: {
    kind: Open<'indoor'|'outdoor'|'livingRoom'|'kitchen'|'garage'|'window'|'terrace'|'balcony'|'garden'|'frontYard'|'greenhouse'>;
    label?: string;                          // « Salon », « Jardin Auvergne »
    orientation?: 'N'|'NE'|'E'|'SE'|'S'|'SW'|'W'|'NW';
  };
  environment?: {
    kind: Open<'openRoom'|'shelf'|'tent'|'greenhouse'|'heatedGreenhouse'|'miniGreenhouse'|'coldFrame'|'lowTunnel'|'openAir'|'shelter'|'rooftop'|'cellar'|'cabinet'|'growBox'|'counterUnit'|'wall'>;
    dimensionsCm?: { length?: number; width?: number; height?: number };
    heightCm?: number;                       // hauteur totale de l'espace (étagère, tente)
    usableHeightCm?: number;                 // saisie directe si l'utilisateur la connaît ; sinon dérivée
    temporary?: boolean;                     // ex. 9 : mini-serre de démarrage
    heated?: boolean;                        // ex. 3 : maison chauffée ; ex. 10 : serre froide
  };
  light?: {
    sources: Array<{
      kind: Open<'sun'|'window'|'led'|'fluorescent'|'hps'>;
      label?: string;                        // « barres latérales »
      powerW?: number;
      ppfdLevel?: Open<'250'|'300'|'400'|'600'|'800'|'1000+'>;   // niveau approximatif (vision §10)
      ppfd?: number;                         // valeur précise, facultative
      fixtureHeightCm?: number;              // épaisseur de la lampe (calcul de hauteur utile)
      dli?: number;
      photoperiodH?: number;
      distanceCm?: number;
      dimmable?: boolean;
      programmable?: boolean;
      directSunHours?: number;               // soleil / fenêtre
      shading?: Open<'none'|'partial'|'strong'>;
    }>;
  };
  container?: {
    kind: Open<'pot'|'fabricPot'|'airPot'|'selfWatering'|'trough'|'planter'|'raisedBed'|'ground'|'strawBale'|'soilBag'|'reservoir'|'dutchBucket'|'tray'|'bonsaiPot'|'bottle'>;
    volumeL?: number;                        // interdit si kind === 'ground'
    diameterCm?: number;
    heightCm?: number;
    depthCm?: number;                        // pleine terre, bac : profondeur disponible
    surfaceM2?: number;                      // grand bac, pleine terre (vision §10)
    spacingCm?: number;                      // pleine terre : espacement entre plants
    count?: number;                          // ex. 1 : 4 pots ; ex. 2 : 12 emplacements
    shared?: boolean;                        // volume partagé entre plusieurs plants
    material?: Open<'plastic'|'fabric'|'terracotta'|'wood'|'concrete'|'metal'>;
  };
  growingMedia?: Array<Open<'pottingMix'|'coco'|'livingSoil'|'hydro'|'ground'>>;  // décision du 2026-12-02 : « Dans quoi poussent tes plants ? », plusieurs possibles ; absent ou vide = « je ne sais pas » ; coco + perlite compte comme coco. Implémenté (schemaVersion 1, facultatif, sans migration) ; le bloc `medium` ci-dessous reste le modèle riche, non saisi.
  medium?: {
    kind: Open<'pottingMix'|'nativeSoil'|'coco'|'cocoPerlite'|'livingSoil'|'noTill'|'hugelkultur'|'lasagna'|'straw'|'hydro'|'dwc'|'kratky'|'nft'|'ebbFlow'|'aeroponics'|'semiHydro'|'clayPebbles'|'rockwool'|'perlite'|'sponge'|'custom'>;
    components?: string[];                   // « coco », « perlite 25 % », « pierre volcanique »
    mulched?: boolean;
    biology?: string[];                      // « vers », « micro-organismes », « couvert végétal »
    startedAt?: string;                      // sol vivant / no-till : date de construction ; l'âge et le nombre de cycles sont dérivés
    soil?: { ph?: number; texture?: Open<'sandy'|'loam'|'clay'|'heavyClay'|'silty'>; depthCm?: number;
             drainage?: Open<'poor'|'medium'|'good'>; organicMatter?: Open<'low'|'medium'|'high'> };
  };
  irrigation?: {
    methods: Array<Open<'manual'|'bottom'|'drip'|'wick'|'reservoir'|'subIrrigation'|'olla'|'blumat'|'recirculating'|'nonRecirculating'|'runToWaste'|'rain'|'none'>>;
    automated?: boolean;
    reliability?: Open<'none'|'low'|'medium'|'high'>;   // ex. 7 : « quasiment impossible » → none
    reservoirL?: number;
  };
  nutrition?: {
    methods: Array<Open<'mineral'|'fertigation'|'organicLiquid'|'solidAmendments'|'topDressing'|'compost'|'compostTea'|'livingSoilAutonomous'|'hydroSolution'|'bioponics'|'aquaponics'|'none'>>;
    fish?: string[];                         // aquaponie : espèces (« tilapia », « carpes koï », « poissons rouges »)
    products?: string[];                     // « Coco A+B »
    ecMeasurable?: boolean;
    phMeasurable?: boolean;
  };
  climate?: {
    kind?: Open<'temperate'|'continental'|'oceanic'|'mediterranean'|'indoorControlled'>;
    approxLocation?: { lat: number; lon: number };   // arrondi à ~10 km ; ne quitte jamais l'appareil
    altitudeM?: number;
    exposure?: Open<'fullSun'|'partialShade'|'shade'>;
    indoorStart?: boolean;                   // démarrage en intérieur possible (calendrier)
    seasonWeeks?: number;                    // semaines favorables dehors
    lastFrost?: string;                      // 'MM-DD'
    firstFrost?: string;
    summer?: Open<'cool'|'warm'|'hot'>;
    coolNights?: boolean;
    wind?: Open<'none'|'moderate'|'strong'>;
    stormRisk?: boolean;
    microclimate?: string[];                 // « mur exposé sud », « béton qui chauffe »
    tempRangeC?: { min?: number; max?: number };   // intérieur / tente
    humidity?: Open<'low'|'medium'|'high'>;
  };
  ventilation?: { extraction?: boolean; circulation?: boolean; openable?: boolean };
  management?: {
    pruningAccepted?: Open<'none'|'light'|'strong'>;   // vision §11 : aucune / légère / forte
    timeBudget?: Open<'minimal'|'regular'|'daily'>;
    approach?: Open<'frugal'|'balanced'|'premium'>;    // ce qu'on est prêt à acheter : rien ou presque / raisonnable / kits et instruments
  };
  constraints?: Array<{
    kind: Open<'maxHeight'|'maxWidth'|'surface'|'rootVolume'|'drought'|'wind'|'frost'|'heat'|'overheating'|'lowLight'|'shortDays'|'humidity'|'noWatering'|'shortSeason'|'noise'|'power'|'children'|'lowMaintenance'|'crowding'|'custom'>;
    value?: number; unit?: string; label?: string;
  }>;
  objectives?: Array<{
    kind: Open<'maxYield'|'fruitProduction'|'earliness'|'ripeBeforeAutumn'|'taste'|'heat'|'collection'|'ornamental'|'bonchi'|'overwintering'|'perennial'|'experiment'|'seeds'|'lowMaintenance'|'autonomy'|'lowCost'|'organic'|'seasonStart'|'acclimation'|'custom'>;   // fruitProduction ajouté le 2026-09-19 : « obtenir des fruits » sans viser le rendement maximal (preset fenêtre sans LED)
    priority?: 1|2|3;                        // 1 = principal
    label?: string;
  }>;
  notes?: string;
};
```

Règles de cohérence (Zod `superRefine`, ce sont des erreurs) :

- `container.kind === 'ground'` ⇒ `volumeL` absent ;
- `medium.kind` hydroponique (`hydro`, `dwc`, `kratky`) ⇒ `irrigation.methods` ne contient pas `manual` seul sans avertissement — **avertissement**, pas erreur ;
- `constraints[].kind === 'maxHeight'` ⇒ `value` présent ;
- `objectives` : au plus un `priority: 1`.

Tout le reste est libre. Un setup vide `{ schemaVersion: 1 }` est valide.

### 3.3 Ce que le moteur en dérive (plus tard, feature 6)

Le modèle porte les **entrées** ; les dérivations sont des fonctions pures de `domain/`, pas des
champs stockés :

| Dérivation | À partir de |
| --- | --- |
| **hauteur végétale utile** = hauteur totale − pot − lampe − distance lampe/plante (vision §11) | `environment.heightCm` ou `usableHeightCm`, `container.heightCm`, `light.sources[].fixtureHeightCm`, `distanceCm`, `constraints.maxHeight` |
| verdict d'adaptation par critère (hauteur, racines, lumière, saison, températures, taille) confronté aux traits universels de la variété | tout le setup + `management.pruningAccepted` |
| calendrier : démarrage intérieur, sortie, récolte probable (vision §12) | `climate.lastFrost`, `firstFrost`, `seasonWeeks`, `indoorStart`, `approxLocation`, `altitudeM` + `maturationDays` de la variété |
| capacité lumineuse : *germer / survivre / grandir* vs *produire et mûrir* | `light` (PPFD, DLI, photopériode, heures de soleil, orientation, saison) |
| volume racinaire disponible | `container` (volume, partage, comptage) ou `medium.soil.depthCm` en pleine terre |
| fenêtre de saison | `climate.lastFrost`, `firstFrost`, `seasonWeeks`, `environment.heated` |
| facteur limitant | le minimum des capacités ci-dessus, pondéré par `objectives` |

`usablePlantHeightCm(setup)` et `checkHeight(variety, setup, pruning)` sont les deux premières de ces fonctions, livrées dans le socle ([spec §11](2026-09-16-capi-foundation-design.md)).

## 4. Lieux, emplacements, plants, phases

```
setups        id, name, blocks (JSON Setup), archived, createdAt, updatedAt        — un lieu
slots         id, setupId, label, position, overrides? (JSON : contenant/volume propre)  — un emplacement
candidates    id, slotId, varietyId, note?, addedAt                                 — en réflexion
seeds         varietyId, crop, status (interested|owned), updatedAt                 — Mes graines
plants        id, crop, varietyId? | customVariety?, nickname?, count (défaut 1),
              origin (open: seed|cutting|purchased|overwintered),
              status (planned|active|ended), startedAt?, endedAt?, endReason?, notes
phases        id, plantId, position (ordre), kind (open: germination|seedling|vegetative|acclimation|
              outdoor|flowering|fruiting|ripening|overwintering|dormant|regrowth|custom),
              setupId, slotId?, startedAt, plannedEndAt?, endedAt?, notes
events        id, plantId, at, kind (open: sowing|germination|transplant|repot|prune|pinch|flower|
              fruitSet|harvest|move|feed|water|treatment|measure|note|custom), data (JSON), note?
photos        id, plantId, at, localUri, galleryAssetId?, heightCm?, caption?
setup_events  id, setupId, at, kind (open: topDressing|amendment|mulch|coverCrop|wormsAdded|soilTest|
              flush|reset|rest|repair|note|custom), data (JSON : produits, doses, résultats), note?
```

- **Un lieu contient des emplacements** (vision §13) : « étagère = 4 pots = 4 emplacements ». Un
  `slot` hérite des blocs du setup et peut en surcharger le contenant (un pot de 7 L parmi des 11 L).
  Créer un setup avec `container.count = 4` crée quatre emplacements. L'état d'un emplacement est
  **dérivé**, jamais stocké : *planté* si une phase active y pointe ; *planifié* si un plant
  `planned` y pointe ; *en réflexion* s'il a des candidats ; sinon *libre*.
- **Depuis un emplacement libre** : Mes graines | Favoris | Catalogue → l'app propose les variétés
  les plus adaptées ; l'utilisateur ajoute des candidats, compare, choisit, marque comme prévu
  (plant `planned` + phase sur cet emplacement, `startedAt` vide), confirme comme planté (plant
  `active`, `startedAt` renseigné, événement `sowing` ou `transplant`).

- **Un plant** est un individu ou un lot (`count`), d'une variété du catalogue ou d'une variété
  libre (`customVariety`), et vit de `startedAt` à `endedAt`. Une vivace (cas 13) est un plant
  actif plusieurs années ; ses saisons sont des phases `overwintering` → `regrowth`.
- **Une phase** relie un plant à un setup pendant une période. La phase courante est celle sans
  `endedAt`. Déplacer un plant (cas 11) = clore la phase, en ouvrir une autre avec un autre
  setup ; un événement `move` est créé automatiquement. `plannedEndAt` porte le calendrier
  prévisionnel (« sortie prévue mi-mai »).
- **Les événements** sont la timeline factuelle, indépendante des phases ; `data` (JSON) porte les
  détails propres au type (volume du nouveau pot pour `repot`, poids pour `harvest`, EC/pH pour
  `measure`).
- Pourquoi pas une entité « Culture » entre plant et phase : elle n'ajouterait qu'un regroupement de
  phases, que `overwintering`/`regrowth` et `startedAt`/`endedAt` expriment déjà. Si un jour on veut
  grouper des plants (« saison 2027 étagère »), une table `groups` + `plantId ↔ groupId` s'ajoute
  sans toucher à ce qui précède. Décision réversible, coût nul.
- **Une photo enregistre d'elle-même** date, âge (depuis `startedAt`), variété et emplacement (par
  la phase courante) ; hauteur, note et événement sont optionnels (vision §16).
- **Le setup a sa propre timeline** (`setup_events`, décidé le 2026-09-17). En sol vivant et
  no-till, l'entité qui vit longtemps est le *sol*, pas la plante : amender, pailler, semer un
  couvert, ajouter des vers, analyser, laisser reposer entre deux cycles sont des événements du
  setup. `data` porte les produits et doses (références du
  [catalogue des amendements](../../content/amendments-catalogue.md)) ou les résultats d'analyse.
  L'app en dérive l'âge du sol, le nombre de cycles (plants qui y ont vécu), la date du dernier
  apport et les échéances (« top-dressing conseillé avant la floraison »). Utile aussi hors sol
  vivant : changement de solution en hydro, rinçage en coco, réparation d'une lampe.

## 5. Modèles de setup (contenu du repo)

`src/content/setups/<id>.json` : un `Setup` pré-rempli + `name`, `description`, `basedOnExample`,
et un **`profile`** (place, coûts, temps, compétence, bio, rendement, autonomie d'arrosage, saison,
enfant, `needs`, `givesUp`), des `tradeoffs` et des `pitfalls` — ce qui permet de les comparer et
de les recommander ([assistant de setup](2026-09-17-setup-advisor-design.md)).
Un modèle par cas typique — les 16 ci-dessous en sont la première liste, complétée depuis par
les [setups observés chez les passionnés](../../content/setups-from-the-field.md) (mini-hydro de
comptoir type Lilo, coin négligé du jardin, étagère LED coco et mèches, bac sol vivant en tente…). Choisir un modèle copie
ses blocs dans un nouveau setup utilisateur ; aucun lien n'est conservé, l'utilisateur possède sa
copie. Les modèles sont validés par le même schéma que les setups utilisateur, en CI.

## 6. Test de robustesse — les 16 cas

| # | Cas | Blocs et valeurs qui le portent | Hack ? |
| --- | --- | --- | --- |
| 1 | Étagère LED basse / coco | `environment{shelf, dims 150×40, usableHeight 30–46}` · `light{[led 200 W, programmable, dimmable, distance faible], [led 'barres latérales']}` · `container{pot, 7 L, count 4}` · `medium{cocoPerlite, components [coco, perlite 25 %]}` · `irrigation{[wick, reservoir], automated}` · `nutrition{[mineral], products [Coco A+B], ec, ph}` · `constraints[maxHeight 46 cm]` · `objectives[maxYield 1]` | non |
| 2 | Mini hydro de cuisine | `environment{counterUnit, dims 40×20}` · `light{[led, distance faible]}` · `container{reservoir, count 12, shared}` · `medium{sponge}` · `irrigation{[recirculating]}` · `nutrition{[hydroSolution]}` · `constraints[rootVolume, crowding, maxHeight]` · `objectives[earliness 1, custom 'compact']` | non |
| 3 | Grande baie vitrée | `location{window, orientation}` · `environment{openRoom, heated}` · `light{[window, directSunHours]}` · `container{pot}` · `medium{pottingMix}` · `irrigation{[manual]}` · `constraints[lowLight, shortDays]` ; la distinction survivre/produire est une **dérivation** du bloc `light` par saison, pas un champ. **Complément du 2026-09-19** : le preset nommé **`WINDOW_NATURAL_LIGHT_PRODUCTION`** (« Baie vitrée / fenêtre – production sans LED ») est ce même setup avec `objectives[fruitProduction 1]` et **aucune** source `led` ; il se distingue des presets *démarrage de semis sur fenêtre* (`objectives[seasonStart]`), *hivernage* (`objectives[overwintering]`) et de tout environnement `greenhouse`, porche ou balcon vitré. Pour ce preset, le moteur consulte d'abord le bloc `evidence.windowProduction` des fiches variétés (preuve directe A-C), puis les traits (plausibilité D) — [window-production-notes.md § 12](../../content/window-production-notes.md) | non |
| 4 | Tente LED | `environment{tent, dims 80×80×180}` · `light{[led, powerW, ppfd]}` · `ventilation{extraction, circulation}` · `container{pot}` · `medium{au choix}` · `irrigation{manual ou automated}` · `climate{indoorControlled, tempRange, humidity}` · `constraints[power, heat]` · `objectives[maxYield 1]` | non |
| 5 | Living soil / no-till | `container{trough ou pot, gros volume, shared}` · `medium{noTill, components, mulched, biology [vers, micro-organismes, couvert]}` · `nutrition{[livingSoilAutonomous, topDressing, compost, solidAmendments]}` · `irrigation{[manual], 'eau seule' en notes}` · `light{[led]}` · `objectives[perennial? non — custom 'réutilisation du sol', lowMaintenance]` | non |
| 6 | Bac potager Auvergne | `location{garden}` · `environment{openAir}` · `container{raisedBed, dims 200×200, depthCm}` · `medium{pottingMix, components [terreau, compost, pierre volcanique, vermiculite]}` · `irrigation{[drip], automated}` · `light{[sun, shading partial]}` · `climate{summer hot, seasonWeeks, firstFrost, wind, stormRisk, coolNights}` · `objectives[ripeBeforeAutumn 1]` | non |
| 7 | Pleine terre difficile | `location{frontYard}` · `container{ground}` · `medium{nativeSoil, mulched, soil{texture heavyClay, drainage poor}, components [paillage bois]}` · `light{[sun]}` · `irrigation{[none], reliability none}` · `climate{summer hot, wind strong, microclimate [mur sud]}` · `constraints[drought, wind, noWatering]` · `objectives[autonomy 1, lowMaintenance]` ; le moteur lit `objectives` et privilégie la robustesse | non |
| 8 | Terrasse en bac | `location{terrace}` · `container{trough, material concrete?, volumeL}` · `medium{pottingMix}` · `light{[sun]}` · `climate{microclimate [béton], stormRisk}` · `constraints[overheating, drought, wind]` · `objectives[maxYield]` | non |
| 9 | Petite serre basse | `environment{miniGreenhouse, dims 80×40, usableHeight 30–40, temporary}` · `constraints[maxHeight, overheating]` · `objectives[seasonStart 1, acclimation]` ; utilisé par une **phase** `acclimation` bornée dans le temps | non |
| 10 | Serre de jardin | `environment{greenhouse, dims 200×200×200+, heated false}` · `ventilation{openable}` · `container{pot | trough | ground}` · `light{[sun]}` · `climate{...}` · `constraints[heat, humidity]` · `objectives[ripeBeforeAutumn]` | non |
| 11 | Dehors puis rentré | **phases** : `vegetative` (setup LED intérieur, mars–avril) → `acclimation` (mai) → `outdoor` (setup pot extérieur, mai–sept) → `overwintering` (setup LED ou fenêtre, oct–) ; chaque changement = événement `move` | non |
| 12 | Rocoto cycle long | idem 11 avec une phase `ripening` sur un setup serre à l'automne ; la variété (`species pubescens`, `maturationDays`) × les phases × le calendrier est ce que le moteur croise | non |
| 13 | Vivace au jardin | `container{ground}` · `medium{nativeSoil, mulched}` · `constraints[frost, wind]` · `objectives[perennial 1]` · plant actif plusieurs années, phases `overwintering` → `regrowth` ; `protection` = notes ou `constraints[custom 'voile hivernal']` ; le verdict s'appuie d'abord sur `evidence.frostSurvival` (grade, minimum observé, « repart de la souche »), puis sur `traits.frostTolerance`, et ajoute la durée pour le rocoto (une nuit, pas un hiver) — [frost-tolerance-notes.md](../../content/frost-tolerance-notes.md) § 8 | non |
| 14 | Bonsaï / bonchi | `container{bonsaiPot, petit volume, peu profond}` · `medium{custom, components [très drainant]}` · `irrigation{[manual], 'fréquente'}` · `light{[window] ou [led]}` · `objectives[ornamental 1, bonchi, custom 'quelques fruits' 3]` ; une faible production n'est pas un échec parce que l'objectif principal n'est pas `maxYield` | non |
| 15 | Gros pot autonome | `container{pot, 20–50 L}` · `medium{pottingMix, components [compost, drainant]}` · `irrigation{[reservoir | olla | drip]}` · `nutrition{[organicLiquid | mineral]}` · `objectives[maxYield, autonomy]` | non |
| 16 | Pleine terre classique | `container{ground}` (pas de `volumeL`, le schéma l'interdit) · `medium{nativeSoil, soil{ph, texture, depthCm, drainage, organicMatter}}` · `irrigation{[rain, manual]}` · `nutrition{[solidAmendments]}` | non |

Combinaisons non prévues : chaque `kind` accepte une chaîne libre, chaque bloc est optionnel, les
contraintes et objectifs sont des listes ouvertes. Une culture en Kratky sur un balcon avec une
lampe de bureau et pour objectif « faire plaisir à ma fille » se décrit sans toucher au schéma.

## 7. Impact sur le socle

- La table `zones` et `ZoneForm` disparaissent ; le socle livre **`setups`** (table + schéma Zod du
  document), un `SetupForm` minimal — nom, `location.kind`, `environment.kind`, une source de
  lumière, `container.kind` + volume — qui prouve le stockage d'un document validé, et la liste
  réactive.
- **`usablePlantHeightCm(setup)`** (hauteur totale − pot − lampe − distance, `null` si une donnée
  manque) et **`checkHeight(variety, setup, pruning)`** (`ok` / `warn` / `no` + raison) — les deux
  premières fonctions pures du moteur, testées, dont le cas qui refuse.
- Les tables `slots`, `candidates`, `seeds`, `plants`, `phases`, `events`, `photos`, `setup_events`
  sont définies ici et créées par les features qui les utilisent, avec leurs migrations.
- Les 16 modèles de setup sont du contenu de la feature 4 (« mes emplacements de culture »), pas du
  socle ; le socle livre le schéma et un seul modèle pour prouver le mécanisme.

## 8. Ce que ce document ne décide pas

- Les écrans. On part du modèle ; l'interface de composition d'un setup (presets, cartes,
  sélecteurs, sliders non linéaires de 1 L à plusieurs centaines de litres, niveaux de PPFD
  approximatifs, pas de formulaire long — vision §9, §10) est une feature à brainstormer.
- Les formules du moteur (seuils de DLI, volumes racinaires minimaux par contexte, fenêtre de
  maturation) : feature 6, avec des sources agronomiques.
- Un éventuel regroupement de plants (`groups`) : additif, quand le besoin apparaît.
