import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import type { Plant } from '@capi/domain';
import { pick } from '@capi/content';
import { appLang } from '../engine/format';
import { useEngine } from '../engine/useEngine';

/** Même repère sur le mur et dans l'appareil photo, même si les photos changent l'ordre. */
export function usePlantNames(plants: Plant[]) {
  const { t, i18n } = useTranslation();
  const { data } = useEngine();
  const lang = appLang(i18n.language);
  return useMemo(() => {
    const varieties = new Map(data?.varieties.map((v) => [v.id, pick(v.name, lang)]));
    const groups = new Map<string, Plant[]>();
    for (const plant of plants) {
      const name = plant.nickname ?? plant.customVariety ?? varieties.get(plant.varietyId ?? '') ?? t('plant.unknown');
      const group = groups.get(name) ?? [];
      group.push(plant);
      groups.set(name, group);
    }
    const names = new Map<string, string>();
    for (const [name, group] of groups) {
      group.sort((a, b) => (a.startedAt ?? '').localeCompare(b.startedAt ?? '') || a.id.localeCompare(b.id));
      group.forEach((plant, index) => {
        names.set(plant.id, group.length === 1 ? name : `${name} · ${t('sow.plantNumber', { count: index + 1 })}`);
      });
    }
    return names;
  }, [data, lang, plants, t]);
}
