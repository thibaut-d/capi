// refs/climate/engine.json — le climat des villes tel que le moteur le lit (spec moteur § 5.2) :
// Tn et Tm mensuelles, dates de gel en jour de l'année, mesurées ou estimées depuis les Tn.
import { readFileSync } from 'node:fs';
import { estimateFrost, fromNorthFrame, toNorthFrame, type ClimateCity } from '@capi/domain';
import { engineCitySchema } from '@capi/content/schemas';

const REFS = new URL('../../../../packages/content/refs/', import.meta.url);
const CROP = new URL('../../../../packages/content/crops/chili.json', import.meta.url);
const COUNTRY: Record<string, string> = { fr: 'FR', de: 'DE', uk: 'GB', ca: 'CA' };
const MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const START = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];

export function parseFrenchDay(s: string | null | undefined): number | null {
  if (!s) return null;
  const [d, m] = s.split(' ');
  const i = MONTHS.indexOf(m ?? '');
  if (i < 0 || !d) throw new Error(`date de gel illisible : « ${s} »`);
  return START[i]! + Number(d);
}

export function buildEngineCities(): string {
  const crop = JSON.parse(readFileSync(CROP, 'utf8'));
  const threshold: number = crop.engine.frost.tnThresholdC;
  const out: ClimateCity[] = [];
  for (const file of ['fr', 'de', 'uk', 'ca', 'ghcn']) {
    const data = JSON.parse(readFileSync(new URL(`climate/${file}.json`, REFS), 'utf8'));
    for (const c of data.cities) {
      if (c.missing) continue;
      const tn = c.monthly.map((m: { tn: number | null }) => m.tn);
      const tm = c.monthly.map((m: { tm: number | null }) => m.tm);
      if (tn.some((x: number | null) => x === null) || tm.some((x: number | null) => x === null)) continue;
      const last = parseFrenchDay(c.lastSpringFrost), first = parseFrenchDay(c.firstAutumnFrost);
      let frost: Pick<ClimateCity, 'lastFrost' | 'firstFrost' | 'frostBasis'>;
      if (last !== null && first !== null) frost = { lastFrost: last, firstFrost: first, frostBasis: 'measured' };
      else if (c.frostDays === 0) frost = { lastFrost: null, firstFrost: null, frostBasis: 'none' };
      else {
        // estimateFrost cherche le gel de part et d'autre du pic de l'été : il travaille dans le repère
        // nord. Une ville du sud y est ramenée, puis ses dates sont rendues dans son repère local.
        const city: ClimateCity = { name: c.name, country: c.country ?? COUNTRY[file]!, lat: c.lat, lon: c.lon, alt: c.alt, south: c.lat < 0, tn, tm, lastFrost: null, firstFrost: null, frostBasis: 'none' };
        const e = estimateFrost(toNorthFrame(city).tn, threshold);
        // Gel toute l'année : dates nulles mais gel estimé (le moteur n'ouvre aucune saison).
        frost = e.allYear
          ? { lastFrost: null, firstFrost: null, frostBasis: 'estimated' }
          : e.last === null || e.first === null
            ? { lastFrost: null, firstFrost: null, frostBasis: 'none' }
            : { lastFrost: fromNorthFrame(city, e.last), firstFrost: fromNorthFrame(city, e.first), frostBasis: 'estimated' };
      }
      out.push({ name: c.name, country: c.country ?? COUNTRY[file]!, lat: c.lat, lon: c.lon, alt: c.alt, south: c.lat < 0, tn, tm, ...frost });
    }
  }
  engineCitySchema.array().parse(out);
  return JSON.stringify(out) + '\n';
}
