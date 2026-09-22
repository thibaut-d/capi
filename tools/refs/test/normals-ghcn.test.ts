import { describe, expect, it } from 'vitest';
import type { Day, StationDays } from '../src/climate/normals';
import { csvCities, mergeByCountry, NATIONAL, selectStation, type Loader } from '../src/climate/normals-ghcn';
import type { GhcnStation } from '../src/climate/sources/ghcn';

// Journées synthétiques : cycle annuel fixe (TN par mois, TX = TN + 10), `warm` ajouté d'avril à octobre.
const TN = [-8, -6, 0, 6, 12, 17, 20, 19, 14, 8, 2, -5];
function synthetic(st: GhcnStation, years: number, { warm = 0, from = 1991 }: { warm?: number; from?: number } = {}): StationDays {
  const days: Day[] = [];
  for (let y = from; y < from + years; y++) {
    for (let t = Date.UTC(y, 0, 1); t < Date.UTC(y + 1, 0, 1); t += 864e5) {
      const d = new Date(t), m = d.getUTCMonth();
      const tn = TN[m]! + (m >= 3 && m <= 9 ? warm : 0), tx = tn + 10;
      days.push({ y, m: m + 1, dd: d.getUTCDate(), tn, tx, tm: (tn + tx) / 2, rr: 1 });
    }
  }
  return { id: st.id, name: st.name, lat: st.lat, lon: st.lon, alt: st.alt ?? 0, days };
}
const st = (id: string, name: string, lat: number, lon: number): GhcnStation => ({ id, name, lat, lon, alt: 100, state: 'XX' });
const city = { name: 'Ville', lat: 45, lon: -90, alt: 100 };
const urban = st('USC00000001', 'VILLE CENTRE', 45.01, -90.01);        // 1,4 km
const urban2 = st('USC00000002', 'VILLE PARC', 45.03, -90.03);         // 4 km
const airport = st('USW00000003', 'VILLE INTL AP', 45.08, -90.05);     // 9,7 km
const farUrban = st('USC00000004', 'VILLE LOIN', 45.2, -90.1);         // 23 km
const loader = (data: Record<string, StationDays | null>): { load: Loader; calls: string[] } => {
  const calls: string[] = [];
  return { calls, load: (s) => { calls.push(s.id); return data[s.id] ?? null; } };
};

