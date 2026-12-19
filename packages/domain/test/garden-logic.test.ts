import { describe, expect, it } from 'vitest';
import { plantAgeDays, reminderLine, slotState, splitSowing, timelineOf } from '../src/garden/logic';
import type { GardenEvent, Plant } from '../src/garden/schema';

const T0 = '2026-03-01T10:00:00.000Z';
const sowing: Plant = {
  id: '00000000-0000-4000-8000-000000000001',
  crop: 'chili',
  varietyId: 'aji-charapita',
  count: 6,
  origin: 'seed',
  status: 'active',
  startedAt: T0,
};
let n = 10;
const newId = () => `00000000-0000-4000-8000-${String(n++).padStart(12, '0')}`;

describe('slotState', () => {
  const slot = 'aaaaaaaa-0000-4000-8000-000000000001';

  it('distingue libre, en réflexion, prévu et planté', () => {
    expect(slotState(slot, [], [], [])).toBe('free');
    expect(slotState(slot, [], [], [{ id: newId(), slotId: slot, varietyId: 'x', addedAt: T0 }])).toBe('considering');

    const planned: Plant = { ...sowing, id: newId(), status: 'planned' };
    expect(slotState(slot, [{ id: newId(), plantId: planned.id, position: 0, kind: 'vegetative', slotId: slot }], [planned], [])).toBe('planned');

    const active: Plant = { ...sowing, id: newId() };
    expect(slotState(slot, [{ id: newId(), plantId: active.id, position: 0, kind: 'vegetative', slotId: slot, startedAt: T0 }], [active], [])).toBe('planted');
  });

  it('ignore une phase close', () => {
    const plant: Plant = { ...sowing, id: newId() };
    expect(slotState(slot, [{ id: newId(), plantId: plant.id, position: 0, kind: 'vegetative', slotId: slot, startedAt: T0, endedAt: T0 }], [plant], [])).toBe('free');
  });
});

describe('splitSowing', () => {
  it('crée les plants enfants, clôt le semis et compte le reste', () => {
    const result = splitSowing(sowing, 2, new Date('2026-04-10T10:00:00Z'), newId);
    expect(result.children).toHaveLength(2);
    expect(result.children.every((child) => child.parentId === sowing.id && child.count === 1 && child.startedAt === T0)).toBe(true);
    expect(result.closedSowing).toMatchObject({ status: 'ended', endReason: 'split' });
    expect(result.event).toMatchObject({ plantId: sowing.id, kind: 'split', data: { kept: 2, discarded: 4 } });
  });

  it('refuse de garder plus que le lot ou aucun plant', () => {
    expect(() => splitSowing(sowing, 7, new Date(), newId)).toThrow();
    expect(() => splitSowing(sowing, 0, new Date(), newId)).toThrow();
  });
});

describe('âge et timeline', () => {
  it("calcule l'âge d'un enfant depuis le semis", () => {
    const child: Plant = { ...sowing, id: newId(), count: 1, parentId: sowing.id, startedAt: '2026-04-10T10:00:00.000Z' };
    expect(plantAgeDays(child, [sowing, child], new Date('2026-04-17T10:00:00Z'))).toBe(47);
    expect(plantAgeDays({ ...sowing, startedAt: undefined, status: 'planned' }, [], new Date())).toBeNull();
  });

  it("fait commencer la timeline d'un enfant par celle du semis", () => {
    const child: Plant = { ...sowing, id: newId(), count: 1, parentId: sowing.id };
    const event = (plantId: string, at: string): GardenEvent => ({ id: newId(), plantId, at, kind: 'note', data: {} });
    const timeline = timelineOf(child, [sowing, child], [event(child.id, '2026-05-01T00:00:00.000Z'), event(sowing.id, '2026-03-01T00:00:00.000Z')], []);
    expect(timeline.map((item) => item.item.at)).toEqual(['2026-03-01T00:00:00.000Z', '2026-05-01T00:00:00.000Z']);
  });
});

describe('reminderLine', () => {
  const calendar = (varietyId: string, sow: [number, 1 | 2], plantOut?: [number, 1 | 2], bringIn?: [number, 1 | 2]) => ({
    varietyId,
    calendar: {
      sow: { month: sow[0], half: sow[1] },
      plantOut: plantOut ? { month: plantOut[0], half: plantOut[1] } : null,
      firstFruit: null,
      bringIn: bringIn ? { month: bringIn[0], half: bringIn[1] } : null,
      estimated: false,
    },
  });

  it('ne renvoie rien quand aucune échéance ne tombe dans les quinze jours', () => {
    expect(reminderLine([], [], [calendar('rawit', [5, 1])], new Date('2026-03-01T10:00:00Z'))).toBeNull();
  });

  it('anticipe le début janvier dans les quinze derniers jours de décembre', () => {
    const seeds = [{ varietyId: 'aji', crop: 'chili', status: 'owned' as const, updatedAt: T0 }];
    const calendars = [calendar('aji', [1, 1])];
    expect(reminderLine(seeds, [], calendars, new Date('2028-12-16T12:00Z'))).toBeNull();
    expect(reminderLine(seeds, [], calendars, new Date('2028-12-17T12:00Z'))?.key).toBe('wall.reminderSow');
  });

  it('préfère la rentrée, puis la sortie, puis le semis possédé', () => {
    const plants = [{ ...sowing, varietyId: 'rawit' }, { ...sowing, id: newId(), varietyId: 'rocoto' }];
    const seeds = [{ varietyId: 'aji', crop: 'chili', status: 'owned' as const, updatedAt: T0 }];
    const calendars = [calendar('rawit', [3, 1], [3, 1]), calendar('rocoto', [3, 1], undefined, [3, 1]), calendar('aji', [3, 1])];
    expect(reminderLine(seeds, plants, calendars, new Date('2026-03-01T10:00:00Z'))?.key).toBe('wall.reminderBringIn');
    expect(reminderLine(seeds, plants.slice(0, 1), calendars, new Date('2026-03-01T10:00:00Z'))?.key).toBe('wall.reminderPlantOut');
    expect(reminderLine(seeds, [], calendars, new Date('2026-03-01T10:00:00Z'))?.key).toBe('wall.reminderSow');
  });
});
