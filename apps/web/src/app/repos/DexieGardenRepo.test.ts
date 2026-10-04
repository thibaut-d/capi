import 'fake-indexeddb/auto';
import Dexie from 'dexie';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { CapiDb } from '../db';
import { DexieGardenRepo } from './DexieGardenRepo';
import { DexieSetupRepo } from './DexieSetupRepo';

const AT = '2026-03-01T10:00:00.000Z';
const LATER = '2026-04-10T10:00:00.000Z';

describe('DexieGardenRepo', () => {
  let db: CapiDb;
  let repo: DexieGardenRepo;

  beforeEach(() => {
    db = new CapiDb(`garden-${crypto.randomUUID()}`);
    repo = new DexieGardenRepo(db);
  });

  afterEach(async () => {
    await db.delete();
  });

  it('sème puis sépare atomiquement un lot en deux plants', async () => {
    const sowing = await repo.sow({ crop: 'chili', varietyId: 'aji-charapita', count: 6, at: AT });
    const children = await repo.split(sowing.id, 2);

    expect(children).toHaveLength(2);
    expect(children.every((plant) => plant.status === 'active' && plant.parentId === sowing.id)).toBe(true);
    expect(await repo.getPlant(sowing.id)).toMatchObject({ status: 'ended', endReason: 'split' });
    expect(await db.phases.count()).toBe(3);
  });

  it("fait passer une envie en graines possédées lors du semis", async () => {
    await repo.set('rawit', 'chili', 'interested');
    await repo.sow({ crop: 'chili', varietyId: 'rawit', count: 3, at: AT });
    expect(await db.seeds.get('rawit')).toMatchObject({ status: 'owned' });
  });

  it('déplace un plant en fermant sa phase et en créant un moment', async () => {
    const plant = await repo.sow({ crop: 'chili', varietyId: 'rawit', count: 1, at: AT });
    await repo.move(plant.id, {}, LATER);

    const phases = await repo.phases(plant.id);
    expect(phases).toHaveLength(2);
    expect(phases[0]?.endedAt).toBe(LATER);
    expect(phases[1]).toMatchObject({ kind: 'germination', startedAt: LATER });
    expect(await repo.listEvents(plant.id)).toContainEqual(expect.objectContaining({ kind: 'move', at: LATER }));
  });

  it('refuse de supprimer un lieu où vit un plant', async () => {
    const setupId = crypto.randomUUID();
    const now = new Date().toISOString();
    await db.setups.put({
      id: setupId,
      name: 'Balcon',
      blocks: { schemaVersion: 1, environment: { kind: 'balcony' } },
      archived: false,
      createdAt: now,
      updatedAt: now,
    });
    const plant = await repo.sow({ crop: 'chili', varietyId: 'rawit', count: 1, at: AT });
    await repo.move(plant.id, { setupId }, LATER);

    await expect(new DexieSetupRepo(db).remove(setupId)).rejects.toThrow('des plants y vivent');
    expect(await db.setups.get(setupId)).toBeDefined();
  });

  it('gère les emplacements, candidats, planification, plantation et fin de culture', async () => {
    const setupId = crypto.randomUUID();
    const slots = await repo.ensureSlots(setupId, 2);
    expect(await repo.listSlots(setupId)).toHaveLength(2);

    await repo.addCandidate(slots[0]!.id, 'rawit');
    const [candidate] = await repo.candidates(slots[0]!.id);
    expect(candidate?.varietyId).toBe('rawit');
    await repo.removeCandidate(candidate!.id);
    expect(await repo.candidates(slots[0]!.id)).toEqual([]);

    const planned = await repo.plan(slots[0]!.id, 'rawit');
    expect(planned.status).toBe('planned');
    await repo.plant(slots[0]!.id, planned.id, AT);
    expect(await repo.getPlant(planned.id)).toMatchObject({ status: 'active', startedAt: AT });
    expect((await repo.phases(planned.id))[0]).toMatchObject({ setupId, slotId: slots[0]!.id, startedAt: AT });

    await repo.end(planned.id, 'season', LATER);
    expect(await repo.getPlant(planned.id)).toMatchObject({ status: 'ended', endReason: 'season', endedAt: LATER });
    expect((await repo.phases(planned.id))[0]?.endedAt).toBe(LATER);
  });

  it('valide les écritures et permet de retirer une variété de Mes graines', async () => {
    await repo.set('rawit', 'chili', 'owned');
    expect(await repo.list()).toHaveLength(1);
    await repo.set('rawit', 'chili', null);
    expect(await repo.list()).toEqual([]);

    const plant = await repo.sow({ crop: 'chili', customVariety: 'Piment maison', count: 1, at: AT });
    await expect(repo.addEvent({ plantId: plant.id, at: 'pas-une-date', kind: 'note', data: {} })).rejects.toThrow();
    expect(await repo.listEvents(plant.id)).toHaveLength(1);
  });
});

describe('migration Dexie v2 vers v3', () => {
  it('conserve le setup et le profil existants', async () => {
    const name = `garden-migration-${crypto.randomUUID()}`;
    const legacy = new Dexie(name);
    legacy.version(1).stores({ setups: 'id, createdAt, updatedAt' });
    legacy.version(2).stores({ setups: 'id, createdAt, updatedAt', profile: 'id' });
    const now = new Date().toISOString();
    await legacy.table('setups').put({
      id: crypto.randomUUID(),
      name: 'Étagère',
      blocks: { schemaVersion: 1, environment: { kind: 'shelf', heightCm: 60 } },
      archived: false,
      createdAt: now,
      updatedAt: now,
    });
    await legacy.table('profile').put({ id: 'me', schemaVersion: 1, means: {}, updatedAt: now });
    legacy.close();

    const migrated = new CapiDb(name);
    expect(await migrated.setups.count()).toBe(1);
    expect(await migrated.profile.count()).toBe(1);
    expect(await migrated.plants.count()).toBe(0);
    await migrated.delete();
  });
});
