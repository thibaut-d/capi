// Génère docs/content/climate-normals-{fr,de,uk}.json depuis les listes tools/refs/data/normals-cities-*.json.
// Entrée en ligne de commande : normals-main.ts (`pnpm normals:fr|normals:de|normals:uk`) ; ce module n'a
// aucun effet de bord à l'import (runFr/runDe/runUk sont appelables depuis un autre outil).
// Usage : tsx src/climate/normals-main.ts fr|de|uk [--list] [--out chemin] [--dept 06,75]
//   fr : Météo-France, un CSV par département (cache tmp-mf/, 10-250 Mo chacun, un seul en mémoire) ;
//        --list affiche par département les stations avec ≥ 25 ans de TN au lieu d'écrire ;
//        --dept restreint aux départements donnés (preuve d'équivalence, jamais pour écrire dans docs/).
//   de : DWD, un zip par station (cache tmp-dwd/) ; --list affiche les candidates de chaque ville.
//   uk : Met Office « historic station data », un fichier texte mensuel par station (cache tmp-uk/) ;
//        la station est fixée par la liste (≤ 30 km, choisie hors ligne) ; --list affiche station,
//        distance et années complètes sans écrire.
//   --out : écrire ailleurs que dans docs/content (comparaison avant remplacement).
// Réseau et gros fichiers : jamais dans les tests ni en CI — cette CLI se lance à la main, puis
// `pnpm build:refs` recopie les sorties dans packages/content/refs/climate.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';
import { climateNormalsSchema, type ClimateNormals } from '@capi/content/schemas';
import { km } from './geo';
import { line, normals } from './normals';
import { normalsFromMonthly } from './normals-monthly';
import { fetchDept, keepFor, listStations, parseDept, pickStation } from './sources/meteofrance';
import { fetchCatalogue, fetchStation, pickCandidates } from './sources/dwd';
import { fetchStation as fetchMetOffice } from './sources/metoffice';

const ROOT = new URL('../../../../', import.meta.url);
const DATA = new URL('../../data/', import.meta.url);
const DOCS = new URL('docs/content/', ROOT);

const frCitiesSchema = z.object({ _about: z.string(), _note: z.string().optional(), cities: z.array(z.object({ name: z.string(), dept: z.string(), station: z.string(), note: z.string().optional() })) });
const deCitiesSchema = z.object({ _about: z.string(), _note: z.string().optional(), cities: z.array(z.object({ name: z.string(), station: z.string(), lat: z.number(), lon: z.number(), alt: z.number(), geonameId: z.number().optional(), note: z.string().optional() })) });
const ukCitiesSchema = z.object({ _about: z.string(), _note: z.string().optional(), cities: z.array(z.object({ name: z.string(), station: z.string().nullable(), reason: z.string().optional(), lat: z.number(), lon: z.number(), alt: z.number(), geonameId: z.number().optional(), note: z.string().optional() })) });
/** Années complètes exigées d'une station mensuelle (les stations quotidiennes exigent 20 années de TN). */
export const UK_MIN_YEARS = 20;

const ABOUT = {
  fr: 'Normales 1991-2020 des villes françaises de référence, calculées sur les données quotidiennes de Météo-France (data.gouv.fr, Licence Ouverte 2.0, réutilisation commerciale permise) par tools/refs (src/climate/normals-cli.ts fr, liste data/normals-cities-fr.json) : moyennes mensuelles TN/TX/TM/RR, GDD10 avril-octobre sur moyennes quotidiennes (gddSummerDaily) et sur moyennes mensuelles (gddSummerMonthly, méthode du CSV), jours de gel, dates moyennes de dernière et première gelée (TN ≤ 0), jours sans gel. Recopié dans refs/climate/fr.json par pnpm build:refs (spec dérivation § 3.5).',
  de: 'Normales 1991-2020 des villes allemandes de référence, calculées sur les observations quotidiennes du DWD (opendata.dwd.de, climate/daily/kl/historical, CC BY 4.0 / GeoNutzV, mention « Deutscher Wetterdienst ») par tools/refs (src/climate/normals-cli.ts de, liste data/normals-cities-de.json) — mêmes grandeurs que climate-normals-fr.json.',
  uk: 'Normales 1991-2020 des villes britanniques de référence, calculées sur les séries mensuelles « historic station data » du Met Office (www.metoffice.gov.uk/research/climate/maps-and-data/historic-station-data ; Open Government Licence v3.0 — « Contains public sector information licensed under the Open Government Licence v3.0 », Met Office) par tools/refs (src/climate/normals-cli.ts uk, liste data/normals-cities-uk.json, cœur normals-monthly.ts) : moyennes mensuelles TN/TX (TM = (TN + TX) / 2)/RR, GDD10 avril-octobre sur moyennes mensuelles (gddSummerMonthly, méthode du CSV), jours de gel sous abri (somme des moyennes mensuelles). Résolution mensuelle (resolution: monthly) : pas de GDD quotidien, de dates de gelées ni de jours sans gel (null). Station la plus proche à 30 km au plus avec au moins 20 années complètes ; villes sans station : missing avec la raison.',
} as const;

type Country = keyof typeof ABOUT;
type City = ClimateNormals['cities'][number];
export type Options = { list: boolean; out?: string; depts?: string[]; cacheDir?: string };
/** Date locale du poste (AAAA-MM-JJ), comme la date des sections de climate-reference-cities.md. */
const today = (): string => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
/** Note de la liste de villes (pourquoi cette station), recopiée telle quelle après `source`. */
const note = (c: { note?: string | undefined }): { note?: string } => (c.note === undefined ? {} : { note: c.note });

