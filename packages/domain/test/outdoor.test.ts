import { describe, expect, it } from 'vitest';
import { calendarFor } from '../src/recommend/calendar';
import { shelterEffect, checkHeat, checkSeason, judgeOutdoor, seasonWindow } from '../src/recommend/outdoor';
import { brest, cfg, lyon, rocoto, standard, tropical, city } from './fixtures';

it('sépare les deux extrémités de saison et distingue zéro d’une fenêtre absente', () => {
  expect(shelterEffect(tropical, cfg)).toEqual({ earlier: 0, later: 0 });
  const effect = shelterEffect(lyon, cfg)!;
  expect(effect.later).toBe(21);
  expect(effect.earlier).toBeGreaterThan(0);
  const cold = city(Array(12).fill(8), Array(12).fill(1), null, null, { frostBasis: 'estimated' });
  expect(shelterEffect(cold, cfg)).toBeNull();
  expect(checkSeason(standard, cold, {}, cfg)).toMatchObject({ basis: 'estimated', reason: 'season.noWindow' });
});

describe('judgeOutdoor', () => {
  it('prend la combinaison la plus simple parmi les moyens possédés', () => {
    const j = judgeOutdoor(standard, lyon, { earlyStart: true, shelter: true }, cfg);
    expect(j.means).toEqual([]);
    expect(['great', 'good']).toContain(j.verdict);
  });
  it('rocoto à Brest : hivernage non possédé → proposé comme déblocage, jamais supposé', () => {
    const j = judgeOutdoor(rocoto, brest, {}, cfg);
    expect(j.verdict).toBe('no');
    expect(j.unlocks.map((u) => u.mean)).toContain('overwinter');
  });
  it('variété sans besoin : on ne sait pas', () => {
    expect(judgeOutdoor({}, lyon, {}, cfg).verdict).toBe('unknown');
  });
  it('tropiques : pas besoin de moyens', () => {
    expect(judgeOutdoor(standard, tropical, {}, cfg).means).toEqual([]);
  });
});

describe('seasonWindow', () => {
  it('Lyon : repiquage quand les nuits passent 10 °C, après la gelée + 14 j', () => {
    const w = seasonWindow(lyon, {}, cfg)!;
    expect(w.start).toBeGreaterThan(120);
    expect(w.start).toBeLessThan(155);
    expect(w.end).toBe(321);
  });
  it('tropiques : toute l’année', () => {
    expect(seasonWindow(tropical, {}, cfg)).toEqual({ start: 1, end: 365, basis: 'none' });
  });
  it('abri : trois semaines de chaque côté', () => {
    const a = seasonWindow(lyon, {}, cfg)!, b = seasonWindow(lyon, { shelter: true }, cfg)!;
    expect(b.start).toBeLessThan(a.start); // nuits +2 °C : le seuil de 10 °C arrive plus tôt
    expect(b.end - a.end).toBe(21);
  });
  it('gel estimé dont la première gelée passe le 31 décembre : saison jusqu’en janvier, verdict « ~ »', () => {
    // Revue finale I1 et point 1 : dernière gelée le 22 janvier, première le 7 janvier suivant.
    const mild = city([10, 11, 13, 15, 18, 21, 24, 24, 21, 17, 13, 11], [4.8, 5.5, 7, 9, 11, 13, 14, 14, 12, 9, 7, 5.5], 22, 7, { frostBasis: 'estimated' });
    const w = seasonWindow(mild, {}, cfg)!;
    expect(w).not.toBeNull();
    expect(w.end).toBe(7 + 365);
    expect(checkSeason(standard, mild, {}, cfg)).toMatchObject({ status: 'ok', basis: 'estimated' });
  });
  it('une seule date de gel (le jour le plus froid) : saison presque toute l’année', () => {
    const antalya = city([10, 11, 13, 16, 20, 25, 28, 28, 24, 19, 15, 11], [5, 5.5, 7, 10, 14, 18, 21, 21, 17, 13, 9, 6.5], 16, 16, { frostBasis: 'estimated' });
    const w = seasonWindow(antalya, {}, cfg)!;
    expect(w.end - w.start).toBeGreaterThan(250);
  });
  it('gel toute l’année (dates nulles, gel estimé) : pas de saison', () => {
    expect(seasonWindow(city(Array(12).fill(8), Array(12).fill(1), null, null, { frostBasis: 'estimated' }), {}, cfg)).toBeNull();
  });
  it('sans gel mais nuits d’hiver sous 10 °C : la saison commence quand les nuits passent 10 °C', () => {
    // Revue finale I2 : Delhi (janvier 7,3 °C) ne se sème pas début janvier.
    const delhi = city(Array(12).fill(25), [7.3, 10.5, 15, 21, 26, 28, 27, 26, 24, 19, 13, 8.5], null, null);
    const w = seasonWindow(delhi, {}, cfg)!;
    expect(w.basis).toBe('none');
    expect(w.start).toBeGreaterThan(20);
    expect(w.start).toBeLessThan(60);
  });
  it('nuits jamais à 10 °C : pas de saison', () => {
    expect(seasonWindow(city(Array(12).fill(9), Array(12).fill(5), 60, 330), {}, cfg)).toBeNull();
  });
});

