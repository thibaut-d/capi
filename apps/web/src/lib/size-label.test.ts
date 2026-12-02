import { describe, expect, it } from 'vitest';
import { t } from '../i18n/ui';
import { sizeLabel, sizeScales } from './size-label';

describe('étiquette de taille d’une bête', () => {
  it('écrit la décimale à la française, avec une virgule', () => {
    expect(sizeLabel([1.6, 6], 'fr', t('fr'))).toBe('1,6 à 6 mm');
  });
  it('garde le point en anglais', () => {
    expect(sizeLabel([1.6, 6], 'en', t('en'))).toBe('1.6 to 6 mm');
  });
  it('n’écrit qu’une valeur quand le minimum égale le maximum', () => {
    expect(sizeLabel([2, 2], 'fr', t('fr'))).toBe('2 mm');
  });
  it('écrit un entier sans décimale', () => {
    expect(sizeLabel([1, 3], 'fr', t('fr'))).toBe('1 à 3 mm');
  });
});

describe('échelle relative des sosies', () => {
  it('rapporte la taille maximale de chacun à la plus grande du lot', () => {
    expect(sizeScales([[1.6, 6], [0.5, 3], [10, 20]])).toEqual([0.3, 0.15, 1]);
  });
  it('donne 1 à un lot d’une seule bête, et n’échoue pas sur une taille nulle', () => {
    expect(sizeScales([[2, 4]])).toEqual([1]);
    expect(sizeScales([[0, 0]])).toEqual([1]);
  });
});
