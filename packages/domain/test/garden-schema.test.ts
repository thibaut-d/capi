import { describe, expect, it } from 'vitest';
import { eventSchema, plantSchema } from '../src';

const ID = '00000000-0000-4000-8000-000000000001';
const NOW = '2026-03-01T10:00:00.000Z';

const plant = {
  id: ID,
  crop: 'chili',
  origin: 'seed',
  status: 'active',
};

describe('plantSchema', () => {
  it('refuse un plant sans variété du catalogue ni nom libre', () => {
    expect(plantSchema.safeParse(plant).success).toBe(false);
  });

  it('accepte un nom libre sans variété du catalogue', () => {
    expect(plantSchema.parse({ ...plant, customVariety: 'Piment de mamie' })).toMatchObject({
      customVariety: 'Piment de mamie',
      count: 1,
    });
  });

  it('refuse une date de départ dans une semaine et un compte nul', () => {
    const nextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
    expect(plantSchema.safeParse({ ...plant, varietyId: 'rawit', startedAt: nextWeek }).success).toBe(false);
    expect(plantSchema.safeParse({ ...plant, varietyId: 'rawit', count: 0 }).success).toBe(false);
  });
});

describe('eventSchema', () => {
  it('accepte une récolte et ses données libres', () => {
    expect(eventSchema.parse({ id: ID, plantId: ID, at: NOW, kind: 'harvest', data: { count: 3 } })).toMatchObject({
      kind: 'harvest',
      data: { count: 3 },
    });
  });

  it('accepte un nouveau type de moment sans migration de schéma', () => {
    expect(eventSchema.parse({ id: ID, plantId: ID, at: NOW, kind: 'rain' }).kind).toBe('rain');
  });
});
