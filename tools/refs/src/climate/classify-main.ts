// pnpm --silent --filter @capi/refs climate:classify > zones.json
// Rapport de contrôle uniquement. Aucune écriture dans les références du moteur.
import { readFileSync } from 'node:fs';
import { climateNormalsSchema } from '@capi/content/schemas';
import { classifyNormals } from './classify';

const countries = { fr: 'FR', de: 'DE', uk: 'GB', ca: 'CA', ghcn: null };
const report = [];
for (const [file, fallback] of Object.entries(countries)) {
  const path = new URL(`../../../../packages/content/refs/climate/${file}.json`, import.meta.url);
  const { cities } = climateNormalsSchema.parse(JSON.parse(readFileSync(path, 'utf8')));
  for (const city of cities) {
    if ('missing' in city) {
      report.push({ file, name: city.name, reason: 'missing', monthly: null });
      continue;
    }
    const monthly = classifyNormals(city);
    report.push({
      file, name: city.name, country: city.country ?? fallback, station: city.station,
      id: city.id, monthly, reason: monthly ? undefined : 'incomplete-temperature',
    });
  }
}
console.log(JSON.stringify(report, null, 2));
