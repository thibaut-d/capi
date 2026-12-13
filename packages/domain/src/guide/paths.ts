import type { Setup } from '../setup/schema';

// Guide § 3.2. Une suggestion indique un sujet pertinent, jamais un verdict
// de culture. Les critères doivent coïncider dans le même lieu.
export function suggestedPaths(setups: readonly Setup[]): string[] {
  const matches = new Set<string>();
  for (const setup of setups) {
    const location = setup.location?.kind ?? '';
    const env = setup.environment?.kind ?? '';
    const container = setup.container?.kind ?? '';
    const lights = setup.light?.sources.map((source) => source.kind) ?? [];
    const media = setup.growingMediaUnknown ? [] : setup.growingMedia ?? [];
    if (env === 'shelf' && lights.includes('led')) matches.add('etagere-led');
    if (env === 'tent') matches.add('tente-led');
    if ((location === 'window' || lights.includes('window')) && !lights.some((l) => ['led', 'hps', 'fluorescent'].includes(l))) matches.add('baie-vitree');
    if (location === 'greenhouse' || ['greenhouse', 'miniGreenhouse', 'heatedGreenhouse'].includes(env)) matches.add('sous-serre');
    if (['outdoor', 'balcony', 'terrace', 'garden', 'frontYard'].includes(location)) {
      if (container === 'ground' || media.includes('ground')) matches.add('pleine-terre-climat-tempere');
      if (['pot', 'raisedBed', 'trough', 'planter', 'fabricPot', 'selfWatering', 'airPot'].includes(container)) matches.add('bac-et-pot-dehors');
    }
    if (container === 'bonsaiPot') matches.add('bonchi');
    if (media.includes('pottingMix')) matches.add('en-terreau');
    if (media.includes('coco')) matches.add('en-coco');
    if (media.includes('livingSoil')) matches.add('sol-vivant');
    if (media.includes('hydro')) matches.add('en-hydroponie');
  }
  return [...matches];
}
