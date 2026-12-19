import { expect, it } from 'vitest';
import { compareLimit, excessOverLimit } from '../src/setup/limits';

it('distingue les montants inconnus, gratuits, égaux, dépassés et invalides', () => {
  expect(compareLimit('', '5')).toBe('unset');
  expect(compareLimit('0', ' ')).toBe('unknown');
  expect(compareLimit('0', '0')).toBe('within');
  expect(compareLimit('12,50', '12.5')).toBe('within');
  expect(compareLimit('12,50', '12.51')).toBe('over');
  expect(compareLimit('0', '-1')).toBe('invalid');
  expect(compareLimit('abc', '')).toBe('invalid');
});

it('ne propose un écart que pour un dépassement chiffré', () => {
  expect(excessOverLimit('10,5', '11')).toBe(0.5);
  expect(excessOverLimit('0', '20')).toBe(20);
  for (const value of ['', '10', '7', '-2']) expect(excessOverLimit('10', value)).toBeNull();
});
