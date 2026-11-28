// La définition d'une culture (docs/content/variety-card-structure.md § 4.3) : les axes de notes et
// leurs libellés fermés, l'échelle de force, les repères d'échelle, la règle du niveau, les filtres.
// Tout ce qui est commun à toutes les fiches d'une culture vit ici, jamais dans une fiche.
import { z } from 'zod';
import { localizedText, score } from './common';
import { aromaTag, iconName, shapeTag, species, supplierType } from './enums';

/**
 * Les deux écrans de notes de § 3 bis : « Le piment » (goût, force) et « La culture » (les cinq
 * autres). Ce sont les clés de `axisGroups` du § 4.3.
 */
export const axisScreen = z.enum(['pepper', 'growing']);

export const cropAxisSchema = z.object({
  key: z.string(),
  label: localizedText,
  icon: iconName,
  screen: axisScreen,
  // Liste fermée : c'est le vocabulaire de l'axe. Cinq entrées quand l'axe ne note qu'en paliers
  // entiers (§ 3.1) ; **neuf** quand il note en demi-paliers — c'est le cas de la force, dont la
  // liste fermée est exactement celle de `heatScale` (1 · 1,5 · 2 … 5), sans quoi quatre tranches
  // de SHU seraient impubliables. Le validateur vérifie cette égalité.
  // Le fichier de scores peut orner le libellé (« ~ » d'une note d'espèce, « (annoncé) » d'un
  // chiffre vendeur) ; la fiche recopie le libellé du fichier de scores, jamais celui-ci.
  labels: z.array(localizedText).refine(
    (l) => l.length === 5 || l.length === 9,
    'liste fermée : 5 libellés (un par palier entier) ou 9 (un par demi-palier, comme la force)',
  ),
  // La force n'est jamais un bonus : elle se confronte à la préférence du lecteur (§ 4.1).
  preferenceOnly: z.boolean().optional(),
});
export type CropAxis = z.infer<typeof cropAxisSchema>;

/** SHU (borne basse de la fourchette) → score de force et son mot fixe (§ 7 du design). */
export const heatScaleStepSchema = z.object({ minShu: z.number().nonnegative(), score, label: localizedText });

export const scaleReferenceSchema = z.object({ maxCm: z.number().positive(), ref: localizedText });

const reasoned = <T extends z.ZodRawShape>(shape: T) =>
  z.object({ ...shape, reason: z.string().min(10), sources: z.array(z.string()).optional() });
const light4 = z.enum(['low', 'medium', 'high', 'veryHigh']);
const level3 = z.enum(['low', 'medium', 'high']);
const pair = z.tuple([z.number(), z.number()]);

/**
 * Les seuils et estimations du moteur (spec moteur §§ 3, 5) : jamais dans le code. Chaque entrée dit
 * pourquoi (`reason`) et, si elle est sourcée, d'où (`sources`, clés de short-season-notes et consorts).
 */
export const engineSchema = z.object({
  season: reasoned({
    gddBaseC: z.number(), gddPerDay: z.number().positive(), comfortMargin: z.number().min(1),
    transplantAfterFrostDays: z.number().int().nonnegative(), nightMinC: z.number(), seedlingAgeDays: z.number().int().positive(),
  }),
  frost: reasoned({ tnThresholdC: z.number() }),
  heat: reasoned({ warnBelowC: z.number(), noBelowC: z.number() }),
  earlyStart: reasoned({ gddSaved: z.number().nonnegative(), extraSeedlingDays: z.number().int().nonnegative() }),
  shelter: reasoned({ extendDays: z.number().int().nonnegative(), tempGainC: z.number().nonnegative() }),
  lateSeason: reasoned({ gddBaseC: z.number() }),
  overwinter: reasoned({ needGdd: pair }),
  potFromSmallContainerScore: reasoned({ byScore: z.record(z.string(), z.number().positive()) }),
  lightLevels: reasoned({
    byLedPpfd: z.array(z.object({ minPpfd: z.number().nonnegative(), level: light4 })).min(1),
    windowSouth: z.enum(['low', 'medium']), windowOther: z.literal('low'),
  }),
  estimates: z.array(z.object({
    species: z.string(), season: pair.optional(), heat: level3.optional(), lateSeason: z.boolean().optional(),
    overwinter: z.boolean().optional(), heightCm: pair.optional(), light: light4.optional(),
    reason: z.string().min(10), sources: z.array(z.string()).optional(),
  })).min(1),
});

export const cropSchema = z.object({
  id: z.literal('chili'),
  name: localizedText,
  icon: iconName,
  axes: z.array(cropAxisSchema).min(1),
  heatScale: z.array(heatScaleStepSchema).min(1),
  // Ancre de comparaison par palier (« 5 » → « 50 × un jalapeño ») : jamais saisie dans une fiche.
  heatAnchors: z.record(z.string(), z.string()).default({}),
  // Repères affichés à côté d'une valeur (« comme une grosse fraise »), par unité.
  scaleReferences: z.object({
    fruitSizeCm: z.array(scaleReferenceSchema).default([]),
    plantHeightCm: z.array(scaleReferenceSchema).default([]),
  }).default({ fruitSizeCm: [], plantHeightCm: [] }),
  // § 0.2 : ce qui fait une variété « courante ». `countTypes` exclut les places de marché.
  tierRule: z.object({
    commonMinSuppliers: z.number().int().positive(),
    commonMinBestsellerProducers: z.number().int().positive(),
    countTypes: z.array(supplierType).min(1),
  }),
  filters: z.array(z.string()).default([]),
  rankings: z.array(z.object({
    id: z.string(),
    axis: z.string().optional(),
    trait: z.string().optional(),
    where: z.record(z.string(), z.object({ min: z.number().optional(), max: z.number().optional() })).optional(),
  })).default([]),
  // Énumérations propres à la culture (§ 4.2) : redites du code pour qu'un lecteur de la donnée les
  // voie ; le validateur refuse tout écart avec schemas/enums.ts.
  enums: z.object({
    aromaTag: z.array(aromaTag),
    shapeTag: z.array(shapeTag),
    species: z.array(species),
  }).optional(),
  engine: engineSchema.optional(),
});
export type Crop = z.infer<typeof cropSchema>;
