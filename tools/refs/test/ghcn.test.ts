import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { airportTier, completeYearsSynoptic, dataUrl, inventoryYears, isAirport, parseDaily, parseInventory, parseStations, pickCandidates, readGz, type GhcnStation, type Inventory } from '../src/climate/sources/ghcn';

const fixture = (f: string) => readFileSync(new URL(`./fixtures/${f}`, import.meta.url), 'utf8');

describe('parseStations (ghcnd-stations.txt, largeur fixe)', () => {
  const stations = parseStations(fixture('ghcn-stations.txt'));
  it('lit ID, position, altitude, État et nom aux colonnes du readme § IV', () => {
    expect(stations).toHaveLength(5);
    expect(stations[0]).toEqual({ id: 'ACW00011604', lat: 17.1167, lon: -61.7833, alt: 10.1, state: '', name: 'ST JOHNS COOLIDGE FLD', wmo: '' });
    expect(stations[3]).toEqual({ id: 'USW00094846', lat: 41.9603, lon: -87.9317, alt: 204.8, state: 'IL', name: 'CHICAGO OHARE INTL AP', wmo: '72530' });
    expect(stations[1]).toMatchObject({ name: 'CHICAGO MIDWAY AP 3SW', wmo: '72534' });
  });
  it('altitude -999.9 -> null ; CRLF et lignes courtes tolérés', () => {
    expect(stations[4]).toMatchObject({ id: 'ASN00001011', alt: null, name: 'PANTA DOWNS' });
    expect(parseStations(fixture('ghcn-stations.txt').replace(/\n/g, '\r\n') + 'court\n')).toHaveLength(5);
  });
});

describe('parseInventory (ghcnd-inventory.txt)', () => {
  const inv = parseInventory(fixture('ghcn-inventory.txt'));
  it('ne garde que TMIN/TMAX/TAVG/PRCP, par station', () => {
    expect([...inv.keys()]).toEqual(['USW00094846', 'USW00014819', 'ACW00011604']);
    expect(inv.get('USW00094846')).toEqual({ TMAX: { first: 1958, last: 2026 }, TMIN: { first: 1958, last: 2026 }, PRCP: { first: 1958, last: 2026 }, TAVG: { first: 1946, last: 2005 } });
    expect(inv.get('ACW00011604')).toEqual({ TMAX: { first: 1949, last: 1949 } });
  });
  it('inventoryYears : années 1991-2020 couvertes par TMIN et TMAX ensemble ; 0 si l’un manque', () => {
    expect(inventoryYears(inv.get('USW00094846'))).toBe(30);
    expect(inventoryYears(inv.get('USW00014819'))).toBe(24);
    expect(inventoryYears(inv.get('ACW00011604'))).toBe(0);
    expect(inventoryYears(undefined)).toBe(0);
    expect(inventoryYears({ TMIN: { first: 2000, last: 2010 }, TMAX: { first: 1980, last: 2005 } })).toBe(6);
    expect(inventoryYears({ TMIN: { first: 1950, last: 1980 }, TMAX: { first: 1950, last: 1980 } })).toBe(0);
  });
});

