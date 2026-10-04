import { db } from '../db';
import { DexieProfileRepo } from './DexieProfileRepo';
import { DexieSetupRepo } from './DexieSetupRepo';
import { DexieGardenRepo } from './DexieGardenRepo';
import { DexiePhotoRepo } from './DexiePhotoRepo';
/** Unique instance partagée par les écrans : l'application ne parle à la base qu'à travers SetupRepo. */
export const repo = new DexieSetupRepo(db);
/** Le profil du moteur, par la même base (spec moteur § 4). */
export const profileRepo = new DexieProfileRepo(db);
/** Jardin local : graines, plants, moments et emplacements. */
export const gardenRepo = new DexieGardenRepo(db);
/** Photos réduites et leurs métadonnées, sans original. */
export const photoRepo = new DexiePhotoRepo(db);
