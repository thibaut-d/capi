import { z } from 'zod';
export const imageEntrySchema = z.object({
  path: z.string(), alt: z.object({ fr: z.string(), en: z.string().optional() }),
  license: z.enum(['CC0', 'CC-BY-4.0', 'CC-BY-SA-4.0', 'CC-BY-2.0', 'CC-BY-2.5', 'CC-BY-3.0', 'CC-BY-SA-3.0', 'CC-BY-SA-2.0', 'CC-BY-SA-3.0-DE', 'public-domain', 'generated']),
  author: z.string(), sourceUrl: z.string().url().optional(), prompt: z.string().optional(),
  /** Dessin généré sans morphologie attestée pour la variété. */
  indicative: z.boolean().optional(),
  /** Image hors charte en attente de remplacement : gardée au manifeste, jamais affichée. */
  retired: z.boolean().optional(),
  width: z.number().int(), height: z.number().int(),
}).refine((e) => e.license !== 'generated' || !!e.prompt, 'une image générée porte son prompt')
  .refine((e) => !e.indicative || e.license === 'generated', 'un dessin indicatif porte la licence generated')
  .refine((e) => e.license === 'generated' || !!e.sourceUrl, 'une image libre porte son URL');
export const imagesManifestSchema = z.array(imageEntrySchema);
export type ImageEntry = z.infer<typeof imageEntrySchema>;
