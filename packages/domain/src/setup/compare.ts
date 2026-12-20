import type { Setup } from './schema';

type Choices = {
  location: string; environment: string; container: string; light: string;
  ppfd?: number | null;
  volumeL: number | null; heightCm: number | null;
};

/** Compare les exemples aux choix du lecteur. Un volume d'exemple n'est pas un besoin de la plante. */
export function setupDifferences(choices: Choices, model: Setup) {
  const issues: string[] = [];
  if (model.location && model.location.kind !== choices.location) issues.push('location');
  if (model.environment && model.environment.kind !== choices.environment) issues.push('environment');
  if (model.container?.kind !== choices.container) issues.push('container');
  else if (choices.volumeL !== null) {
    const volume = model.container.volumeL;
    if (volume === undefined) issues.push('volumeUnknown');
    else if (volume > choices.volumeL) issues.push('volume');
  }
  if (choices.heightCm !== null && model.environment?.kind === choices.environment) {
    const height = model.environment.usableHeightCm;
    if (height === undefined) issues.push('heightUnknown');
    else if (height > choices.heightCm) issues.push('height');
  }
  if (!model.light?.sources.length) issues.push('lightUnknown');
  else if (model.light.sources.some(s => s.kind !== choices.light)) issues.push('light');
  else if (choices.ppfd != null) {
    const sources = model.light.sources;
    const example = sources.length === 1 ? sources[0]?.ppfd : undefined;
    if (example === undefined) issues.push('ppfdUnknown');
    else if (example > choices.ppfd) issues.push('ppfd');
  }
  return issues;
}
