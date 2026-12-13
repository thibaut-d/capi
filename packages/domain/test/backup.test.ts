import { expect, test } from 'vitest';
import { strFromU8, strToU8, unzipSync, zipSync } from 'fflate';
import { FutureVersion, gardenSchema, makeArchive, readArchive } from '../src/backup/archive';

const id = crypto.randomUUID();
const plantId = crypto.randomUUID();
const at = '2026-01-01T10:00:00.000Z';
const data = gardenSchema.parse({
  setups: [], profile: [], seeds: [], phases: [], slots: [], candidates: [],
  plants: [{ id: plantId, crop: 'pepper', customVariety: 'Piment', origin: 'seed', status: 'active' }],
  events: [{ id: crypto.randomUUID(), plantId, at, kind: 'harvest', data: { count: 3 } }],
  photos: [{ id, plantId, at }],
  preferences: { language: 'fr', compare: ['rawit'], progress: { balcon: ['pots'] } },
});
const pictures = [{ id, full: Uint8Array.of(255,216,255,1), thumb: Uint8Array.of(137,80,78,71) }];
const hash = async (bytes: Uint8Array) => bytes.join('.');
const save = () => makeArchive(data, pictures, at, '1', hash);

test('aller-retour du jardin, des préférences et des deux formats de photo', async () => {
  expect(await readArchive(await save(), hash)).toEqual({ data, pictures, exportedAt: at });
});

test('refuse doublons, références orphelines et photos absentes', async () => {
  expect(gardenSchema.safeParse({ ...data, plants: [] }).success).toBe(false);
  expect(gardenSchema.safeParse({ ...data, events: data.events.concat(data.events) }).success).toBe(false);
  await expect(makeArchive(data, [], at, '1', hash)).rejects.toThrow();
});

test('refuse une archive tronquée, altérée ou plus récente', async () => {
  const zip = await save();
  await expect(readArchive(zip.slice(0, -20), hash)).rejects.toThrow();
  const files = unzipSync(zip);
  files['data.json'] = strToU8(JSON.stringify({ ...data, events: [] }));
  await expect(readArchive(zipSync(files, { level: 0 }), hash)).rejects.toThrow();
  const manifest = JSON.parse(strFromU8(files['manifest.json']!));
  files['manifest.json'] = strToU8(JSON.stringify({ ...manifest, schemaVersion: 2 }));
  await expect(readArchive(zipSync(files, { level: 0 }), hash)).rejects.toThrow(FutureVersion);
});
