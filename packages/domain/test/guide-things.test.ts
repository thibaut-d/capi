import { describe, expect, it } from 'vitest';
import { filterThings, type ThingCard } from '../src/guide/things';

// Les choses du pilote, réduites à ce que le filtre lit (usages, milieux).
const perlite: ThingCard = { id: 'perlite', uses: ['aerate'], media: ['pottingMix', 'coco', 'hydro'] };
const pouzzolane: ThingCard = { id: 'pouzzolane', uses: ['aerate', 'retain'], media: ['pottingMix', 'ground'] };
const vermiculite: ThingCard = { id: 'vermiculite', uses: ['retain'], media: ['pottingMix'] };
const lombricompost: ThingCard = { id: 'lombricompost', uses: ['feed', 'topdress'], media: [] };
const billes: ThingCard = { id: 'billes', uses: ['protect'], media: ['hydro'] };
const all = [perlite, pouzzolane, vermiculite, lombricompost, billes];
const ids = (things: ThingCard[]) => things.map((t) => t.id);

describe('filterThings', () => {
  it('rend toutes les choses quand le filtre est vide', () => {
    expect(ids(filterThings(all, { uses: [], media: [] }))).toEqual(ids(all));
  });

  it('garde les choses qui ont l’usage demandé', () => {
    expect(ids(filterThings(all, { uses: ['aerate'], media: [] }))).toEqual(['perlite', 'pouzzolane']);
  });

  it('cumule les usages en ET', () => {
    expect(ids(filterThings(all, { uses: ['aerate', 'retain'], media: [] }))).toEqual(['pouzzolane']);
  });

  it('prend les milieux en OU et garde les choses sans milieu', () => {
    expect(ids(filterThings(all, { uses: [], media: ['hydro'] }))).toEqual(['perlite', 'lombricompost', 'billes']);
    expect(ids(filterThings(all, { uses: [], media: ['hydro', 'ground'] }))).toEqual(['perlite', 'pouzzolane', 'lombricompost', 'billes']);
  });

  it('garde une chose à milieux vides quel que soit le milieu', () => {
    for (const medium of ['pottingMix', 'coco', 'livingSoil', 'hydro', 'ground'] as const) {
      expect(ids(filterThings([lombricompost], { uses: [], media: [medium] }))).toEqual(['lombricompost']);
    }
  });

  it('combine usages et milieux', () => {
    expect(ids(filterThings(all, { uses: ['retain'], media: ['ground'] }))).toEqual(['pouzzolane']);
  });

  it('rend une liste vide quand rien ne correspond', () => {
    expect(filterThings(all, { uses: ['correctPh'], media: [] })).toEqual([]);
    expect(filterThings(all, { uses: ['protect'], media: ['ground'] })).toEqual([]);
  });
});
