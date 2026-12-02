// La taille d'une bête, écrite pour la langue du lecteur (virgule décimale en français) : un seul
// endroit, utilisé par la fiche d'une bête et par la grille des sosies. Fonctions pures, testées.
import type { UiKey } from '../i18n/ui';

type Translate = (key: UiKey) => string;

/** « 1,6 à 6 mm » (fr), « 1.6 to 6 mm » (en) ; une seule valeur quand le minimum égale le maximum. */
export function sizeLabel([min, max]: readonly [number, number], lang: string, T: Translate): string {
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 });
  return (min === max ? T('sizeMmOne') : T('sizeMmRange')).replace('{min}', number.format(min)).replace('{max}', number.format(max));
}

/**
 * Pour chaque bête d'un lot, sa taille maximale rapportée à la plus grande du lot (0 à 1) : la barre
 * d'échelle sous chaque photo rend la comparaison possible côte à côte. Arrondi à 0,01.
 */
export function sizeScales(sizes: readonly (readonly [number, number])[]): number[] {
  const largest = Math.max(...sizes.map(([, max]) => max));
  if (!(largest > 0)) return sizes.map(() => 1);
  return sizes.map(([, max]) => Math.round((max / largest) * 100) / 100);
}
