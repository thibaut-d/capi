// Intérieur : pot et lumière (spec moteur § 5.3) ; la hauteur est `checkHeight`.
import type { Setup } from '../setup/schema';
import { checkHeight } from './height';
import type { Check, EngineConfig, Needs, Verdict } from './types';
import { verdictOf } from './verdict';

type LightLevel = 'low' | 'medium' | 'high' | 'veryHigh';
const ORDER: LightLevel[] = ['low', 'medium', 'high', 'veryHigh'];

const lampKinds = ['led', 'fluorescent', 'hps'];
const lampsOf = (setup: Setup) => (setup.light?.sources ?? []).filter(s => lampKinds.includes(s.kind));

export function usesWindow(setup: Setup): boolean {
  const sources = setup.light?.sources ?? [];
  return sources.some(s => s.kind === 'window') || (!sources.length && setup.location?.kind === 'window');
}

export function setupLightLevel(setup: Setup, cfg: EngineConfig): { level: LightLevel; kind: 'window' | 'lamp' | 'sun' } | null {
  const sources = setup.light?.sources ?? [];
  if (sources.some((s) => s.kind === 'sun')) return { level: 'veryHigh', kind: 'sun' };
  const lamps = lampsOf(setup);
  const ppfd = Math.max(0, ...lamps.map((s) => s.ppfd ?? 0));
  const o = setup.location?.orientation;
  const windowLevel = usesWindow(setup)
    ? (o === 'S' || o === 'SE' || o === 'SW' ? cfg.lightLevels.windowSouth : cfg.lightLevels.windowOther)
    : undefined;
  if (ppfd > 0) {
    const step = [...cfg.lightLevels.byLedPpfd].sort((a, b) => b.minPpfd - a.minPpfd).find((s) => ppfd >= s.minPpfd)!;
    // À niveau égal la lampe suffit seule. Ne jamais additionner des niveaux estimés.
    if (!windowLevel || ORDER.indexOf(step.level) >= ORDER.indexOf(windowLevel)) {
      return { level: step.level, kind: 'lamp' };
    }
  }
  return windowLevel ? { level: windowLevel, kind: 'window' } : null;
}

// Un volume propre à la place est déjà individuel. Sinon, conserver le partage du bac.
export function setupForSlot(setup: Setup, volumeL?: number): Setup {
  if (!volumeL || !setup.container || setup.container.kind === 'ground') return setup;
  return { ...setup, container: { ...setup.container, volumeL, count: 1 } };
}

export function checkRootVolume(needs: Needs, setup: Setup): Check {
  const c = setup.container;
  if (c?.kind === 'ground') return { criterion: 'rootVolume', status: 'ok', reason: 'pot.ground', strong: true };
  if (!needs.pot || !c?.volumeL) return { criterion: 'rootVolume', status: 'unknown', reason: 'pot.unknown' };
  const perPlant = c.volumeL / (c.count ?? 1);
  const { minL, recommendedL } = needs.pot.value;
  const basis = needs.pot.basis;
  const expert = { perPlantL: Math.round(perPlant * 10) / 10, minL, ...(recommendedL ? { recommendedL } : {}) };
  if (perPlant < minL) return { criterion: 'rootVolume', status: 'no', reason: 'pot.tooSmall', basis, expert };
  if (recommendedL !== undefined && perPlant < recommendedL) return { criterion: 'rootVolume', status: 'warn', reason: 'pot.small', basis, expert };
  if (recommendedL === undefined && perPlant < minL * 1.5) return { criterion: 'rootVolume', status: 'warn', reason: 'pot.small', basis, expert };
  return { criterion: 'rootVolume', status: 'ok', reason: 'pot.ok', basis, strong: true, expert };
}

export function checkLight(needs: Needs, setup: Setup, cfg: EngineConfig): Check {
  const have = setupLightLevel(setup, cfg);
  // Une lampe déclarée peut compléter l’éclairage connu. Sa puissance ne donne pas le PPFD.
  if (needs.light && (!have || ORDER.indexOf(have.level) < ORDER.indexOf(needs.light.value)) &&
      lampsOf(setup).some(s => s.ppfd === undefined)) {
    return have?.kind === 'window' && !needs.windowTested
      ? { criterion: 'light', status: 'warn', basis: 'estimated', reason: 'light.measureLamp' }
      : { criterion: 'light', status: 'unknown', reason: 'light.measureLamp' };
  }
  if (!have || !needs.light) return { criterion: 'light', status: 'unknown', reason: 'light.unknown' };
  // Ne pas éliminer une variété faute d’orientation si une autre exposition change le verdict.
  if (usesWindow(setup) && !setup.location?.orientation &&
      ORDER.indexOf(have.level) < ORDER.indexOf(needs.light.value) &&
      ORDER.indexOf(cfg.lightLevels.windowSouth) >= ORDER.indexOf(needs.light.value)) {
    // Sans récolte observée derrière une vitre, même la meilleure exposition garde une réserve.
    return needs.windowTested
      ? { criterion: 'light', status: 'unknown', reason: 'light.orientationUnknown' }
      : { criterion: 'light', status: 'warn', basis: 'estimated', reason: 'light.orientationUnknown' };
  }
  const gap = ORDER.indexOf(have.level) - ORDER.indexOf(needs.light.value);
  const expert = { setupLevel: have.level, needLevel: needs.light.value };
  // La table niveau du setup → lumière est estimée (aucun seuil sourcé) : le critère l'est toujours.
  if (gap < 0) return { criterion: 'light', status: 'no', reason: 'light.tooLow', basis: 'estimated', expert };
  if (have.kind === 'window' && !needs.windowTested) return { criterion: 'light', status: 'warn', reason: 'light.windowUntested', basis: 'estimated', expert };
  return { criterion: 'light', status: 'ok', reason: 'light.ok', basis: 'estimated', strong: gap >= 1, expert };
}

export function judgeSetup(needs: Needs, setup: Setup, cfg: EngineConfig): { verdict: Verdict; estimated: boolean; checks: Check[] } {
  const height: Check = needs.height
    ? checkHeight({ heightCm: needs.height.value.cm, pruningTolerance: needs.height.value.pruning }, setup, setup.management?.pruningAccepted ?? false)
    : { criterion: 'height', status: 'unknown', reason: 'height.unknown' };
  if (needs.height && height.status !== 'unknown') height.basis = needs.height.basis;
  const checks = [height, checkRootVolume(needs, setup), checkLight(needs, setup, cfg)];
  return { ...verdictOf(checks), checks };
}
