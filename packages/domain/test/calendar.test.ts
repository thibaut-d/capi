import { describe, expect, it } from 'vitest';
import { calendarFor, reminderCalendar, toFortnight } from '../src/recommend/calendar';
import { brest, cfg, lyon, rocoto, standard, tropical } from './fixtures';

describe('calendrier', () => {
  it('toFortnight', () => {
    expect(toFortnight(1)).toEqual({ month: 1, half: 1 });
    expect(toFortnight(20)).toEqual({ month: 1, half: 2 });
    expect(toFortnight(135)).toEqual({ month: 5, half: 1 }); // 15 mai
    expect(toFortnight(140)).toEqual({ month: 5, half: 2 });
  });
  it('Lyon, poivron standard : semis vers mars, sortie vers mai, fruits en été', () => {
    const c = calendarFor(standard, lyon, [], cfg)!;
    expect(c.sow.month).toBe(3);
    expect(c.plantOut!.month).toBe(5);
    expect(c.firstFruit!.month).toBeGreaterThanOrEqual(7);
    expect(c.firstFruit!.month).toBeLessThanOrEqual(8);
    expect(c.bringIn).toBeNull();
  });
  it('semis tôt : semis plus tôt', () => {
    expect(calendarFor(standard, lyon, ['earlyStart'], cfg)!.sow.month).toBeLessThan(3);
  });
  it('hivernage : date de rentrée avant la première gelée', () => {
    const c = calendarFor(rocoto, brest, ['overwinter'], cfg)!;
    expect(c.bringIn!.month).toBeGreaterThanOrEqual(10);
  });
  it('tropiques : pas de sortie datée', () => {
    expect(calendarFor(standard, tropical, [], cfg)!.plantOut).toBeNull();
  });
  it('hémisphère sud : semis au printemps austral', () => {
    const south = { ...lyon, south: true, tn: [...lyon.tn.slice(6), ...lyon.tn.slice(0, 6)], tm: [...lyon.tm.slice(6), ...lyon.tm.slice(0, 6)], lastFrost: ((lyon.lastFrost! - 1 + 182) % 365) + 1, firstFrost: ((lyon.firstFrost! - 1 + 182) % 365) + 1 };
    expect(calendarFor(standard, south, [], cfg)!.sow.month).toBe(9);
  });
  it('sans besoin saison : null', () => {
    expect(calendarFor({}, lyon, [], cfg)).toBeNull();
  });
});

it('signale les dates sous abri ou sous lampe et respecte le besoin de deuxième année', () => {
  expect(calendarFor(standard, lyon, [], cfg)?.estimated).toBe(false);
  expect(calendarFor(standard, lyon, ['earlyStart'], cfg)?.estimated).toBe(true);
  expect(calendarFor(standard, lyon, ['shelter'], cfg)?.estimated).toBe(true);
  const perennial = { ...standard, overwinter: rocoto.overwinter };
  const winter = calendarFor(perennial, lyon, ['overwinter'], cfg);
  expect(winter?.estimated).toBe(true);
  expect(calendarFor(perennial, lyon, ['overwinter', 'earlyStart'], cfg)).toEqual(winter);
});

it('ne décale pas le semis pour une lampe ou un abri superflus et conserve le rappel de rentrée', () => {
  const reminder = reminderCalendar(standard, lyon, { earlyStart: true, shelter: true, overwinter: true }, cfg);
  expect(reminder?.sow).toEqual(calendarFor(standard, lyon, [], cfg)?.sow);
  expect(reminder?.bringIn).toBeTruthy();
});

it('ne repousse pas la rentrée après le premier gel quand l’abri prolonge la saison', () => {
  const south = { ...lyon, south: true, firstFrost: 150, lastFrost: 250 };
  expect(calendarFor(rocoto, south, ['overwinter'], cfg)?.bringIn).toEqual(toFortnight(136));
  const fall = calendarFor(rocoto, lyon, ['overwinter', 'shelter'], cfg);
  expect(fall?.bringIn).toEqual(toFortnight(lyon.firstFrost! - 14));
  expect(fall?.bringIn).toEqual(calendarFor(rocoto, lyon, ['overwinter'], cfg)?.bringIn);
});
