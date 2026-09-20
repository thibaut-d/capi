import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { climateNormalsSchema, referenceCitySchema } from '../schemas/refs';

function load(path: string) {
  return JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8')) as unknown;
}
// Les effectifs attendus viennent des sources (docs/content), pas de littéraux : ces fichiers
// bougent avec le chantier climat et tools/refs les recopie tels quels.
const DOCS = new URL('../../../docs/content/', import.meta.url);
const csvRows = readFileSync(new URL('climate-reference-cities.csv', DOCS), 'utf8').split('\n').map((l) => l.replace(/\r$/, '')).filter(Boolean).length - 1;
const normalsCount = (name: string) => (JSON.parse(readFileSync(new URL(`climate-normals-${name}.json`, DOCS), 'utf8')) as { cities: unknown[] }).cities.length;

describe('refs/climate', () => {
  it('valide toutes les villes de référence du CSV', () => {
    const cities = load('../refs/climate/cities.json');
    const parsed = referenceCitySchema.array().parse(cities);
    expect(csvRows).toBeGreaterThan(1000);
    expect(parsed).toHaveLength(csvRows);
  });
  it('valide les normales françaises', () => {
    const fr = climateNormalsSchema.parse(load('../refs/climate/fr.json'));
    expect(fr.cities.length).toBeGreaterThan(0);
    expect(fr.cities).toHaveLength(normalsCount('fr'));
  });
  it('valide les normales allemandes', () => {
    const de = climateNormalsSchema.parse(load('../refs/climate/de.json'));
    expect(de.cities.length).toBeGreaterThan(0);
    expect(de.cities).toHaveLength(normalsCount('de'));
  });
});
