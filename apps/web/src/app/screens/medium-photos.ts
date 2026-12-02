import type { GROWING_MEDIA } from '@capi/domain';

/**
 * Les cinq photos de la question « Dans quoi poussent tes plants ? » et leur provenance. Copie des entrées de
 * `packages/content/images.json` (l'appli ne charge pas le manifeste entier) ; `medium-photos.test.ts` vérifie
 * qu'elle reste identique au manifeste.
 */
export type MediumPhoto = { path: string; author: string; license: string; sourceUrl: string };

export const MEDIUM_PHOTOS: Record<(typeof GROWING_MEDIA)[number], MediumPhoto> = {
  pottingMix: { path: 'things/terreau/hero.webp', author: 'Chris Radcliff (recadrée par Daniel Case)', license: 'CC-BY-SA-2.0', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Potting_soil.jpg' },
  coco: { path: 'things/fibre-de-coco/hero.webp', author: 'MatiasMiika', license: 'CC-BY-3.0', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Brick_of_coco_coir.JPG' },
  livingSoil: { path: 'things/lombricompost/hero.webp', author: 'Red58bill', license: 'CC-BY-3.0', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Worm.casts.jpg' },
  hydro: { path: 'things/hydroponie/hero.webp', author: 'Banana patrol', license: 'CC-BY-SA-3.0', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Roots_of_a_hydroponically-grown_plant.jpg' },
  ground: { path: 'things/pleine-terre/hero.webp', author: 'Senesh Dewmina', license: 'CC-BY-SA-4.0', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Little_Bell_pepper_plants.jpg' },
};

export const mediumPhotoSrc = (photo: MediumPhoto): string => `/images/${photo.path}`;
/** « CC-BY-SA-2.0 » → « CC BY-SA 2.0 ». */
export const licenseLabel = (license: string): string => license.replace(/^CC-/, 'CC ').replace(/-(\d)/, ' $1');