describe('checkSeason', () => {
  it('poivron standard : mûrit à Lyon', () => {
    expect(checkSeason(standard, lyon, {}, cfg)).toMatchObject({ criterion: 'season', status: 'ok', basis: 'sourced' });
  });
  it('poivron standard : pas à Brest sans aide', () => {
    expect(['warn', 'no']).toContain(checkSeason(standard, brest, {}, cfg).status);
  });
  it('rocoto à Brest : non la 1re année, possible avec hivernage', () => {
    expect(checkSeason(rocoto, brest, {}, cfg).status).toBe('no');
    expect(['ok', 'warn']).toContain(checkSeason(rocoto, brest, { overwinter: true }, cfg).status);
    expect(checkSeason(rocoto, brest, { overwinter: true }, cfg).reason).toBe('season.secondYear');
  });
  it('estimé : basis estimated', () => {
    expect(checkSeason(rocoto, lyon, {}, cfg).basis).toBe('estimated');
  });
  it('sans besoin saison : unknown', () => {
    expect(checkSeason({}, lyon, {}, cfg)).toMatchObject({ status: 'unknown', reason: 'season.unknown' });
  });
});

describe('checkHeat', () => {
  const chinense = { heat: { value: 'high' as const, basis: 'estimated' as const, reason: 'x' } };
  it('chinense à Brest (nuits 13 °C) : warn', () => {
    expect(checkHeat(chinense, brest, {}, cfg)).toMatchObject({ status: 'warn', reason: 'heat.coolNights' });
  });
  it('chinense à Lyon (nuits 16 °C) : ok', () => {
    expect(checkHeat(chinense, lyon, {}, cfg).status).toBe('ok');
  });
  it('abri : +2 °C la nuit, Brest passe', () => {
    expect(checkHeat(chinense, brest, { shelter: true }, cfg).status).toBe('ok');
  });
  it('sans besoin : unknown', () => {
    expect(checkHeat({}, lyon, {}, cfg).status).toBe('unknown');
  });
});

it('signale une estimation quand le calcul emploie les gains de l’abri', () => {
  expect(checkSeason(standard, lyon, {}, cfg).basis).toBe('sourced');
  expect(checkSeason(standard, lyon, { shelter: true }, cfg).basis).toBe('estimated');
  expect(checkHeat(standard, lyon, { shelter: true }, cfg).basis).toBe('estimated');
  expect(judgeOutdoor(standard, lyon, { shelter: true }, cfg)).toMatchObject({ means: [], estimated: false });
});

it('attribue le gain du semis anticipé uniquement à la première saison qui en profite', () => {
  const early = { earlyStart: true };
  expect(checkSeason(standard, lyon, early, cfg).basis).toBe('estimated');
  expect(checkHeat(standard, lyon, early, cfg).basis).toBe('sourced');
  expect(judgeOutdoor(standard, lyon, early, cfg)).toMatchObject({ means: [], estimated: false });
  const perennial = { ...standard, overwinter: { ...rocoto.overwinter, basis: 'sourced' as const } };
  expect(checkSeason(perennial, lyon, { ...early, overwinter: true }, cfg).basis).toBe('sourced');
});

it('ne fait pas mûrir un fruit par arrondi du cumul thermique', () => {
  const site = (total: number) => city(Array(12).fill(10 + total / 365), Array(12).fill(11), null, null);
  const below = site(1049.8);
  expect(checkSeason(standard, below, {}, cfg).status).toBe('no');
  expect(calendarFor(standard, below, [], cfg)?.firstFruit).toBeNull();
  expect(checkSeason(standard, site(1050.2), {}, cfg).status).toBe('warn');
  expect(checkSeason(standard, site(1199.8), {}, cfg).status).toBe('warn');
  expect(checkSeason(standard, site(1200.2), {}, cfg).status).toBe('ok');
});
