// Les pages « Ce qu'on met dans le pot » : tables de clés i18n par énumération et libellés des puces.
// Les ids (`aerate`, `pottingMix`…) ne sont jamais localisés ; seul leur libellé l'est (AGENTS.md § 7).
import type { GrowingMedium, ThingUse } from '@capi/domain';
import type { ThingFiltersLabels } from '../app/islands/ThingFilters';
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
