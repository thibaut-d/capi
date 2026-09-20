import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it } from 'vitest';
import { CapiDb } from '../db';
import { DexieSetupRepo } from './DexieSetupRepo';
const record = (name: string) => ({ id: crypto.randomUUID(), name, blocks: { schemaVersion: 1 as const, environment: { kind: 'shelf', heightCm: 60 } }, archived: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
describe('DexieSetupRepo', () => {
  let repo: DexieSetupRepo;
  beforeEach(async () => { const db = new CapiDb(`test-${crypto.randomUUID()}`); repo = new DexieSetupRepo(db); });
  it('écrit, relit, liste par date et supprime', async () => {
    const a = record('Étagère'); await repo.put(a);
    expect((await repo.get(a.id))?.name).toBe('Étagère');
    const b = record('Balcon'); await repo.put(b);
    expect((await repo.list()).map((s) => s.name)).toEqual(['Étagère', 'Balcon']);
    await repo.remove(a.id); expect(await repo.list()).toHaveLength(1);
  });
  it('refuse un document invalide à l\'écriture', async () => {
    await expect(repo.put({ ...record('x'), blocks: { schemaVersion: 1, container: { kind: 'ground', volumeL: 5 } } } as never)).rejects.toThrow(/volumeL/);
  });
});