function write(country: Country, cities: City[], fileNote: string | undefined, out: string | undefined): void {
  const doc: ClimateNormals = { _about: fileNote ? `${ABOUT[country]} ${fileNote}` : ABOUT[country], generated: today(), cities };
  const target = out ?? fileURLToPath(new URL(`climate-normals-${country}.json`, DOCS));
  writeFileSync(target, JSON.stringify(climateNormalsSchema.parse(doc), null, 1) + '\n');
  console.log(`${cities.length} villes → ${target}`);
}

export function runFr(o: Options): void {
  const cacheDir = o.cacheDir ?? fileURLToPath(new URL('tmp-mf/', ROOT));
  const parsedList = frCitiesSchema.parse(JSON.parse(readFileSync(new URL('normals-cities-fr.json', DATA), 'utf8')));
  const cities = o.depts ? parsedList.cities.filter((c) => o.depts!.includes(c.dept)) : parsedList.cities;
  if (o.depts && !o.out && !o.list) throw new Error('--dept sans --out écrirait un fichier partiel dans docs/content');
  // Deux villes homonymes dans deux départements (p. ex. Saint-Denis 93 / 974) ne doivent pas s'écraser.
  const key = (c: { name: string; dept: string }): string => `${c.name}|${c.dept}`;
  const results = new Map<string, City>();
  for (const dept of [...new Set(cities.map((c) => c.dept))]) {
    const mine = cities.filter((c) => c.dept === dept);
    process.stderr.write(`dept ${dept}… `);
    const parsed = parseDept(fetchDept(dept, cacheDir), o.list ? () => false : keepFor(mine));
    process.stderr.write(`${parsed.length} stations\n`);
    if (o.list) {
      console.log(`== ${dept}`);
      for (const s of listStations(parsed)) console.log(`  ${s.name} (${s.id}) alt ${s.alt} lat ${s.lat} lon ${s.lon} — ${s.tnYears.size} ans`);
      continue;
    }
    for (const c of mine) {
      const st = pickStation(parsed, c);
      if (!st) { console.log('STATION?', c.name, c.dept, c.station); results.set(key(c), { name: c.name, missing: true }); continue; }
      const n = normals(st);
      results.set(key(c), { name: c.name, dept: c.dept, ...n, source: `Météo-France, données climatologiques de base quotidiennes (data.gouv.fr, Licence Ouverte 2.0), station ${n.station} ${n.id}, ${n.years} années complètes 1991-2020`, ...note(c) });
      console.log(line(c.name, n));
    }
  }
  if (o.list) return;
  write('fr', cities.map((c) => results.get(key(c))!), parsedList._note, o.out);
}

export function runDe(o: Options): void {
  const cacheDir = o.cacheDir ?? fileURLToPath(new URL('tmp-dwd/', ROOT));
  const { _note, cities } = deCitiesSchema.parse(JSON.parse(readFileSync(new URL('normals-cities-de.json', DATA), 'utf8')));
  const { stations, files } = fetchCatalogue(cacheDir);
  const out: City[] = [];
  for (const c of cities) {
    const cands = pickCandidates(c, stations, files);
    if (o.list) { console.log(`== ${c.name}`); for (const s of cands) console.log(`  ${s.name} (${s.id}) alt ${s.alt} — ${Math.round(km(c, s))} km`); continue; }
    let picked: { st: (typeof cands)[number]; days: ReturnType<typeof fetchStation> } | undefined;
    for (const st of cands) {
      const days = fetchStation(st, files, cacheDir);
      if (new Set(days.days.filter((d) => d.tm != null).map((d) => d.y)).size >= 20) { picked = { st, days }; break; }
    }
    if (!picked) { console.log('STATION?', c.name); out.push({ name: c.name, missing: true }); continue; }
    const n = normals(picked.days);
    const dist = Math.round(km(c, picked.st));
    out.push({ name: c.name, ...n, distanceKm: dist, source: `DWD, tägliche Klimadaten (opendata.dwd.de, CC BY 4.0), Station ${n.station} ${n.id} à ${dist} km, ${n.years} années complètes 1991-2020`, ...note(c) });
    console.log(line(c.name, n) + ` | ${dist} km`);
  }
  if (o.list) return;
  write('de', out, _note, o.out);
}

export function runUk(o: Options): void {
  const cacheDir = o.cacheDir ?? fileURLToPath(new URL('tmp-uk/', ROOT));
  const { _note, cities } = ukCitiesSchema.parse(JSON.parse(readFileSync(new URL('normals-cities-uk.json', DATA), 'utf8')));
  const out: City[] = [];
  for (const c of cities) {
    if (c.station === null) { console.log('STATION?', c.name, '—', c.reason); out.push({ name: c.name, missing: true, reason: c.reason ?? 'aucune station' }); continue; }
    const st = fetchMetOffice(c.station, cacheDir);
    const n = normalsFromMonthly(st);
    const dist = Math.round(km(c, st));
    if (o.list) { console.log(`${c.name.padEnd(24)} ${st.name} (${st.alt} m) — ${dist} km — ${n.years} années complètes`); continue; }
    if (n.years < UK_MIN_YEARS) {
      const reason = `station ${st.name} à ${dist} km : ${n.years} années complètes 1991-2020 seulement (${UK_MIN_YEARS} exigées)`;
      console.log('STATION?', c.name, '—', reason); out.push({ name: c.name, missing: true, reason }); continue;
    }
    out.push({ name: c.name, ...n, id: c.station, distanceKm: dist, source: `Met Office historic station data (OGL v3), station ${st.name} à ${dist} km, ${n.years} années complètes 1991-2020`, ...note(c) });
    console.log(line(c.name, n) + ` | ${dist} km`);
  }
  if (o.list) return;
  write('uk', out, _note, o.out);
}
