import { expect, it } from 'vitest';
import { classifyNormals } from '../src/climate/classify';

const monthly = Array.from({ length: 12 }, (_, i) => ({
  tn: 5, tm: i === 0 ? 20 : 10, tx: 25, rr: 60,
}));

it('calcule les degrés-jours de janvier dans la saison australe seulement', () => {
  expect(classifyNormals({ monthly, lat: -42, alt: 0 })).toMatchObject({ gdd: 310, prAnnual: 720 });
  expect(classifyNormals({ monthly, lat: 42, alt: 0 })).toMatchObject({ gdd: 0, gddAnnual: 310 });
});

it('refuse une température absente, conserve les pluies inconnues', () => {
  const city = { monthly: monthly.slice(1), lat: 42, alt: 0 };
  expect(classifyNormals(city)).toBeNull();
  const month = monthly[0]!;
  expect(classifyNormals({ ...city, monthly: [{ ...month, tx: null }, ...city.monthly] })).toBeNull();
  const result = classifyNormals({ ...city, monthly: [{ ...month, rr: null }, ...city.monthly] });
  expect(result).toMatchObject({ prAnnual: null, prSummer: null, dry: null });
  expect(result?.mods).not.toContain('aride');
});
