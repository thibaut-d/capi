import { z } from 'zod';
import { openEnum } from './openEnum';
import { GROWING_MEDIA } from '../guide/things';

export const LOCATION_KINDS = [
  'indoor',
  'outdoor',
  'livingRoom',
  'kitchen',
  'garage',
  'window',
  'terrace',
  'balcony',
  'garden',
  'frontYard',
  'greenhouse',
] as const;

export const ENVIRONMENT_KINDS = [
  'openRoom',
  'shelf',
  'tent',
  'greenhouse',
  'heatedGreenhouse',
  'miniGreenhouse',
  'coldFrame',
  'lowTunnel',
  'openAir',
  'shelter',
  'rooftop',
  'cellar',
  'cabinet',
  'growBox',
  'counterUnit',
  'wall',
] as const;

export const LIGHT_KINDS = ['sun', 'window', 'led', 'fluorescent', 'hps'] as const;
export const isLamp = (kind: string) => ['led', 'fluorescent', 'hps'].includes(kind);

export const CONTAINER_KINDS = [
  'pot',
  'fabricPot',
  'airPot',
  'selfWatering',
  'trough',
  'planter',
  'raisedBed',
  'ground',
  'strawBale',
  'soilBag',
  'reservoir',
  'dutchBucket',
  'tray',
  'bonsaiPot',
  'bottle',
] as const;

export const UNBOUNDED_ENVIRONMENTS = ['openAir', 'rooftop', 'greenhouse', 'heatedGreenhouse'] as const;

const cm = z.number().positive();

export const setupSchema = z.object({
  schemaVersion: z.literal(1),
  location: z
    .object({
      kind: openEnum(LOCATION_KINDS),
      label: z.string().max(60).optional(),
      orientation: z.enum(['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']).optional(),
    })
    .optional(),
  environment: z
    .object({
      kind: openEnum(ENVIRONMENT_KINDS),
      heightCm: cm.optional(),
      usableHeightCm: cm.optional(),
      heated: z.boolean().optional(),
      temporary: z.boolean().optional(),
    })
    .optional(),
  light: z
    .object({
      sources: z
        .array(
          z.object({
            kind: openEnum(LIGHT_KINDS),
            label: z.string().max(60).optional(),
            powerW: z.number().positive().optional(),
            ppfd: z.number().positive().optional(),
            fixtureHeightCm: cm.optional(),
            distanceCm: cm.optional(),
            photoperiodH: z.number().min(0).max(24).optional(),
            directSunHours: z.number().min(0).max(24).optional(),
          }),
        )
        .min(1),
    })
    .optional(),
  container: z
    .object({
      kind: openEnum(CONTAINER_KINDS),
      volumeL: z.number().positive().optional(),
      heightCm: cm.optional(),
      depthCm: cm.optional(),
      count: z.number().int().positive().optional(),
    })
    .refine((c) => !(c.kind === 'ground' && c.volumeL !== undefined), {
      message: 'pas de volume en pleine terre',
      path: ['volumeL'],
    })
    .optional(),
  // Dans quoi poussent les plants du lieu (plusieurs possibles) ; absent ou vide = pas de réponse.
  growingMedia: z.array(openEnum(GROWING_MEDIA)).optional(),
  // « Je ne sais pas », répondu exprès : distinct de l'absence de réponse. Vrai seulement, jamais faux
  // (décocher retire le champ) ; exclusif des milieux, règle tenue par le formulaire.
  growingMediaUnknown: z.literal(true).optional(),
  management: z.object({ pruningAccepted: z.boolean().optional() }).optional(),
});

export type Setup = z.infer<typeof setupSchema>;
