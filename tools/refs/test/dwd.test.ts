import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { parseIndex, parseKlDaily, parseStations, pickCandidates, type DwdStation } from '../src/climate/sources/dwd';

const fixture = (f: string) => readFileSync(new URL(`./fixtures/${f}`, import.meta.url));

describe('parseStations (DWD)', () => {
  const stations = parseStations(new TextDecoder('latin1').decode(fixture('dwd-stations.txt')));
  it('lit les colonnes à largeur fixe, le nom entre les coordonnées et le Land, en latin1', () => {
    expect(stations.map((s) => s.id)).toEqual(['00433', '04928']);
    expect(stations[0]).toEqual({ id: '00433', from: 19480101, to: 20251231, alt: 48, lat: 52.4675, lon: 13.4021, name: 'Berlin-Tempelhof', land: 'Berlin' });
    expect(stations[1]).toMatchObject({ name: 'Stuttgart (Schnarrenberg)', land: 'Baden-Württemberg', alt: 314 });
  });
  it('écarte les stations qui ne couvrent pas 1991-2020 (Aachen fermée en 2011)', () => {
    expect(stations.some((s) => s.name === 'Aachen')).toBe(false);
  });
});

describe('parseIndex', () => {
  it('associe chaque id au nom exact de son zip', () => {
    const html = '<a href="tageswerte_KL_00433_19480101_20251231_hist.zip">tageswerte_KL_00433_19480101_20251231_hist.zip</a> 17-Jun-2026\n<a href="tageswerte_KL_04928_19510101_20251231_hist.zip">…</a>';
    const files = parseIndex(html);
    expect([...files.entries()]).toEqual([['00433', 'tageswerte_KL_00433_19480101_20251231_hist.zip'], ['04928', 'tageswerte_KL_04928_19510101_20251231_hist.zip']]);
  });
});

describe('parseKlDaily', () => {
  const days = parseKlDaily(fixture('dwd-produkt_klima_tag.txt').toString('latin1'));
  it('ne garde que 1991-2020 et ignore les lignes tronquées', () => {
    expect(days.map((d) => `${d.y}-${d.m}-${d.dd}`)).toEqual(['1991-1-1', '1991-1-2', '1991-1-3', '1991-1-4', '1991-7-4', '2020-12-31']);
  });
  it('-999 -> null ; TMK manquant -> (TNK+TXK)/2 ; colonnes lues par leur nom (espaces tolérés)', () => {
    expect(days[0]).toEqual({ y: 1991, m: 1, dd: 1, tn: -5, tx: 0.8, tm: -1.8, rr: 5.7 });
    expect(days[1]).toMatchObject({ tm: (6.8 - 2.7) / 2, rr: 3.3 });
    expect(days[2]).toMatchObject({ rr: null, tx: null, tm: 4, tn: 2 });
    expect(days[4]).toMatchObject({ m: 7, dd: 4, tm: 22.5, tx: 30, tn: 15, rr: 0 });
  });
  it('en-tête sans TNK -> erreur', () => {
    expect(() => parseKlDaily('STATIONS_ID;MESS_DATUM;eor\n')).toThrow(/TNK/);
  });
});

describe('pickCandidates', () => {
  const st = (id: string, name: string, lat: number, lon: number, alt: number): DwdStation => ({ id, name, lat, lon, alt, from: 19000101, to: 20251231, land: 'X' });
  const stations = [st('1', 'Berlin-Tempelhof', 52.4675, 13.4021, 48), st('2', 'Berlin-Dahlem (FU)', 52.4537, 13.3017, 51), st('3', 'Potsdam', 52.3812, 13.0622, 81), st('4', 'Berlin-Buch', 52.6309, 13.5022, 60), st('5', 'Dresden-Klotzsche', 51.1280, 13.7543, 227), st('6', 'Berlin-Tegel', 52.5644, 13.3088, 36)];
  const files = new Map(stations.filter((s) => s.id !== '6').map((s) => [s.id, `tageswerte_KL_${s.id}.zip`]));
  const berlin = { name: 'Berlin', lat: 52.52437, lon: 13.41053, alt: 43 };
  it('avec regex : les stations du nom, classées par distance pénalisée', () => {
    expect(pickCandidates({ ...berlin, station: '^Berlin' }, stations, files).map((s) => s.id)).toEqual(['1', '2', '4']);   // Tegel : pas de zip
    expect(pickCandidates({ ...berlin, station: '^Potsdam$' }, stations, files).map((s) => s.id)).toEqual(['3']);
  });
  it('sans regex : ≤ 30 km, quatre au plus, l’altitude pénalise (1 km par 10 m)', () => {
    const ids = pickCandidates(berlin, stations, files).map((s) => s.id);
    expect(ids).toHaveLength(4);
    expect(ids).not.toContain('5');
    expect(ids[0]).toBe('1');
    const high = stations.map((s) => (s.id === '1' ? { ...s, alt: 543 } : s));   // +500 m : +50 km de pénalité
    expect(pickCandidates(berlin, high, files).map((s) => s.id)[0]).toBe('2');
  });
});
