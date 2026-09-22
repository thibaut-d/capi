import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { completeYears, dailyUrl, dlyYears, groupByClimateId, groupFor, isDailyCsv, mergeDays, mergeSuccessors, parseDaily, parseInventory, pickClimateIds, splitCsv, stationYears, type EcccStation } from '../src/climate/sources/eccc';
import type { Day } from '../src/climate/normals';

const fixture = (f: string) => readFileSync(new URL(`./fixtures/${f}`, import.meta.url), 'utf8');

describe('splitCsv', () => {
  it('virgules entre guillemets et guillemets doublés', () => {
    expect(splitCsv('"A, B","x","","3"')).toEqual(['A, B', 'x', '', '3']);
    expect(splitCsv('"ST ""JOHN""",1')).toEqual(['ST "JOHN"', '1']);
  });
});

describe('parseInventory (ECCC)', () => {
  const stations = parseInventory(fixture('eccc-inventory.csv'));
  it('saute le préambule et lit les colonnes par leur nom (BOM toléré)', () => {
    expect(stations).toHaveLength(5);
    expect(stations[0]).toEqual({ name: 'ACTIVE PASS', province: 'BRITISH COLUMBIA', climateId: '1010066', stationId: '14', lat: 48.87, lon: -123.28, alt: 4, dlyFirst: 1984, dlyLast: 1996 });
    expect(stations[2]).toMatchObject({ name: 'TORONTO INTL A', climateId: '6158731', stationId: '51459', dlyFirst: 2013, dlyLast: 2026 });
  });
  it('sans en-tête -> erreur', () => {
    expect(() => parseInventory('a,b\n1,2\n')).toThrow(/en-tête/);
  });
  it('dlyYears : années 1991-2020 couvertes ; vide sans DLY', () => {
    expect(dlyYears(stations[0]!)).toEqual([1991, 1992, 1993, 1994, 1995, 1996]);
    expect(dlyYears(stations[2]!)).toEqual([2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020]);
    expect(dlyYears({ ...stations[0]!, dlyFirst: null })).toEqual([]);
  });
});

const st = (climateId: string, stationId: string, name: string, lat: number, lon: number, alt: number, dlyFirst: number | null, dlyLast: number | null): EcccStation => ({ name, province: 'X', climateId, stationId, lat, lon, alt, dlyFirst, dlyLast });
const pearsonOld = st('6158733', '5097', "TORONTO LESTER B. PEARSON INT'L A", 43.68, -79.63, 173.4, 1937, 2013);
const pearsonNew = st('6158731', '51459', 'TORONTO INTL A', 43.68, -79.63, 173.4, 2013, 2026);
const toronto = { name: 'Toronto', lat: 43.70643, lon: -79.39864, alt: 161 };

describe('groupByClimateId / mergeSuccessors', () => {
  it('deux Station ID d’un même Climate ID forment un site, nommé d’après la station la plus longue sur 1991-2020', () => {
    const g = groupByClimateId([st('6105976', '4333', 'OTTAWA CDA', 45.38, -75.72, 79.2, 1889, 2008), st('6105976', '99999', 'OTTAWA CDA 2', 45.38, -75.72, 79.2, 2009, 2026)]);
    expect(g).toHaveLength(1);
    expect(g[0]).toMatchObject({ climateId: '6105976', climateIds: ['6105976'], name: 'OTTAWA CDA', dlyYears: 30 });
    expect(g[0]!.stations.map((s) => s.stationId)).toEqual(['4333', '99999']);
  });
  it('successeur : Climate ID voisin (≤ 1,5 km) dont la période commence l’année où l’autre finit', () => {
    const merged = mergeSuccessors(groupByClimateId([pearsonNew, pearsonOld]));
    expect(merged).toHaveLength(1);
    expect(merged[0]).toMatchObject({ climateIds: ['6158733', '6158731'], climateId: '6158733', name: "TORONTO LESTER B. PEARSON INT'L A", dlyYears: 30 });
    expect(stationYears(merged[0]!)).toHaveLength(23 + 8);   // 1991-2013 puis 2013-2020 : 2013 deux fois, fusionné à la lecture
  });
  it('pas de fusion si les périodes se chevauchent ou si les sites sont éloignés', () => {
    const rcs = st('4016699', '28011', 'REGINA RCS', 50.43, -104.67, 577.3, 1999, 2026), airport = st('4016560', '3002', "REGINA INT'L A", 50.43, -104.67, 577.6, 1883, 2013);
    expect(mergeSuccessors(groupByClimateId([rcs, airport]))).toHaveLength(2);
    const far = st('6158731', '51459', 'TORONTO INTL A', 43.75, -79.63, 173.4, 2013, 2026);   // 7,8 km
    expect(mergeSuccessors(groupByClimateId([pearsonOld, far]))).toHaveLength(2);
  });
});

