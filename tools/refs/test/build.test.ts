import { describe, expect, it } from 'vitest';
import { num } from '../src/climate/build';

describe('num', () => {
  it('case vide -> null', () => { expect(num('')).toBeNull(); });
  it('absente -> null', () => { expect(num(undefined)).toBeNull(); });
  it('zéro réel -> 0, pas null', () => { expect(num('0')).toBe(0); });
  it('décimal -> nombre', () => { expect(num('12.5')).toBe(12.5); });
  it('non numérique -> null', () => { expect(num('abc')).toBeNull(); });
});
