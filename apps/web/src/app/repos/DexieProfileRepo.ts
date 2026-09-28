import { profileSchema, type Profile, type ProfileRepo } from '@capi/domain';
import type { CapiDb } from '../db';

/** Le profil du moteur (spec moteur § 4) : une seule ligne `me`, validée à l'écriture. */
export class DexieProfileRepo implements ProfileRepo {
  constructor(private readonly db: CapiDb) {}
  async get(): Promise<Profile | undefined> {
    const r = await this.db.profile.get('me');
    if (!r) return undefined;
    const p: Partial<typeof r> = { ...r };
    delete p.id;
    return p as Profile;
  }
  async put(p: Profile): Promise<void> {
    const r = profileSchema.safeParse(p);
    if (!r.success) throw new Error(r.error.issues.map((i) => i.path.join('.') + ' ' + i.message).join(' ; '));
    await this.db.profile.put({ ...r.data, id: 'me' });
  }
}
