import type { CatalogueItem } from './filter';

export type Ranking = {
  id: string;
  axis?: string;
  trait?: string;
  where?: Record<string, { min?: number; max?: number }>;
};

export type RankingItem = CatalogueItem & {
  scoreMeta?: Record<string, { grade?: string; estimated?: boolean }>;
};

export type RankedRow<T> = {
  item: T;
  value: number;
  estimated: boolean;
  grade?: string;
};

const matchesWhere = (item: RankingItem, where: Ranking['where']): boolean =>
  Object.entries(where ?? {}).every(([axis, bounds]) => {
    const value = item.scores[axis];
    if (value === undefined) return false;
    return (bounds.min === undefined || value >= bounds.min) && (bounds.max === undefined || value <= bounds.max);
  });

const rankingValue = (item: RankingItem, ranking: Ranking): number | undefined => {
  if (ranking.axis) return item.scores[ranking.axis];
  if (ranking.trait === 'plant.decorative') return item.decorative;
  return undefined;
};

const byId = (left: string, right: string): number => left < right ? -1 : left > right ? 1 : 0;

export function rankCatalogue<T extends RankingItem>(items: T[], ranking: Ranking): RankedRow<T>[] {
  const metaKey = ranking.axis;
  return items.flatMap((item): RankedRow<T>[] => {
    if (!matchesWhere(item, ranking.where)) return [];
    const value = rankingValue(item, ranking);
    if (value === undefined) return [];
    const meta = metaKey ? item.scoreMeta?.[metaKey] : undefined;
    return [{
      item,
      value,
      estimated: meta?.estimated ?? false,
      ...(meta?.grade ? { grade: meta.grade } : {}),
    }];
  }).sort((left, right) =>
    Math.round(right.value) - Math.round(left.value)
    || Number(left.estimated) - Number(right.estimated)
    || right.value - left.value
    || (left.grade ?? '\uffff').localeCompare(right.grade ?? '\uffff')
    || byId(left.item.id, right.item.id));
}
