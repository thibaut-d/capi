# Parcours du jardinier : Mes graines, emplacements, suivi des plants — design

Date : 2026-09-27. Statut : **design validé en conversation par le propriétaire le 2026-09-27,
mis en œuvre et vérifié le 2026-10-06**. Features 3 (Mes graines), 5 (emplacements) et 8 (plants, phases,
suivi photo) de la [spec socle](2026-09-16-capi-foundation-design.md), conçues ensemble comme un
seul parcours (Découvrir → Planifier → Planter → Suivre, vision § 1). Sources : [vision](../../product/vision.md)
§§ 8, 13, 16 ; modèle de données : [spec des setups](2026-09-17-growing-setup-model-design.md) § 4 ;
[moteur](2026-09-27-recommendation-engine-design.md) ; [catalogue](2026-09-27-catalogue-design.md).

## 1. Principes (décisions du propriétaire, 2026-09-27)

1. **Deux portes pour qu'un plant naisse** : « 🌱 J'ai semé » (rapide, sans lieu) et la planification
   par emplacement. Les deux mènent au même plant.
2. **Semis groupé, plant individuel** : on sème en lot, on repique en individus.
3. **Un seul cœur** : ❤️ « ça m'intéresse » = les favoris ; 📦 « j'ai les graines ».
4. **Accueil selon l'étape** : « Chez moi » tant qu'il n'y a aucun plant, « Mes plantes » ensuite.
5. **Rien n'est jamais demandé** : une photo s'enregistre sans question ; la photo elle-même est
   facultative — les moments se notent en un geste, sans photo.
6. **Un jardin par appareil** : pas de personne, pas de compte, pas de serveur.

## 2. Les écrans

### 2.1 Accueil

