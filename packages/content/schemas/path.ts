import { z } from 'zod';
import { id, localizedText } from './common';
export const pathSchema = z.object({ id, title: localizedText, intro: localizedText, kind: z.enum(['curated', 'contextual']).default('curated'), pages: z.array(id).min(1) });
export type Path = z.infer<typeof pathSchema>;
