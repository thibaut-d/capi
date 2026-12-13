import { strFromU8, strToU8, unzipSync, zipSync } from 'fflate';
import { z } from 'zod';
import { setupRecordSchema } from '../repo/setupRepo';
import { profileSchema } from '../profile/schema';
import { candidateSchema, eventSchema, phaseSchema, photoSchema, plantSchema, seedSchema, slotSchema } from '../garden/schema';

const slug = z.string().regex(/^[a-z0-9][a-z0-9-]*$/);
const preferences = z.strictObject({
  language: z.enum(['fr', 'en']),
  compare: z.array(slug).max(4),
  progress: z.record(slug, z.array(slug)),
});

export const gardenSchema = z.strictObject({
  setups: z.array(setupRecordSchema),
  profile: z.array(profileSchema.extend({ id: z.literal('me') })).max(1),
  seeds: z.array(seedSchema),
  plants: z.array(plantSchema),
  phases: z.array(phaseSchema),
  events: z.array(eventSchema),
  photos: z.array(photoSchema),
  slots: z.array(slotSchema),
  candidates: z.array(candidateSchema),
  preferences,
}).superRefine((garden, ctx) => {
  const fail = () => ctx.addIssue({ code: 'custom', message: 'backup.invalid' });
  for (const [key, rows] of Object.entries(garden)) {
    if (key === 'preferences' || !Array.isArray(rows)) continue;
    const ids = rows.map((row) => 'id' in row ? row.id : row.varietyId);
    if (new Set(ids).size !== ids.length) fail();
  }
  const plants = new Map(garden.plants.map((p) => [p.id, p]));
  const setups = new Set(garden.setups.map((s) => s.id));
  const slots = new Map(garden.slots.map((s) => [s.id, s.setupId]));
  for (const plant of garden.plants) {
    if (!plant.parentId) continue;
    const parent = plants.get(plant.parentId);
    if (!parent || parent.parentId) fail();
  }
  for (const slot of garden.slots) if (!setups.has(slot.setupId)) fail();
  for (const c of garden.candidates) if (!slots.has(c.slotId)) fail();
  for (const row of [...garden.photos, ...garden.events, ...garden.phases]) if (!plants.has(row.plantId)) fail();
  for (const phase of garden.phases) {
    if (phase.setupId && !setups.has(phase.setupId)) fail();
    if (phase.slotId && (!slots.has(phase.slotId) || slots.get(phase.slotId) !== phase.setupId)) fail();
  }
});

export type GardenData = z.infer<typeof gardenSchema>;
export type Picture = { id: string; full: Uint8Array; thumb: Uint8Array };
export type Hash = (bytes: Uint8Array) => Promise<string>;
export const MAX_ARCHIVE_BYTES = 128 * 1024 * 1024;
const manifestSchema = z.strictObject({
  schemaVersion: z.literal(1), appVersion: z.string().min(1), exportedAt: z.iso.datetime(),
  hashes: z.record(z.string(), z.string().min(1)),
});
export class FutureVersion extends Error {}
export class TooLarge extends Error {}

function requireValid(value: unknown): asserts value {
  if (!value) throw new Error('backup.invalid');
}

const parts = ['full', 'thumb'] as const;
export function imageType(bytes: Uint8Array) {
  if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) return 'jpeg';
  if (strFromU8(bytes.subarray(0, 4)) === 'RIFF' && strFromU8(bytes.subarray(8, 12)) === 'WEBP') return 'webp';
  if (bytes[0] === 137 && strFromU8(bytes.subarray(1, 4)) === 'PNG') return 'png';
  throw new Error('backup.invalid');
}

type Files = Record<string, Uint8Array>;
async function hashes(files: Files, hash: Hash) {
  const values: Record<string, string> = {};
  for (const [name, content] of Object.entries(files)) values[name] = await hash(content);
  return values;
}

export async function makeArchive(data: GardenData, pictures: Picture[], exportedAt: string, appVersion: string, hash: Hash) {
  const garden = gardenSchema.parse(data);
  const files: Files = { 'data.json': strToU8(JSON.stringify(garden)) };
  const expected = new Set(garden.photos.map((p) => p.id));
  for (const pic of pictures) {
    requireValid(expected.delete(pic.id));
    for (const part of parts) {
      files[`photos/${pic.id}-${part}.${imageType(pic[part])}`] = pic[part];
    }
  }
  requireValid(!expected.size);
  const manifest = manifestSchema.parse({ schemaVersion: 1, exportedAt, appVersion, hashes: await hashes(files, hash) });
  files['manifest.json'] = strToU8(JSON.stringify(manifest));
  if (Object.values(files).reduce((n, file) => n + file.length, 0) > MAX_ARCHIVE_BYTES) throw new TooLarge();
  // Les photos sont déjà compressées. Le format v1 stocke les octets sans décompression à l'import.
  const bytes = zipSync(files, { level: 0 });
  if (bytes.length > MAX_ARCHIVE_BYTES) throw new TooLarge();
  return bytes;
}

export async function readArchive(bytes: Uint8Array, hash: Hash) {
  if (bytes.length > MAX_ARCHIVE_BYTES) throw new TooLarge();
  const names = new Set<string>();
  let total = 0;
  const files = unzipSync(bytes, { filter(entry) {
    total += entry.size;
    requireValid(entry.compression === 0 && entry.originalSize === entry.size && total <= bytes.length);
    requireValid(!names.has(entry.name) && /^(manifest\.json|data\.json|photos\/[a-f0-9-]{36}-(full|thumb)\.(webp|jpeg|png))$/i.test(entry.name));
    names.add(entry.name);
    return true;
  } });
  requireValid(files['manifest.json'] && files['data.json']);
  const raw: unknown = JSON.parse(strFromU8(files['manifest.json']));
  if (z.object({ schemaVersion: z.number().gt(1) }).safeParse(raw).success) throw new FutureVersion();
  const manifest = manifestSchema.parse(raw);
  delete files['manifest.json'];
  requireValid(Object.keys(files).length === Object.keys(manifest.hashes).length);
  for (const [name, digest] of Object.entries(await hashes(files, hash))) requireValid(manifest.hashes[name] === digest);
  const data = gardenSchema.parse(JSON.parse(strFromU8(files['data.json'])));
  requireValid(names.size === 2 + data.photos.length * 2);
  function photo(id: string, part: string) {
    for (const ext of ['webp', 'jpeg', 'png']) {
      const file = files[`photos/${id}-${part}.${ext}`];
      if (file && imageType(file) === ext) return file;
    }
    throw new Error('backup.invalid');
  }
  const pictures = data.photos.map(({ id }) => ({ id, full: photo(id, 'full'), thumb: photo(id, 'thumb') }));
  return { data, pictures, exportedAt: manifest.exportedAt };
}
