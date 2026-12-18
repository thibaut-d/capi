import type { VarietyIndexEntry } from '@capi/content';
import type { SearchEntry } from '@capi/domain';

export const searchEntries = (items: VarietyIndexEntry[]): SearchEntry[] => items
  .filter((item) => item.kind === 'variety')
  .map((item) => ({
    id: item.id,
    kind: 'variety',
    names: Object.values(item.name).filter((name): name is string => Boolean(name)),
    aliases: item.aliases ?? [],
    forms: item.forms ?? [],
    taste: item.scores.taste,
  }));
