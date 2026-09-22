import { describe, expect, it } from 'vitest';
import { normals, type Day, type StationDays } from '../src/climate/normals';
import { csvCities, isSouth, mergeByCountry, NATIONAL, selectStation, type Loader } from '../src/climate/normals-ghcn';
import { normalsFromSynoptic } from '../src/climate/normals-synoptic';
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
const st = (id: string, name: string, lat: number, lon: number): GhcnStation => ({ id, name, lat, lon, alt: 100, state: 'XX', wmo: '' });
const city = { name: 'Ville', lat: 45, lon: -90, alt: 100 };
const urban = st('USC00000001', 'VILLE CENTRE', 45.01, -90.01);        // 1,4 km
const urban2 = st('USC00000002', 'VILLE PARC', 45.03, -90.03);         // 4,1 km
const airport = st('USW00000003', 'VILLE INTL AP', 45.08, -90.05);     // 9,7 km
const farUrban = st('USC00000004', 'VILLE LOIN', 45.2, -90.1);         // 23 km
const bare = st('USW00000006', 'VILLE', 45.1, -90.02);                 // 11,2 km, aéroport au nom nu (préfixe USW)
const loader = (data: Record<string, StationDays | null>): { load: Loader; calls: string[] } => {
  const calls: string[] = [];
  return { calls, load: (s) => { calls.push(s.id); return data[s.id] ?? null; } };
};
// Les candidates sont données dans l'ordre de pickCandidates() : aéroports à ≤ 15 km d'abord.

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
  it('aucune candidate complète -> reason avec le détail (quotidien et synoptique) ; aucune candidate -> reason inventaire', () => {
    const { load } = loader({ [urban.id]: synthetic(urban, 5), [urban2.id]: null });
    const sel = selectStation(city, [urban, urban2], load);
    expect(sel.picked).toBeUndefined();
    expect(sel.reason).toBe('aucune station GHCN à moins de 30 km complète 1991-2020, ni en quotidien (20 années à ≥ 330 jours de TMIN et TMAX) ni en synoptique (20 années à TAVG complet et TMIN/TMAX à ≥ 10 jours par mois — TMIN/TMAX trop clairsemés) (VILLE CENTRE (USC00000001, 1.4 km) : 5 a / synoptique 0 a ; VILLE PARC (USC00000002, 4.1 km) : échec)');
    expect(sel.tried.map((t) => t.synopticYears)).toEqual([0, undefined]);
    expect(selectStation(city, [urban, urban2], load, { synoptic: false }).reason).toBe('aucune station GHCN à moins de 30 km avec 20 années complètes 1991-2020 (VILLE CENTRE (USC00000001, 1.4 km) : 5 a ; VILLE PARC (USC00000002, 4.1 km) : échec)');
    expect(selectStation(city, [], load).reason).toMatch(/selon l'inventaire/);
  });
  it('règle aéroport-d’abord : l’aéroport complet à ≤ 15 km est la référence, les stations plus proches ne sont pas essayées et sont nommées', () => {
    const { load, calls } = loader({ [airport.id]: synthetic(airport, 28), [urban.id]: synthetic(urban, 30, { warm: 1.5 }) });
    const sel = selectStation(city, [airport, urban, urban2], load);
    expect(calls).toEqual([airport.id]);
    expect(sel.picked?.station.id).toBe(airport.id);
    expect(sel.picked?.n.years).toBe(28);
    expect(sel.note).toBe("règle aéroport-d'abord : VILLE INTL AP (aéroport, 9.7 km, 28 années complètes) est la référence devant VILLE CENTRE (USC00000001, 1.4 km), VILLE PARC (USC00000002, 4.1 km), plus proches mais non essayées");
  });
  it('aéroport incomplet -> la station complète la plus proche, l’aéroport écarté dans la note', () => {
    const { load, calls } = loader({ [airport.id]: synthetic(airport, 10), [urban.id]: synthetic(urban, 30) });
    const sel = selectStation(city, [airport, urban, urban2], load);
    expect(calls).toEqual([airport.id, urban.id]);
    expect(sel.picked?.station.id).toBe(urban.id);
    expect(sel.note).toBe("VILLE INTL AP (USW00000003, 9.7 km) n'a que 10 années complètes 1991-2020");
  });
  it('Pittsburgh : aéroport à 11 km devant une station urbaine à 16 km (hors rayon aéroport, jamais essayée)', () => {
    const { load, calls } = loader({ [airport.id]: synthetic(airport, 22), [farUrban.id]: synthetic(farUrban, 30) });
    const sel = selectStation(city, [airport, farUrban], load);
    expect(calls).toEqual([airport.id]);
    expect(sel.picked?.station.id).toBe(airport.id);
    expect(sel.note).toBeUndefined();   // aucune station plus proche écartée
  });
  it('Duluth : aéroport au nom nu reconnu par le préfixe USW, devant la COOP plus proche', () => {
    const { load, calls } = loader({ [bare.id]: synthetic(bare, 30), [urban2.id]: synthetic(urban2, 23) });
    const sel = selectStation(city, [bare, urban2], load);
    expect(calls).toEqual([bare.id]);
    expect(sel.picked?.station.id).toBe(bare.id);
    expect(sel.note).toBe("règle aéroport-d'abord : VILLE (première classe USW, 11.2 km, 30 années complètes) est la référence devant VILLE PARC (USC00000002, 4.1 km), plus proche mais non essayée");
  });
  it('un aéroport à plus de 15 km est une station comme une autre (pas de note aéroport)', () => {
    const farAp = st('USW00000007', 'VILLE RGNL AP', 45.2, -90.2);   // 27 km
    const { load } = loader({ [farAp.id]: synthetic(farAp, 30), [urban.id]: synthetic(urban, 5) });
    const sel = selectStation(city, [urban, farAp], load);
    expect(sel.picked?.station.id).toBe(farAp.id);
    expect(sel.note).toBe("VILLE CENTRE (USC00000001, 1.4 km) n'a que 5 années complètes 1991-2020");
  });
  it('hémisphère Sud : latitude < 0 -> normales avec south (été octobre-avril, gelées inversées)', () => {
    const southCity = { name: 'Ville Sud', lat: -35, lon: 150, alt: 100 };
    const southSt = st('ASN00000001', 'VILLE SUD AERO', -35.01, 150.01);
    const days = synthetic(southSt, 30);
    const { load } = loader({ [southSt.id]: days });
    const sel = selectStation(southCity, [southSt], load);
    const expectedSouth = normals(days, { south: true }), north = normals(days);
    expect(isSouth(-35)).toBe(true); expect(isSouth(0)).toBe(false); expect(isSouth(45)).toBe(false);
    expect(sel.picked?.n.gddSummerMonthly).toBe(expectedSouth.gddSummerMonthly);
    expect(sel.picked?.n.gddSummerMonthly).not.toBe(north.gddSummerMonthly);
    expect(sel.picked?.n.lastSpringFrost).toBe(expectedSouth.lastSpringFrost);
    expect(sel.picked?.n.lastSpringFrost).not.toBe(north.lastSpringFrost);
  });
});

