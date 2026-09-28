import Dexie, { type Table } from 'dexie';
import type { Profile, SetupRecord } from '@capi/domain';
export class CapiDb extends Dexie {
  setups!: Table<SetupRecord, string>;
  profile!: Table<Profile & { id: 'me' }, string>;
  constructor(name = 'capi') {
    super(name);
    // Pas d'index sur un booléen : `archived` reste dans l'enregistrement mais un booléen n'est pas une
    // clé IndexedDB valide — les fiches seraient absentes de cet index sans erreur. On filtre en mémoire.
    this.version(1).stores({ setups: 'id, createdAt, updatedAt' });
    // v2 (2026-09-27) : le profil du moteur, une seule ligne `me` (spec moteur § 4).
    this.version(2).stores({ setups: 'id, createdAt, updatedAt', profile: 'id' });
  }
}
export const db = new CapiDb();
