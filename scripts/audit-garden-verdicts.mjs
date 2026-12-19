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
// Reconstituer le modèle publié avant le 19 décembre pour garder le contrôle reproductible.
const previousShelf = (heightCm) => ({
  schemaVersion: 1,
  environment: { kind: 'shelf', heightCm },
  light: { sources: [{ kind: 'led', powerW: 120, fixtureHeightCm: 4, distanceCm: 20 }] },
  container: { kind: 'pot', volumeL: 10, heightCm: 22 },
});
const shelves = {
  ancien60: previousShelf(60),
  ancien45: previousShelf(45),
  modele: blocks,
  exempleMesure: { ...blocks, environment: { ...blocks.environment, usableHeightCm: 48.5 } },
};
for (const [label, setup] of Object.entries(shelves)) {

  const counts = {};
  for (const entry of entries) {
    for (const check of judgeSetup(entry.needs, setup, config).checks) {
      const key = check.criterion + '.' + check.status;
      counts[key] = (counts[key] ?? 0) + 1;
    }
  }
  const height = usablePlantHeightCm(setup);
  console.log(label, height.confidence === 'unknown' ? 'hauteur inconnue' : height.valueCm + ' cm', counts);
}
