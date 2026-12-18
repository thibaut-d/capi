// Usage après compilation du site, depuis la racine : pnpm exec tsx scripts/audit-garden-verdicts.mjs
// Mesure les changements de catégorie, sans modifier la configuration ni les données publiées.
import { readFileSync } from 'node:fs';
import { judgeOutdoor } from '../packages/domain/src/index.ts';
import { checkLight } from '../packages/domain/src/recommend/indoor.ts';

const [all, cities, config] = ['varieties.index', 'climate.index', 'engine.config']
  .map((id) => JSON.parse(readFileSync(`apps/web/dist/${id}.json`, 'utf8')));
const entries = all.filter((entry) => entry.kind === 'variety');
console.log(entries.length, 'variétés');
const scenarios = {
  earlyStart: { ...config, earlyStart: { ...config.earlyStart, gddSaved: 0 } },
  shelter: { ...config, shelter: { ...config.shelter, tempGainC: 0, extendDays: 0 } },
};
for (const name of ['Lyon', 'Paris', 'Bordeaux']) {
  const city = cities.find((item) => item.name === name && item.country === 'FR');
  if (!city) throw new Error(`Ville absente : ${name}`);
  for (const [option, neutral] of Object.entries(scenarios)) {
    const verdict = (entry, cfg) => judgeOutdoor(entry.needs, city, { [option]: true }, cfg).verdict;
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
