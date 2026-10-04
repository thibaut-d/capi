import { photoSchema, type Photo, type PhotoRepo } from '@capi/domain';
import type { CapiDb } from '../db';
import { resizeImage } from '../photos/resize';

const quotaExceeded = (error: unknown) => {
  let current: unknown = error;
  for (let depth = 0; depth < 4 && current; depth += 1) {
    if (typeof current === 'object') {
      const detail = current as { name?: string; message?: string; inner?: unknown; cause?: unknown };
      if (detail.name === 'QuotaExceededError' || detail.message?.includes('QuotaExceededError')) return true;
      current = detail.inner ?? detail.cause;
    } else break;
  }
  return false;
};

export class DexiePhotoRepo implements PhotoRepo {
  constructor(private readonly db: CapiDb) {}

  async add(plantId: string, file: Blob, at = new Date().toISOString()): Promise<Photo> {
    const [full, thumb] = await Promise.all([
      resizeImage(file, 1600, 0.82),
      resizeImage(file, 300, 0.7),
    ]);
    const result = photoSchema.safeParse({ id: crypto.randomUUID(), plantId, at });
    if (!result.success) {
      throw new Error(result.error.issues.map((issue) => `${issue.path.join('.')} ${issue.message}`).join(' ; '));
    }

    try {
      await this.db.transaction('rw', this.db.photos, this.db.photoBlobs, async () => {
        await this.db.photos.add(result.data);
        await this.db.photoBlobs.add({ id: result.data.id, full, thumb });
      });
    } catch (error) {
      if (quotaExceeded(error)) throw new Error('photo.storageFull');
      throw error;
    }
    return result.data;
  }

  list(plantId: string): Promise<Photo[]> {
    return this.db.photos.where('plantId').equals(plantId).sortBy('at');
  }

  async thumbUrl(id: string): Promise<string> {
    const blobs = await this.db.photoBlobs.get(id);
    if (!blobs) throw new Error('photo.unreadable');
    return URL.createObjectURL(blobs.thumb);
  }

  async fullUrl(id: string): Promise<string> {
    const blobs = await this.db.photoBlobs.get(id);
    if (!blobs) throw new Error('photo.unreadable');
    return URL.createObjectURL(blobs.full);
  }

  async remove(id: string): Promise<void> {
    await this.db.transaction('rw', this.db.photos, this.db.photoBlobs, async () => {
      await this.db.photos.delete(id);
      await this.db.photoBlobs.delete(id);
    });
  }
}
