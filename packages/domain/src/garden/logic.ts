import type { Calendar, Fortnight } from '../recommend/calendar';
import type { Candidate, GardenEvent, Phase, Photo, Plant, Seed } from './schema';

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

export type GardenCalendar = { varietyId: string; calendar: Calendar };
export type Reminder = {
  key: 'wall.reminderBringIn' | 'wall.reminderPlantOut' | 'wall.reminderSow';
  params: { varietyId: string };
};

const fortnightDate = (fortnight: Fortnight, year: number) => new Date(Date.UTC(year, fortnight.month - 1, fortnight.half === 1 ? 1 : 16));
const dueSoon = (fortnight: Fortnight, today: Date) => {
  const start = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
  const year = today.getUTCFullYear();
  const current = fortnightDate(fortnight, year).getTime();
  const target = current < start ? fortnightDate(fortnight, year + 1).getTime() : current;
  const days = Math.floor((target - start) / DAY_MS);
  return days >= 0 && days <= 15;
};

/** Une seule ligne sur l'accueil : protéger un plant passe avant le sortir, puis vient le prochain semis. */
export function reminderLine(seeds: Seed[], plants: Plant[], calendars: GardenCalendar[], today: Date): Reminder | null {
  const byVariety = new Map(calendars.map((entry) => [entry.varietyId, entry.calendar]));
  const active = plants.filter((plant) => plant.status !== 'ended' && plant.varietyId);
  const bringIn = active.find((plant) => {
    const fortnight = byVariety.get(plant.varietyId!)?.bringIn;
    return fortnight ? dueSoon(fortnight, today) : false;
  });
  if (bringIn?.varietyId) return { key: 'wall.reminderBringIn', params: { varietyId: bringIn.varietyId } };
  const plantOut = active.find((plant) => {
    const fortnight = byVariety.get(plant.varietyId!)?.plantOut;
    return fortnight ? dueSoon(fortnight, today) : false;
  });
  if (plantOut?.varietyId) return { key: 'wall.reminderPlantOut', params: { varietyId: plantOut.varietyId } };
  const growing = new Set(active.map((plant) => plant.varietyId));
  const sow = seeds.find((seed) => seed.status === 'owned' && !growing.has(seed.varietyId) && (() => {
    const fortnight = byVariety.get(seed.varietyId)?.sow;
    return fortnight ? dueSoon(fortnight, today) : false;
  })());
  return sow ? { key: 'wall.reminderSow', params: { varietyId: sow.varietyId } } : null;
}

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
