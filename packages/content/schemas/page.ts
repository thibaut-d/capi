import { z } from 'zod';
import { access, crop, id, level, localizedText } from './common';
export const pageSchema = z.object({
  id, crop: crop.optional(), domain: z.string(), title: localizedText, level, scope: z.enum(['universel', 'piment']).default('universel'),
  access: access.default('free'), status: z.enum(['planned', 'draft', 'published']).default('planned'),
  summary: localizedText, body: z.array(z.object({ kind: z.enum(['keyPoints', 'infoRow', 'stepFlow', 'doDont', 'callout', 'text']), items: z.array(localizedText).optional(), text: localizedText.optional() })).default([]),
  related: z.array(id).default([]), tags: z.array(z.string()).default([]),
});
export type Page = z.infer<typeof pageSchema>;
