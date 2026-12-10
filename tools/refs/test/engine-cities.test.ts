import { describe, expect, it } from 'vitest';
import { referenceFrostDay } from '@capi/content/schemas';
import { buildEngineCities } from '../src/climate/engine-cities';

describe('engine.json', () => {
  it('lit les dates françaises', () => {
    expect(referenceFrostDay('23 mars')).toBe(82);
    expect(referenceFrostDay('1 déc.')).toBe(335);
    expect(referenceFrostDay('10 févr.')).toBe(41);
    expect(referenceFrostDay(null)).toBeNull();
  });
  const cities = JSON.parse(buildEngineCities()) as { name: string; frostBasis: string; south: boolean; tn: number[]; lastFrost: number | null; firstFrost: number | null }[];
  it('toutes les villes à normales, sans les manquantes', () => {
    expect(cities.length).toBeGreaterThanOrEqual(660);
    expect(cities.every((c) => c.tn.length === 12)).toBe(true);
  });
  it('Lyon mesurée, Canton sans gel, Hobart au sud', () => {
    expect(cities.find((c) => c.name === 'Lyon')!.frostBasis).toBe('measured');
    expect(cities.find((c) => c.name === 'Canton')!.frostBasis).toBe('none');
    expect(cities.find((c) => c.name === 'Hobart')!.south).toBe(true);
  });
  it('une ville synoptique a des gels estimés', () => {
    expect(cities.some((c) => c.frostBasis === 'estimated')).toBe(true);
  });
  it('hémisphère sud, gel estimé : jamais de gelée au cœur de l’été local (mi-décembre à mi-février)', () => {
    // Le défaut du repère local rendait une « dernière gelée » en janvier (La Paz, jour 16). Un hiver
    // doux (Pretoria) groupe ses deux dates autour de juillet ; un hiver long les étale — dans les deux
    // cas, hors de l'été austral. Gel toute l'année (La Paz) : dates nulles, hors de cette vérification.
    const south = cities.filter((c) => c.south && c.frostBasis === 'estimated' && c.lastFrost !== null);
    expect(south.length).toBeGreaterThan(0);
    const summer = (d: number) => d >= 350 || d <= 45; // Bariloche gèle encore le 1er décembre (jour 335) : c'est vrai
    for (const c of south) {
      expect(summer(c.lastFrost!), `${c.name} dernière gelée ${c.lastFrost}`).toBe(false);
      expect(summer(c.firstFrost!), `${c.name} première gelée ${c.firstFrost}`).toBe(false);
    }
  });
  it('gel toute l’année : dates nulles, gel estimé (La Paz)', () => {
    expect(cities.find((c) => c.name === 'La Paz')).toMatchObject({ frostBasis: 'estimated', lastFrost: null, firstFrost: null });
  });
});
