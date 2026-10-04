import type { Candidate, GardenEvent, Phase, Photo, Plant } from './schema';

export type SlotState = 'free' | 'considering' | 'planned' | 'planted';

/** L'état est dérivé des occupants ouverts, puis des candidats : il n'est jamais stocké. */
export function slotState(
  slotId: string,
  phases: Phase[],
  plants: Plant[],
  candidates: Candidate[],
): SlotState {
  const plantsById = new Map(plants.map((plant) => [plant.id, plant]));
  const openPhases = phases.filter((phase) => phase.slotId === slotId && !phase.endedAt);

  if (openPhases.some((phase) => plantsById.get(phase.plantId)?.status === 'active' && phase.startedAt)) return 'planted';
  if (openPhases.some((phase) => plantsById.get(phase.plantId)?.status === 'planned')) return 'planned';
  if (candidates.some((candidate) => candidate.slotId === slotId)) return 'considering';
  return 'free';
}

const DAY_MS = 86_400_000;

export function plantAgeDays(plant: Plant, all: Plant[], now: Date): number | null {
  const parent = plant.parentId ? all.find((candidate) => candidate.id === plant.parentId) : undefined;
  const startedAt = parent?.startedAt ?? plant.startedAt;
  return startedAt ? Math.floor((now.getTime() - Date.parse(startedAt)) / DAY_MS) : null;
}

export function splitSowing(
  sowing: Plant,
  keep: number,
  now: Date,
  newId: () => string,
): { children: Plant[]; closedSowing: Plant; event: Omit<GardenEvent, 'id'> } {
  if (!Number.isInteger(keep) || keep < 1 || keep > sowing.count) {
    throw new Error(`repiquage : entre 1 et ${sowing.count} plants`);
  }

  const at = now.toISOString();
  const children: Plant[] = Array.from({ length: keep }, () => ({
    id: newId(),
    crop: sowing.crop,
    ...(sowing.varietyId ? { varietyId: sowing.varietyId } : {}),
    ...(sowing.customVariety ? { customVariety: sowing.customVariety } : {}),
    count: 1,
    parentId: sowing.id,
    origin: sowing.origin,
    status: 'active',
    ...(sowing.startedAt ? { startedAt: sowing.startedAt } : {}),
  }));
  const closedSowing: Plant = { ...sowing, status: 'ended', endedAt: at, endReason: 'split' };
  const event: Omit<GardenEvent, 'id'> = {
    plantId: sowing.id,
    at,
    kind: 'split',
    data: {
      kept: keep,
      discarded: sowing.count - keep,
      children: children.map((child) => child.id),
    },
  };
  return { children, closedSowing, event };
}

export function timelineOf(
  plant: Plant,
  _all: Plant[],
  events: GardenEvent[],
  photos: Photo[],
): ({ type: 'event'; item: GardenEvent } | { type: 'photo'; item: Photo })[] {
  const plantIds = new Set([plant.id, ...(plant.parentId ? [plant.parentId] : [])]);
  return [
    ...events.filter((event) => plantIds.has(event.plantId)).map((item) => ({ type: 'event' as const, item })),
    ...photos.filter((photo) => plantIds.has(photo.plantId)).map((item) => ({ type: 'photo' as const, item })),
  ].sort((left, right) => left.item.at.localeCompare(right.item.at));
}
