import { z } from 'zod';
import { id, localizedText } from './common';

export const familySchema = z.strictObject({
  id, name: localizedText, summary: localizedText, differences: localizedText,
  members: z.array(id).nonempty().refine(ids => new Set(ids).size === ids.length, 'membre en double'),
  distinction: z.strictObject({ variety: id, reason: localizedText }),
}).refine(f => !f.members.includes(f.distinction.variety), 'membre également exclu');
export type PublishedFamily = z.infer<typeof familySchema>;
