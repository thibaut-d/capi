import { z } from 'zod';
import { access, crop, grade, id, level, localizedText, range, score } from './common';
import { frostLevel, habitTag, levelTag, lightLevel, maturationFrom, species } from './enums';

const scoreBlock = z.object({ score, label: localizedText, why: localizedText.optional(), grade: grade.optional(), caveat: localizedText.nullable().optional(), estimated: z.boolean().optional() });
const textTags = z.object({ text: localizedText, tags: z.array(z.string()).optional() });

export const varietySchema = z.object({
  id, crop, kind: z.enum(['variety', 'infoOnly']).default('variety'), access: access.default('free'), level: level.optional(),
  name: localizedText, subtitle: localizedText, tagline: localizedText.optional(),
  images: z.object({ hero: z.string(), plant: z.string(), fruit: z.string(), fruitCut: z.string(), flower: z.string(), potScale: z.string().nullable().optional(), seedling: z.string().nullable().optional() }),
  annotations: z.array(z.object({ image: z.string(), text: localizedText })).default([]),
  highlights: z.array(z.object({ icon: z.string(), text: localizedText, value: z.string().optional() })).min(1).max(2),
  aliases: z.array(z.string()).default([]),
  related: z.array(id).max(4).default([]),
  scores: z.object({ taste: scoreBlock, heat: scoreBlock, earliness: scoreBlock, ease: scoreBlock, productivity: scoreBlock, smallContainer: scoreBlock, pruning: scoreBlock.optional() }),
  plant: z.object({ heightCm: z.object({ range, note: localizedText.optional() }), widthCm: z.object({ range }).optional(), habit: z.object({ text: localizedText, tag: habitTag }), decorative: z.object({ score, label: localizedText }).optional() }),
  fruit: z.object({ color: textTags.extend({ sequence: z.array(z.string()).optional() }), sizeCm: z.object({ text: localizedText, range }), shape: textTags }),
  taste: z.object({ aromas: textTags, sensation: z.object({ text: localizedText }), uses: textTags }),
  traits: z.object({
    lightNeed: z.object({ level: lightLevel, ppfdMin: z.number().optional(), why: localizedText.optional() }),
    coldTolerance: z.object({ level: levelTag, minNightC: z.number().optional(), why: localizedText.optional() }),
    frostTolerance: z.object({ level: frostLevel, minC: z.number().optional() }).optional(),
    heatTolerance: z.object({ level: levelTag, maxDayC: z.number().optional() }),
    shortSeason: z.object({ level: levelTag }),
    maturationDays: z.object({ range, from: maturationFrom }),
    rootVolume: z.object({ level: levelTag }),
    potMinL: z.object({ value: z.number().positive() }),
    potRecommendedL: z.object({ range }),
    pruningTolerance: z.object({ level: levelTag, note: localizedText.optional() }),
    droughtTolerance: z.object({ level: levelTag }).optional(),
    lateSeason: z.object({ level: levelTag }).optional(),
    perennial: z.object({ value: z.boolean() }),
  }),
  estimated: z.array(z.string()).default([]),
  strengths: z.array(z.object({ icon: z.string(), text: localizedText })).default([]),
  weaknesses: z.array(z.object({ icon: z.string(), text: localizedText })).default([]),
  tips: z.array(z.object({ icon: z.string(), text: localizedText })).min(3).max(5),
  identity: z.object({ origin: localizedText, breeder: localizedText.optional(), highlight: localizedText.optional(), species,
    selectedAt: z.object({ breederId: z.string().optional(), place: localizedText.optional(), refCity: z.string().optional(), zone: z.number().int().min(1).max(14).optional(), environment: z.enum(['field', 'tunnel', 'greenhouse', 'indoor', 'mixed', 'unknown']).default('unknown') }).optional() }),
  summary: localizedText, closing: localizedText.optional(),
  sources: z.array(z.object({ title: z.string(), url: z.string().url(), supports: z.array(z.string()).default([]) })).min(1),
});
export type Variety = z.infer<typeof varietySchema>;
