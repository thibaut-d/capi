// Normales 1991-2020 par station depuis les « Données climatologiques de base - quotidiennes »
// de Météo-France (data.gouv.fr, Licence Ouverte 2.0 — réutilisation commerciale permise).
// Usage : node scripts/meteofrance-normals.mjs villes.json sortie.json [--list]
// villes.json : [{ name, dept: "14", station: "CAEN-CARPIQUET" (regex sur NOM_USUEL), lat, lon }]
// --list : n'écrit rien, affiche pour chaque département les stations avec ≥ 25 ans de TN
//          entre 1991 et 2020 (pour choisir la station).
// Calcule sur les jours 1991-2020 : moyennes mensuelles TN/TX/TM, GDD10 (somme des max(0, TM−10)
// sur avril-octobre, moyenne par an) et GDD10 annuel, mois à TN moyen ≥ 12 et ≥ 18, jours de gel
// (TN ≤ 0) par an, date moyenne de la dernière gelée de printemps (janv.-juil.) et de la première
// gelée d'automne (août-déc.), jours sans gel, pluie annuelle et avril-septembre, mois < 30 mm.
// Les fichiers (10-20 Mo par département) sont mis en cache dans tmp-mf/ (ignoré par git).
import fs from 'node:fs';
import zlib from 'node:zlib';
import { execSync } from 'node:child_process';
const BASE = 'https://meteofrance.s3.sbg.io.cloud.ovh.net/data/synchro_ftp/BASE/QUOT/';
const CACHE = 'tmp-mf'; fs.mkdirSync(CACHE, { recursive: true });
const DAYS = [31, 28.25, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const MON = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
async function deptText(dept) {
  const f = `${CACHE}/Q_${dept}.csv`;
  if (!fs.existsSync(f)) {
    const gz = `${CACHE}/Q_${dept}.csv.gz`;
    const url = `${BASE}Q_${dept}_previous-1950-2024_RR-T-Vent.csv.gz`;
    execSync(`curl -sL --max-time 300 "${url}" -o "${gz}"`);
    fs.writeFileSync(f, zlib.gunzipSync(fs.readFileSync(gz)));
    fs.unlinkSync(gz);
  }
  return fs.readFileSync(f, 'utf8');
}
function parseDept(text, keep) {
  // keep(name) : ne garde les journées que des stations utiles (mémoire) ; les autres ne comptent que leurs années de TN
  const lines = text.split('\n'); const head = lines[0].split(';');
  const ix = Object.fromEntries(head.map((h, i) => [h, i]));
  const stations = new Map();
  for (let i = 1; i < lines.length; i++) {
    const f = lines[i].split(';'); if (f.length < 20) continue;
    const d = f[ix.AAAAMMJJ]; const y = +d.slice(0, 4); if (y < 1991 || y > 2020) continue;
    const tn = f[ix.TN] === '' ? null : +f[ix.TN], tx = f[ix.TX] === '' ? null : +f[ix.TX];
    let tm = f[ix.TM] === '' ? null : +f[ix.TM]; if (tm == null) tm = f[ix.TNTXM] === '' ? null : +f[ix.TNTXM]; if (tm == null && tn != null && tx != null) tm = (tn + tx) / 2;
    const rr = f[ix.RR] === '' ? null : +f[ix.RR];
    const key = f[ix.NUM_POSTE];
    let s = stations.get(key); if (!s) { s = { id: key, name: f[ix.NOM_USUEL], lat: +f[ix.LAT], lon: +f[ix.LON], alt: +f[ix.ALTI], days: [], tnYears: new Set(), kept: keep(f[ix.NOM_USUEL]) }; stations.set(key, s); }
    if (tn != null) s.tnYears.add(y);
    if (s.kept) s.days.push({ y, m: +d.slice(4, 6), dd: +d.slice(6, 8), tn, tx, tm, rr });
  }
  return [...stations.values()];
}
function yearsWithTn(s) { return s.tnYears.size; }
function doy(y, m, dd) { return Math.round((Date.UTC(y, m - 1, dd) - Date.UTC(y, 0, 1)) / 864e5) + 1; }
function normals(s) {
  const by = Array.from({ length: 12 }, () => ({ tn: [], tx: [], tm: [], rr: [] }));
  const years = new Map();
  for (const d of s.days) {
    const b = by[d.m - 1]; if (d.tn != null) b.tn.push(d.tn); if (d.tx != null) b.tx.push(d.tx); if (d.tm != null) b.tm.push(d.tm); if (d.rr != null) b.rr.push(d.rr);
    let Y = years.get(d.y); if (!Y) { Y = { gddSummer: 0, gddYear: 0, frost: 0, lastSpring: null, firstAutumn: null, rr: 0, nTm: 0, nTn: 0 }; years.set(d.y, Y); }
    if (d.tm != null) { Y.nTm++; const g = Math.max(0, d.tm - 10); Y.gddYear += g; if (d.m >= 4 && d.m <= 10) Y.gddSummer += g; }
    if (d.tn != null) { Y.nTn++; if (d.tn <= 0) { Y.frost++; const j = doy(d.y, d.m, d.dd); if (d.m <= 7) Y.lastSpring = j; else if (Y.firstAutumn == null) Y.firstAutumn = j; } }
    if (d.rr != null) Y.rr += d.rr;
  }
  const mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
  const monthly = by.map((b, i) => ({ tn: mean(b.tn), tx: mean(b.tx), tm: mean(b.tm), rr: b.rr.length ? mean(b.rr) * DAYS[i] : null }));
  const full = [...years.values()].filter(Y => Y.nTm >= 330 && Y.nTn >= 330);
  const avg = k => full.length ? full.reduce((s, Y) => s + Y[k], 0) / full.length : null;
  const ls = full.filter(Y => Y.lastSpring != null).map(Y => Y.lastSpring), fa = full.filter(Y => Y.firstAutumn != null).map(Y => Y.firstAutumn);
  const toDate = j => { if (j == null) return null; const d = new Date(Date.UTC(2001, 0, j)); return `${d.getUTCDate()} ${MON[d.getUTCMonth()]}`; };
  const lastSpring = ls.length ? mean(ls) : null, firstAutumn = fa.length ? mean(fa) : null;
  const tnW = Math.max(...monthly.map(m => m.tn)); const iW = monthly.findIndex(m => m.tn === tnW);
  const tnC = Math.min(...monthly.map(m => m.tn)); const iC = monthly.findIndex(m => m.tn === tnC);
  const r1 = v => v == null ? null : Math.round(v * 10) / 10;
  return {
    station: s.name, id: s.id, lat: s.lat, lon: s.lon, alt: s.alt, years: full.length,
    monthly: monthly.map(m => ({ tn: r1(m.tn), tx: r1(m.tx), tm: r1(m.tm), rr: r1(m.rr) })),
    tnWarm: r1(tnW), warmMonth: MON[iW], txWarm: r1(monthly[iW].tx), tnCold: r1(tnC), coldMonth: MON[iC],
    monthsTn12: monthly.filter(m => m.tn >= 12).length, monthsTn18: monthly.filter(m => m.tn >= 18).length,
    gddSummerDaily: Math.round(avg('gddSummer')), gddYearDaily: Math.round(avg('gddYear')),
    gddSummerMonthly: Math.round([3, 4, 5, 6, 7, 8, 9].reduce((s, i) => s + Math.max(0, monthly[i].tm - 10) * DAYS[i], 0)),
    frostDays: r1(avg('frost')), lastSpringFrost: toDate(lastSpring), firstAutumnFrost: toDate(firstAutumn),
    frostFreeDays: lastSpring != null && firstAutumn != null ? Math.round(firstAutumn - lastSpring) : null,
    yearsWithoutSpringFrost: full.length - ls.length,
    rrYear: Math.round(avg('rr')), rrAprSep: Math.round([3, 4, 5, 6, 7, 8].reduce((s, i) => s + (monthly[i].rr || 0), 0)), dryMonths: monthly.filter(m => m.rr != null && m.rr < 30).length,
  };
}
const cities = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const list = process.argv.includes('--list');
const out = [];
const depts = [...new Set(cities.map(c => c.dept))];
const results = new Map();
for (const dept of depts) {
  const mine = cities.filter(c => c.dept === dept);
  const keep = list ? () => false : name => mine.some(c => new RegExp(c.station, 'i').test(name));
  process.stderr.write(`dept ${dept}… `);
  const parsed = parseDept(await deptText(dept), keep);
  process.stderr.write(`${parsed.length} stations\n`);
  if (list) { console.log('== ' + dept); for (const s of parsed.filter(s => yearsWithTn(s) >= 25).sort((a, b) => yearsWithTn(b) - yearsWithTn(a))) console.log(`  ${s.name} (${s.id}) alt ${s.alt} lat ${s.lat} lon ${s.lon} — ${yearsWithTn(s)} ans`); continue; }
  for (const c of mine) results.set(c.name, parsed.filter(s => s.kept && new RegExp(c.station, 'i').test(s.name) && yearsWithTn(s) >= 20).sort((a, b) => yearsWithTn(b) - yearsWithTn(a)).map(s => ({ ...s, days: s.days })));
}
if (list) process.exit(0);
for (const c of cities) {
  const cands = results.get(c.name) || [];
  if (!cands.length) { console.log('STATION?', c.name, c.dept, c.station); out.push({ name: c.name, missing: true }); continue; }
  const n = normals(cands[0]);
  out.push({ name: c.name, dept: c.dept, ...n, source: `Météo-France, données climatologiques de base quotidiennes (data.gouv.fr, Licence Ouverte 2.0), station ${n.station} ${n.id}, ${n.years} années complètes 1991-2020` });
  console.log(`${c.name.padEnd(20)} ${n.station.padEnd(24)} alt ${String(n.alt).padStart(4)} | tnW ${n.tnWarm} (${n.warmMonth}) txW ${n.txWarm} tnC ${n.tnCold} | GDD été quotidien ${n.gddSummerDaily} (mensuel ${n.gddSummerMonthly}) an ${n.gddYearDaily} | gel ${n.frostDays} j, dernière ${n.lastSpringFrost}, première ${n.firstAutumnFrost}, sans gel ${n.frostFreeDays} j | P ${n.rrYear} mm`);
}
fs.writeFileSync(process.argv[3], JSON.stringify(out, null, 1) + '\n');
