import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { climateNormalsSchema, referenceCitySchema } from '../schemas/refs';

function load(path: string) {
  return JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8')) as unknown;
}

describe('refs/climate', () => {
  it('valide les 1 150 villes de référence', () => {
    const cities = load('../refs/climate/cities.json');
    const parsed = referenceCitySchema.array().parse(cities);
    expect(parsed).toHaveLength(1150);
  });
  it('valide les normales françaises', () => {
    const fr = climateNormalsSchema.parse(load('../refs/climate/fr.json'));
    expect(fr.cities).toHaveLength(76);
  });
  it('valide les normales allemandes', () => {
    const de = climateNormalsSchema.parse(load('../refs/climate/de.json'));
    expect(de.cities).toHaveLength(51);
  });
});
