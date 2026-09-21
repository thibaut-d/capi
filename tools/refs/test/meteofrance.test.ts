import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { deptUrl, keepFor, listStations, parseDept, pickStation } from '../src/climate/sources/meteofrance';

const text = readFileSync(new URL('./fixtures/mf-Q_99.csv', import.meta.url), 'utf8');
const paris = { name: 'Paris', dept: '99', station: '^PARIS-MONTSOURIS$' };

describe('parseDept (Météo-France)', () => {
  const parsed = parseDept(text, keepFor([paris]));
  const montsouris = parsed.find((s) => s.id === '75114001')!;
  const innocents = parsed.find((s) => s.id === '75101001')!;
  it('une entrée par NUM_POSTE, colonnes lues par leur nom', () => {
    expect(parsed).toHaveLength(2);
    expect(montsouris).toMatchObject({ name: 'PARIS-MONTSOURIS', lat: 48.821667, lon: 2.337833, alt: 75, kept: true });
    expect(innocents).toMatchObject({ name: 'INNOCENTS', alt: 37, kept: false });
  });
  it('ne garde que 1991-2020 et que les journées des stations retenues', () => {
    expect(montsouris.days.map((d) => d.y).every((y) => y >= 1991 && y <= 2020)).toBe(true);
    expect(montsouris.days).toHaveLength(22 + 3);
    expect(innocents.days).toHaveLength(0);
    expect(innocents.tnYears.size).toBe(3);   // années comptées même sans journée gardée
    expect(montsouris.tnYears.size).toBe(22);  // le 3 janvier 1991 sans TN n'ajoute pas d'année nouvelle
  });
  it('TM absent -> TNTXM, puis (TN+TX)/2 ; case vide -> null', () => {
    const jan = (dd: number) => montsouris.days.find((d) => d.y === 1991 && d.m === 1 && d.dd === dd)!;
    expect(jan(1)).toMatchObject({ tn: -1.5, tx: 3.5, tm: 1, rr: 2.4 });
    expect(jan(2)).toMatchObject({ tn: -2, tx: 4, tm: 1, rr: null });
    expect(jan(3)).toMatchObject({ tn: null, tx: 6, tm: 3, rr: 0.2 });
    expect(montsouris.days.find((d) => d.y === 1991 && d.m === 7)).toMatchObject({ dd: 15, tn: 15, tx: 25, tm: 20, rr: 0 });
  });
  it('en-tête sans les colonnes attendues -> erreur', () => {
    expect(() => parseDept('NUM_POSTE;NOM_USUEL\n1;X\n', () => true)).toThrow(/AAAAMMJJ|LAT/);
  });
});

describe('pickStation / listStations', () => {
  it('retient la station du nom demandé si elle a ≥ 20 ans de TN, la plus longue d’abord', () => {
    const parsed = parseDept(text, keepFor([paris]));
    expect(pickStation(parsed, paris)?.id).toBe('75114001');
    expect(pickStation(parsed, { ...paris, station: '^INNOCENTS$' })).toBeUndefined();   // 3 ans, et non retenue
    expect(pickStation(parsed, { ...paris, station: 'PARIS' })?.name).toBe('PARIS-MONTSOURIS');
  });
  it('une station non retenue par keep() n’est jamais choisie', () => {
    const parsed = parseDept(text, () => false);
    expect(pickStation(parsed, paris)).toBeUndefined();
    expect(listStations(parsed, 20).map((s) => s.name)).toEqual(['PARIS-MONTSOURIS']);
    expect(listStations(parsed, 3).map((s) => s.name)).toEqual(['PARIS-MONTSOURIS', 'INNOCENTS']);
  });
  it('deptUrl : fichier « previous-1950-2024 » du département', () => {
    expect(deptUrl('06')).toBe('https://meteofrance.s3.sbg.io.cloud.ovh.net/data/synchro_ftp/BASE/QUOT/Q_06_previous-1950-2024_RR-T-Vent.csv.gz');
  });
});