describe('isAirport', () => {
  it('par le nom : AP, INTL (ou INT tronqué), FLD, AIRFIELD, RGNL, MUNI, AFB, NAS, ASOS, AIR TERMINAL, JETPORT ; pas un nom de ville ni un nom nu', () => {
    for (const n of ['CHICAGO OHARE INTL AP', 'PORTLAND INTL JETPORT', 'BOISE AIR TERMINAL', 'OFFUTT AFB', 'MITCHELL FLD', 'CHICAGO MIDWAY AP 3SW', 'ATLANTA HARTSFIELD-JACKSON INT', 'OMAHA EPPLEY AIRFIELD', 'JACKSONVILLE NAS', 'HELENA AP ASOS', 'VALDOSTA RGNL AP', 'STINSON MUNI', 'CINCINNATI/NORTHERN KENTUCKY I', 'HARTFORD-BRADLEY INTL AP']) expect(isAirport(n), n).toBe(n !== 'CINCINNATI/NORTHERN KENTUCKY I');
    for (const n of ['NY CITY CNTRL PARK', 'CHICAGO BOTANIC GARDEN', 'APPLETON', 'FIELDING', 'BUFFALO', 'NASHVILLE WFO', 'SAN FRANCISCO DWTN']) expect(isAirport(n), n).toBe(false);
  });
  it('formes hors États-Unis du catalogue : AIRPORT, AERO, AERODROME, AEROPUERTO, AEROPORTO, LENTOASEMA, LUFTHAVN, FLYGPLATS, FLUGPLATZ, FAP, INT\'L, et mots tronqués en fin de nom', () => {
    for (const n of ['KANDAHAR AIRPORT', 'DUBAI INTL', 'CURUZU CUATIA AERO', 'BEYLAGAN AERODROME', 'GAZIMAMMAD AERODROM', 'VITORIA AERODROMO', 'MACARA AEROPUERTO', 'SANTAREM-AEROPORTO', 'AEROPARQUE JORGE NEWBERY', 'JYVASKYLA LENTOASEMA', 'SALO KIIKALA LENTOKENTTA', 'ALTA LUFTHAVN', 'SUNDSVALLS FLYGPLATS', 'HOLZDORF (FLUGPLATZ)', 'ISTANBUL HAVALIMANI', 'CAPITAN FAP GUILLERMO CONCHA', 'PERITO MORENO ARPT', 'MOUNT HOUSE AIRSTRIP', "VICTORIA INT'L A", 'AEROP.INTERNACIONAL', 'BAHRAIN (INT. AIRPO', 'SHARJAH INTER. AIRP', 'ALBION PARK (WOLLONGONG AIRPOR', 'SAO PAULO (AEROPORT', 'ROXBY DOWNS (OLYMPIC DAM AEROD', 'VANTAA HELSINKI-VANTAAN LENTOA', 'JOMALA MAARIANHAMINAN LENTOASE']) expect(airportTier(n), n).toBe(1);
    for (const n of ['BUENOS AIRES OBSERV', 'AIR SEA RESCUE ALERT', 'AIREYS INLET', 'HOCHFELS AIRY', 'LETING', 'HOLMOGADD A', 'CAIRNS POST OFFICE', 'FAIRFIELD STATION', 'NOVO AIRAO', 'BAIRRO DO ANALDINO', 'BATA (RIO MUNI)', 'SHANNON (SOUTHERN FIELD)']) expect(airportTier(n), n).toBe(0);
  });
  it('par la station : préfixe USW (première classe américaine) ; hors États-Unis, identifiant OMM non vide ; une COOP sans OMM non', () => {
    const st = (id: string, name: string, wmo: string): GhcnStation => ({ id, name, wmo, lat: 0, lon: 0, alt: 0, state: '' });
    expect(isAirport(st('USW00014913', 'DULUTH', '72745'))).toBe(true);
    expect(airportTier(st('USW00014913', 'DULUTH', '72745'))).toBe(2);
    expect(isAirport(st('USW00094728', 'NY CITY CNTRL PARK', '72506'))).toBe(true);   // première classe, même sans aéroport : rang 2
    expect(airportTier(st('USW00094728', 'NY CITY CNTRL PARK', '72506'))).toBe(2);
    expect(airportTier(st('USC00111577', 'CHICAGO MIDWAY AP 3SW', '72534'))).toBe(1);   // par le nom : rang 1
    expect(airportTier('LAGUARDIA AP')).toBe(1);
    expect(airportTier(st('USC00478349', 'SUPERIOR', ''))).toBe(0);
    expect(isAirport(st('USC00478349', 'SUPERIOR', ''))).toBe(false);
    expect(isAirport(st('USC00478349', 'SUPERIOR', '72745'))).toBe(false);   // OMM ne compte pas aux États-Unis
    expect(isAirport(st('CA006132470', 'FORT ERIE', ''))).toBe(false);
    expect(isAirport(st('MXN00002037', 'PRESA MORELOS', '76001'))).toBe(true);
  });
});

