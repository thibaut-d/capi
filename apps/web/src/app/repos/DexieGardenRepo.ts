import {
  candidateSchema,
  eventSchema,
  phaseSchema,
  plantSchema,
  seedSchema,
  slotSchema,
  splitSowing,
  type Candidate,
  type GardenEvent,
  type Phase,
  type Plant,
  type PlantRepo,
  type Seed,
  type SeedRepo,
  type Slot,
  type SlotRepo,
} from '@capi/domain';
import type { z } from 'zod';
import type { CapiDb } from '../db';

const parsed = <T>(schema: z.ZodType<T>, value: unknown): T => {
  const result = schema.safeParse(value);
  if (!result.success) {
    throw new Error(result.error.issues.map((issue) => `${issue.path.join('.')} ${issue.message}`).join(' ; '));
  }
  return result.data;
};

const id = () => crypto.randomUUID();

export class DexieGardenRepo implements SeedRepo, PlantRepo, SlotRepo {
  constructor(private readonly db: CapiDb) {}

  list(): Promise<Seed[]> {
    return this.db.seeds.toArray();
  }

  async set(varietyId: string, crop: string, status: Seed['status'] | null): Promise<void> {
    if (status === null) {
      await this.db.seeds.delete(varietyId);
      return;
    }
    await this.db.seeds.put(parsed(seedSchema, { varietyId, crop, status, updatedAt: new Date().toISOString() }));
  }

  listPlants(): Promise<Plant[]> {
    return this.db.plants.toArray();
  }

  getPlant(plantId: string): Promise<Plant | undefined> {
    return this.db.plants.get(plantId);
  }

  async sow(input: { crop: string; varietyId?: string; customVariety?: string; count: number; at: string }): Promise<Plant> {
    const plant = parsed(plantSchema, {
      id: id(),
      crop: input.crop,
      ...(input.varietyId ? { varietyId: input.varietyId } : {}),
      ...(input.customVariety ? { customVariety: input.customVariety } : {}),
      count: input.count,
      origin: 'seed',
      status: 'active',
      startedAt: input.at,
    });
    const phase = parsed(phaseSchema, { id: id(), plantId: plant.id, position: 0, kind: 'germination', startedAt: input.at });
    const event = parsed(eventSchema, { id: id(), plantId: plant.id, at: input.at, kind: 'sowing', data: { count: input.count } });

    await this.db.transaction('rw', this.db.plants, this.db.phases, this.db.events, this.db.seeds, async () => {
      await this.db.plants.add(plant);
      await this.db.phases.add(phase);
      await this.db.events.add(event);
      if (input.varietyId) {
        const seed = await this.db.seeds.get(input.varietyId);
        if (seed?.status === 'interested') {
          await this.db.seeds.put(parsed(seedSchema, { ...seed, status: 'owned', updatedAt: input.at }));
        }
      }
    });
    return plant;
  }

  async split(sowingId: string, keep: number, slotIds: (string | undefined)[] = []): Promise<Plant[]> {
    const sowing = await this.db.plants.get(sowingId);
    if (!sowing) throw new Error('semis introuvable');
    const now = new Date();
    const result = splitSowing(sowing, keep, now, id);

    await this.db.transaction('rw', this.db.plants, this.db.phases, this.db.events, this.db.slots, async () => {
      await this.db.plants.put(result.closedSowing);
      const open = await this.db.phases.where('plantId').equals(sowingId).filter((phase) => !phase.endedAt).toArray();
      await Promise.all(open.map((phase) => this.db.phases.put({ ...phase, endedAt: result.closedSowing.endedAt })));
      await this.db.events.add(parsed(eventSchema, { id: id(), ...result.event }));

      for (const [index, child] of result.children.entries()) {
        const slotId = slotIds[index];
        const slot = slotId ? await this.db.slots.get(slotId) : undefined;
        await this.db.plants.add(parsed(plantSchema, child));
        await this.db.phases.add(parsed(phaseSchema, {
          id: id(),
          plantId: child.id,
          position: 0,
          kind: 'seedling',
          startedAt: result.closedSowing.endedAt,
          ...(slotId ? { slotId } : {}),
          ...(slot ? { setupId: slot.setupId } : {}),
        }));
        if (slotId) {
          await this.db.events.add(parsed(eventSchema, {
            id: id(), plantId: child.id, at: result.closedSowing.endedAt, kind: 'transplant', data: { slotId },
          }));
        }
      }
    });
    return result.children;
  }

  async addEvent(event: Omit<GardenEvent, 'id'>): Promise<void> {
    await this.db.events.add(parsed(eventSchema, { id: id(), ...event }));
  }

  listEvents(plantId: string): Promise<GardenEvent[]> {
    return this.db.events.where('plantId').equals(plantId).sortBy('at');
  }