describe('pickClimateIds', () => {
  const stations = [
    pearsonOld, pearsonNew,
    st('6158350', '5051', 'TORONTO', 43.67, -79.4, 112.5, 1840, 2017),
    st('615S001', '26953', 'TORONTO NORTH YORK', 43.78, -79.47, 187, 1994, 2026),
    st('6158665', '5085', 'TORONTO CITY CENTRE', 43.63, -79.4, 76.8, 1957, 2006),   // 16 années DLY
    st('6104175', '4270', 'KINGSTON', 44.22, -76.6, 93, 1960, 2026),               // 230 km
    st('6158999', '1', 'TORONTO SANS DLY', 43.7, -79.4, 100, null, null),
  ];
  it('≤ 30 km, ≥ 20 années DLY, successeurs fusionnés, quatre au plus, l’altitude pénalise (1 km par 10 m)', () => {
    const c = pickClimateIds(toronto, stations);
    expect(c.map((g) => g.climateIds.join('+'))).toEqual(['6158350', '615S001', '6158733+6158731']);
    expect(c[2]!.stations.map((s) => s.stationId)).toEqual(['5097', '51459']);
    const high = stations.map((s) => (s.climateId === '6158350' ? { ...s, alt: 412.5 } : s));   // +300 m : +30 km
    expect(pickClimateIds(toronto, high)[0]!.climateId).toBe('615S001');
  });
  it('groupFor : le site des Climate ID d’une liste ; Climate ID inconnu -> erreur', () => {
    expect(groupFor(['6158733', '6158731'], stations)).toMatchObject({ climateIds: ['6158733', '6158731'], name: "TORONTO LESTER B. PEARSON INT'L A", dlyYears: 30 });
    expect(() => groupFor(['0000000'], stations)).toThrow(/0000000/);
  });
});

describe('dailyUrl / isDailyCsv', () => {
  it('URL bulk_data_e.html en quotidien (timeframe=2)', () => {
    expect(dailyUrl('51459', 2015)).toBe('https://climate.weather.gc.ca/climate_data/bulk_data_e.html?format=csv&stationID=51459&Year=2015&Month=1&Day=1&timeframe=2&submit=Download+Data');
  });
  it('un CSV commence par l’en-tête (BOM toléré) ; une page HTML n’en est pas un', () => {
    expect(isDailyCsv(fixture('eccc-daily.csv'))).toBe(true);
    expect(isDailyCsv('<!DOCTYPE html><html>')).toBe(false);
    expect(isDailyCsv('')).toBe(false);
  });
});

describe('parseDaily', () => {
  const days = parseDaily(fixture('eccc-daily.csv'));
  it('ne garde que 1991-2020 (BOM et CRLF tolérés)', () => {
    expect(days.map((d) => `${d.y}-${d.m}-${d.dd}`)).toEqual(['2015-1-1', '2015-1-2', '2015-1-11', '2015-2-8', '1995-1-3', '1994-4-25', '1999-8-1', '1991-12-20', '1999-8-2', '1999-8-3']);
  });
  it('valeurs lues par le nom de colonne ; Mean Temp manquante -> (Min + Max)/2', () => {
    expect(days[0]).toEqual({ y: 2015, m: 1, dd: 1, tn: -8.1, tx: -1.9, tm: -5, rr: 0 });
    expect(days[1]).toMatchObject({ tn: -6.1, tx: -1, tm: (-6.1 - 1) / 2, rr: 0.6 });
  });
  it('drapeau E (estimé) gardé ; vide / M -> null ; Min ou Max manquant -> Mean null', () => {
    expect(days[4]).toEqual({ y: 1995, m: 1, dd: 3, tn: -12, tx: -9, tm: -10.5, rr: 0.5 });
    expect(days[5]).toMatchObject({ tn: -6, tx: null, tm: null, rr: 12.8 });
    expect(days[6]).toMatchObject({ tn: null, tx: 24, tm: null, rr: 3.2 });
    expect(days[7]).toMatchObject({ tn: -21, tx: -2, tm: -11.5, rr: null });
    expect(days[8]).toMatchObject({ tn: null, tx: null, tm: null });
    expect(days[3]).toMatchObject({ m: 2, dd: 8, rr: null });   // 3.0 est la neige (cm), Total Precip est M
  });
  it('en-tête sans Min Temp -> erreur', () => {
    expect(() => parseDaily('"Date/Time","Max Temp (°C)"\n')).toThrow(/Min Temp/);
  });
  it('fins de ligne CRLF et BOM construits en mémoire (indépendant de la normalisation git du fixture)', () => {
    const lf = fixture('eccc-daily.csv').replace(/\r?\n/g, '\n').replace(/^﻿/, '');
    const crlf = '﻿' + lf.replace(/\n/g, '\r\n');
    expect(crlf).toContain('\r\n');
    expect(parseDaily(crlf)).toEqual(parseDaily(lf));
    expect(parseDaily(crlf)).toHaveLength(10);
    expect(isDailyCsv(crlf)).toBe(true);
    expect(parseInventory(fixture('eccc-inventory.csv').replace(/\r?\n/g, '\r\n'))).toHaveLength(5);
  });
});

describe('mergeDays / completeYears', () => {
  const d = (y: number, m: number, dd: number, tn: number | null, tx: number | null, tm: number | null, rr: number | null): Day => ({ y, m, dd, tn, tx, tm, rr });
  it('tri par date ; doublon de date -> la ligne la plus complète, la première à égalité', () => {
    const a = [d(2013, 6, 2, 10, 20, 15, 0), d(2013, 6, 1, null, 20, null, 1)];
    const b = [d(2013, 6, 1, 9, 19, 14, null), d(2013, 6, 2, 11, 21, 16, 2), d(2013, 5, 31, 8, 18, 13, 0)];
    expect(mergeDays([a, b])).toEqual([d(2013, 5, 31, 8, 18, 13, 0), d(2013, 6, 1, 9, 19, 14, null), d(2013, 6, 2, 10, 20, 15, 0)]);
  });
  it('années complètes : au moins 330 jours de TN et de TM', () => {
    const year = (y: number, n: number, tn: number | null): Day[] => Array.from({ length: n }, (_, i) => d(y, 1 + Math.floor(i / 28), 1 + (i % 28), tn, 20, 15, 0));
    expect(completeYears([...year(1991, 330, 10), ...year(1992, 329, 10), ...year(1993, 335, null)])).toBe(1);
  });
});
