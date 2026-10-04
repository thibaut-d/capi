import type { Candidate, GardenEvent, Phase, Photo, Plant, Seed, Slot } from '../garden/schema';

export interface SeedRepo {
  list(): Promise<Seed[]>;
  set(varietyId: string, crop: string, status: Seed['status'] | null): Promise<void>;
}

export interface PlantRepo {
  listPlants(): Promise<Plant[]>;
  getPlant(id: string): Promise<Plant | undefined>;
  sow(input: { crop: string; varietyId?: string; customVariety?: string; count: number; at: string }): Promise<Plant>;
  split(sowingId: string, keep: number, slotIds?: (string | undefined)[]): Promise<Plant[]>;
  addEvent(event: Omit<GardenEvent, 'id'>): Promise<void>;
  listEvents(plantId: string): Promise<GardenEvent[]>;
  move(plantId: string, to: { setupId?: string; slotId?: string }, at: string): Promise<void>;
  end(plantId: string, reason: Plant['endReason'], at: string): Promise<void>;
  phases(plantId?: string): Promise<Phase[]>;
}

export interface SlotRepo {
  listSlots(setupId: string): Promise<Slot[]>;
  ensureSlots(setupId: string, count: number): Promise<Slot[]>;
  candidates(slotId: string): Promise<Candidate[]>;
  addCandidate(slotId: string, varietyId: string): Promise<void>;
  removeCandidate(id: string): Promise<void>;
  plan(slotId: string, varietyId: string): Promise<Plant>;
  plant(slotId: string, plantId: string, at: string): Promise<void>;
}

export interface PhotoRepo {
  add(plantId: string, file: Blob, at?: string): Promise<Photo>;
  list(plantId: string): Promise<Photo[]>;
  thumbUrl(id: string): Promise<string>;
  fullUrl(id: string): Promise<string>;
  remove(id: string): Promise<void>;
}
