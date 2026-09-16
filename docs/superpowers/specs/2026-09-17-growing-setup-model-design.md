# Modèle des setups de culture : design

Date : 2026-09-17. Statut : proposition en réponse au cahier des charges du propriétaire
(16 cas réels), en attente de sa validation. Remplace la section 5 « zones » de la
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
    kind: Open<'openRoom'|'shelf'|'tent'|'greenhouse'|'miniGreenhouse'|'coldFrame'|'openAir'|'shelter'|'counterUnit'>;
    dimensionsCm?: { length?: number; width?: number; height?: number };
    usableHeightCm?: number;                 // ex. 1 : 30–46 cm
    temporary?: boolean;                     // ex. 9 : mini-serre de démarrage
    heated?: boolean;                        // ex. 3 : maison chauffée ; ex. 10 : serre froide
  };
  light?: {
    sources: Array<{
      kind: Open<'sun'|'window'|'led'|'fluorescent'|'hps'>;
      label?: string;                        // « barres latérales »
      powerW?: number;
      ppfd?: number;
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
    kind: Open<'pot'|'fabricPot'|'trough'|'planter'|'raisedBed'|'ground'|'reservoir'|'tray'|'bonsaiPot'>;
    volumeL?: number;                        // interdit si kind === 'ground'
    diameterCm?: number;
    heightCm?: number;
    depthCm?: number;                        // pleine terre, bac : profondeur disponible
    count?: number;                          // ex. 1 : 4 pots ; ex. 2 : 12 emplacements
    shared?: boolean;                        // volume partagé entre plusieurs plants
    material?: Open<'plastic'|'fabric'|'terracotta'|'wood'|'concrete'|'metal'>;
  };
  medium?: {
    kind: Open<'pottingMix'|'nativeSoil'|'coco'|'cocoPerlite'|'livingSoil'|'noTill'|'hydro'|'dwc'|'kratky'|'semiHydro'|'sponge'|'custom'>;
    components?: string[];                   // « coco », « perlite 25 % », « pierre volcanique »
    mulched?: boolean;
    biology?: string[];                      // « vers », « micro-organismes », « couvert végétal »
    soil?: { ph?: number; texture?: Open<'sandy'|'loam'|'clay'|'heavyClay'|'silty'>; depthCm?: number;
             drainage?: Open<'poor'|'medium'|'good'>; organicMatter?: Open<'low'|'medium'|'high'> };
  };
  irrigation?: {
    methods: Array<Open<'manual'|'drip'|'wick'|'reservoir'|'olla'|'recirculating'|'nonRecirculating'|'rain'|'none'>>;
    automated?: boolean;
    reliability?: Open<'none'|'low'|'medium'|'high'>;   // ex. 7 : « quasiment impossible » → none
    reservoirL?: number;
  };
  nutrition?: {
    methods: Array<Open<'mineral'|'fertigation'|'organicLiquid'|'solidAmendments'|'topDressing'|'compost'|'livingSoilAutonomous'|'hydroSolution'|'none'>>;
    products?: string[];                     // « Coco A+B »
    ecMeasurable?: boolean;
    phMeasurable?: boolean;
  };
  climate?: {
    kind?: Open<'temperate'|'continental'|'oceanic'|'mediterranean'|'indoorControlled'>;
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
  constraints?: Array<{
    kind: Open<'maxHeight'|'maxWidth'|'surface'|'rootVolume'|'drought'|'wind'|'frost'|'heat'|'overheating'|'lowLight'|'shortDays'|'humidity'|'noWatering'|'shortSeason'|'noise'|'power'|'children'|'lowMaintenance'|'crowding'|'custom'>;
    value?: number; unit?: string; label?: string;
  }>;
  objectives?: Array<{
    kind: Open<'maxYield'|'earliness'|'ripeBeforeAutumn'|'taste'|'heat'|'collection'|'ornamental'|'bonchi'|'overwintering'|'perennial'|'experiment'|'seeds'|'lowMaintenance'|'autonomy'|'seasonStart'|'acclimation'|'custom'>;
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
| modes de culture de la fiche variété (`outdoorShortSummer`, `windowsill`, `prunedCompact`, `ledTent`, `greenhouse`, `outdoorLongSummer`) | `location`, `environment`, `light.sources[].kind`, `climate.seasonWeeks`, `constraints.maxHeight` |
| capacité lumineuse : *germer / survivre / grandir* vs *produire et mûrir* | `light` (PPFD, DLI, photopériode, heures de soleil, orientation, saison) |
| volume racinaire disponible | `container` (volume, partage, comptage) ou `medium.soil.depthCm` en pleine terre |
| fenêtre de saison | `climate.lastFrost`, `firstFrost`, `seasonWeeks`, `environment.heated` |
| facteur limitant | le minimum des capacités ci-dessus, pondéré par `objectives` |

`modesForSetup(setup)` est la première de ces fonctions, livrée dans le socle.

## 4. Plant, phases, setups

```
setups        id, name, blocks (JSON Setup), archived, createdAt, updatedAt
plants        id, varietyId? (contenu) | customVariety?, nickname?, count (défaut 1),
              origin (open: seed|cutting|purchased|overwintered), startedAt, status (active|ended),
              endedAt?, endReason?, notes
phases        id, plantId, position (ordre), kind (open: germination|seedling|vegetative|acclimation|
              outdoor|flowering|fruiting|ripening|overwintering|dormant|regrowth|custom),
              setupId, startedAt, plannedEndAt?, endedAt?, notes
events        id, plantId, at, kind (open: sowing|germination|transplant|repot|prune|pinch|flower|
              fruitSet|harvest|move|feed|water|treatment|measure|note|custom), data (JSON), note?
photos        id, plantId, at, localUri, galleryAssetId?, caption?
```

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
- **Le lien avec les short-lists** (feature 7) : « je cultive X dans Y » crée un plant avec une
  première phase sur le setup Y.

## 5. Modèles de setup (contenu du repo)

`src/content/setups/<id>.json` : un `Setup` pré-rempli + `name`, `description`, `basedOnExample`.
Un modèle par cas typique — les 16 ci-dessous en sont la première liste. Choisir un modèle copie
ses blocs dans un nouveau setup utilisateur ; aucun lien n'est conservé, l'utilisateur possède sa
copie. Les modèles sont validés par le même schéma que les setups utilisateur, en CI.

## 6. Test de robustesse — les 16 cas

| # | Cas | Blocs et valeurs qui le portent | Hack ? |
| --- | --- | --- | --- |
| 1 | Étagère LED basse / coco | `environment{shelf, dims 150×40, usableHeight 30–46}` · `light{[led 200 W, programmable, dimmable, distance faible], [led 'barres latérales']}` · `container{pot, 7 L, count 4}` · `medium{cocoPerlite, components [coco, perlite 25 %]}` · `irrigation{[wick, reservoir], automated}` · `nutrition{[mineral], products [Coco A+B], ec, ph}` · `constraints[maxHeight 46 cm]` · `objectives[maxYield 1]` | non |
| 2 | Mini hydro de cuisine | `environment{counterUnit, dims 40×20}` · `light{[led, distance faible]}` · `container{reservoir, count 12, shared}` · `medium{sponge}` · `irrigation{[recirculating]}` · `nutrition{[hydroSolution]}` · `constraints[rootVolume, crowding, maxHeight]` · `objectives[earliness 1, custom 'compact']` | non |
| 3 | Grande baie vitrée | `location{window, orientation}` · `environment{openRoom, heated}` · `light{[window, directSunHours]}` · `container{pot}` · `medium{pottingMix}` · `irrigation{[manual]}` · `constraints[lowLight, shortDays]` ; la distinction survivre/produire est une **dérivation** du bloc `light` par saison, pas un champ | non |
| 4 | Tente LED | `environment{tent, dims 80×80×180}` · `light{[led, powerW, ppfd]}` · `ventilation{extraction, circulation}` · `container{pot}` · `medium{au choix}` · `irrigation{manual ou automated}` · `climate{indoorControlled, tempRange, humidity}` · `constraints[power, heat]` · `objectives[maxYield 1]` | non |
| 5 | Living soil / no-till | `container{trough ou pot, gros volume, shared}` · `medium{noTill, components, mulched, biology [vers, micro-organismes, couvert]}` · `nutrition{[livingSoilAutonomous, topDressing, compost, solidAmendments]}` · `irrigation{[manual], 'eau seule' en notes}` · `light{[led]}` · `objectives[perennial? non — custom 'réutilisation du sol', lowMaintenance]` | non |
| 6 | Bac potager Auvergne | `location{garden}` · `environment{openAir}` · `container{raisedBed, dims 200×200, depthCm}` · `medium{pottingMix, components [terreau, compost, pierre volcanique, vermiculite]}` · `irrigation{[drip], automated}` · `light{[sun, shading partial]}` · `climate{summer hot, seasonWeeks, firstFrost, wind, stormRisk, coolNights}` · `objectives[ripeBeforeAutumn 1]` | non |
| 7 | Pleine terre difficile | `location{frontYard}` · `container{ground}` · `medium{nativeSoil, mulched, soil{texture heavyClay, drainage poor}, components [paillage bois]}` · `light{[sun]}` · `irrigation{[none], reliability none}` · `climate{summer hot, wind strong, microclimate [mur sud]}` · `constraints[drought, wind, noWatering]` · `objectives[autonomy 1, lowMaintenance]` ; le moteur lit `objectives` et privilégie la robustesse | non |
| 8 | Terrasse en bac | `location{terrace}` · `container{trough, material concrete?, volumeL}` · `medium{pottingMix}` · `light{[sun]}` · `climate{microclimate [béton], stormRisk}` · `constraints[overheating, drought, wind]` · `objectives[maxYield]` | non |
| 9 | Petite serre basse | `environment{miniGreenhouse, dims 80×40, usableHeight 30–40, temporary}` · `constraints[maxHeight, overheating]` · `objectives[seasonStart 1, acclimation]` ; utilisé par une **phase** `acclimation` bornée dans le temps | non |
| 10 | Serre de jardin | `environment{greenhouse, dims 200×200×200+, heated false}` · `ventilation{openable}` · `container{pot | trough | ground}` · `light{[sun]}` · `climate{...}` · `constraints[heat, humidity]` · `objectives[ripeBeforeAutumn]` | non |
| 11 | Dehors puis rentré | **phases** : `vegetative` (setup LED intérieur, mars–avril) → `acclimation` (mai) → `outdoor` (setup pot extérieur, mai–sept) → `overwintering` (setup LED ou fenêtre, oct–) ; chaque changement = événement `move` | non |
| 12 | Rocoto cycle long | idem 11 avec une phase `ripening` sur un setup serre à l'automne ; la variété (`species pubescens`, `maturationDays`) × les phases × le calendrier est ce que le moteur croise | non |
| 13 | Vivace au jardin | `container{ground}` · `medium{nativeSoil, mulched}` · `constraints[frost, wind]` · `objectives[perennial 1]` · plant actif plusieurs années, phases `overwintering` → `regrowth` ; `protection` = notes ou `constraints[custom 'voile hivernal']` | non |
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
- `modesForZone` devient **`modesForSetup(setup: Setup): Mode[]`** — première fonction pure, avec
  ses tests : étagère LED + maxHeight → `ledTent` + `prunedCompact` ; fenêtre → `windowsill` ;
  jardin été court sans abri → `outdoorShortSummer` ; serre → `greenhouse` ; setup vide → `[]`.
- Les tables `plants`, `phases`, `events`, `photos` sont définies ici et créées par les features 8
  et 9 avec leurs migrations.
- Les 16 modèles de setup sont du contenu de la feature 4 (« mes emplacements de culture »), pas du
  socle ; le socle livre le schéma et un seul modèle pour prouver le mécanisme.

## 8. Ce que ce document ne décide pas

- Les écrans. On part du modèle ; l'interface de composition d'un setup (progressive, à partir d'un
  modèle, blocs repliés) est une feature à brainstormer.
- Les formules du moteur (seuils de DLI, volumes racinaires minimaux par contexte, fenêtre de
  maturation) : feature 6, avec des sources agronomiques.
- Un éventuel regroupement de plants (`groups`) : additif, quand le besoin apparaît.
