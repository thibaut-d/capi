import { z } from 'zod';
import { id, localizedText } from './common';
export const glossarySchema = z.object({ id, term: localizedText, definition: localizedText, related: z.array(id).default([]) });
export type GlossaryTerm = z.infer<typeof glossarySchema>;
