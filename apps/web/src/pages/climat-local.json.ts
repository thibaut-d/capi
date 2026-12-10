import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { referenceFrostDay } from '@capi/content/schemas';
import { gdd } from '@capi/domain';
import type { LocalClimate } from '../lib/local-climate';

const countries: Record<string, string> = { ca: 'CA', de: 'DE', fr: 'FR', uk: 'GB' };
const key = (name: string, country: string) => `${country}/${name}`;

export const GET: APIRoute = async () => {
  const [normals, rawEngine, rawZones] = await Promise.all([
    getCollection('climateNormals'), getCollection('climateCities'), getCollection('climateGuideZones'),
  ]);
  const engine = new Map(rawEngine.map(({data}) => [key(data.name, data.country), data]));
  const zones = new Map(rawZones.map(({data}) => [key(data.name, data.country ?? ''), data.zone]));
  const result = normals.flatMap(({ id, data }): LocalClimate[] => data.cities.flatMap(city => {
    if ('missing' in city) return [];
    const country = city.country ?? countries[id] ?? '';
    const ref = engine.get(key(city.name, country));
    const zone = zones.get(key(city.name, country));
    const observed = {lastFrost: referenceFrostDay(city.lastSpringFrost), firstFrost: referenceFrostDay(city.firstAutumnFrost)};
    const frost = observed.lastFrost !== null || observed.firstFrost !== null
      ? {...observed, frostBasis: 'measured' as const}
      : ref?.frostBasis === 'estimated' && ref.lastFrost !== null && ref.firstFrost !== null
        ? {lastFrost: ref.lastFrost, firstFrost: ref.firstFrost, frostBasis: ref.frostBasis}
        : {...observed, frostBasis: 'unknown' as const};
    const annualHeat = city.gddYearDaily ?? (ref ? Math.round(gdd(ref.tm, 1, 365, 10)) : null);
    return [{
      id: `${id}/${city.id}/${city.name}`, name: city.name, country, lat: city.lat, lon: city.lon,
      ...(zone ? {zone} : {}),
      station: city.station, source: city.source,
      months: city.monthly.map(({tn, tm}) => ({tn, tm})),
      ...frost,
      frostDays: city.frostDays,
      degreeDays: annualHeat, degreeDaysEstimated: city.gddYearDaily === null,
    }];
  }));
  return new Response(JSON.stringify(result), { headers: { 'content-type': 'application/json' } });
};
