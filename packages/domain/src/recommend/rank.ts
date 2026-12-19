// Le classement de la porte B (spec moteur § 6).
import type { Profile, HeatBand } from '../profile/schema';
import { HEAT_BANDS } from '../profile/schema';
import type { ClimateCity } from './climate';
import { judgeOutdoor, type OutdoorJudgement } from './outdoor';
import type { EngineConfig, Mean, Needs } from './types';
import { MEANS } from './types';

export type RankInput = { id: string; needs: Needs; scores: Record<string, number>; decorative?: number | undefined };
export type Ranked = { id: string; judgement: OutdoorJudgement; entry: RankInput };

export const heatBandOf = (s: number): HeatBand => (s < 2 ? 'mild' : s < 3 ? 'medium' : s < 4.5 ? 'hot' : 'superhot');
const inBand = (s: number, [a, b]: [HeatBand, HeatBand]) => {
  const i = HEAT_BANDS.indexOf(heatBandOf(s));
  return i >= HEAT_BANDS.indexOf(a) && i <= HEAT_BANDS.indexOf(b);
};

export function rankForProfile(entries: RankInput[], city: ClimateCity, profile: Profile, cfg: EngineConfig) {
  const possible: Ranked[] = [], unknownData: Ranked[] = [];
  const unlockIds = new Map<Mean, string[]>();
  let outOfTaste = 0;
  for (const entry of entries) {
    const heat = entry.scores.heat, taste = entry.scores.taste;
    const missing = (profile.heat && heat === undefined) || (profile.taste && taste === undefined) || (profile.decorative && entry.decorative === undefined);
    const outside = (profile.heat && heat !== undefined && !inBand(heat, profile.heat))
      || (profile.taste && taste !== undefined && (taste < profile.taste[0] || taste > profile.taste[1]))
      || (profile.decorative && entry.decorative !== undefined && entry.decorative < 4);
    if (outside) { outOfTaste++; continue; }
    const judgement = judgeOutdoor(entry.needs, city, profile.means, cfg);
    const r = { id: entry.id, judgement, entry };
    if (judgement.verdict === 'no' || judgement.verdict === 'unknown') {
      for (const u of judgement.unlocks) {
        const ids = unlockIds.get(u.mean);
        if (ids) ids.push(entry.id);
        else unlockIds.set(u.mean, [entry.id]);
      }
      continue;
    }
    (missing ? unknownData : possible).push(r);
  }
  const tasteFirst = profile.taste !== null;
  const cmp = (a: Ranked, b: Ranked) => {
    const effort = a.judgement.means.length - b.judgement.means.length;
    if (effort) return effort;
    const t = (b.entry.scores.taste ?? 0) - (a.entry.scores.taste ?? 0);
    const p = (b.entry.scores.productivity ?? 0) - (a.entry.scores.productivity ?? 0);
    const first = tasteFirst ? t || p : p || t;
    if (first) return first;
    return Number(a.judgement.estimated) - Number(b.judgement.estimated);
  };
  possible.sort(cmp); unknownData.sort(cmp);
  const unlocks = MEANS.filter((m) => unlockIds.has(m)).map((m) => ({ mean: m, ids: unlockIds.get(m)! }));
  return { possible, unlocks, unknownData, outOfTaste };
}
