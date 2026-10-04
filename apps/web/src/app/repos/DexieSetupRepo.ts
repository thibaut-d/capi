import { setupRecordSchema, type SetupRecord, type SetupRepo } from '@capi/domain';
import type { CapiDb } from '../db';
export class DexieSetupRepo implements SetupRepo {
  constructor(private readonly db: CapiDb) {}
  list() { return this.db.setups.orderBy('createdAt').toArray(); }
  get(id: string) { return this.db.setups.get(id); }
  async put(record: SetupRecord) { const r = setupRecordSchema.safeParse(record); if (!r.success) throw new Error(r.error.issues.map((i) => i.path.join('.') + ' ' + i.message).join(' ; ')); await this.db.setups.put(r.data); }
  async remove(id: string) {
    const occupied = await this.db.phases.filter((phase) => phase.setupId === id && !phase.endedAt).first();
    if (occupied) throw new Error('des plants y vivent : archive-le plutôt');
    await this.db.setups.delete(id);
  }
}
