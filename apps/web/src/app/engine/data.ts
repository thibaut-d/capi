import type { ClimateCity, EngineConfig } from '@capi/domain';
import type { VarietyIndexEntry } from '@capi/content';

export type EngineData = { varieties: VarietyIndexEntry[]; cities: ClimateCity[]; engine: EngineConfig };
let cache: Promise<EngineData> | undefined;
const get = async <T,>(url: string): Promise<T> => {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${url} ${r.status}`);
  return r.json() as Promise<T>;
};

/** Trois fichiers figés au build et pré-cachés : fonctionne hors ligne. */
export function loadEngineData(): Promise<EngineData> {
  cache ??= Promise.all([get<VarietyIndexEntry[]>('/varieties.index.json'), get<ClimateCity[]>('/climate.index.json'), get<EngineConfig>('/engine.config.json')])
    .then(([varieties, cities, engine]) => ({ varieties, cities, engine }))
    .catch((e: unknown) => { cache = undefined; throw e; });
  return cache;
}

/** Tests seulement : oublie les données chargées. */
export function resetEngineData(): void { cache = undefined; }
