import { z } from 'zod';
import { id, localizedText, range } from './common';
import { organismVerdict } from './enums';
import { guideSourceSchema, guideStatus } from './thing';

/**
 * Une bête du jardin ou du pot (sciaride, thrips, coccinelle…). Fiche visuelle : une photo qui aide
 * à la reconnaître, sa taille, son rôle (à surveiller, sans danger, utile), de 1 à 3 repères pour la
 * reconnaître, où la chercher, que faire. `lookalikes` et `related` visent d'autres organismes,
 * `products` des choses (`thing`).
 */
export const organismSchema = z.strictObject({
  id, title: localizedText, latinName: z.string().min(1), synonyms: z.array(z.string().min(1)).default([]),
  status: guideStatus.default('draft'),
  image: z.string().min(1),
  sizeMm: range,
  roles: z.array(z.strictObject({ verdict: organismVerdict, when: localizedText })).min(1),
  recognize: z.array(localizedText).min(1).max(3),
  where: localizedText,
  action: localizedText,
  lookalikes: z.array(id).default([]),
  related: z.array(id).default([]),
  products: z.array(id).default([]),
  details: localizedText.optional(),
  limits: localizedText.optional(),
  sources: z.array(guideSourceSchema).default([]),
});
export type Organism = z.infer<typeof organismSchema>;
