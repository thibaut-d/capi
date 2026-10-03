import { describe, expect, it } from 'vitest';
import { rankCatalogue, type RankingItem } from '../src/catalogue/rankings';

const item = (
  id: string,
  scores: Record<string, number>,
  scoreMeta: RankingItem['scoreMeta'] = {},
  decorative?: number,
): RankingItem => ({ id, scores, scoreMeta, ...(decorative === undefined ? {} : { decorative }) });

describe('rankCatalogue', () => {
  it('classe par note arrondie, puis place une estimation après une preuve du même palier', () => {
    const entries = [
      item('quatre-prouve', { taste: 4 }, { taste: { grade: 'B' } }),
      item('cinq-estime', { taste: 5 }, { taste: { grade: 'E', estimated: true } }),
      item('cinq-prouve', { taste: 5 }, { taste: { grade: 'A' } }),
    ];

    expect(rankCatalogue(entries, { id: 'taste', axis: 'taste' }).map((row) => row.item.id)).toEqual([
      'cinq-prouve',
      'cinq-estime',
      'quatre-prouve',
    ]);
  });

  it('préfère la preuve quand deux valeurs de 4,5 sont arrondies à 5', () => {
    const entries = [
      item('estime', { taste: 4.5 }, { taste: { estimated: true } }),
      item('prouve', { taste: 4.5 }, { taste: { grade: 'C' } }),
    ];

    const rows = rankCatalogue(entries, { id: 'taste', axis: 'taste' });
    expect(rows.map((row) => row.item.id)).toEqual(['prouve', 'estime']);
    expect(rows.map(({ estimated, grade }) => ({ estimated, grade }))).toEqual([
      { estimated: false, grade: 'C' },
      { estimated: true, grade: undefined },
    ]);
  });

  it('applique les bornes inclusives de where et exclut les données absentes', () => {
    const entries = [
      item('doux', { taste: 4, heat: 2 }),
      item('trop-fort', { taste: 5, heat: 2.5 }),
      item('force-inconnue', { taste: 5 }),
      item('gout-inconnu', { heat: 1 }),
    ];

    expect(rankCatalogue(entries, { id: 'mild', axis: 'taste', where: { heat: { max: 2 } } }).map((row) => row.item.id)).toEqual([
      'doux',
    ]);
  });

  it('lit le classement décoratif dans le trait de la plante', () => {
    const entries = [item('sobre', {}, {}, 3), item('ornemental', {}, {}, 5), item('inconnu', {})];

    expect(rankCatalogue(entries, { id: 'decorative', trait: 'plant.decorative' }).map((row) => row.item.id)).toEqual([
      'ornemental',
      'sobre',
    ]);
  });

  it('départage une même valeur par grade puis identifiant', () => {
    const entries = [
      item('z-grade-b', { ease: 4 }, { ease: { grade: 'B' } }),
      item('z-grade-a', { ease: 4 }, { ease: { grade: 'A' } }),
      item('a-grade-a', { ease: 4 }, { ease: { grade: 'A' } }),
    ];

    expect(rankCatalogue(entries, { id: 'ease', axis: 'ease' }).map((row) => row.item.id)).toEqual([
      'a-grade-a',
      'z-grade-a',
      'z-grade-b',
    ]);
  });
});
