import { describe, expect, it } from 'vitest';
import { km } from '../src/climate/geo';

describe('km', () => {
  it('Paris–Berlin ≈ 878 km', () => {
    expect(km({ lat: 48.8566, lon: 2.3522 }, { lat: 52.52, lon: 13.405 })).toBeCloseTo(878, -1);
  });
  it('symétrique, nulle sur place', () => {
    const a = { lat: 43.7, lon: 7.27 }, b = { lat: 43.3, lon: 5.37 };
    expect(km(a, b)).toBeCloseTo(km(b, a), 9);
    expect(km(a, a)).toBe(0);
  });
});