- **Aucun plant** : l'accueil est « Chez moi » (moteur, porte B).
- **Au moins un plant** : **« Mes plantes »** — un mur de vignettes (dernière photo de chaque plant
  actif, ou une illustration de l'espèce à défaut, nom, âge : « Charapita · 47 jours ») ; deux gros
  boutons **📷 Photo** et **🌱 J'ai semé** ; en haut, **une ligne de rappel** tirée du calendrier du
  moteur pour les variétés de Mes graines et les plants actifs (« sème tes Charapita cette
  quinzaine », « rentre ton rocoto avant fin octobre ») — une ligne, jamais un tableau de tâches.
- Navigation : Mes plantes · Chez moi · Catalogue · Mes graines · Lieux · Réglages.

### 2.2 🌱 J'ai semé

1. Choisir la variété : onglets **📦 Mes graines · ❤️ Envies · 🔎 Catalogue** (recherche du
   catalogue) ; une variété hors catalogue s'écrit librement (`customVariety`).
2. Nombre de graines (− 6 +). La date est aujourd'hui, modifiable d'un geste.
3. Enregistré : un **semis** (`plant` avec `count`, phase `germination`, événement `sowing`), sans
   lieu obligatoire. Si la variété était en ❤️ seulement, elle passe en 📦.

### 2.3 Repiquage d'un semis

Depuis la page du semis : « Combien en gardes-tu ? » (− N +). Chaque plant gardé devient un **plant
individuel** (`parentId` = le semis), rattachable à un emplacement tout de suite ou « plus tard ». Le
reste est compté (non levées, données, jetées) dans un événement du semis. Le semis se clôt
(`status: ended`, `endReason: split`). La timeline d'un plant enfant commence par celle du semis.

### 2.4 La page d'un plant

- **Timeline en photos** : grandes vignettes datées, avec l'âge ; les moments s'y intercalent.
- **Moments en un geste**, sans photo : 🌸 fleurs · 🫑 premier fruit · 🔴 premier mûr · 🧺 récolte
  (compteur de fruits − 3 +) · ✂️ taillé · 🪴 rempoté. Rien n'est obligatoire.
- **Déplacer** : choisir un autre lieu ou emplacement (sortie dehors, rentrée d'hiver) — clôt la phase,
  en ouvre une autre, crée l'événement `move`.
- **Terminer** : fin de saison, mort, donné — `status: ended` avec la raison ; le plant quitte le mur
  et reste consultable dans « Plantes passées ».
- La ligne du moteur pour ce plant dans son lieu (verdict, calendrier) quand elle existe.

### 2.5 📷 Photo depuis l'accueil

Choisir le plant (les derniers photographiés d'abord, un seul plant actif ⇒ pas de choix), l'appareil
s'ouvre (`<input type="file" accept="image/*" capture="environment">`), la photo s'enregistre. **Aucune
question.** Date, âge, variété et emplacement sont déduits.

### 2.6 Lieux et emplacements (planification)

- Un lieu (setup) affiche ses emplacements et leur état **dérivé** : libre · en réflexion · prévu ·
  planté (règle de la spec des setups § 4).
- Emplacement libre : les trois onglets 📦 · ❤️ · 🔎, **classés par le moteur pour ce setup** (porte C :
  `judgeSetup` sur l'emplacement, mêmes règles de classement que la porte B) ; ajouter des candidats,
  comparer (panier du catalogue), **Prévu** (plant `planned` + phase sur l'emplacement), **Planté**
  (plant `active`, `startedAt`, événement `transplant`), ou y repiquer un plant d'un semis.

### 2.7 Mes graines

Deux listes : **❤️ Envies** et **📦 J'ai les graines**. Un geste fait passer de ❤️ à 📦. Le cœur et le
paquet sont aussi sur chaque carte et chaque fiche. Pas de stock (vision § 8). Le panier de
comparaison reste un outil du moment, distinct.

## 3. Les données

Tables de la [spec des setups](2026-09-17-growing-setup-model-design.md) § 4, créées dans **Dexie v3**
(v2 = profil du moteur), migration testée depuis v2 :
`seeds`, `plants`, `phases`, `events`, `photos`, `slots`, `candidates`, plus **`photoBlobs`**.

Précisions de cette spec :
- `plants.parentId?` : le semis d'origine d'un plant repiqué ; `endReason` gagne `split`.
- Les moments sont des `events` : `flower`, `fruitSet`, `ripe` (ajouté), `harvest` (`data.count`),
  `prune`, `repot`, `move`, `sowing`, `transplant`.
- **Photos** : l'image est réduite à **1 600 px au plus grand côté, WebP**, avec une **vignette de
  300 px** ; l'original n'est jamais gardé. Les octets vivent dans `photoBlobs` (`id`, `full`,
  `thumb`), la table `photos` ne garde que les métadonnées (listes légères). Stockage persistant déjà
  demandé (`navigator.storage.persist()`) ; les photos sont incluses dans la sauvegarde (feature 9).
- L'âge d'un plant se calcule depuis le semis (`startedAt` du semis parent si `parentId`).
- Un champ `gardener` pourra s'ajouter plus tard sur `plants` (plusieurs jardiniers sur un appareil),
  sans migration destructive.
- Dépôts : interfaces dans `packages/domain/src/repo/` (`SeedRepo`, `PlantRepo`, `SlotRepo`,
  `PhotoRepo`), implémentations Dexie dans `apps/web/src/app/repos/` (règle 4 d'AGENTS.md § 6).
  Logique pure (état d'un emplacement, âge, séparation d'un semis, ligne de rappel) dans
  `packages/domain/src/garden/`.
- Écrans : `/app/graines`, `/app/semer`, `/app/plantes/$plantId`, `/app/photo`, `/app/lieux` et
  `/app/lieux/$setupId` ; les routes fixes ont chacune une entrée statique pour le rechargement et
  les routes à identifiant se parcourent dans l'application.

## 4. Tests

- Domaine : état dérivé d'un emplacement (quatre cas) ; séparation d'un semis (N gardés, reste
  compté, timeline héritée) ; âge avec et sans parent ; ligne de rappel (rien si rien n'est dû).
- Dépôts sur fake-indexeddb, migration v2 → v3 sans perte (setups, profil).
- Écrans : « J'ai semé » en deux gestes ; photo sans question ; moment sans photo ; accueil qui bascule
  de « Chez moi » à « Mes plantes » au premier semis. Captures Playwright du mur, de la page d'un
  plant, d'un lieu avec ses emplacements.

## 5. Hors périmètre (v1)

Partage (feature 12) ; sauvegarde automatique Drive / iCloud (feature 14) ; timelapse, avant/après,
mosaïque ; mesures expertes (EC, pH, arrosage) ; notifications de rappel ; plusieurs jardiniers ;
comptes et synchronisation.
