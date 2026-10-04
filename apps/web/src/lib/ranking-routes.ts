import type { UiKey } from '../i18n/ui';

export const RANKING_ROUTES = {
  bestTaste: { fr: 'meilleurs-gouts', en: 'best-taste', title: 'rankingBestTaste', lead: 'rankingBestTasteLead', icon: 'taste' },
  earliest: { fr: 'plus-precoces', en: 'earliest', title: 'rankingEarliest', lead: 'rankingEarliestLead', icon: 'timer' },
  easiest: { fr: 'plus-faciles', en: 'easiest', title: 'rankingEasiest', lead: 'rankingEasiestLead', icon: 'herb' },
  bestSmallPot: { fr: 'meilleurs-petits-pots', en: 'best-small-pots', title: 'rankingBestSmallPot', lead: 'rankingBestSmallPotLead', icon: 'pot' },
  mostDecorative: { fr: 'plus-decoratifs', en: 'most-ornamental', title: 'rankingMostDecorative', lead: 'rankingMostDecorativeLead', icon: 'flower' },
  bestMild: { fr: 'meilleurs-doux', en: 'best-mild', title: 'rankingBestMild', lead: 'rankingBestMildLead', icon: 'taste' },
  bestSuperhot: { fr: 'meilleurs-superhots', en: 'best-superhots', title: 'rankingBestSuperhot', lead: 'rankingBestSuperhotLead', icon: 'flame' },
} as const satisfies Record<string, { fr: string; en: string; title: UiKey; lead: UiKey; icon: string }>;

export type RankingRouteId = keyof typeof RANKING_ROUTES;
