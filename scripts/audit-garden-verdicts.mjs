// Usage après compilation du site, depuis la racine : pnpm exec tsx scripts/audit-garden-verdicts.mjs
// Mesure les changements de catégorie, sans modifier la configuration ni les données publiées.
import { readFileSync } from 'node:fs';
import { judgeOutdoor } from '../packages/domain/src/index.ts';
import { usablePlantHeightCm } from '../packages/domain/src/recommend/height.ts';
import { checkLight, judgeSetup } from '../packages/domain/src/recommend/indoor.ts';

const [all, cities, config] = ['varieties.index', 'climate.index', 'engine.config']
  .map((id) => JSON.parse(readFileSync(`apps/web/dist/${id}.json`, 'utf8')));
const entries = all.filter((entry) => entry.kind === 'variety');
console.log(entries.length, 'variétés');
const scenarios = {
  earlyStart: { ...config, earlyStart: { ...config.earlyStart, gddSaved: 0 } },
  sansGain: { ...config, shelter: { ...config.shelter, tempGainC: 0 } },
  sansProlongation: { ...config, shelter: { ...config.shelter, extendDays: 0 } },
  shelter: { ...config, shelter: { ...config.shelter, tempGainC: 0, extendDays: 0 } },
};
for (const name of ['Lyon', 'Paris', 'Bordeaux']) {
  const city = cities.find((item) => item.name === name && item.country === 'FR');
  if (!city) throw new Error(`Ville absente : ${name}`);
  for (const [option, neutral] of Object.entries(scenarios)) {
    const verdict = (entry, cfg) => judgeOutdoor(entry.needs, city, option === 'earlyStart' ? { earlyStart: true } : { shelter: true }, cfg).verdict;
    console.log(name, option, entries.filter((entry) => verdict(entry, config) !== verdict(entry, neutral)).length);
  }
}
function lightStatus(entry, ppfd) {
  const setup = { schemaVersion: 1, light: { sources: [{ kind: 'led', ppfd }] } };
  return checkLight(entry.needs, setup, config).status;
}
for (const value of [250, 400, 700]) {
  console.log('PPFD', value, entries.filter((entry) => lightStatus(entry, value - 1) !== lightStatus(entry, value)).length);
}

const { blocks } = JSON.parse(readFileSync('packages/content/setups/etagere-led-coco.json', 'utf8'));
for (const heightCm of [blocks.environment.heightCm, 45]) {
  const setup = { ...blocks, environment: { ...blocks.environment, heightCm } };
  const counts = {};
  for (const entry of entries) {
    for (const check of judgeSetup(entry.needs, setup, config).checks) {
      const key = check.criterion + '.' + check.status;
      counts[key] = (counts[key] ?? 0) + 1;
    }
  }
  console.log('Étagère', heightCm, 'cm, hauteur utile', usablePlantHeightCm(setup).valueCm, 'cm', counts);
}