// Station synoptique : TAVG tous les jours, TMIN un jour sur deux, TMAX trois jours sur quatre (tm null quand l'un manque).
function synopticDays(st: GhcnStation, years: number, { from = 1991 }: { from?: number } = {}): StationDays {
  const s = synthetic(st, years, { from });
  s.days = s.days.map((d) => {
    const tn = d.dd % 2 === 1 ? d.tn : null, tx = d.dd % 4 !== 0 ? d.tx : null;
    return { ...d, tn, tx, tm: tn != null && tx != null ? (tn + tx) / 2 : null, tavg: d.tm! };
  });
  return s;
}

describe('selectStation : voie synoptique', () => {
  it('aucune candidate complète en quotidien -> la première synoptiquement complète, resolution synoptic, note explicite, chaque station chargée une seule fois', () => {
    const { load, calls } = loader({ [urban.id]: synopticDays(urban, 30), [urban2.id]: synthetic(urban2, 12, { from: 2009 }) });
    const sel = selectStation(city, [urban, urban2], load);
    expect(calls).toEqual([urban.id, urban2.id]);
    expect(sel.picked?.station.id).toBe(urban.id);
    expect(sel.picked?.n).toMatchObject({ resolution: 'synoptic', years: 30, frostDays: null, lastSpringFrost: null, frostFreeDays: null });
    expect(sel.picked?.n.gddSummerDaily).toBeGreaterThan(0);
    expect(sel.note).toBe('voie synoptique : TAVG quotidien complet sur 30 années, TMIN 186 j/an, TMAX 281 j/an en moyenne (gelées non mesurées)');
    expect(sel.tried.map((t) => [t.years, t.synopticYears])).toEqual([[0, 30], [12, undefined]]);
  });
  it('la voie quotidienne reste préférée : une station complète en TMIN + TMAX passe devant un aéroport seulement synoptique', () => {
    const { load } = loader({ [airport.id]: synopticDays(airport, 30), [urban.id]: synthetic(urban, 30) });
    const sel = selectStation(city, [airport, urban], load);
    expect(sel.picked?.station.id).toBe(urban.id);
    expect('resolution' in sel.picked!.n).toBe(false);
    expect(sel.note).toBe("VILLE INTL AP (USW00000003, 9.7 km) n'a que 0 années complètes 1991-2020");
  });
  it('règle aéroport-d’abord en synoptique : l’aéroport synoptique à ≤ 15 km devant la station urbaine synoptique plus proche', () => {
    const { load } = loader({ [airport.id]: synopticDays(airport, 25), [urban.id]: synopticDays(urban, 30), [urban2.id]: null });
    const sel = selectStation(city, [airport, urban, urban2], load);
    expect(sel.picked?.station.id).toBe(airport.id);
    expect(sel.picked?.n).toMatchObject({ resolution: 'synoptic', years: 25 });
    expect(sel.note).toBe("voie synoptique : TAVG quotidien complet sur 25 années, TMIN 186 j/an, TMAX 281 j/an en moyenne (gelées non mesurées) ; règle aéroport-d'abord : VILLE INTL AP (aéroport, 9.7 km, 25 années complètes) est la référence devant VILLE CENTRE (USC00000001, 1.4 km), VILLE PARC (USC00000002, 4.1 km), plus proches mais non essayées");
  });
  it('aéroport synoptique trop court -> station urbaine synoptique, l’aéroport écarté avec ses deux comptes', () => {
    const { load } = loader({ [airport.id]: synopticDays(airport, 12, { from: 2009 }), [urban.id]: synopticDays(urban, 30) });
    const sel = selectStation(city, [airport, urban], load);
    expect(sel.picked?.station.id).toBe(urban.id);
    expect(sel.note).toBe("voie synoptique : TAVG quotidien complet sur 30 années, TMIN 186 j/an, TMAX 281 j/an en moyenne (gelées non mesurées) ; VILLE INTL AP (USW00000003, 9.7 km) n'a que 0 années complètes 1991-2020 (12 en synoptique)");
  });
  it('synoptic: false -> ancien comportement (missing) ; plancher non atteint -> missing avec les deux comptes', () => {
    const { load } = loader({ [urban.id]: synopticDays(urban, 30) });
    expect(selectStation(city, [urban], load, { synoptic: false }).picked).toBeUndefined();
    const { load: load2 } = loader({ [urban.id]: synopticDays(urban, 12, { from: 2009 }) });
    const sel = selectStation(city, [urban], load2);
    expect(sel.picked).toBeUndefined();
    expect(sel.reason).toMatch(/VILLE CENTRE \(USC00000001, 1.4 km\) : 0 a \/ synoptique 12 a\)$/);
  });
  it('hémisphère Sud en synoptique : GDD été octobre-avril', () => {
    const southCity = { name: 'Ville Sud', lat: -35, lon: 150, alt: 100 };
    const southSt = st('ASN00000001', 'VILLE SUD AERO', -35.01, 150.01);
    const days = synopticDays(southSt, 30);
    const sel = selectStation(southCity, [southSt], (s) => (s.id === southSt.id ? days : null));
    expect(sel.picked?.n).toMatchObject({ resolution: 'synoptic', gddSummerMonthly: normalsFromSynoptic(days, { south: true }).gddSummerMonthly });
    expect(sel.picked?.n.gddSummerMonthly).not.toBe(normalsFromSynoptic(days).gddSummerMonthly);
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
