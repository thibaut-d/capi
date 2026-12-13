import { imageType, makeArchive, MAX_ARCHIVE_BYTES, readArchive, TooLarge, type GardenData } from '@capi/domain/backup/archive';
import { version } from '../../package.json';
import { db, type PhotoBlob } from './db';
import { useLangStore } from './store/lang';
import { getBasket } from './compare/basket';

export { TooLarge, FutureVersion } from '@capi/domain/backup/archive';
export class ChangedGarden extends Error {}

async function digest(bytes: Uint8Array) {
  const result = await crypto.subtle.digest('SHA-256', new Uint8Array(bytes));
  return Array.from(new Uint8Array(result), (b) => b.toString(16).padStart(2, '0')).join('');
}

async function currentGarden() {
  const [setups, profile, seeds, plants, phases, events, photos, slots, candidates, photoBlobs] = await Promise.all([
    db.setups.toArray(), db.profile.toArray(), db.seeds.toArray(), db.plants.toArray(), db.phases.toArray(),
    db.events.toArray(), db.photos.toArray(), db.slots.toArray(), db.candidates.toArray(), db.photoBlobs.toArray(),
  ]);
  const preferences = {
    language: useLangStore.getState().lang,
    compare: getBasket(),
    progress: JSON.parse(localStorage.getItem('capi.pathProgress') ?? '{}') as Record<string, string[]>,
  };
  const data = { setups, profile, seeds, plants, phases, events, photos, slots, candidates, preferences };
  // Une photo est immuable et reçoit un nouvel identifiant à chaque ajout.
  const stamp = JSON.stringify([data, photoBlobs.map((p) => [p.id, p.full.size, p.thumb.size]), localStorage.getItem('capi.lang')]);
  const populated = Object.values(data).some((rows) => Array.isArray(rows) && rows.length > 0)
    || preferences.compare.length > 0 || Object.keys(preferences.progress).length > 0 || photoBlobs.length > 0;
  return { data, photoBlobs, stamp, populated };
}

export async function downloadGarden() {
  const { data, photoBlobs, stamp } = await db.transaction('r', db.tables, currentGarden);
  if (photoBlobs.reduce((size, p) => size + p.full.size + p.thumb.size, 0) > MAX_ARCHIVE_BYTES) throw new TooLarge();
  const pictures = [];
  for (const p of photoBlobs) {
    pictures.push({ id: p.id, full: new Uint8Array(await p.full.arrayBuffer()), thumb: new Uint8Array(await p.thumb.arrayBuffer()) });
  }
  const now = new Date().toISOString();
  const bytes = await makeArchive(data, pictures, now, version, digest);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([new Uint8Array(bytes)], { type: 'application/zip' }));
  a.download = `brindilo-${now.slice(0, 19).replaceAll(':', '-')}.zip`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 60_000);
  return stamp;
}

async function checkedPhoto(bytes: Uint8Array) {
  const blob = new Blob([new Uint8Array(bytes)], { type: 'image/' + imageType(bytes) });
  const image = new Image();
  image.src = URL.createObjectURL(blob);
  try {
    await image.decode();
    return blob;
  } finally {
    URL.revokeObjectURL(image.src);
  }
}

async function replace(data: GardenData, pictures: PhotoBlob[], expected: string) {
  const preferences = data.preferences;
  const previous = ['capi.pathProgress', 'capi.compare', 'capi.lang'].map((key) => [key, localStorage.getItem(key)] as const);
  let writingPreferences = false;
  try {
    await db.transaction('rw', db.tables, async () => {
      if ((await currentGarden()).stamp !== expected) throw new ChangedGarden();
      await Promise.all(db.tables.map((table) => table.clear()));
      await Promise.all([
        db.setups.bulkAdd(data.setups), db.profile.bulkAdd(data.profile), db.seeds.bulkAdd(data.seeds),
        db.plants.bulkAdd(data.plants), db.phases.bulkAdd(data.phases), db.events.bulkAdd(data.events),
        db.photos.bulkAdd(data.photos), db.photoBlobs.bulkAdd(pictures), db.slots.bulkAdd(data.slots),
        db.candidates.bulkAdd(data.candidates),
      ]);
      writingPreferences = true;
      localStorage.setItem('capi.pathProgress', JSON.stringify(preferences.progress));
      localStorage.setItem('capi.compare', JSON.stringify(preferences.compare));
      localStorage.setItem('capi.lang', JSON.stringify({ state: { lang: preferences.language }, version: 0 }));
    });
  } catch (error) {
    if (writingPreferences) {
      for (const [key, value] of previous) {
        if (value === null) localStorage.removeItem(key);
        else localStorage.setItem(key, value);
      }
    }
    throw error;
  }
  useLangStore.getState().setLang(preferences.language);
  window.dispatchEvent(new CustomEvent<string[]>('capi:compare', { detail: preferences.compare }));
}

export async function inspectGarden(file: File) {
  if (file.size > MAX_ARCHIVE_BYTES) throw new TooLarge();
  const { data, pictures, exportedAt } = await readArchive(new Uint8Array(await file.arrayBuffer()), digest);
  const blobs: PhotoBlob[] = [];
  for (const pic of pictures) {
    blobs.push({ id: pic.id, full: await checkedPhoto(pic.full), thumb: await checkedPhoto(pic.thumb) });
  }
  const { stamp, populated } = await db.transaction('r', db.tables, currentGarden);
  return {
    exportedAt, populated, stamp,
    setups: data.setups.length, seeds: data.seeds.length, plants: data.plants.length, photos: data.photos.length,
    restore: () => replace(data, blobs, stamp),
  };
}
