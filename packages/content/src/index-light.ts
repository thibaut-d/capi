import { toVarietyCard } from '@capi/domain';
import type { Variety } from '../schemas/variety';
import type { LocalizedText } from '../schemas/common';

/**
 * L'index léger servi à l'application (`/varieties.index.json`, pré-caché) : de quoi dessiner une
 * carte (structure v4 § 1) et filtrer, jamais les textes longs. Une fiche « information seulement »
 * (`kind: infoOnly`) n'a ni plante, ni traits, ni notes : ces champs y sont absents.
 *
 * Il part de la **même projection** que la carte (`toVarietyCard`, `packages/domain/src/card`) et
 * en diffère sur trois points seulement, pour rester petit et servir le moteur : il garde `name`
 * localisé (un seul fichier pour toutes les langues) et **toutes** les notes, et il enlève ce qui
 * ne sert qu'à l'affichage (photo, arômes, port, particularités, obtenteur, F1).
 */
export type VarietyIndexEntry = {
  id: string; crop: string; kind: string; name: LocalizedText; access: string;
  species?: string; heightCm?: [number, number]; maturationDays?: [number, number];
  scores: Record<string, number>; tier?: string; level?: number;
};

export function buildVarietyIndex(varieties: Variety[]): VarietyIndexEntry[] {
  return varieties.map((v) => {
    const card = toVarietyCard(v);
    return {
      id: card.id, crop: v.crop, kind: card.kind, name: v.name, access: v.access,
      ...(card.species ? { species: card.species } : {}),
      ...(card.heightCm ? { heightCm: [...card.heightCm] as [number, number] } : {}),
      ...(card.maturationDays ? { maturationDays: [...card.maturationDays.range] as [number, number] } : {}),
      scores: Object.fromEntries(Object.entries(v.scores ?? {}).flatMap(([k, s]) => (s ? [[k, s.score]] : []))),
      ...(card.tier ? { tier: card.tier } : {}),
      ...(v.level !== undefined ? { level: v.level } : {}),
    };
  });
}
