// Les pages « Ce qu'on met dans le pot » : tables de clés i18n par énumération et libellés des puces.
// Les ids (`aerate`, `pottingMix`…) ne sont jamais localisés ; seul leur libellé l'est (AGENTS.md § 7).
import type { GrowingMedium, ThingUse } from '@capi/domain';
import type { UiKey } from '../i18n/ui';

type Translate = (key: UiKey) => string;

export const THING_USE_KEY: Record<ThingUse, UiKey> = {
  aerate: 'thingUseAerate', retain: 'thingUseRetain', feed: 'thingUseFeed',
  topdress: 'thingUseTopdress', correctPh: 'thingUseCorrectPh', protect: 'thingUseProtect',
};
export const GROWING_MEDIUM_KEY: Record<GrowingMedium, UiKey> = {
  pottingMix: 'mediumPottingMix', coco: 'mediumCoco', livingSoil: 'mediumLivingSoil', hydro: 'mediumHydro', ground: 'mediumGround',
};
/** Pictogramme du CSS par usage : un mot-clé seul ne se lit pas vite, le picto aide l'enfant comme l'expert. */
export const THING_USE_ICON: Record<ThingUse, string> = {
  aerate: 'cube', retain: 'droplet', feed: 'leaf', topdress: 'plant', correctPh: 'flask', protect: 'shield',
};

/** Le picto de « À quoi ça sert » : celui de l'usage s'il n'y en a qu'un, sinon un picto neutre (jamais celui du premier). */
export const usesIcon = (uses: readonly ThingUse[]): string => (uses.length === 1 ? THING_USE_ICON[uses[0]!] : 'check');

export type ThingFiltersLabels = {
  usesLegend: string;
  mediaLegend: string;
  empty: string;
  showAll: string;
  /** « {n} fiches » : annoncé aux lecteurs d'écran à chaque changement. */
  count: string;
  countOne: string;
  uses: Record<ThingUse, string>;
  media: Record<GrowingMedium, string>;
};

export const thingFilterLabels = (T: Translate): ThingFiltersLabels => ({
  usesLegend: T('thingWhatFor'),
  mediaLegend: T('thingWhichMedium'),
  empty: T('thingsEmpty'),
  showAll: T('thingsShowAll'),
  count: T('thingsCount'),
  countOne: T('thingsCountOne'),
  uses: Object.fromEntries(Object.entries(THING_USE_KEY).map(([use, key]) => [use, T(key)])) as Record<ThingUse, string>,
  media: Object.fromEntries(Object.entries(GROWING_MEDIUM_KEY).map(([medium, key]) => [medium, T(key)])) as Record<GrowingMedium, string>,
});

/** « Tous les milieux » quand la fiche n'en nomme aucun, sinon les noms joints. */
export const mediaLabel = (media: GrowingMedium[], T: Translate): string =>
  media.length === 0 ? T('allMedia') : media.map((medium) => T(GROWING_MEDIUM_KEY[medium])).join(', ');
