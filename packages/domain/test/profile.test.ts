import { describe, expect, it } from 'vitest';
import { profileSchema } from '../src/profile/schema';

const updatedAt = '2026-09-27T00:00:00.000Z';

describe('profileSchema', () => {
  it('accepte un profil complet et un profil vide', () => {
    expect(() => profileSchema.parse({
      schemaVersion: 1, city: { name: 'Lyon', country: 'FR' }, heat: ['mild', 'medium'], taste: [4, 5],
      decorative: true, means: { earlyStart: true, shelter: false, overwinter: true }, updatedAt,
    })).not.toThrow();
    expect(() => profileSchema.parse({ schemaVersion: 1, means: {}, updatedAt })).not.toThrow();
    expect(() => profileSchema.parse({ schemaVersion: 1, taste: null, means: {}, updatedAt })).not.toThrow();
  });
  it('refuse des bornes inversées', () => {
    expect(profileSchema.safeParse({ schemaVersion: 1, taste: [5, 4], means: {}, updatedAt }).success).toBe(false);
    expect(profileSchema.safeParse({ schemaVersion: 1, heat: ['superhot', 'mild'], means: {}, updatedAt }).success).toBe(false);
  });
});
