# Parcours du jardinier — plan d'implémentation

> **Pour les agents qui exécutent :** SOUS-SKILL REQUIS : superpowers:executing-plans (ou
> superpowers:subagent-driven-development), tâche par tâche. Étapes en cases (`- [ ]`).

**But :** Mes graines, « J'ai semé », semis repiqués en plants, mur « Mes plantes », photos et
moments, lieux et emplacements — features 3, 5 et 8.

**Architecture :** schémas Zod et logique pure dans `packages/domain/src/garden/` ; interfaces de
dépôt dans `packages/domain/src/repo/` ; implémentations Dexie (v3) dans `apps/web/src/app/repos/` ;
écrans React sous `/app`.

**Stack :** TypeScript strict, Zod 4, Vitest, Dexie, fake-indexeddb, React 19, TanStack Router, i18next.

**Spec :** [docs/superpowers/specs/2026-09-27-grower-journey-design.md](../specs/2026-09-27-grower-journey-design.md) ;
modèle : [spec des setups](../specs/2026-09-17-growing-setup-model-design.md) § 4.

**Prérequis :** plans du moteur et du catalogue exécutés (profil Dexie v2, `judgeSetup`, calendrier,
recherche, panier de comparaison).

## Contraintes globales

Celles du plan du moteur (couches, i18n, gate, git, pas de heredoc). En plus :
- **Rien n'est jamais demandé** après une photo ; aucun champ obligatoire hors variété et nombre au semis.
- **L'état d'un emplacement est dérivé**, jamais stocké.
- **L'original d'une photo n'est jamais gardé** : 1 600 px WebP + vignette 300 px.
- **Migration Dexie v2 → v3 sans perte** (setups, profil), testée.

## Points d'attention de la revue

1. **Stockage plein ou refusé** (quota IndexedDB, navigation privée) : la photo échoue avec un
   message clair, la timeline reste intacte. Test tâche 4.
2. **Photo HEIC ou très grande** (iPhone, 48 Mpx) : réduite sans figer l'écran ; format non lisible ⇒
   message, pas de plantage. Test tâche 4.
