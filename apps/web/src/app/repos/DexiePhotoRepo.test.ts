import 'fake-indexeddb/auto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CapiDb } from '../db';
import { resizeImage } from '../photos/resize';
import { DexiePhotoRepo } from './DexiePhotoRepo';

vi.mock('../photos/resize', () => ({ resizeImage: vi.fn() }));

describe('DexiePhotoRepo', () => {
  let db: CapiDb;
  let repo: DexiePhotoRepo;
  const reduced = new Blob(['full']);
  const thumb = new Blob(['thumb']);

  beforeEach(() => {
    db = new CapiDb(`photos-${crypto.randomUUID()}`);
    repo = new DexiePhotoRepo(db);
    vi.mocked(resizeImage).mockReset().mockResolvedValueOnce(reduced).mockResolvedValueOnce(thumb);
  });

  afterEach(async () => {
    await db.delete();
  });

  it("écrit les métadonnées et seulement les deux blobs réduits, puis les supprime ensemble", async () => {
    const photo = await repo.add(crypto.randomUUID(), new Blob(['original-original']), '2026-03-01T10:00:00.000Z');

    expect(resizeImage).toHaveBeenNthCalledWith(1, expect.any(Blob), 1600, 0.82);
    expect(resizeImage).toHaveBeenNthCalledWith(2, expect.any(Blob), 300, 0.7);
    expect(await db.photos.get(photo.id)).toEqual(photo);
    expect(await db.photoBlobs.get(photo.id)).toMatchObject({ id: photo.id, full: reduced, thumb });
    expect((await repo.list(photo.plantId))[0]).toEqual(photo);

    await repo.remove(photo.id);
    expect(await db.photos.get(photo.id)).toBeUndefined();
    expect(await db.photoBlobs.get(photo.id)).toBeUndefined();
  });

  it('traduit un quota plein et ne laisse aucune ligne orpheline', async () => {
    vi.spyOn(db.photoBlobs, 'add').mockRejectedValueOnce(new DOMException('plein', 'QuotaExceededError'));

    await expect(repo.add(crypto.randomUUID(), new Blob(['original']))).rejects.toThrow('photo.storageFull');
    expect(await db.photos.count()).toBe(0);
    expect(await db.photoBlobs.count()).toBe(0);
  });
});
