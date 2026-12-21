import { describe, expect, it } from 'vitest';
import { setupForSlot, checkLight, checkRootVolume, judgeSetup, setupLightLevel } from '../src/recommend/indoor';
import { cfg } from './fixtures';

const pot = (volumeL?: number, count?: number) => ({ schemaVersion: 1 as const, container: { kind: 'pot', ...(volumeL ? { volumeL } : {}), ...(count ? { count } : {}) } });
const needs = { pot: { value: { minL: 5, recommendedL: 10 }, basis: 'sourced' as const, reason: 'x' }, light: { value: 'high' as const, basis: 'estimated' as const, reason: 'x' } };

describe('checkRootVolume', () => {
  it('conseillé : ok fort ; minimum : warn ; en dessous : no', () => {
    expect(checkRootVolume(needs, pot(12))).toMatchObject({ status: 'ok', strong: true });
    expect(checkRootVolume(needs, pot(6)).status).toBe('warn');
    expect(checkRootVolume(needs, pot(3)).status).toBe('no');
  });
  it('bac partagé : volume par plant', () => {
    expect(checkRootVolume(needs, pot(12, 4)).status).toBe('no');
  });
  it('conserve le partage du bac sauf si la place a son propre volume', () => {
    const setup = pot(12, 4);
    expect(checkRootVolume(needs, setupForSlot(setup)).status).toBe('no');
    expect(checkRootVolume(needs, setupForSlot(setup, 10)).status).toBe('ok');
    expect(setup.container.count).toBe(4);
  });
  it('pleine terre : ok', () => {
    expect(checkRootVolume(needs, { schemaVersion: 1, container: { kind: 'ground' } }).status).toBe('ok');
  });
  it('volume ou besoin inconnu : unknown', () => {
    expect(checkRootVolume(needs, pot()).status).toBe('unknown');
    expect(checkRootVolume({}, pot(10)).status).toBe('unknown');
  });
});

describe('lumière', () => {
  const led = (ppfd: number) => ({ schemaVersion: 1 as const, light: { sources: [{ kind: 'led', ppfd }] } });
  const win = (orientation: 'S' | 'N') => ({ schemaVersion: 1 as const, location: { kind: 'window', orientation }, light: { sources: [{ kind: 'window' }] } });
  it('niveau de la lampe par PPFD', () => {
    expect(setupLightLevel(led(450), cfg)).toEqual({ level: 'high', kind: 'lamp' });
    expect(setupLightLevel(led(120), cfg)).toEqual({ level: 'low', kind: 'lamp' });
  });
  it('une lampe faible ne dégrade pas une fenêtre et ne remplace pas son orientation', () => {
    const medium = { light: { ...needs.light, value: 'medium' as const } };
    const light = { sources: [...led(120).light.sources, { kind: 'window' }] };
    const south = { ...win('S'), light };
    expect(checkLight(medium, south, cfg)).toEqual(checkLight(medium, win('S'), cfg));
    expect(checkLight({ ...medium, windowTested: true }, south, cfg).status).toBe('ok');
    expect(checkLight(medium, { schemaVersion: 1, light }, cfg).reason).toBe('light.orientationUnknown');
    expect(checkLight(needs, south, cfg).status).toBe('no');
    expect(checkLight(needs, { ...south, light: { sources: [{ kind: 'window' }, ...led(450).light.sources] } }, cfg).status).toBe('ok');
  });
  it('ne refuse pas par défaut une fenêtre sans orientation quand l’exposition est décisive', () => {
    const medium = { light: { ...needs.light, value: 'medium' as const } };
    const windowOnly = { schemaVersion: 1 as const, light: { sources: [{ kind: 'window' }] } };
    expect(checkLight(medium, windowOnly, cfg)).toMatchObject({ status: 'warn', basis: 'estimated', reason: 'light.orientationUnknown' });
    expect(checkLight({ ...medium, windowTested: true }, windowOnly, cfg).status).toBe('unknown');
    expect(judgeSetup({ ...medium, pot: needs.pot }, { ...pot(12), ...windowOnly }, cfg).verdict).toBe('limited');
    expect(checkLight(needs, windowOnly, cfg).status).toBe('no');
    expect(checkLight(medium, win('S'), cfg).status).toBe('warn');
    expect(checkLight(medium, win('N'), cfg).status).toBe('no');
  });
  it('fenêtre au sud : moyenne ; au nord : faible', () => {
    expect(setupLightLevel(win('S'), cfg)?.level).toBe('medium');
    expect(setupLightLevel(win('N'), cfg)?.level).toBe('low');
  });
  it('fenêtre : au mieux warn, sauf variété testée derrière une fenêtre', () => {
    const lowNeed = { light: { value: 'low' as const, basis: 'sourced' as const, reason: 'x' } };
    expect(checkLight(lowNeed, win('S'), cfg).status).toBe('warn');
    expect(checkLight({ ...lowNeed, windowTested: true }, win('S'), cfg).status).toBe('ok');
  });
  it('lampe insuffisante : no ; lampe juste : ok estimé', () => {
    expect(checkLight(needs, led(120), cfg).status).toBe('no');
    expect(checkLight(needs, led(450), cfg)).toMatchObject({ status: 'ok', basis: 'estimated' });
  });
  it('une lampe sans mesure ne vaut ni une fenêtre ni un manque de lumière certain', () => {
    const lamp = { kind: 'led', powerW: 40 };
    const north = win('N');
    const onlyLamp = { ...north, light: { sources: [lamp] } };
    expect(setupLightLevel(onlyLamp, cfg)).toBeNull();
    expect(checkLight(needs, onlyLamp, cfg)).toMatchObject({ status: 'unknown', reason: 'light.measureLamp' });
    const mixed = { ...north, light: { sources: [{ kind: 'window' }, lamp] } };
    expect(checkLight(needs, mixed, cfg)).toMatchObject({ status: 'warn', reason: 'light.measureLamp' });
    expect(checkLight(needs, { ...mixed, light: { sources: [{ kind: 'window' }, { ...lamp, ppfd: 120 }] } }, cfg).status).toBe('no');
    expect(checkLight(needs, { ...mixed, light: { sources: [{ kind: 'sun' }, lamp] } }, cfg).status).toBe('ok');
    expect(setupLightLevel({ schemaVersion: 1, location: north.location }, cfg)?.kind).toBe('window');
  });
  it('setup sans lumière : unknown', () => {
    expect(checkLight(needs, { schemaVersion: 1 }, cfg).status).toBe('unknown');
  });
});

describe('judgeSetup', () => {
  it('compose hauteur, pot et lumière', () => {
    const j = judgeSetup({ ...needs, height: { value: { cm: [30, 45] }, basis: 'sourced', reason: 'x' } },
      { schemaVersion: 1, environment: { kind: 'shelf', usableHeightCm: 80 }, container: { kind: 'pot', volumeL: 12 }, light: { sources: [{ kind: 'led', ppfd: 800 }] } }, cfg);
    expect(j.checks.map((c) => c.criterion)).toEqual(['height', 'rootVolume', 'light']);
    expect(j.verdict).toBe('great');
  });
});
