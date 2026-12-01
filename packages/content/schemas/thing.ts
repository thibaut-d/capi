import { z } from 'zod';
import { grade, id, localizedText } from './common';
import { growingMedium, thingUse } from './enums';

/** Une source d'une fiche du Guide visuel (chose ou organisme) : lue, gradée A à E. L'url peut manquer (livre, communication). */
export const guideSourceSchema = z.strictObject({ label: z.string().min(1), url: z.url().optional(), grade });
export const guideStatus = z.enum(['draft', 'published']);

/**
 * Une chose qu'on met dans le pot ou le sol (perlite, vermiculite, marc de café…). Fiche visuelle :
 * une image, une microphrase d'usage (`lead`), les usages en pictos, la limite à connaître ; le
 * reste (`measures`, `details`) est replié pour l'expert. Une fiche `published` porte au moins une
 * source — le validateur le vérifie (docs/content/REDACTION.md § 7).
 */
export const thingSchema = z.strictObject({
  id, title: localizedText, synonyms: z.array(z.string().min(1)).default([]),
  status: guideStatus.default('draft'),
  image: z.string().min(1),
  lead: localizedText,
  uses: z.array(thingUse).min(1),
  // Vide = convient à tous les milieux.
  media: z.array(growingMedium).default([]),
  limit: localizedText,
  safety: localizedText.optional(),
  measures: z.array(z.strictObject({
    label: localizedText, value: z.string().min(1), unit: z.string().min(1).optional(), conditions: localizedText,
    source: z.strictObject({ label: z.string().min(1), url: z.url(), grade }),
  })).default([]),
  details: localizedText.optional(),
  compareWith: z.array(id).default([]),
  organisms: z.array(id).default([]),
  sources: z.array(guideSourceSchema).default([]),
});
export type Thing = z.infer<typeof thingSchema>;
