import { z } from 'zod';
import { setupSchema } from '../setup/schema';
import type { Setup } from '../setup/schema';

export type SetupRecord = { id: string; name: string; blocks: Setup; archived: boolean; createdAt: string; updatedAt: string };

export interface SetupRepo {
  list(): Promise<SetupRecord[]>;
  get(id: string): Promise<SetupRecord | undefined>;
  put(record: SetupRecord): Promise<void>;
  remove(id: string): Promise<void>;
}

export const setupRecordSchema = z.object({
  id: z.uuid(),
  name: z.string().min(1).max(80),
  blocks: setupSchema,
  archived: z.boolean(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});
