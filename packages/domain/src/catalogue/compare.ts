import { HEAT_BANDS } from '../profile/schema';
import { heatBandOf } from '../recommend/rank';
import type { RankingItem } from './rankings';

export type BadgeKind = 'tastiest' | 'hottest' | 'earliest' | 'smallest' | 'bestSmallPot' | 'easiest';
export type Badge = { id: string; kind: BadgeKind; estimated: boolean };

type Axis = {
  key: 'taste' | 'heat' | 'earliness' | 'size' | 'smallContainer' | 'ease';
  kind: BadgeKind;
  value: (item: RankingItem) => number | undefined;
  gap: number;
  lowerWins?: boolean;
  metaKey?: string;
};

const score = (key: string) => (item: RankingItem) => item.scores[key];
const axes: Axis[] = [
  { key: 'taste', kind: 'tastiest', value: score('taste'), gap: 1, metaKey: 'taste' },
  {
    key: 'heat', kind: 'hottest', gap: 1, metaKey: 'heat',
    value: (item) => item.scores.heat === undefined ? undefined : HEAT_BANDS.indexOf(heatBandOf(item.scores.heat)),
  },
  { key: 'earliness', kind: 'earliest', value: score('earliness'), gap: 1, metaKey: 'earliness' },
  { key: 'size', kind: 'smallest', value: (item) => item.heightCm?.[1], gap: 20, lowerWins: true },
  { key: 'smallContainer', kind: 'bestSmallPot', value: score('smallContainer'), gap: 1, metaKey: 'smallContainer' },
  { key: 'ease', kind: 'easiest', value: score('ease'), gap: 1, metaKey: 'ease' },
];

export function compareBadges(items: RankingItem[]): { badges: Badge[]; identical: string[] } {
  const badges: Badge[] = [];
  const identical: string[] = [];
  if (items.length < 2) return { badges, identical };

  for (const axis of axes) {
    const values = items.map((item) => ({ item, value: axis.value(item) }));
    if (values.some(({ value }) => value === undefined)) continue;
    const known = values as { item: RankingItem; value: number }[];

    if (known.every(({ value }) => Math.round(value) === Math.round(known[0]!.value))) {
      identical.push(axis.key);
    }

    const ordered = [...known].sort((left, right) =>
      axis.lowerWins ? left.value - right.value : right.value - left.value);
    const winner = ordered[0]!;
    const runnerUp = ordered[1]!;
    const difference = axis.lowerWins ? runnerUp.value - winner.value : winner.value - runnerUp.value;
    if (difference < axis.gap) continue;

    badges.push({
      id: winner.item.id,
      kind: axis.kind,
      estimated: axis.metaKey ? winner.item.scoreMeta?.[axis.metaKey]?.estimated ?? false : false,
    });
  }

  return { badges, identical };
}
