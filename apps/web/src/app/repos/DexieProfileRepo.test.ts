import 'fake-indexeddb/auto';
import Dexie from 'dexie';
import { describe, expect, it } from 'vitest';
import { CapiDb } from '../db';
import { DexieProfileRepo } from './DexieProfileRepo';

describe('DexieProfileRepo', () => {
  it('rend undefined puis le profil enregistré', async () => {
    const repo = new DexieProfileRepo(new CapiDb('t-' + Math.random()));
    expect(await repo.get()).toBeUndefined();
    const p = { schemaVersion: 1 as const, city: { name: 'Lyon', country: 'FR' }, taste: [4, 5] as [number, number], means: { shelter: true }, updatedAt: new Date().toISOString() };
    await repo.put(p);
    expect(await repo.get()).toEqual(p);
  });
  it('refuse un profil invalide', async () => {
    const repo = new DexieProfileRepo(new CapiDb('t-' + Math.random()));
    await expect(repo.put({ schemaVersion: 1, taste: [5, 1], means: {}, updatedAt: new Date().toISOString() } as never)).rejects.toThrow();
  });
  it('la base v1 existante migre sans perdre les setups', async () => {
    const name = 'capi-mig-' + Math.random();
    const v1 = new Dexie(name);
    v1.version(1).stores({ setups: 'id, createdAt, updatedAt' });
    const now = new Date().toISOString();
    await v1.table('setups').put({ id: crypto.randomUUID(), name: 'Étagère', blocks: { schemaVersion: 1, environment: { kind: 'shelf', heightCm: 60 } }, archived: false, createdAt: now, updatedAt: now });
    v1.close();
    const db = new CapiDb(name);
    expect(await db.setups.count()).toBe(1);
    expect(await db.profile.count()).toBe(0);
  });
});
