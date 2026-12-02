import type { Setup } from '../setup/schema';
import type { ChapterId } from './families';
import { GROWING_MEDIA, type GrowingMedium } from './things';

// « Pour toi » dans Explorer (décision du propriétaire du 2026-12-02) : le milieu de culture du
// setup désigne le chapitre du guide qui le concerne. Un milieu inconnu (`openEnum`) ne désigne rien.

/** Le chapitre d'Explorer de chaque milieu : terreau et coco ensemble, sol vivant et pleine terre ensemble. */
export const CHAPTER_FOR_MEDIUM: Record<GrowingMedium, ChapterId> = {
  pottingMix: 'terreau-coco',
  coco: 'terreau-coco',
  livingSoil: 'sol-vivant-pleine-terre',
  ground: 'sol-vivant-pleine-terre',
  hydro: 'hydro-aquaponie',
};

const isMedium = (value: string): value is GrowingMedium => (GROWING_MEDIA as readonly string[]).includes(value);

/** Les milieux connus de tous les setups reçus, sans doublon, dans l'ordre de `GROWING_MEDIA`. */
export function setupsMedia(setups: readonly Setup[]): GrowingMedium[] {
  const declared = new Set(setups.flatMap((setup) => setup.growingMedia ?? []));
  return GROWING_MEDIA.filter((medium) => declared.has(medium));
}

/** Les chapitres désignés par ces milieux, sans doublon. */
export function chaptersForMedia(media: readonly string[]): ChapterId[] {
  return [...new Set(media.filter(isMedium).map((medium) => CHAPTER_FOR_MEDIUM[medium]))];
}

export type OrderedChapter = { id: ChapterId; forYou: boolean };

/** Les chapitres d'une famille : ceux du milieu de l'utilisateur d'abord (« pour toi »), l'ordre du plan sinon. */
export function orderChaptersForMedia(chapters: readonly ChapterId[], media: readonly string[]): OrderedChapter[] {
  const mine = new Set(chaptersForMedia(media));
  const marked = chapters.map((id) => ({ id, forYou: mine.has(id) }));
  return [...marked.filter((chapter) => chapter.forYou), ...marked.filter((chapter) => !chapter.forYou)];
}
