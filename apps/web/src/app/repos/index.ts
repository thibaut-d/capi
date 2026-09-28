import { db } from '../db';
import { DexieProfileRepo } from './DexieProfileRepo';
import { DexieSetupRepo } from './DexieSetupRepo';
/** Unique instance partagée par les écrans : l'application ne parle à la base qu'à travers SetupRepo. */
export const repo = new DexieSetupRepo(db);
/** Le profil du moteur, par la même base (spec moteur § 4). */
export const profileRepo = new DexieProfileRepo(db);
