import { describe, expect, it } from 'vitest';
import { classify } from '../src/climate/classify';
const nice = { tn: [5.8, 6.2, 8.1, 10.5, 14.1, 17.7, 20.5, 21.1, 17.9, 14.2, 9.9, 6.7], tx: [13.3, 13.6, 15.5, 17.6, 21.1, 24.8, 27.6, 27.9, 24.8, 21.0, 16.8, 14.0], tm: [9.5, 9.9, 11.8, 14.1, 17.6, 21.3, 24.1, 24.5, 21.4, 17.6, 13.4, 10.4], pr: [69, 45, 39, 69, 45, 34, 12, 18, 73, 133, 104, 92] };
const rovaniemi = { tn: [-15, -14.5, -10, -4, 2, 8, 11, 9.5, 4.5, -1, -7, -12], tx: [-7, -6, -1, 4, 11, 17, 20, 17, 11, 3, -3, -6], tm: [-11, -10, -5.5, 0, 6.5, 12.5, 15.5, 13, 7.5, 1, -5, -9], pr: [40, 33, 32, 32, 40, 55, 70, 65, 50, 55, 50, 45] };
describe('classify', () => {
  it('range Nice en E1 × H0, zone 1', () => { expect(classify({ lat: 43.7, alt: 10 }, nice)).toMatchObject({ E: 'E1', H: 'H0', zone: 1 }); });
  it('range Rovaniemi en E4 × H2, zone 9, jours longs', () => { const r = classify({ lat: 66.5, alt: 100 }, rovaniemi); expect(r).toMatchObject({ E: 'E4', H: 'H2', zone: 9 }); expect(r.mods).toContain('jours longs'); });
});
