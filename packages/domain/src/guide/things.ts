// Filtre du catalogue « Ce qu'on met dans le pot ». Le domaine n'importe pas `@capi/content`
// (AGENTS.md § 6, règle 1) : il déclare ses propres listes, égales aux ids figés des schémas.
// Un test de `apps/web/src/lib/` vérifie qu'elles ne dérivent pas de `thingUse` et `growingMedium`.

/** À quoi sert une chose : aérer, retenir l'eau, nourrir, nourrir en surface, corriger le pH, protéger. */
export const THING_USES = ['aerate', 'retain', 'feed', 'topdress', 'correctPh', 'protect'] as const;
export type ThingUse = (typeof THING_USES)[number];

/** Le milieu de culture : terreau, coco, sol vivant, hydro, pleine terre. */
export const GROWING_MEDIA = ['pottingMix', 'coco', 'livingSoil', 'hydro', 'ground'] as const;
export type GrowingMedium = (typeof GROWING_MEDIA)[number];

/** Ce que le filtre lit d'une chose. */
export type ThingCard = { id: string; uses: ThingUse[]; media: GrowingMedium[] };
export type ThingFilter = { uses: ThingUse[]; media: GrowingMedium[] };

/**
 * Les choses retenues : tous les usages demandés (ET), au moins un des milieux demandés (OU).
 * Une chose sans `media` convient à tous les milieux. Un filtre vide garde tout, dans l'ordre reçu.
 */
export function filterThings<T extends ThingCard>(things: T[], filter: ThingFilter): T[] {
  return things.filter((thing) => {
    if (!filter.uses.every((use) => thing.uses.includes(use))) return false;
    if (filter.media.length === 0 || thing.media.length === 0) return true;
    return filter.media.some((medium) => thing.media.includes(medium));
  });
}
