import Dexie, { type Table } from 'dexie';
import type { SetupRecord } from '@capi/domain';
export class CapiDb extends Dexie {
  setups!: Table<SetupRecord, string>;
  constructor(name = 'capi') {
    super(name);
    // Pas d'index sur un booléen : `archived` reste dans l'enregistrement mais un booléen n'est pas une
    // clé IndexedDB valide — les fiches seraient absentes de cet index sans erreur. On filtre en mémoire.
    this.version(1).stores({ setups: 'id, createdAt, updatedAt' });
  }
}
export const db = new CapiDb();
