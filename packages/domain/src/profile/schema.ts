// Le profil (spec moteur § 4) : un seul par appareil, rempli au moment où il sert, jamais envoyé.
import { z } from 'zod';

export const HEAT_BANDS = ['mild', 'medium', 'hot', 'superhot'] as const;
const band = z.enum(HEAT_BANDS);
export const profileSchema = z.object({
  schemaVersion: z.literal(1),
  city: z.object({ name: z.string(), country: z.string() }).optional(),
  heat: z.tuple([band, band]).refine(([a, b]) => HEAT_BANDS.indexOf(a) <= HEAT_BANDS.indexOf(b), 'force : de … à …').optional(),
  // undefined : jamais réglé (goût puis productivité) ; null : « peu importe » choisi (productivité d'abord).
  taste: z.tuple([z.number().int().min(1).max(5), z.number().int().min(1).max(5)]).refine(([a, b]) => a <= b, 'goût : de … à …').nullable().optional(),
  decorative: z.boolean().optional(),
  means: z.object({ earlyStart: z.boolean().optional(), shelter: z.boolean().optional(), overwinter: z.boolean().optional() }),
  updatedAt: z.iso.datetime(),
});
export type Profile = z.infer<typeof profileSchema>;
export type HeatBand = (typeof HEAT_BANDS)[number];
export interface ProfileRepo { get(): Promise<Profile | undefined>; put(p: Profile): Promise<void> }
