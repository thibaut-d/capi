import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { num, run, type ClimatePaths } from '../src/climate/build';

describe('num', () => {
  it('case vide -> null', () => { expect(num('')).toBeNull(); });
  it('absente -> null', () => { expect(num(undefined)).toBeNull(); });
  it('zéro réel -> 0, pas null', () => { expect(num('0')).toBe(0); });
  it('décimal -> nombre', () => { expect(num('12.5')).toBe(12.5); });
  it('non numérique -> null', () => { expect(num('abc')).toBeNull(); });
});

const CSV = [
  'ville;pays;zone_capi_groupe_initial;latitude_N;altitude_m;tn_mois_chaud_C;tmin_moyen_mois_froid_C;gdd_base10_ete_12moyennes;gdd_base10_ete_quotidien;jours_sans_gel_mesures;cases;modificateurs;hemisphere',
  'Nice;FR;Méditerranéen nord;43.703;4;20.8;5.8;2159;2150;317;E1×H0;;N',
  '',
].join('\r\n');
const normals = (name: string) => JSON.stringify({ _about: `normales ${name}`, generated: '2026-09-21', cities: [{ name: 'Ville', missing: true }] }, null, 1) + '\n';

describe('run : tout refs/climate', () => {
  let dir: string;
  let paths: ClimatePaths;
  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'capi-refs-'));
    const u = (f: string) => pathToFileURL(join(dir, f));
    writeFileSync(join(dir, 'cities.csv'), CSV);
    writeFileSync(join(dir, 'normals-fr.json'), normals('fr'));
    writeFileSync(join(dir, 'normals-de.json'), normals('de'));
    paths = {
      cities: { src: u('cities.csv'), out: u('cities.json') },
      normals: [{ name: 'fr', src: u('normals-fr.json'), out: u('fr.json') }, { name: 'de', src: u('normals-de.json'), out: u('de.json') }],
    };
    vi.spyOn(console, 'log').mockImplementation(() => {});
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });
  afterEach(() => { vi.restoreAllMocks(); rmSync(dir, { recursive: true, force: true }); });

  it('écrit cities.json, fr.json et de.json, puis --check passe', () => {
    expect(run(false, paths)).toBe(0);
    const cities = JSON.parse(readFileSync(join(dir, 'cities.json'), 'utf8')) as { name: string; alt: number | null }[];
    expect(cities).toHaveLength(1);
    expect(cities[0]).toMatchObject({ name: 'Nice', alt: 4 });
    expect(readFileSync(join(dir, 'fr.json'), 'utf8')).toBe(normals('fr'));
    expect(readFileSync(join(dir, 'de.json'), 'utf8')).toBe(normals('de'));
    expect(run(true, paths)).toBe(0);
  });
  it('--check échoue si une sortie manque ou diffère de sa source', () => {
    expect(run(true, paths)).toBe(1);
    expect(run(false, paths)).toBe(0);
    writeFileSync(join(dir, 'de.json'), normals('de').replace('Ville', 'Autre'));
    expect(run(true, paths)).toBe(1);
  });
  it('refuse des normales invalides : la sortie correspondante reste absente', () => {
    writeFileSync(join(dir, 'normals-fr.json'), JSON.stringify({ cities: [] }));
    expect(() => run(false, paths)).toThrow();
    expect(() => readFileSync(join(dir, 'fr.json'))).toThrow();
  });
});