  async move(plantId: string, to: { setupId?: string; slotId?: string }, at: string): Promise<void> {
    const plant = await this.db.plants.get(plantId);
    if (!plant) throw new Error('plant introuvable');
    const slot = to.slotId ? await this.db.slots.get(to.slotId) : undefined;
    const destination = { ...(slot ? { setupId: slot.setupId } : {}), ...to };
    await this.db.transaction('rw', this.db.phases, this.db.events, async () => {
      const phases = await this.db.phases.where('plantId').equals(plantId).sortBy('position');
      const current = [...phases].reverse().find((phase) => !phase.endedAt);
      if (current) await this.db.phases.put(parsed(phaseSchema, { ...current, endedAt: at }));
      await this.db.phases.add(parsed(phaseSchema, {
        id: id(), plantId, position: (phases.at(-1)?.position ?? -1) + 1,
        kind: current?.kind ?? 'custom', startedAt: at, ...destination,
      }));
      await this.db.events.add(parsed(eventSchema, {
        id: id(), plantId, at, kind: 'move',
        data: { from: current ? { setupId: current.setupId, slotId: current.slotId } : {}, to: destination },
      }));
    });
  }

  async end(plantId: string, reason: Plant['endReason'], at: string): Promise<void> {
    const plant = await this.db.plants.get(plantId);
    if (!plant) throw new Error('plant introuvable');
    const ended = parsed(plantSchema, { ...plant, status: 'ended', endedAt: at, ...(reason ? { endReason: reason } : {}) });
    await this.db.transaction('rw', this.db.plants, this.db.phases, async () => {
      await this.db.plants.put(ended);
      const open = await this.db.phases.where('plantId').equals(plantId).filter((phase) => !phase.endedAt).toArray();
      await Promise.all(open.map((phase) => this.db.phases.put(parsed(phaseSchema, { ...phase, endedAt: at }))));
    });
  }

  phases(plantId?: string): Promise<Phase[]> {
    return plantId ? this.db.phases.where('plantId').equals(plantId).sortBy('position') : this.db.phases.toArray();
  }

  listSlots(setupId: string): Promise<Slot[]> {
    return this.db.slots.where('setupId').equals(setupId).sortBy('position');
  }

  async ensureSlots(setupId: string, count: number): Promise<Slot[]> {
    if (!Number.isInteger(count) || count < 0) throw new Error('nombre d’emplacements invalide');
    const existing = await this.listSlots(setupId);
    const missing = Array.from({ length: Math.max(0, count - existing.length) }, (_, offset) => parsed(slotSchema, {
      id: id(), setupId, label: String(existing.length + offset + 1), position: existing.length + offset,
    }));
    if (missing.length > 0) await this.db.slots.bulkAdd(missing);
    return [...existing, ...missing];
  }

  candidates(slotId: string): Promise<Candidate[]> {
    return this.db.candidates.where('slotId').equals(slotId).toArray();
  }

  async addCandidate(slotId: string, varietyId: string): Promise<void> {
    await this.db.candidates.add(parsed(candidateSchema, { id: id(), slotId, varietyId, addedAt: new Date().toISOString() }));
  }

  async removeCandidate(candidateId: string): Promise<void> {
    await this.db.candidates.delete(candidateId);
  }

  async plan(slotId: string, varietyId: string): Promise<Plant> {
    const slot = await this.db.slots.get(slotId);
    if (!slot) throw new Error('emplacement introuvable');
    const plant = parsed(plantSchema, { id: id(), crop: 'chili', varietyId, origin: 'seed', status: 'planned' });
    const phase = parsed(phaseSchema, { id: id(), plantId: plant.id, position: 0, kind: 'germination', setupId: slot.setupId, slotId });
    await this.db.transaction('rw', this.db.plants, this.db.phases, async () => {
      await this.db.plants.add(plant);
      await this.db.phases.add(phase);
    });
    return plant;
  }

  async plant(slotId: string, plantId: string, at: string): Promise<void> {
    const [slot, plant] = await Promise.all([this.db.slots.get(slotId), this.db.plants.get(plantId)]);
    if (!slot) throw new Error('emplacement introuvable');
    if (!plant) throw new Error('plant introuvable');
    const active = parsed(plantSchema, { ...plant, status: 'active', startedAt: plant.startedAt ?? at });
    await this.db.transaction('rw', this.db.plants, this.db.phases, this.db.events, async () => {
      await this.db.plants.put(active);
      const phases = await this.db.phases.where('plantId').equals(plantId).sortBy('position');
      const current = [...phases].reverse().find((phase) => !phase.endedAt);
      if (current) {
        await this.db.phases.put(parsed(phaseSchema, { ...current, setupId: slot.setupId, slotId, startedAt: at }));
      } else {
        await this.db.phases.add(parsed(phaseSchema, { id: id(), plantId, position: phases.length, kind: 'vegetative', setupId: slot.setupId, slotId, startedAt: at }));
      }
      await this.db.events.add(parsed(eventSchema, { id: id(), plantId, at, kind: 'transplant', data: { slotId } }));
    });
  }
}
