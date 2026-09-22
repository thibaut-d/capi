import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { cityAlt, matchCity, parseGeonames } from '../src/climate/sources/geonames';

const text = readFileSync(new URL('./fixtures/geonames-cities.txt', import.meta.url), 'utf8');

describe('parseGeonames', () => {
  it('ne garde que le pays demandé, colonnes du dump (id, name, asciiname, alternatenames, lat, lon, admin1, population, dem)', () => {
    const us = parseGeonames(text, 'US');
    expect(us).toHaveLength(7);
    expect(us[3]).toEqual({ id: 4560349, name: 'Philadelphia', ascii: 'Philadelphia', alternates: ['Philadelphie'], lat: 39.95238, lon: -75.16362, country: 'US', admin1: 'PA', population: 1573916, dem: 8 });
    expect(us[5]!.alternates).toEqual([]);
    expect(parseGeonames(text, 'CA').map((c) => c.name)).toEqual(['Montréal']);
    expect(parseGeonames(text, 'FR')).toEqual([]);
  });
});

describe('matchCity', () => {
  const us = parseGeonames(text, 'US');
  it('nom, asciiname ou nom alternatif (noms français du CSV)', () => {
    expect(matchCity('Philadelphie', us)?.id).toBe(4560349);
    expect(matchCity('Philadelphia', us)?.id).toBe(4560349);
    expect(matchCity('Montréal', us)).toBeUndefined();
  });
  it('homonymes : code d’État entre parenthèses, sinon latitude du CSV, sinon la plus peuplée', () => {
    expect(matchCity('Portland (OR)', us)?.id).toBe(5746545);
    expect(matchCity('Portland (ME)', us)?.id).toBe(4975802);
    expect(matchCity('Portland', us)?.id).toBe(5746545);
    expect(matchCity('Portland', us, { lat: 43.7 })?.id).toBe(4975802);
    expect(matchCity('Washington', us)?.admin1).toBe('DC');
    expect(matchCity('Washington', us, { lat: 37.1 })?.admin1).toBe('UT');
    expect(matchCity('Kansas City', us)?.admin1).toBe('MO');
    expect(matchCity('Kansas City (KS)', us)?.admin1).toBe('KS');
    expect(matchCity('Birmingham (Alabama)', us)).toBeUndefined();   // parenthèse ignorée, Birmingham absent du fixture
    expect(matchCity('Portland (XX)', us)).toBeUndefined();
  });
  it('parenthèse = code du pays (« Queenstown (NZ) ») ignorée ; autre nom entre parenthèses essayé si le premier ne donne rien', () => {
    expect(matchCity('Portland (US)', us)?.id).toBe(5746545);
    expect(matchCity('Portland (US)', us, { lat: 43.7 })?.id).toBe(4975802);
    expect(matchCity('Philly (Philadelphia)', us)?.id).toBe(4560349);   // « Gqeberha (Port Elizabeth) »
    expect(matchCity('Philly (Nowhere)', us)).toBeUndefined();
  });
  it('repli sans accents ni casse, tiret = espace (« Saint-Domingue » / « Saint Domingue »)', () => {
    expect(matchCity('Kansas-City', us)?.admin1).toBe('MO');
    expect(matchCity('PHILADELPHIE', us)?.id).toBe(4560349);
    expect(matchCity('Kansas Cité', us)).toBeUndefined();
  });
  it('cityAlt : dem GeoNames, sauf -9999 -> altitude du CSV, sinon 0', () => {
    const g = us[0]!;
    expect(cityAlt(g, 100)).toBe(6);
    expect(cityAlt({ ...g, dem: -9999 }, 100)).toBe(100);
    expect(cityAlt({ ...g, dem: -9999 }, null)).toBe(0);
  });
});
