import { z } from 'zod';
import { localizedText } from './common';
export const cropSchema = z.object({
  id: z.literal('chili'), name: localizedText,
  scoreAxes: z.array(z.object({ key: z.string(), label: localizedText, icon: z.string(), screen: z.enum(['plant', 'culture']) })).min(1),
  filters: z.array(z.object({ key: z.string(), label: localizedText })).default([]),
});
export type Crop = z.infer<typeof cropSchema>;
