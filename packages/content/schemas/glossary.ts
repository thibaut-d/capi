import { z } from 'zod';
import { id, localizedText } from './common';
// `sources` (2026-11-29) : les pages réellement ouvertes et lues qui soutiennent la définition.
export const glossarySchema = z.object({
  id, term: localizedText, definition: localizedText, related: z.array(id).default([]),
  sources: z.array(z.object({ title: z.string().min(1), url: z.string().url() })).default([]),
});
export type GlossaryTerm = z.infer<typeof glossarySchema>;
