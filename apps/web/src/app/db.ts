import Dexie, { type Table } from 'dexie';
import type { SetupRecord } from '@capi/domain';
export class CapiDb extends Dexie {
  setups!: Table<SetupRecord, string>;
  constructor(name = 'capi') { super(name); this.version(1).stores({ setups: 'id, createdAt, updatedAt, archived' }); }
}
export const db = new CapiDb();
