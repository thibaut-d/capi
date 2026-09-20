import type { Variety } from '../schemas/variety';
import type { LocalizedText } from '../schemas/common';
export type VarietyIndexEntry = { id: string; crop: string; name: LocalizedText; species: string; heightCm: [number, number]; maturationDays: [number, number]; scores: Record<string, number>; access: string; level?: number };
export function buildVarietyIndex(varieties: Variety[]): VarietyIndexEntry[] {
  return varieties.map((v) => ({
    id: v.id, crop: v.crop, name: v.name, species: v.identity.species,
    heightCm: v.plant.heightCm.range, maturationDays: v.traits.maturationDays.range,
    scores: Object.fromEntries(Object.entries(v.scores).flatMap(([k, s]) => (s ? [[k, s.score]] : []))),
    access: v.access, ...(v.level !== undefined ? { level: v.level } : {}),
  }));
}