3. **Repiquage de plus de plants que de graines levées** : borne au nombre semé. Test tâche 2.
4. **Suppression d'un lieu qui a des plants** : interdite tant qu'un plant actif y est (proposer
   d'archiver). Test tâche 3.
5. **Date de semis dans le futur** : refusée. Test tâche 1.

---

### Tâche 1 : schémas du jardin

**Fichiers :**
- Créer : `packages/domain/src/garden/schema.ts`
- Test : `packages/domain/test/garden-schema.test.ts`
- Modifier : `packages/domain/src/index.ts`

**Interfaces — produit** (d'après la spec des setups § 4 et la spec du parcours § 3) :

```ts
import { z } from 'zod';
import { openEnum } from '../setup/openEnum';

const id = z.uuid();
const at = z.iso.datetime();
const notFuture = (s: string) => Date.parse(s) <= Date.now() + 60_000;

export const seedSchema = z.object({ varietyId: z.string().min(1), crop: z.string().min(1), status: z.enum(['interested', 'owned']), updatedAt: at });

export const PLANT_END_REASONS = ['season', 'died', 'given', 'split', 'other'] as const;
export const plantSchema = z.object({
  id, crop: z.string().min(1),
  varietyId: z.string().optional(), customVariety: z.string().max(80).optional(),
  nickname: z.string().max(60).optional(),
  count: z.number().int().min(1).default(1),
  parentId: id.optional(),
  origin: openEnum(['seed', 'cutting', 'purchased', 'overwintered'] as const),
  status: z.enum(['planned', 'active', 'ended']),
  startedAt: at.refine(notFuture, 'date dans le futur').optional(),
  endedAt: at.optional(), endReason: z.enum(PLANT_END_REASONS).optional(),
  notes: z.string().max(2000).optional(),
}).refine((p) => p.varietyId || p.customVariety, 'une variété du catalogue ou un nom libre');

export const PHASE_KINDS = ['germination', 'seedling', 'vegetative', 'acclimation', 'outdoor', 'flowering', 'fruiting', 'ripening', 'overwintering', 'dormant', 'regrowth', 'custom'] as const;
export const phaseSchema = z.object({
  id, plantId: id, position: z.number().int().min(0), kind: openEnum(PHASE_KINDS),
  setupId: id.optional(), slotId: id.optional(),
  startedAt: at.optional(), plannedEndAt: at.optional(), endedAt: at.optional(), notes: z.string().max(2000).optional(),
});

export const EVENT_KINDS = ['sowing', 'germination', 'transplant', 'repot', 'prune', 'pinch', 'flower', 'fruitSet', 'ripe', 'harvest', 'move', 'feed', 'water', 'treatment', 'measure', 'note', 'split', 'custom'] as const;
export const eventSchema = z.object({ id, plantId: id, at: at.refine(notFuture, 'date dans le futur'), kind: openEnum(EVENT_KINDS), data: z.record(z.string(), z.unknown()).default({}), note: z.string().max(500).optional() });

export const photoSchema = z.object({ id, plantId: id, at, heightCm: z.number().positive().optional(), caption: z.string().max(200).optional() });
export const slotSchema = z.object({ id, setupId: id, label: z.string().max(40), position: z.number().int().min(0), overrides: z.object({ volumeL: z.number().positive().optional() }).optional() });
export const candidateSchema = z.object({ id, slotId: id, varietyId: z.string().min(1), note: z.string().max(200).optional(), addedAt: at });

export type Seed = z.infer<typeof seedSchema>; export type Plant = z.infer<typeof plantSchema>;
export type Phase = z.infer<typeof phaseSchema>; export type GardenEvent = z.infer<typeof eventSchema>;
export type Photo = z.infer<typeof photoSchema>; export type Slot = z.infer<typeof slotSchema>;
export type Candidate = z.infer<typeof candidateSchema>;
```

- [x] **Étape 1 : tests** — un plant sans `varietyId` ni `customVariety` est refusé ; un plant avec
  `customVariety` seul passe ; `startedAt` dans une semaine refusé ; un événement `harvest` avec
  `data: { count: 3 }` passe ; un `kind` inconnu (`'rain'`) passe (énumération ouverte) ; `count: 0`
  refusé.
- [x] **Étapes 2-4** : ÉCHEC, écrire le fichier ci-dessus, VERT ; exporter tout.
- [x] **Étape 5 : commit** — « Jardin : schémas des graines, plants, phases, moments, photos, emplacements et candidats ».

---

### Tâche 2 : logique pure du jardin

**Fichiers :**
- Créer : `packages/domain/src/garden/logic.ts`
- Test : `packages/domain/test/garden-logic.test.ts`

**Interfaces — produit :**

```ts
export type SlotState = 'free' | 'considering' | 'planned' | 'planted';
export function slotState(slotId: string, phases: Phase[], plants: Plant[], candidates: Candidate[]): SlotState;
export function plantAgeDays(plant: Plant, all: Plant[], now: Date): number | null;
export function splitSowing(sowing: Plant, keep: number, now: Date, newId: () => string): { children: Plant[]; closedSowing: Plant; event: Omit<GardenEvent, 'id'> };
export function timelineOf(plant: Plant, all: Plant[], events: GardenEvent[], photos: Photo[]): ({ type: 'event'; item: GardenEvent } | { type: 'photo'; item: Photo })[];
```

- [x] **Étape 1 : tests qui échouent**

```ts
import { describe, expect, it } from 'vitest';
import { plantAgeDays, slotState, splitSowing, timelineOf } from '../src/garden/logic';

const T0 = '2026-03-01T10:00:00.000Z';
const sowing = { id: '00000000-0000-4000-8000-000000000001', crop: 'chili', varietyId: 'aji-charapita', count: 6, origin: 'seed', status: 'active' as const, startedAt: T0 };
let n = 10; const newId = () => `00000000-0000-4000-8000-0000000000${n++}`;

describe('slotState', () => {
  const slot = 'aaaaaaaa-0000-4000-8000-000000000001';
  it('libre, en réflexion, prévu, planté', () => {
    expect(slotState(slot, [], [], [])).toBe('free');
    expect(slotState(slot, [], [], [{ id: newId(), slotId: slot, varietyId: 'x', addedAt: T0 }])).toBe('considering');
    const planned = { ...sowing, id: newId(), status: 'planned' as const };
    expect(slotState(slot, [{ id: newId(), plantId: planned.id, position: 0, kind: 'vegetative', slotId: slot }], [planned], [])).toBe('planned');
    const active = { ...sowing, id: newId() };
    expect(slotState(slot, [{ id: newId(), plantId: active.id, position: 0, kind: 'vegetative', slotId: slot, startedAt: T0 }], [active], [])).toBe('planted');
  });
  it('une phase close ne compte plus', () => {
    const p = { ...sowing, id: newId() };
    expect(slotState(slot, [{ id: newId(), plantId: p.id, position: 0, kind: 'vegetative', slotId: slot, startedAt: T0, endedAt: T0 }], [p], [])).toBe('free');
  });
});

describe('splitSowing', () => {
  it('N plants enfants, semis clos, reste compté', () => {
    const r = splitSowing(sowing, 2, new Date('2026-04-10T10:00:00Z'), newId);
    expect(r.children).toHaveLength(2);
    expect(r.children.every((c) => c.parentId === sowing.id && c.count === 1 && c.startedAt === T0)).toBe(true);
    expect(r.closedSowing).toMatchObject({ status: 'ended', endReason: 'split' });
    expect(r.event).toMatchObject({ plantId: sowing.id, kind: 'split', data: { kept: 2, discarded: 4 } });
  });
  it('on ne garde pas plus que semé, ni zéro', () => {
    expect(() => splitSowing(sowing, 7, new Date(), newId)).toThrow();
    expect(() => splitSowing(sowing, 0, new Date(), newId)).toThrow();
  });
});

describe('âge et timeline', () => {
  it('l’âge d’un enfant part du semis', () => {
    const child = { ...sowing, id: newId(), count: 1, parentId: sowing.id, startedAt: '2026-04-10T10:00:00.000Z' };
    expect(plantAgeDays(child, [sowing, child], new Date('2026-04-17T10:00:00Z'))).toBe(47);
    expect(plantAgeDays({ ...sowing, startedAt: undefined, status: 'planned' }, [], new Date())).toBeNull();
  });
  it('la timeline d’un enfant commence par celle du semis, triée par date', () => {
    const child = { ...sowing, id: newId(), count: 1, parentId: sowing.id };
    const ev = (plantId: string, at: string) => ({ id: newId(), plantId, at, kind: 'note', data: {} });
    const tl = timelineOf(child, [sowing, child], [ev(child.id, '2026-05-01T00:00:00.000Z'), ev(sowing.id, '2026-03-01T00:00:00.000Z')], []);
    expect(tl.map((x) => x.item.at)).toEqual(['2026-03-01T00:00:00.000Z', '2026-05-01T00:00:00.000Z']);
  });
});
```

- [x] **Étape 2 : lancer** — ÉCHEC.
- [x] **Étape 3 : implémenter** `logic.ts` :

```ts
import type { Candidate, GardenEvent, Phase, Photo, Plant } from './schema';

export type SlotState = 'free' | 'considering' | 'planned' | 'planted';

/** Spec des setups § 4 : planté si une phase active y pointe, prévu si un plant `planned` y pointe, en réflexion s'il a des candidats. */
export function slotState(slotId: string, phases: Phase[], plants: Plant[], candidates: Candidate[]): SlotState {
  const byId = new Map(plants.map((p) => [p.id, p]));
  const open = phases.filter((ph) => ph.slotId === slotId && !ph.endedAt);
  if (open.some((ph) => byId.get(ph.plantId)?.status === 'active' && ph.startedAt)) return 'planted';
  if (open.some((ph) => byId.get(ph.plantId)?.status === 'planned')) return 'planned';
  if (candidates.some((c) => c.slotId === slotId)) return 'considering';
  return 'free';
}

const DAY = 86_400_000;
export function plantAgeDays(plant: Plant, all: Plant[], now: Date): number | null {
  const parent = plant.parentId ? all.find((p) => p.id === plant.parentId) : undefined;
  const start = parent?.startedAt ?? plant.startedAt;
  return start ? Math.floor((now.getTime() - Date.parse(start)) / DAY) : null;
}

export function splitSowing(sowing: Plant, keep: number, now: Date, newId: () => string) {
  if (!Number.isInteger(keep) || keep < 1 || keep > sowing.count) throw new Error(`repiquage : entre 1 et ${sowing.count} plants`);
  const iso = now.toISOString();
  const children: Plant[] = Array.from({ length: keep }, () => ({
    id: newId(), crop: sowing.crop,
    ...(sowing.varietyId ? { varietyId: sowing.varietyId } : {}),
    ...(sowing.customVariety ? { customVariety: sowing.customVariety } : {}),
    count: 1, parentId: sowing.id, origin: sowing.origin, status: 'active' as const,
    ...(sowing.startedAt ? { startedAt: sowing.startedAt } : {}),
  }));
  const closedSowing: Plant = { ...sowing, status: 'ended', endedAt: iso, endReason: 'split' };
  const event = { plantId: sowing.id, at: iso, kind: 'split', data: { kept: keep, discarded: sowing.count - keep, children: children.map((c) => c.id) } };
  return { children, closedSowing, event };
}

export function timelineOf(plant: Plant, all: Plant[], events: GardenEvent[], photos: Photo[]) {
  const ids = new Set([plant.id, ...(plant.parentId ? [plant.parentId] : [])]);
  const items = [
    ...events.filter((e) => ids.has(e.plantId)).map((item) => ({ type: 'event' as const, item })),
    ...photos.filter((p) => ids.has(p.plantId)).map((item) => ({ type: 'photo' as const, item })),
  ];
  return items.sort((a, b) => a.item.at.localeCompare(b.item.at));
}
```

(Le paramètre `all` de `timelineOf` est gardé pour un futur parent de parent ; s'il gêne le lint
« unused », le préfixer `_all`.) Vérifier le test d'âge : semis le 1ᵉʳ mars, 17 avril ⇒ 47 jours ✓.

- [x] **Étape 4 : lancer** — VERT ; exporter.
- [x] **Étape 5 : commit** — « Jardin : état dérivé d'un emplacement, âge depuis le semis, repiquage d'un semis en plants, timeline héritée ».

---

### Tâche 3 : dépôts et Dexie v3

**Fichiers :**
- Créer : `packages/domain/src/repo/gardenRepo.ts` (interfaces)
- Modifier : `apps/web/src/app/db.ts`
- Créer : `apps/web/src/app/repos/DexieGardenRepo.ts`, `DexieGardenRepo.test.ts`
- Modifier : `apps/web/src/app/repos/index.ts`

**Interfaces — produit :**

```ts
export interface SeedRepo { list(): Promise<Seed[]>; set(varietyId: string, crop: string, status: Seed['status'] | null): Promise<void> }
export interface PlantRepo {
  listPlants(): Promise<Plant[]>; getPlant(id: string): Promise<Plant | undefined>;
  sow(input: { crop: string; varietyId?: string; customVariety?: string; count: number; at: string }): Promise<Plant>;
  split(sowingId: string, keep: number, slotIds?: (string | undefined)[]): Promise<Plant[]>;
  addEvent(e: Omit<GardenEvent, 'id'>): Promise<void>; listEvents(plantId: string): Promise<GardenEvent[]>;
  move(plantId: string, to: { setupId?: string; slotId?: string }, at: string): Promise<void>;
  end(plantId: string, reason: Plant['endReason'], at: string): Promise<void>;
  phases(plantId?: string): Promise<Phase[]>;
}
export interface SlotRepo {
  listSlots(setupId: string): Promise<Slot[]>; ensureSlots(setupId: string, count: number): Promise<Slot[]>;
  candidates(slotId: string): Promise<Candidate[]>; addCandidate(slotId: string, varietyId: string): Promise<void>; removeCandidate(id: string): Promise<void>;
  plan(slotId: string, varietyId: string): Promise<Plant>; plant(slotId: string, plantId: string, at: string): Promise<void>;
}
```

`db.ts` : `this.version(3).stores({ setups: 'id, createdAt, updatedAt', profile: 'id', seeds: 'varietyId, status', plants: 'id, status, parentId', phases: 'id, plantId, slotId', events: 'id, plantId, at', photos: 'id, plantId, at', photoBlobs: 'id', slots: 'id, setupId', candidates: 'id, slotId' })`.

`sow` : plant `active`, `origin: 'seed'`, phase `germination` (position 0, `startedAt`), événement
`sowing` ; si la variété est en `interested`, passer à `owned`. `split` : `splitSowing` + écriture
atomique (`db.transaction('rw', …)`) ; pour chaque enfant, une phase `seedling` (et `slotId` si
fourni) + événement `transplant` si emplacement. `move` : clôt la phase ouverte, en ouvre une
(`kind` gardé), événement `move`. `end` : `status: ended`, phase close. Chaque écriture passe par
le schéma Zod (`safeParse`, erreur lisible comme `DexieSetupRepo`).
Suppression d'un setup (dépôt existant) : refusée si une phase ouverte y pointe — ajouter ce contrôle
à `DexieSetupRepo.remove` avec le message « des plants y vivent : archive-le plutôt ».

- [x] **Étape 1 : tests** (fake-indexeddb) : `sow` puis `split(…, 2)` ⇒ 2 plants actifs, semis clos,
  3 phases ; `set('x', 'chili', 'interested')` puis `sow` de `x` ⇒ `owned` ; `move` ⇒ ancienne phase
  close + événement ; suppression d'un setup avec un plant actif ⇒ rejet ; migration v2 → v3 : une base
  v2 avec un setup et un profil rouverte en v3 garde les deux.
- [x] **Étapes 2-4** : ÉCHEC, implémenter, VERT.
- [x] **Étape 5 : gate + commit** — « Jardin : dépôts Dexie v3 (graines, semis et repiquage atomique, phases, moments, déplacements, emplacements et candidats), migration testée ».

---

### Tâche 4 : photos

**Fichiers :**
- Créer : `apps/web/src/app/photos/resize.ts`, `resize.test.ts`, `apps/web/src/app/repos/DexiePhotoRepo.ts`, `DexiePhotoRepo.test.ts`

**Interfaces — produit :**
`resizeImage(file: Blob, maxPx: number, quality?: number): Promise<Blob>` (WebP ; `createImageBitmap`
puis `OffscreenCanvas` si disponible, sinon `<canvas>` ; repli JPEG si WebP n'est pas encodable) ;
`PhotoRepo { add(plantId: string, file: Blob, at?: string): Promise<Photo>; list(plantId: string): Promise<Photo[]>; thumbUrl(id: string): Promise<string>; fullUrl(id: string): Promise<string>; remove(id: string): Promise<void> }`.
`add` : `resizeImage(file, 1600, 0.82)` et `resizeImage(file, 300, 0.7)`, écrit `photos` + `photoBlobs`
dans une transaction ; **n'enregistre jamais le fichier d'origine**. Erreurs : image illisible ⇒
`Error('photo.unreadable')` ; quota (`QuotaExceededError`) ⇒ `Error('photo.storageFull')` — clés i18n
affichées par l'écran.

- [x] **Étape 1 : tests** — `resize.test.ts` avec `createImageBitmap` et le canvas simulés (`vi.stubGlobal`) :
  une image 4 000 × 3 000 ⇒ appel du canvas en 1 600 × 1 200 ; une image plus petite que `maxPx` n'est
  pas agrandie. `DexiePhotoRepo.test.ts` : `add` écrit une ligne `photos` et une `photoBlobs` dont la
  taille est celle du blob réduit ; un `put` qui lève `QuotaExceededError` ⇒ rejet `photo.storageFull`,
  aucune ligne orpheline.
- [x] **Étapes 2-4** : ÉCHEC, implémenter, VERT.
- [x] **Étape 5 : commit** — « Photos : réduction WebP 1 600 px et vignette 300 px, jamais l'original, erreurs de stockage lisibles ».

---

### Tâche 5 : Mes graines et les boutons ❤️ / 📦

**Fichiers :** `apps/web/src/app/screens/SeedsScreen.tsx` (+ test), `apps/web/src/app/islands/SeedButtons.tsx` (+ test), route `/app/graines`, clés i18n `seeds.*`, `VarietyCard.astro` et fiche `[id].astro` (emplacement `<span data-slot="seeds">` rempli par l'îlot).

**Comportement** (spec § 2.7) : deux listes ❤️ Envies · 📦 J'ai les graines (cartes compactes) ; un
geste ❤️ → 📦 ; sur carte et fiche, deux boutons bascule (❤️, 📦) — 📦 implique d'avoir quitté ❤️.
Test : basculer ❤️ puis 📦 ⇒ `seeds` contient `owned` ; la liste 📦 l'affiche.
Commit : « Mes graines : envies et graines possédées, boutons sur les cartes et les fiches ».

- [x] **Livré le 2026-10-04** — listes ❤️ / 📦, passage direct d'une envie aux graines possédées,
  actions persistées sur les cartes et les fiches, route `/app/graines` et tests d'interaction.

---

### Tâche 6 : « J'ai semé » et le repiquage

**Fichiers :** `apps/web/src/app/screens/SowScreen.tsx` (+ test), `apps/web/src/app/screens/SplitSheet.tsx` (+ test), routes `/app/semer`, clés i18n `sow.*`.

**Comportement** (spec §§ 2.2-2.3) : onglets 📦 · ❤️ · 🔎 (recherche du catalogue, `searchVarieties`),
champ « autre variété » (nom libre) ; compteur − 6 + ; date « aujourd'hui » modifiable ; **Enregistrer**
⇒ `PlantRepo.sow` ⇒ page du semis. Repiquage depuis la page d'un semis : compteur borné au nombre semé,
pour chaque plant gardé un choix d'emplacement ou « plus tard », ⇒ `PlantRepo.split`.
Tests : semis en deux gestes (variété, Enregistrer) ; repiquage de 2 sur 6 crée 2 plants ; le
compteur ne dépasse pas 6.
Commit : « J'ai semé en deux gestes, repiquage d'un semis en plants individuels ».

- [x] **Livré le 2026-10-04** — choix 📦 / ❤️ / catalogue ou nom libre, compteur et date de semis,
  page du semis, puis séparation en plants individuels avec emplacement immédiat ou « plus tard ».

---

### Tâche 7 : le mur « Mes plantes » et l'accueil

**Fichiers :** `apps/web/src/app/screens/PlantsWall.tsx` (+ test), `apps/web/src/app/screens/HomeScreen.tsx` (+ test), `router.tsx` (route `/app` → `HomeScreen` ; l'ancienne liste des lieux passe sous `/app/lieux`), clés i18n `wall.*`.

**Comportement** (spec § 2.1) : `HomeScreen` rend « Chez moi » s'il n'y a **aucun** plant non terminé,
sinon `PlantsWall` : vignettes (dernière photo ou illustration d'espèce, nom, « N jours »),
**📷 Photo** et **🌱 J'ai semé** ; ligne de rappel : fonction pure à ajouter à
`packages/domain/src/garden/logic.ts` (+ test) `reminderLine(seeds, plants, calendars, today)` qui
renvoie **au plus une** clé i18n et ses paramètres — priorité : rentrée d'hivernage due dans les 15
jours › sortie due › semis dû pour une variété 📦 — ou `null`. Navigation (spec § 2.1) : Mes plantes ·
Chez moi · Catalogue · Mes graines · Lieux · Réglages.
Tests : aucun plant ⇒ « Chez moi » ; après un semis ⇒ le mur ; `reminderLine` renvoie `null` quand rien
n'est dû et la plus urgente sinon.
Capture Playwright du mur. Commit : « Accueil selon l'étape : « Chez moi » puis le mur « Mes plantes », une ligne de rappel ».

- [x] **Livré le 2026-10-04** — accueil « Chez moi » avant le premier plant, mur ensuite, âge et
  dernière vignette, navigation complète, capture mobile et rappel unique priorisé par le domaine.

---

### Tâche 8 : la page d'un plant et la photo sans question

**Fichiers :** `apps/web/src/app/screens/PlantScreen.tsx` (+ test), `apps/web/src/app/screens/PhotoCapture.tsx` (+ test), routes `/app/plantes/$id`, `/app/photo`, clés i18n `plant.*`.

**Comportement** (spec §§ 2.4-2.5) : timeline (`timelineOf`) en grandes vignettes datées avec l'âge ;
**moments en un geste** (🌸 `flower` · 🫑 `fruitSet` · 🔴 `ripe` · 🧺 `harvest` avec compteur · ✂️ `prune` ·
🪴 `repot`) : un toucher = un événement, **aucune** boîte de dialogue (sauf le compteur de récolte,
qui est sur le bouton) ; « Déplacer » (liste des lieux et emplacements) ; « Terminer » (raison) ; ligne
du moteur pour le lieu actuel (`judgeSetup` ou `judgeOutdoor`). `PhotoCapture` : choix du plant (un seul
actif ⇒ direct ; sinon les derniers photographiés d'abord) puis
`<input type="file" accept="image/*" capture="environment">` ⇒ `PhotoRepo.add` ⇒ retour au plant.
**Aucune question après la photo.** Erreurs `photo.*` affichées en une ligne.
Tests : un toucher sur 🌸 crée un événement `flower` sans dialogue ; une photo enregistrée n'affiche
aucun formulaire ; `photo.storageFull` s'affiche.
Captures Playwright de la page d'un plant. Commit : « Page d'un plant : timeline en photos, moments en un geste, déplacer, terminer ; photo sans question ».

- [x] **Livré le 2026-10-05** — page mobile du plant avec âge, verdict du lieu, timeline héritée du
  semis, photos, six moments directs, déplacement et fin repliés ; capture photo sans question et
  erreurs de stockage traduites.

---

### Tâche 9 : lieux et emplacements

**Fichiers :** `apps/web/src/app/screens/SetupScreen.tsx` (+ test), `apps/web/src/app/screens/SlotSheet.tsx` (+ test), routes `/app/lieux/$id`, clés i18n `slots.*`.

**Comportement** (spec § 2.6) : un lieu affiche ses emplacements (`ensureSlots(setupId,
container.count ?? 1)`) et leur état (`slotState`) ; emplacement libre ⇒ onglets 📦 · ❤️ · 🔎 classés
par `judgeSetup` (surcharge de volume de l'emplacement appliquée au setup avant le jugement) ;
**Ajouter aux candidats**, **Comparer** (panier du catalogue), **Prévu** (`SlotRepo.plan`), **Planté**
(`SlotRepo.plant`) ou **Y repiquer** un plant d'un semis.
Tests : un lieu de 4 pots montre 4 emplacements libres ; ajouter un candidat ⇒ « en réflexion » ; Prévu
⇒ « prévu » ; Planté ⇒ « planté » et le plant apparaît sur le mur.
Capture Playwright. Commit : « Lieux : emplacements et leur état, candidats classés par le moteur, prévu puis planté ».

- [x] **Livré le 2026-10-06** — quatre états dérivés, trois listes de choix classées par
  `judgeSetup`, candidats, comparaison, planification, plantation, repiquage d'un plant sans place,
  capture mobile et contrôle axe.

---

### Tâche 10 : documents

- [x] `SPEC.md` features 3, 5, 8 → **socle** ; `TODO.md` P4 étape 3 cochée ; la spec du parcours § 3
  alignée sur le code s'il a bougé (noms de tables, clés). Commit : « Parcours du jardinier livré : SPEC.md, TODO, spec alignée ».
