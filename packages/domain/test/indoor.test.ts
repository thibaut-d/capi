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
