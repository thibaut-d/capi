// Ajoute au CSV des villes de référence les villes classées par climate-city-classify.mjs.
// Usage : node scripts/climate-city-append.mjs classees.json [corrections.json]
// corrections.json : { "Ville": { "zone": 9, "cases": "E4 x H1", "note": "pourquoi" } } — les
// corrections manuelles après lecture, consignées aussi dans climate-reference-cities.md.
import fs from 'node:fs';
const CSV = 'docs/content/climate-reference-cities.csv';
const ZN = { 1: 'Méditerranéen littoral', 2: 'Subtropical humide et méditerranéen intérieur', 3: 'Océanique à été doux', 4: 'Tempéré de plaine', 5: 'Océanique frais', 6: 'Moyenne montagne', 7: 'Continental à été chaud et court', 8: 'Nordique et continental frais', 9: 'Subarctique et subpolaire', 10: 'Continental à été chaud', 11: 'Tropical de plaine', 12: 'Subtropical chaud à hiver doux', 13: 'Aride et désertique', 14: "Tropical d'altitude" };
const FRMON = { Jan: 'janv.', Feb: 'févr.', Mar: 'mars', Apr: 'avr.', May: 'mai', Jun: 'juin', Jul: 'juil.', Aug: 'août', Sep: 'sept.', Oct: 'oct.', Nov: 'nov.', Dec: 'déc.' };
const all = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')).filter(c => !c.missing);
const over = process.argv[3] ? JSON.parse(fs.readFileSync(process.argv[3], 'utf8')) : {};
const existing = new Set(fs.readFileSync(CSV, 'utf8').split('\n').slice(1).filter(Boolean).map(l => l.split(';')[0]));
const boundary = c => (c.E === 'E3' && c.gdd >= 1000) ? ' — limite E2/E3 (1 000-1 250 GDD)' : (c.E === 'E2' && c.gdd < 1350 ? ' — limite E2/E3' : (c.E === 'E4' && c.gdd >= 600 ? ' — limite E3/E4 (600-700 GDD)' : (c.E === 'E3' && c.gdd < 760 ? ' — limite E3/E4' : '')));
const r1 = v => (v == null ? '' : (Math.round(v * 10) / 10).toString());
const csvq = s => '"' + String(s).replace(/"/g, "'").replace(/;/g, ',') + '"';
const rows = []; const byZone = {};
for (const c of all) {
  if (existing.has(c.name)) { console.log('déjà présente :', c.name); continue; }
  const o = over[c.name] || {};
  const zone = o.zone || c.zone;
  const remarque = `${c.cat || ''}${c.cat ? ' — ' : ''}${c.basin || ''} — zone ${zone} ${ZN[zone]}${o.note ? ' — ' + o.note : ''}${boundary(c)}, mois chaud = ${c.warmMonth}, 12 moyennes mensuelles, station ${(c.station || '').replace(/\{\{[^}]*\}\}/g, '').slice(0, 90)}`;
  const src = c.lang === 'EN' ? `Wikipedia EN (${c.page})` : `Wikipedia FR (${c.page})`;
  const lic = 'CC BY-SA 4.0 , service national cite par la page';
  const f = [c.name, c.country, ZN[zone], csvq(remarque), c.lat, c.alt, '', FRMON[c.coldMonth], r1(c.tnCold), '', '', '', '', r1(c.tnWarm), r1(c.txWarm), r1(c.tmWarm), c.m12, c.gdd, '', c.prSummer ?? '', src, csvq(lic), '', '', c.page, 0, c.lat < 0 ? 'S' : 'N', c.gddAnnual, c.m18, c.prAnnual ?? '', c.prSummer ?? '', c.dry ?? '', o.cases || `${c.E} x ${c.H}`, c.mods.join(', ')];
  if (f.length !== 34) throw new Error('colonnes ' + f.length);
  rows.push(f.join(';'));
  (byZone[zone] ??= []).push(c.name);
}
fs.appendFileSync(CSV, rows.join('\n') + '\n');
console.log(rows.length, 'lignes ajoutées');
for (const z of Object.keys(byZone).sort((a, b) => a - b)) console.log(z, byZone[z].length, byZone[z].join(', '));
const md = all.filter(c => !existing.has(c.name)).map(c => { const o = over[c.name] || {}; const zone = o.zone || c.zone; return `| ${c.name} | ${c.country} | ${c.alt} | ${c.gdd} | ${r1(c.tnWarm)} (${c.warmMonth}) | ${r1(c.txWarm)} | ${r1(c.tnCold)} | ${c.prAnnual ?? '—'} / ${c.dry ?? '—'} | ${o.cases || c.E + ' × ' + c.H} | ${c.mods.join(', ') || '—'} | ${zone}${boundary(c) ? ' (limite)' : ''} | ${c.basin || ''} |`; }).join('\n');
fs.writeFileSync(process.argv[2].replace(/\.json$/, '-table.md'), md);
