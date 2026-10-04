import { rankCatalogue, type RankedRow, type Ranking, type RankingItem } from '@capi/domain';

export type PreparedRankingRow<T> = RankedRow<T> & { tag?: 'estimated' };

export function prepareRanking<T extends RankingItem>(items: T[], ranking: Ranking): {
  rows: PreparedRankingRow<T>[];
  sparse: boolean;
} {
  const rows = rankCatalogue(items, ranking).map((row): PreparedRankingRow<T> => ({
    ...row,
    ...(row.estimated ? { tag: 'estimated' } : {}),
  }));
  return { rows, sparse: rows.length < 3 };
}
