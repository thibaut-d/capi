import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { judgeOutdoor, type ClimateCity, type EngineConfig, type Needs } from '@capi/domain';

const cities = JSON.parse(readFileSync(new URL('../../../packages/content/refs/climate/engine.json', import.meta.url), 'utf8')) as ClimateCity[];
const cfg = JSON.parse(readFileSync(new URL('../../../packages/content/crops/chili.json', import.meta.url), 'utf8')).engine as EngineConfig;
const at = (n: string) => cities.find((c) => c.name === n)!;
const need = (season: [number, number], extra: Needs = {}): Needs => ({ season: { value: season, basis: 'sourced', reason: 'x' }, heat: { value: 'medium', basis: 'sourced', reason: 'x' }, ...extra });

describe('calage du moteur sur les villes de référence (spec moteur § 8)', () => {
  it('poivron standard (70-80 j) : mûrit à Lyon, Nice, Paris', () => {
    for (const n of ['Lyon', 'Nice', 'Paris']) expect(['great', 'good'], n).toContain(judgeOutdoor(need([70, 80]), at(n), {}, cfg).verdict);
  });
  it('poivron standard : pas mûr à Brest sans aide (case E3 : du vert)', () => {
    expect(['limited', 'no']).toContain(judgeOutdoor(need([70, 80]), at('Brest'), {}, cfg).verdict);
  });
  it('rocoto à Lille : non la 1re année, possible avec hivernage', () => {
    const rocoto = need([120, 160], { lateSeason: { value: true, basis: 'estimated', reason: 'x' }, overwinter: { value: true, basis: 'estimated', reason: 'x' }, heat: { value: 'low', basis: 'estimated', reason: 'x' } });
    expect(judgeOutdoor(rocoto, at('Lille'), {}, cfg).verdict).toBe('no');
    expect(['limited', 'good', 'great']).toContain(judgeOutdoor(rocoto, at('Lille'), { overwinter: true }, cfg).verdict);
  });
  it('chinense exigeant à Brest : réserve de chaleur', () => {
    const j = judgeOutdoor(need([90, 110], { heat: { value: 'high', basis: 'estimated', reason: 'x' } }), at('Brest'), {}, cfg);
    expect(j.checks.find((c) => c.criterion === 'heat')!.status).not.toBe('ok');
  });
  it('aucune ville ne plante le moteur', () => {
    for (const c of cities) expect(() => judgeOutdoor(need([70, 80]), c, { shelter: true, earlyStart: true, overwinter: true }, cfg)).not.toThrow();
  });
});
