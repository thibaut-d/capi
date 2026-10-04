import { z } from 'zod';
import { openEnum } from '../setup/openEnum';

const id = z.uuid();
const at = z.iso.datetime();
const notFuture = (value: string) => Date.parse(value) <= Date.now() + 60_000;

export const seedSchema = z.object({
  varietyId: z.string().min(1),
  crop: z.string().min(1),
  status: z.enum(['interested', 'owned']),
  updatedAt: at,
});

export const PLANT_END_REASONS = ['season', 'died', 'given', 'split', 'other'] as const;

export const plantSchema = z.object({
  id,
  crop: z.string().min(1),
  varietyId: z.string().min(1).optional(),
  customVariety: z.string().max(80).optional(),
  nickname: z.string().max(60).optional(),
  count: z.number().int().min(1).default(1),
  parentId: id.optional(),
  origin: openEnum(['seed', 'cutting', 'purchased', 'overwintered'] as const),
  status: z.enum(['planned', 'active', 'ended']),
  startedAt: at.refine(notFuture, 'date dans le futur').optional(),
  endedAt: at.optional(),
  endReason: z.enum(PLANT_END_REASONS).optional(),
  notes: z.string().max(2000).optional(),
}).refine((plant) => plant.varietyId || plant.customVariety, {
  message: 'une variété du catalogue ou un nom libre',
  path: ['varietyId'],
});

export const PHASE_KINDS = [
  'germination', 'seedling', 'vegetative', 'acclimation', 'outdoor', 'flowering',
  'fruiting', 'ripening', 'overwintering', 'dormant', 'regrowth', 'custom',
] as const;

export const phaseSchema = z.object({
  id,
  plantId: id,
  position: z.number().int().min(0),
  kind: openEnum(PHASE_KINDS),
  setupId: id.optional(),
  slotId: id.optional(),
  startedAt: at.optional(),
  plannedEndAt: at.optional(),
  endedAt: at.optional(),
  notes: z.string().max(2000).optional(),
});

export const EVENT_KINDS = [
  'sowing', 'germination', 'transplant', 'repot', 'prune', 'pinch', 'flower',
  'fruitSet', 'ripe', 'harvest', 'move', 'feed', 'water', 'treatment', 'measure',
  'note', 'split', 'custom',
] as const;

export const eventSchema = z.object({
  id,
  plantId: id,
  at: at.refine(notFuture, 'date dans le futur'),
  kind: openEnum(EVENT_KINDS),
  data: z.record(z.string(), z.unknown()).default({}),
  note: z.string().max(500).optional(),
});

export const photoSchema = z.object({
  id,
  plantId: id,
  at,
  heightCm: z.number().positive().optional(),
  caption: z.string().max(200).optional(),
});

export const slotSchema = z.object({
  id,
  setupId: id,
  label: z.string().max(40),
  position: z.number().int().min(0),
  overrides: z.object({ volumeL: z.number().positive().optional() }).optional(),
});

export const candidateSchema = z.object({
  id,
  slotId: id,
  varietyId: z.string().min(1),
  note: z.string().max(200).optional(),
  addedAt: at,
});

export type Seed = z.infer<typeof seedSchema>;
export type Plant = z.infer<typeof plantSchema>;
export type Phase = z.infer<typeof phaseSchema>;
export type GardenEvent = z.infer<typeof eventSchema>;
export type Photo = z.infer<typeof photoSchema>;
export type Slot = z.infer<typeof slotSchema>;
export type Candidate = z.infer<typeof candidateSchema>;
