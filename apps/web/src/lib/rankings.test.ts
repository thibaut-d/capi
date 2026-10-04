import { describe, expect, it } from 'vitest';
import type { RankingItem } from '@capi/domain';
import { prepareRanking } from './rankings';

const item = (id: string, taste: number, estimated = false): RankingItem => ({
  id,
  scores: { taste },
  scoreMeta: { taste: { grade: estimated ? 'E' : 'B', estimated } },
});

describe('prepareRanking', () => {
  it('place une estimation après une preuve au même palier et expose son tag', () => {
    const result = prepareRanking([
      item('estime', 5, true),
      item('prouve', 5),
      item('quatre', 4),
    ], { id: 'bestTaste', axis: 'taste' });

    expect(result.rows.map((row) => row.item.id)).toEqual(['prouve', 'estime', 'quatre']);
    expect(result.rows[0]?.tag).toBeUndefined();
    expect(result.rows[1]?.tag).toBe('estimated');
    expect(result.sparse).toBe(false);
  });

  it('signale un classement de moins de trois lignes', () => {
    expect(prepareRanking([item('seul', 4)], { id: 'bestTaste', axis: 'taste' }).sparse).toBe(true);
  });
});