describe('pickCandidates', () => {
  const st = (id: string, name: string, lat: number, lon: number, alt: number | null): GhcnStation => ({ id, name, lat, lon, alt, state: 'IL', wmo: '' });
  const span = (first: number, last: number) => ({ first, last });
  const full = { TMIN: span(1950, 2026), TMAX: span(1950, 2026) };
  const chicago = { name: 'Chicago', lat: 41.85, lon: -87.65, alt: 180 };
  const stations = [
    st('USC00000001', 'CHICAGO BOTANIC GARDEN', 42.14, -87.79, 190),   // 34 km : hors rayon
    st('USC00000002', 'CHICAGO UNIV', 41.79, -87.6, 181),              // 7,8 km
    st('USW00014819', 'CHICAGO MIDWAY AP', 41.7842, -87.7553, 185.9),  // 11,3 km, aéroport
    st('USW00094846', 'CHICAGO OHARE INTL AP', 41.9603, -87.9317, 204.8),   // 26 km, aéroport
    st('USC00000003', 'CHICAGO SANS ALT', 41.86, -87.66, null),
    st('USC00000004', 'CHICAGO COURT', 41.87, -87.64, 180),            // 2,4 km mais inventaire trop court
    st('USC00000005', 'OAK PARK', 41.885, -87.785, 190),               // 11,8 km
    st('USC00000006', 'CICERO', 41.845, -87.754, 185),                 // 8,6 km
    st('USC00000007', 'EVANSTON', 42.045, -87.688, 180),               // 21,9 km
  ];
  const inventory: Inventory = new Map(stations.map((s) => [s.id, s.id === 'USC00000004' ? { TMIN: span(2005, 2026), TMAX: span(2005, 2026) } : full]));
  it('≤ 30 km, altitude connue, ≥ 20 années TMIN et TMAX à l’inventaire ; aéroport à ≤ 15 km d’abord, puis quatre au plus par distance pénalisée', () => {
    const c = pickCandidates(chicago, stations, inventory);
    expect(c.map((s) => s.id)).toEqual(['USW00014819', 'USC00000002', 'USC00000006', 'USC00000005', 'USC00000007']);
  });
  it('la pénalité d’altitude (1 km par 10 m) réordonne les autres stations, jamais devant l’aéroport', () => {
    const high = stations.map((s) => (s.id === 'USC00000002' ? { ...s, alt: 300 } : s));   // +120 m : +12 km
    expect(pickCandidates(chicago, high, inventory).map((s) => s.id)).toEqual(['USW00014819', 'USC00000006', 'USC00000005', 'USC00000002', 'USC00000007']);
    const highAp = stations.map((s) => (s.id === 'USW00014819' ? { ...s, alt: 400 } : s));   // aéroport à +220 m : reste en tête
    expect(pickCandidates(chicago, highAp, inventory)[0]!.id).toBe('USW00014819');
  });
  it('une station à plus de 300 m au-dessus ou au-dessous de la ville est exclue (col du Grand-Saint-Bernard pour Aoste), même seule', () => {
    const summit = stations.map((s) => (s.id === 'USC00000002' ? { ...s, alt: 2472 } : s));
    expect(pickCandidates(chicago, summit, inventory).map((s) => s.id)).not.toContain('USC00000002');
    expect(pickCandidates(chicago, [summit[1]!], inventory)).toEqual([]);
    expect(pickCandidates(chicago, [{ ...summit[1]!, alt: 480 }], inventory).map((s) => s.id)).toEqual(['USC00000002']);   // +300 m : gardée
    expect(pickCandidates(chicago, [summit[1]!], inventory, { maxAltDiff: 3000 }).map((s) => s.id)).toEqual(['USC00000002']);
  });
  it('plusieurs aéroports à ≤ 15 km : ceux reconnus au nom d’abord, puis les première classe au nom nu (USW), chacun par score ; un aéroport à plus de 15 km est une station comme une autre', () => {
    const loop = st('USC00000008', 'CHICAGO LOOP', 41.88, -87.63, 180);   // 3,7 km
    const meigs = st('USW00000009', 'CHICAGO MEIGS FLD', 41.86, -87.61, 180);   // 3,5 km
    const dwtn = st('USW00000010', 'CHICAGO DWTN', 41.855, -87.64, 180);   // 1 km, première classe sans aéroport dans le nom : après Midway
    const inv2: Inventory = new Map(inventory);
    inv2.set('USC00000004', full); inv2.set(loop.id, full); inv2.set(meigs.id, full); inv2.set(dwtn.id, full);
    const c = pickCandidates(chicago, [...stations, loop, meigs, dwtn], inv2);
    expect(c.map((s) => s.id)).toEqual(['USW00000009', 'USW00014819', 'USW00000010', 'USC00000004', 'USC00000008', 'USC00000002', 'USC00000006']);
    expect(pickCandidates(chicago, [...stations, loop, meigs], inv2, { airportKm: 10 }).map((s) => s.id)).toEqual(['USW00000009', 'USC00000004', 'USC00000008', 'USC00000002', 'USC00000006']);
    expect(pickCandidates(chicago, [...stations, loop, meigs], inv2, { airportKm: 10 }).map((s) => s.id)).not.toContain('USW00094846');   // O'Hare à 26 km : 7e
  });
});

