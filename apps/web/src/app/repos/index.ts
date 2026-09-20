import { db } from '../db';
import { DexieSetupRepo } from './DexieSetupRepo';
/** Unique instance partagée par les écrans : l'application ne parle à la base qu'à travers SetupRepo. */
export const repo = new DexieSetupRepo(db);
