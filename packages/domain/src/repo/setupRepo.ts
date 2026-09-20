import { z } from 'zod';
import { setupSchema } from '../setup/schema';

export const setupRecordSchema = z.object({
  id: z.uuid(),
  name: z.string().min(1).max(80),
  blocks: setupSchema,
  archived: z.boolean(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});
export type SetupRecord = z.infer<typeof setupRecordSchema>;

export interface SetupRepo {
  list(): Promise<SetupRecord[]>;
  get(id: string): Promise<SetupRecord | undefined>;
  put(record: SetupRecord): Promise<void>;
  remove(id: string): Promise<void>;
}