describe('dataUrl / readGz', () => {
  it('URL by_station', () => {
    expect(dataUrl('USW00094846')).toBe('https://www.ncei.noaa.gov/pub/data/ghcn/daily/by_station/USW00094846.csv.gz');
  });
  it('un gzip qui commence par l’ID est valide ; HTML ou gzip corrompu -> null', () => {
    const dir = mkdtempSync(join(tmpdir(), 'capi-ghcn-'));
    try {
      const ok = join(dir, 'ok.csv.gz'), html = join(dir, 'html.csv.gz'), bad = join(dir, 'bad.csv.gz');
      writeFileSync(ok, gzipSync(fixture('ghcn-daily.csv')));
      writeFileSync(html, gzipSync('<!DOCTYPE html>'));
      writeFileSync(bad, 'pas un gzip');
      expect(readGz(ok, 'USW00094846')).toBe(fixture('ghcn-daily.csv'));
      expect(readGz(ok, 'USW00000000')).toBeNull();
      expect(readGz(html, 'USW00094846')).toBeNull();
      expect(readGz(bad, 'USW00094846')).toBeNull();
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });
});

describe('parseDaily (by_station CSV)', () => {
  const days = parseDaily(fixture('ghcn-daily.csv'));
  it('ne garde que 1991-2020, une journée par date, triée', () => {
    expect(days.map((d) => `${d.y}-${d.m}-${d.dd}`)).toEqual(['1998-10-1', '2005-7-30', '2005-7-31', '2015-1-1', '2015-1-2', '2015-1-9']);
  });
  it('dixièmes -> unités ; TM = (TN + TX) / 2, TAVG gardé à part (`tavg`, seulement quand il est observé)', () => {
    expect(days[0]!.tn).toBeCloseTo(7.2); expect(days[0]!.tx).toBeCloseTo(15.6); expect(days[0]!.tm).toBeCloseTo(11.4); expect(days[0]!.rr).toBe(0);
    expect(days[0]!.tavg).toBeCloseTo(11.7);
    expect(days[1]).toMatchObject({ tn: 15, tx: 30, tm: 22.5, tavg: 22.8 });
    expect(days[3]!.tm).toBeCloseTo(-4.95);
    expect('tavg' in days[3]!).toBe(false);
    expect(completeYearsSynoptic(days)).toBe(0);
    // TAVG rejeté (Q_FLAG) ou -9999 : absent.
    expect(parseDaily('X,19980101,TAVG,117,,X,W,\nX,19980102,TAVG,-9999,,,W,\n').map((d) => 'tavg' in d)).toEqual([false, false]);
  });
  it('-9999 -> null ; Q_FLAG non vide -> null (et TM null si TN ou TX manque) ; trace T -> 0 ; élément non retenu ignoré', () => {
    expect(days[1]!.rr).toBeNull();
    expect(days[2]).toMatchObject({ tn: 16, tx: null, tm: null, rr: 12.7 });
    expect(days[4]).toMatchObject({ rr: null });
    expect(days[5]).toEqual({ y: 2015, m: 1, dd: 9, tn: null, tx: null, tm: null, rr: 0 });
  });
  it('CRLF toléré ; texte vide -> aucune journée', () => {
    expect(parseDaily(fixture('ghcn-daily.csv').replace(/\n/g, '\r\n'))).toEqual(days);
    expect(parseDaily('')).toEqual([]);
  });
});
