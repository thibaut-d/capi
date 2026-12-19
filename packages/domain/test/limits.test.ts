import { expect, it } from 'vitest';
import { compareLimit } from '../src/setup/limits';

it('distingue les montants inconnus, gratuits, égaux, dépassés et invalides', () => {
  expect(compareLimit('', '5')).toBe('unset');
  expect(compareLimit('0', ' ')).toBe('unknown');
  expect(compareLimit('0', '0')).toBe('within');
  expect(compareLimit('12,50', '12.5')).toBe('within');
  expect(compareLimit('12,50', '12.51')).toBe('over');
  expect(compareLimit('0', '-1')).toBe('invalid');
  expect(compareLimit('abc', '')).toBe('invalid');
});
