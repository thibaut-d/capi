// Normales 1991-2020 par station depuis les observations quotidiennes du DWD
// (opendata.dwd.de, climate/daily/kl/historical ; licence GeoNutzV / CC BY 4.0, mention « Deutscher Wetterdienst »).
// Usage : node scripts/dwd-normals.mjs villes.json sortie.json
// villes.json : [{ name, lat, lon, alt, station?: "regex sur Stationsname" }]
// Sans regex : station la plus proche couvrant 1991-2020 dans un rayon de 30 km, pénalisée par
// l'écart d'altitude (1 km par 10 m). Cache dans tmp-dwd/ (ignoré par git).
import fs from 'node:fs';
import { execSync } from 'node:child_process';
import { normals, line } from './lib/climate-normals.mjs';
const BASE = 'https://opendata.dwd.de/climate_environment/CDC/observations_germany/climate/daily/kl/historical/';
const CACHE = 'tmp-dwd'; fs.mkdirSync(CACHE, { recursive: true });
function fetchTo(url, file) { if (!fs.existsSync(file)) execSync(`curl -s --max-time 300 "${url}" -o "${file}"`); return file; }
const stText = new TextDecoder('latin1').decode(fs.readFileSync(fetchTo(BASE + 'KL_Tageswerte_Beschreibung_Stationen.txt', `${CACHE}/stations.txt`)));
const stations = stText.split('\n').slice(2).map(l => l.trim().split(/\s+/)).filter(f => f.length >= 8).map(f => ({ id: f[0], from: +f[1], to: +f[2], alt: +f[3], lat: +f[4], lon: +f[5], name: f.slice(6, -2).join(' '), land: f[f.length - 2] })).filter(s => s.from <= 19910101 && s.to >= 20201231);
const index = fs.readFileSync(fetchTo(BASE, `${CACHE}/index.html`), 'utf8');
const files = new Map(); for (const m of index.matchAll(/tageswerte_KL_(\d{5})_\d{8}_\d{8}_hist\.zip/g)) files.set(m[1], m[0]);
const km = (a, b) => { const R = 6371, dLat = (b.lat - a.lat) * Math.PI / 180, dLon = (b.lon - a.lon) * Math.PI / 180; const x = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) * Math.sin(dLon / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };
function pick(c) {
  let cands = stations.filter(s => files.has(s.id));
  if (c.station) cands = cands.filter(s => new RegExp(c.station, 'i').test(s.name));
  else cands = cands.filter(s => km(c, s) <= 30);
  cands.sort((a, b) => (km(c, a) + Math.abs(a.alt - c.alt) / 10) - (km(c, b) + Math.abs(b.alt - c.alt) / 10));
  return cands.slice(0, 4);
}
function loadDays(st) {
  const zip = fetchTo(BASE + files.get(st.id), `${CACHE}/${st.id}.zip`);
  const txt = execSync(`unzip -p "${zip}" "produkt_klima_tag_*"`, { maxBuffer: 256 * 1024 * 1024 }).toString('latin1');
  const lines = txt.split('\n'); const head = lines[0].split(';').map(h => h.trim()); const ix = Object.fromEntries(head.map((h, i) => [h, i]));
  const v = x => { const n = parseFloat(x); return isNaN(n) || n <= -999 ? null : n; };
  const days = [];
  for (let i = 1; i < lines.length; i++) { const f = lines[i].split(';'); if (f.length < 15) continue; const d = f[ix.MESS_DATUM].trim(); const y = +d.slice(0, 4); if (y < 1991 || y > 2020) continue; let tn = v(f[ix.TNK]), tx = v(f[ix.TXK]), tm = v(f[ix.TMK]); if (tm == null && tn != null && tx != null) tm = (tn + tx) / 2; days.push({ y, m: +d.slice(4, 6), dd: +d.slice(6, 8), tn, tx, tm, rr: v(f[ix.RSK]) }); }
  return { ...st, days };
}
const cities = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const out = [];
for (const c of cities) {
  let st = null, loaded = null;
  for (const cand of pick(c)) { const l = loadDays(cand); if (new Set(l.days.filter(d => d.tm != null).map(d => d.y)).size >= 20) { st = cand; loaded = l; break; } }
  if (!st) { console.log('STATION?', c.name); out.push({ name: c.name, missing: true }); continue; }
  const n = normals(loaded);
  const dist = Math.round(km(c, st));
  out.push({ name: c.name, ...n, distanceKm: dist, source: `DWD, tägliche Klimadaten (opendata.dwd.de, CC BY 4.0), Station ${n.station} ${n.id} à ${dist} km, ${n.years} années complètes 1991-2020` });
  console.log(line(c.name, n) + ` | ${dist} km`);
}
fs.writeFileSync(process.argv[3], JSON.stringify(out, null, 1) + '\n');
