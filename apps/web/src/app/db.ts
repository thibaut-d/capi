import Dexie, { type Table } from 'dexie';
import type { Candidate, GardenEvent, Phase, Photo, Plant, Profile, Seed, SetupRecord, Slot } from '@capi/domain';

export type PhotoBlob = { id: string; full: Blob; thumb: Blob };

export class CapiDb extends Dexie {
  setups!: Table<SetupRecord, string>;
  profile!: Table<Profile & { id: 'me' }, string>;
  seeds!: Table<Seed, string>;
  plants!: Table<Plant, string>;
  phases!: Table<Phase, string>;
  events!: Table<GardenEvent, string>;
  photos!: Table<Photo, string>;
  photoBlobs!: Table<PhotoBlob, string>;
  slots!: Table<Slot, string>;
  candidates!: Table<Candidate, string>;
  constructor(name = 'capi') {
    super(name);
    // Pas d'index sur un booléen : `archived` reste dans l'enregistrement mais un booléen n'est pas une
    // clé IndexedDB valide — les fiches seraient absentes de cet index sans erreur. On filtre en mémoire.
    this.version(1).stores({ setups: 'id, createdAt, updatedAt' });
    // v2 (2026-09-27) : le profil du moteur, une seule ligne `me` (spec moteur § 4).
    this.version(2).stores({ setups: 'id, createdAt, updatedAt', profile: 'id' });
    // v3 : jardin local — graines, plants, timeline et emplacements (spec parcours § 3).
    this.version(3).stores({
      setups: 'id, createdAt, updatedAt',
      profile: 'id',
      seeds: 'varietyId, status',
      plants: 'id, status, parentId',
      phases: 'id, plantId, slotId',
      events: 'id, plantId, at',
      photos: 'id, plantId, at',
      photoBlobs: 'id',
      slots: 'id, setupId',
      candidates: 'id, slotId',
    });
  }
}
export const db = new CapiDb();
