import { z } from 'zod';
import { id, localizedText } from './common';
export const pathSchema = z.object({
  id, title: localizedText, intro: localizedText,
  kind: z.enum(['curated', 'contextual']).default('curated'),
  group: z.enum(['start', 'place', 'medium', 'care', 'harvest', 'learn']),
  order: z.number().int().nonnegative(),
  image: z.string().min(1),
  pages: z.array(id).min(1),
  excerpts: z.record(id, z.array(id).min(3).max(8)).optional(),
});
export type Path = z.infer<typeof pathSchema>;
