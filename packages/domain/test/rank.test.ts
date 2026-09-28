import { describe, expect, it } from 'vitest';
import { heatBandOf, rankForProfile } from '../src/recommend/rank';
import { cfg, lyon, standard } from './fixtures';
import type { Needs } from '../src/recommend/types';

const e = (id: string, taste: number | undefined, heat: number, productivity = 3, needs: Needs = standard) =>
  ({ id, needs, scores: { heat, productivity, ...(taste !== undefined ? { taste } : {}) } });
const p = (extra = {}) => ({ schemaVersion: 1 as const, means: {}, updatedAt: '2026-09-27T00:00:00.000Z', ...extra });

describe('heatBandOf', () => {
  it('regroupe les neuf paliers en quatre', () => {
    expect([1, 1.5, 2, 2.5, 3, 4, 4.5, 5].map(heatBandOf)).toEqual(['mild', 'mild', 'medium', 'medium', 'hot', 'hot', 'superhot', 'superhot']);
  });
});

describe('rankForProfile', () => {
  const list = [e('apache', 2, 2.5, 5), e('charapita', 5, 3, 4), e('inconnu', undefined, 2), e('reaper', 3, 5)];
  it('profil vide : tout est possible, goût puis productivité', () => {
    const r = rankForProfile(list, lyon, p(), cfg);
    expect(r.possible.map((x) => x.id)).toEqual(['charapita', 'reaper', 'apache', 'inconnu']);
  });
  it('goût réglé : hors plage retiré et compté, non noté dans « pas encore connu »', () => {
    const r = rankForProfile(list, lyon, p({ taste: [4, 5] }), cfg);
    expect(r.possible.map((x) => x.id)).toEqual(['charapita']);
    expect(r.unknownData.map((x) => x.id)).toEqual(['inconnu']);
    expect(r.outOfTaste).toBe(2);
  });
  it('force réglée : doux → moyen', () => {
    const r = rankForProfile(list, lyon, p({ heat: ['mild', 'medium'] }), cfg);
    expect(r.possible.map((x) => x.id)).toEqual(['apache', 'inconnu']);
  });
  it('goût « peu importe » : la productivité décide', () => {
    const r = rankForProfile([e('a', 5, 3, 2), e('b', 1, 3, 5)], lyon, p(), cfg);
    expect(r.possible.map((x) => x.id)).toEqual(['a', 'b']); // goût d'abord par défaut…
  });
  it('goût explicitement « peu importe » (null) : productivité d’abord', () => {
    const r = rankForProfile([e('a', 5, 3, 2), e('b', 1, 3, 5)], lyon, p({ taste: null }), cfg);
    expect(r.possible.map((x) => x.id)).toEqual(['b', 'a']);
  });
  it('les ❌ ne sont jamais dans « possible »', () => {
    const long = { season: { value: [400, 420] as [number, number], basis: 'sourced' as const, reason: 'x' } };
    const r = rankForProfile([e('lent', 4, 3, 3, long)], lyon, p(), cfg);
    expect(r.possible).toEqual([]);
  });
});
