import { describe, expect, it } from 'vitest';
import { buildEngineCities, parseFrenchDay } from '../src/climate/engine-cities';

describe('engine.json', () => {
  it('lit les dates françaises', () => {
    expect(parseFrenchDay('23 mars')).toBe(82);
    expect(parseFrenchDay('1 déc.')).toBe(335);
    expect(parseFrenchDay('10 févr.')).toBe(41);
    expect(parseFrenchDay(null)).toBeNull();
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
  it('hémisphère sud, gel estimé : dernière gelée au printemps local (sept.-déc.), première en automne local (mars-juin)', () => {
    // Gel toute l'année (La Paz, 4 000 m : Tn ≤ 4 °C chaque mois) : dernière = première gelée, au cœur
    // de l'été ; aucune saison, ce que le moteur rendra `no`. Hors de cette vérification.
    const south = cities.filter((c) => c.south && c.frostBasis === 'estimated' && c.lastFrost !== c.firstFrost);
    expect(south.length).toBeGreaterThan(0);
    for (const c of south) {
      expect(c.lastFrost!, c.name).toBeGreaterThan(182);
      expect(c.firstFrost!, c.name).toBeLessThan(182);
    }
  });
});
