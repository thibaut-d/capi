import { describe, expect, it } from 'vitest';
import { fromNorthFrame, dailySeries, estimateFrost, firstDayAtLeast, gdd, nearestCity, toNorthFrame, type ClimateCity } from '../src/recommend/climate';

const flat = (v: number) => Array(12).fill(v) as number[];
const lyonTm = [3.6, 4.8, 8.6, 11.8, 15.9, 19.8, 22.4, 22, 17.9, 13.6, 8, 4.4];

describe('climat', () => {
  it('isole les séries quotidiennes et suit les corrections des températures mensuelles', () => {
    const months = flat(12);
    dailySeries(months)[15] = 99;
    expect(dailySeries(months)[15]).toBe(12);
    months[0] = 8;
    expect(dailySeries(months)[15]).toBe(8);
    expect(dailySeries(flat(12))[15]).toBe(12);
  });
  it('dailySeries : 365 jours, valeur du mois au 15', () => {
    const s = dailySeries(lyonTm);
    expect(s).toHaveLength(365);
    expect(s[15]).toBeCloseTo(3.6, 5);   // 16 janvier (jour 0-based 15) = milieu de janvier
    expect(s[196]).toBeCloseTo(22.4, 5); // milieu de juillet
  });
  it('gdd : 20 °C constants, base 10, jours 100 à 110 inclus = 110', () => {
    expect(gdd(flat(20), 100, 110, 10)).toBeCloseTo(110, 5);
    expect(gdd(flat(20), 100, 110, 10, 2)).toBeCloseTo(132, 5);
    expect(gdd(flat(5), 1, 365, 10)).toBe(0);
  });
  it('firstDayAtLeast : jamais atteint → null', () => {
    expect(firstDayAtLeast(dailySeries(flat(8)), 10)).toBeNull();
  });
  it('estimateFrost : pas de gel sous les tropiques', () => {
    expect(estimateFrost(flat(20), 4)).toEqual({ last: null, first: null });
  });
  it('estimateFrost : printemps puis automne en climat tempéré', () => {
    const f = estimateFrost([-1, 0, 2, 5, 9, 12, 14, 14, 11, 7, 3, 0], 4);
    expect(f.last).toBeGreaterThan(60);
    expect(f.last).toBeLessThan(120);
    expect(f.first).toBeGreaterThan(290);
  });
  it('estimateFrost : la première gelée tombe après le 31 décembre (hiver doux, le plus froid en janvier)', () => {
    // Revue finale I1 : Pretoria, Alger, Penzance… étaient marquées « sans gel ».
    const f = estimateFrost([4.8, 5.5, 7, 9, 11, 13, 14, 14, 12, 9, 7, 5.5], 5);
    expect(f.first).not.toBeNull();
    expect(f.first!).toBeLessThan(20);
    expect(f.last!).toBeGreaterThan(f.first!);
    expect(f.last!).toBeLessThan(60);
  });
  it('estimateFrost : gel toute l’année (La Paz) dit allYear ; seul le jour le plus froid touche le seuil (Antalya) : une date', () => {
    expect(estimateFrost([4, 4, 3, 1, -2, -4, -4, -3, -1, 1, 2, 3], 5)).toEqual({ last: null, first: null, allYear: true });
    const antalya = estimateFrost([5, 5.5, 7, 10, 14, 18, 21, 21, 17, 13, 9, 6.5], 5);
    expect(antalya.last).toBe(antalya.first);
    expect(antalya.allYear).toBeUndefined();
  });
  it('toNorthFrame : décale le sud de six mois', () => {
    const hobart: ClimateCity = { name: 'Hobart', country: 'AU', lat: -42.9, lon: 147.3, alt: 50, south: true,
      tn: [12, 12, 11, 9, 7, 5, 4, 5, 6, 8, 9, 11], tm: flat(12), lastFrost: 206, firstFrost: 169, frostBasis: 'measured' };
    const n = toNorthFrame(hobart);
    expect(n.tn[0]).toBe(4);
    expect(n.lastFrost).toBe(23);
    expect(n.firstFrost).toBe(351);
    for (let day = 1; day <= 365; day++) {
      const north = toNorthFrame({ ...hobart, firstFrost: day });
      expect(fromNorthFrame(hobart, north.firstFrost!)).toBe(day);
    }
    expect(fromNorthFrame(hobart, -1)).toBe(182);
    expect(fromNorthFrame(hobart, 366)).toBe(184);
  });
  it('nearestCity', () => {
    const a = { lat: 45, lon: 5 } as ClimateCity, b = { lat: 48, lon: 2 } as ClimateCity;
    expect(nearestCity([a, b], 47.9, 2.1)).toBe(b);
  });
  it('trouve aussi la ville voisine de l’autre côté de l’antiméridien', () => {
    const near = { lat: -17, lon: 179 }, far = { lat: -17, lon: -170 };
    expect(nearestCity([far, near], -17, -179)).toBe(near);
  });
});
