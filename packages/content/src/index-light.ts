import type { Variety } from '../schemas/variety';
import type { LocalizedText } from '../schemas/common';

/**
 * L'index léger servi à l'application (`/varieties.index.json`, pré-caché) : de quoi dessiner une
 * carte (structure v4 § 1) et filtrer, jamais les textes longs. Une fiche « information seulement »
 * (`kind: infoOnly`) n'a ni plante, ni traits, ni notes : ces champs y sont absents.
 */
export type VarietyIndexEntry = {
  id: string; crop: string; kind: string; name: LocalizedText; access: string;
  species?: string; heightCm?: [number, number]; maturationDays?: [number, number];
  scores: Record<string, number>; tier?: string; level?: number;
};

export function buildVarietyIndex(varieties: Variety[]): VarietyIndexEntry[] {
  return varieties.map((v) => ({
    id: v.id, crop: v.crop, kind: v.kind, name: v.name, access: v.access,
    ...(v.chili ? { species: v.chili.species } : {}),
    ...(v.plant ? { heightCm: v.plant.heightCm.range } : {}),
    ...(v.traits ? { maturationDays: v.traits.maturationDays.range } : {}),
    scores: Object.fromEntries(Object.entries(v.scores ?? {}).flatMap(([k, s]) => (s ? [[k, s.score]] : []))),
    ...(v.market ? { tier: v.market.tier } : {}),
    ...(v.level !== undefined ? { level: v.level } : {}),
  }));
}
