// Lit les tableaux climatiques Wikipédia (EN {{Weather box}}, FR {{Climat}}) d'une liste de villes
// et les classe dans la grille de docs/content/climate-zones.md (cases E/T/H, modificateurs, zone).
// Usage : node scripts/climate-city-classify.mjs villes.json sortie.json
// villes.json : [{ name, country, page (titre EN), fr (titre FR optionnel), lat, alt, cat, basin }]
// Les GDD10 sont calculés sur les douze moyennes mensuelles (sept mois centrés sur l'été) ;
// la zone proposée est à relire à la main (voir les corrections consignées dans
// docs/content/climate-reference-cities.md).
import fs from 'node:fs';
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAYS = [31,28.25,31,30,31,30,31,31,30,31,30,31];
const FRM = ['jan','fev','mar','avr','mai','jui','jul','aou','sep','oct','nov','dec'];
const UA = 'CapiClimateBot/1.0 (climate reference cities; https://github.com/thibaut-d/capi)';

async function wikitext(lang, title) {
  const u = `https://${lang}.wikipedia.org/w/api.php?action=parse&page=${encodeURIComponent(title)}&prop=wikitext&format=json&redirects=1`;
  const r = await fetch(u, { headers: { 'User-Agent': UA } });
  const j = await r.json();
  if (!j.parse) return null;
  return { text: j.parse.wikitext['*'], title: j.parse.title };
}
function extractTemplate(text, name) {
  const re = new RegExp('\\{\\{\\s*' + name, 'i');
  const m = re.exec(text); if (!m) return null;
  let i = m.index, depth = 0;
  for (; i < text.length; i++) {
    if (text.startsWith('{{', i)) { depth++; i++; }
    else if (text.startsWith('}}', i)) { depth--; i++; if (depth === 0) return text.slice(m.index, i + 1); }
  }
  const end = text.indexOf('\n}}', m.index); // accolades déséquilibrées : on coupe à la première ligne « }} »
  return end > 0 ? text.slice(m.index, end + 3) : null;
}
function num(s) { if (s == null) return null; s = s.replace(/−/g, '-').replace(/,/g, '').replace(/&minus;/g, '-').trim(); const v = parseFloat(s); return isNaN(v) ? null : v; }
function parseBox(box) {
  const kv = {};
  for (const line of box.split('\n')) {
    const m = /^\s*\|\s*([^=|]+?)\s*=\s*(.*)$/.exec(line);
    if (m) kv[m[1].trim().toLowerCase()] = m[2].split('<!--')[0].trim();
  }
  const get = (mon, keys) => { for (const k of keys) { const v = num(kv[`${mon.toLowerCase()} ${k}`]); if (v != null) return v; } return null; };
  const f2c = f => (f - 32) * 5 / 9;
  const out = { tx: [], tn: [], tm: [], pr: [] };
  for (const mon of MON) {
    let tx = get(mon, ['high c']); if (tx == null && get(mon, ['high f']) != null) tx = f2c(get(mon, ['high f']));
    let tn = get(mon, ['low c']); if (tn == null && get(mon, ['low f']) != null) tn = f2c(get(mon, ['low f']));
    let tm = get(mon, ['mean c']); if (tm == null && get(mon, ['mean f']) != null) tm = f2c(get(mon, ['mean f']));
    if (tm == null && tx != null && tn != null) tm = (tx + tn) / 2;
    let pr = get(mon, ['precipitation mm', 'rain mm']);
    if (pr == null) { const inch = get(mon, ['precipitation inch', 'rain inch']); if (inch != null) pr = inch * 25.4; }
    out.tx.push(tx); out.tn.push(tn); out.tm.push(tm); out.pr.push(pr);
  }
  out.source = (kv['source 1'] || kv['source'] || '').replace(/<[^>]+>/g, '').replace(/\[\[([^\]|]*\|)?([^\]]*)\]\]/g, '$2').slice(0, 120);
  out.location = (kv['location'] || '').replace(/\[\[([^\]|]*\|)?([^\]]*)\]\]/g, '$2').replace(/<[^>]+>/g, '').slice(0, 100);
  return out;
}
function parseFr(box) {
  const kv = {};
  for (const line of box.split('\n')) { const m = /^\s*\|\s*([^=|]+?)\s*=\s*(.*)$/.exec(line); if (m) kv[m[1].trim().toLowerCase()] = m[2].trim(); }
  const out = { tx: [], tn: [], tm: [], pr: [] };
  for (const m of FRM) {
    const tn = num(kv[`tmin-${m}`]), tx = num(kv[`tmax-${m}`]); let tm = num(kv[`tmoy-${m}`]); if (tm == null && tn != null && tx != null) tm = (tx + tn) / 2;
    out.tx.push(tx); out.tn.push(tn); out.tm.push(tm); out.pr.push(num(kv[`prec-${m}`]));
  }
  out.source = (kv['source'] || '').slice(0, 120); out.location = 'FR Climat';
  return out;
}
export async function getClimate(c) {
  let w = c.fr ? null : await wikitext('en', c.page);
  if (w) {
    let box = extractTemplate(w.text, 'Weather box');
    if (!box) { const t = /\{\{\s*([^{}|]+?weatherbox)\s*\}\}/i.exec(w.text); if (t) { const tw = await wikitext('en', 'Template:' + t[1].trim()); if (tw) { box = extractTemplate(tw.text, 'Weather box'); w.title = 'Template:' + t[1].trim(); } } }
    if (box) { const d = parseBox(box); if (d.tn.every(v => v != null)) return { ...d, page: w.title, lang: 'EN' }; }
  }
  const f = await wikitext('fr', c.fr || c.page);
  if (f) { const box = extractTemplate(f.text, 'Climat'); if (box) { const d = parseFr(box); if (d.tn.every(v => v != null)) return { ...d, page: f.title, lang: 'FR' }; } }
  return null;
}
export function classify(c, d) {
  const S = c.lat < 0;
  const tnWarmIdx = d.tn.indexOf(Math.max(...d.tn));
  const tnWarm = d.tn[tnWarmIdx], txWarm = d.tx[tnWarmIdx], tmWarm = d.tm[tnWarmIdx];
  const tnCold = Math.min(...d.tn), coldIdx = d.tn.indexOf(tnCold), tmCold = d.tm[coldIdx];
  const summer = S ? [9,10,11,0,1,2,3] : [3,4,5,6,7,8,9];
  const gdd = Math.round(summer.reduce((s, i) => s + Math.max(0, d.tm[i] - 10) * DAYS[i], 0));
  const gddAnnual = Math.round(d.tm.reduce((s, t, i) => s + Math.max(0, t - 10) * DAYS[i], 0));
  const m18 = d.tn.filter(t => t >= 18).length, m12 = d.tn.filter(t => t >= 12).length;
  const hasPr = d.pr.every(v => v != null);
  const prAnnual = hasPr ? Math.round(d.pr.reduce((a, b) => a + b, 0)) : null;
  const warm6 = S ? [9,10,11,0,1,2] : [3,4,5,6,7,8];
  const prSummer = hasPr ? Math.round(warm6.reduce((s, i) => s + d.pr[i], 0)) : null;
  const dry = hasPr ? d.pr.filter(v => v < 30).length : null;
  const amp = tmWarm - tmCold;
  let E;
  if (m18 === 12) E = 'E0';
  else if (amp < 8 && tnWarm >= 12 && tnWarm <= 22 && tnCold >= 0 && m18 < 12) E = 'T';
  else if (gdd >= 2000 || (gdd >= 1800 && tnWarm >= 19)) E = 'E1';
  else if (gdd >= 1250) E = 'E2';
  else if (gdd >= 700 || tnWarm >= 13) E = 'E3';
  else E = 'E4';
  const H = tnCold > 5 ? 'H0' : tnCold >= -5 ? 'H1' : 'H2';
  const mods = [];
  if (tnWarm < 15) mods.push('nuits fraîches');
  if (tnWarm >= 24) mods.push('nuits > 24 °C'); else if (tnWarm >= 21) mods.push('nuits chaudes');
  if (txWarm >= 38 || Math.max(...d.tx) >= 38) mods.push('chaleur extrême');
  const aride = hasPr && (prAnnual < 300 || dry >= 9);
  if (aride) mods.push('aride');
  if (hasPr && prSummer >= 800) mods.push('mousson / été très humide');
  if (Math.abs(c.lat) > 55) mods.push('jours longs');
  if (c.alt >= 600) mods.push('altitude');
  if (E === 'T' && tnCold < 5) mods.push('gel occasionnel');
  let zone;
  if (E === 'E0') zone = 11;
  else if (E === 'T') zone = 14;
  else if (aride && E === 'E1' && H !== 'H2') zone = 13;
  else if (E === 'E1' && H === 'H0') zone = (tnWarm >= 24 || tnCold >= 10) ? 12 : 1;
  else if (E === 'E1' && H === 'H1') zone = 2;
  else if (E === 'E1') zone = 10;
  else if (E === 'E2' && H === 'H2') zone = 7;
  else if (E === 'E2') zone = (H === 'H0' || (hasPr && prSummer >= 450 && tnWarm < 16)) ? 3 : 4;
  else if (E === 'E3') zone = c.alt >= 600 ? 6 : (H === 'H2' ? 8 : 5);
  else zone = 9;
  return { tnWarm, txWarm, tmWarm, warmMonth: MON[tnWarmIdx], tnCold, coldMonth: MON[coldIdx], gdd, gddAnnual, m18, m12, prAnnual, prSummer, dry, amp: +amp.toFixed(1), E, H, mods, zone, txMax: Math.max(...d.tx) };
}
if (process.argv[1] && process.argv[1].endsWith('climate-city-classify.mjs')) {
  const cities = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const out = [];
  for (const c of cities) {
    try {
      const d = await getClimate(c);
      if (!d) { console.log('MISSING', c.name); out.push({ ...c, missing: true }); continue; }
      const k = classify(c, d);
      out.push({ ...c, ...k, page: d.page, lang: d.lang, station: d.location, src: d.source });
      console.log(`${c.name.padEnd(22)} ${d.lang} z${String(k.zone).padStart(2)} ${k.E}x${k.H} tnW=${k.tnWarm}(${k.warmMonth}) txW=${k.txWarm} tnC=${k.tnCold} gdd=${k.gdd} m18=${k.m18} pr=${k.prAnnual}/${k.prSummer} dry=${k.dry} amp=${k.amp} [${k.mods.join(', ')}]`);
    } catch (e) { console.log('ERR', c.name, e.message); out.push({ ...c, missing: true }); }
  }
  fs.writeFileSync(process.argv[3], JSON.stringify(out, null, 1));
}