describe('selectStation', () => {
  it('première candidate complète retenue, sans note', () => {
    const { load, calls } = loader({ [urban.id]: synthetic(urban, 30) });
    const sel = selectStation(city, [urban, urban2], load);
    expect(sel.picked?.station.id).toBe(urban.id);
    expect(sel.picked?.n.years).toBe(30);
    expect(sel.note).toBeUndefined();
    expect(sel.tried.map((t) => t.years)).toEqual([30]);
    expect(calls).toEqual([urban.id]);
  });
  it('candidate incomplète ou introuvable -> la suivante, écartée dans la note', () => {
    const { load } = loader({ [urban.id]: synthetic(urban, 12, { from: 2009 }), [urban2.id]: null, [farUrban.id]: synthetic(farUrban, 25) });
    const sel = selectStation(city, [urban, urban2, farUrban], load);
    expect(sel.picked?.station.id).toBe(farUrban.id);
    expect(sel.note).toBe("VILLE CENTRE (USC00000001, 1.4 km) n'a que 12 années complètes 1991-2020 ; VILLE PARC (USC00000002, 4.1 km) : téléchargement échoué");
    expect(sel.tried.map((t) => t.years)).toEqual([12, null, 25]);
  });
  it('aucune candidate complète -> reason avec le détail ; aucune candidate -> reason inventaire', () => {
    const { load } = loader({ [urban.id]: synthetic(urban, 5), [urban2.id]: null });
    const sel = selectStation(city, [urban, urban2], load);
    expect(sel.picked).toBeUndefined();
    expect(sel.reason).toBe('aucune station GHCN à moins de 30 km avec 20 années complètes 1991-2020 (VILLE CENTRE (USC00000001, 1.4 km) : 5 a ; VILLE PARC (USC00000002, 4.1 km) : échec)');
    expect(selectStation(city, [], load).reason).toMatch(/selon l'inventaire/);
  });
  it('règle aéroport : station urbaine et aéroport à ≤ 15 km complets, écart > 100 GDD mensuels -> aéroport, note avec les valeurs du centre', () => {
    const { load, calls } = loader({ [urban.id]: synthetic(urban, 30, { warm: 1.5 }), [airport.id]: synthetic(airport, 28) });
    const sel = selectStation(city, [urban, urban2, airport], load);
    expect(calls).toEqual([urban.id, airport.id]);   // urban2 jamais chargée : la première était complète
    expect(sel.picked?.station.id).toBe(airport.id);
    expect(sel.picked?.n.years).toBe(28);
    expect(sel.note).toMatch(/^règle aéroport : VILLE CENTRE \(USC00000001, 1\.4 km, 30 années complètes\) mesure (\d+) GDD mensuels contre (\d+) à l'aéroport VILLE INTL AP \(USW00000003, 9\.7 km, 28 années complètes\) — îlot de chaleur urbain, l'aéroport est retenu \(écart > 100 GDD\) ; centre : Tn mois chaud 21\.5 °C, Tn mois froid -8\.0 °C$/);
    const [, a, b] = /mesure (\d+) GDD mensuels contre (\d+)/.exec(sel.note!)!;
    expect(+a! - +b!).toBeGreaterThan(100);
  });
  it('règle aéroport non appliquée si l’écart est ≤ 100 GDD, si l’aéroport est incomplet, ou hors 15 km', () => {
    const close = loader({ [urban.id]: synthetic(urban, 30, { warm: 0.3 }), [airport.id]: synthetic(airport, 28) });
    const a = selectStation(city, [urban, airport], close.load);
    expect(a.picked?.station.id).toBe(urban.id);
    expect(a.note).toMatch(/^règle aéroport non appliquée : VILLE INTL AP \(USW00000003, 9\.7 km, 28 années complètes\) mesure \d+ GDD mensuels contre \d+ \(écart \d+ ≤ 100\)$/);
    const short = loader({ [urban.id]: synthetic(urban, 30, { warm: 3 }), [airport.id]: synthetic(airport, 10) });
    const b = selectStation(city, [urban, airport], short.load);
    expect(b.picked?.station.id).toBe(urban.id);
    expect(b.note).toBe("VILLE INTL AP (USW00000003, 9.7 km) n'a que 10 années complètes 1991-2020");
    const far = loader({ [farUrban.id]: synthetic(farUrban, 30, { warm: 3 }), [airport.id]: synthetic(airport, 28) });
    const c = selectStation(city, [farUrban, airport], far.load);
    expect(c.picked?.station.id).toBe(farUrban.id);
    expect(far.calls).toEqual([farUrban.id]);
    expect(c.note).toBeUndefined();
  });
  it('règle aéroport : un premier aéroport incomplet ne masque pas le suivant', () => {
    const afb = st('USW00000005', 'VILLE AFB', 45.05, -90.08);   // 8,4 km
    const { load, calls } = loader({ [urban.id]: synthetic(urban, 30, { warm: 3 }), [afb.id]: synthetic(afb, 2), [airport.id]: synthetic(airport, 28) });
    const sel = selectStation(city, [urban, afb, airport], load);
    expect(calls).toEqual([urban.id, afb.id, airport.id]);
    expect(sel.picked?.station.id).toBe(airport.id);
    expect(sel.note).toMatch(/^VILLE AFB \(USW00000005, 8\.4 km\) n'a que 2 années complètes 1991-2020 ; règle aéroport : VILLE CENTRE/);
  });
  it('un aéroport retenu d’emblée ne déclenche rien', () => {
    const { load, calls } = loader({ [airport.id]: synthetic(airport, 30), [urban.id]: synthetic(urban, 30, { warm: 3 }) });
    const sel = selectStation(city, [airport, urban], load);
    expect(sel.picked?.station.id).toBe(airport.id);
    expect(calls).toEqual([airport.id]);
  });
});

describe('csvCities / mergeByCountry / NATIONAL', () => {
  const csv = [
    'ville;pays;latitude_N;altitude_m;zone_capi_groupe_initial',
    'Chicago;US;;;Continental à été chaud',
    '"Portland (OR)";US;45.52;15;Océanique à été doux',
    'Nice;FR;43.703;4;Méditerranéen littoral',
    '',
  ].join('\r\n');
  it('csvCities : villes du pays avec latitude et altitude (null si vides)', () => {
    expect(csvCities(csv, 'US')).toEqual([{ name: 'Chicago', lat: null, alt: null }, { name: 'Portland (OR)', lat: 45.52, alt: 15 }]);
    expect(csvCities(csv, 'MX')).toEqual([]);
    expect(() => csvCities('ville;pays\nA;US\n', 'US')).toThrow(/latitude_N/);
  });
  it('mergeByCountry : les autres pays sont gardés dans l’ordre, le pays remplacé', () => {
    const existing = [{ name: 'A', country: 'MX' }, { name: 'B', country: 'US' }, { name: 'C', country: 'AU' }, { name: 'D' }];
    expect(mergeByCountry(existing, [{ name: 'E', country: 'US' }], 'US')).toEqual([{ name: 'A', country: 'MX' }, { name: 'C', country: 'AU' }, { name: 'D' }, { name: 'E', country: 'US' }]);
  });
  it('NATIONAL : les pays à source nationale', () => {
    expect(NATIONAL).toEqual({ FR: 'fr', DE: 'de', UK: 'uk', CA: 'ca' });
  });
});
