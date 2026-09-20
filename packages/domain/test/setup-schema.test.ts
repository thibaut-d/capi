import { describe, expect, it } from 'vitest';
import { setupSchema } from '../src/setup/schema';
import { setupRecordSchema } from '../src/repo/setupRepo';

describe('setupSchema', () => {
  it('accepte une étagère LED avec pots de 10 L', () => {
    const r = setupSchema.safeParse({
      schemaVersion: 1,
      environment: { kind: 'shelf', heightCm: 60 },
      light: { sources: [{ kind: 'led', powerW: 120, fixtureHeightCm: 4, distanceCm: 20 }] },
      container: { kind: 'pot', volumeL: 10, heightCm: 22 },
    });
    expect(r.success).toBe(true);
  });

  it('refuse volumeL en pleine terre', () => {
    const r = setupSchema.safeParse({ schemaVersion: 1, container: { kind: 'ground', volumeL: 30 } });
    expect(r.success).toBe(false);
    expect(r.success ? '' : r.error.issues[0]?.path.join('.')).toBe('container.volumeL');
  });

  it('accepte une valeur inconnue dans une énumération ouverte', () => {
    expect(setupSchema.safeParse({ schemaVersion: 1, environment: { kind: 'yourte' } }).success).toBe(true);
  });
});

describe('setupRecordSchema', () => {
  it('accepte un enregistrement avec UUID et dates ISO valides', () => {
    const r = setupRecordSchema.safeParse({
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Étagère salon',
      blocks: { schemaVersion: 1 },
      archived: false,
      createdAt: '2026-09-20T10:00:00Z',
      updatedAt: '2026-09-20T10:00:00Z',
    });
    expect(r.success).toBe(true);
  });

  it('refuse un id qui n’est pas un UUID', () => {
    const r = setupRecordSchema.safeParse({
      id: 'abc',
      name: 'Étagère salon',
      blocks: { schemaVersion: 1 },
      archived: false,
      createdAt: '2026-09-20T10:00:00Z',
      updatedAt: '2026-09-20T10:00:00Z',
    });
    expect(r.success).toBe(false);
  });
});
