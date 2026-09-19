// Normales 1991-2020 à partir de journées { y, m, dd, tn, tx, tm, rr } d'une station.
// Partagé par meteofrance-normals.mjs et dwd-normals.mjs.
export const DAYS = [31, 28.25, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const MON = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
export function doy(y, m, dd) { return Math.round((Date.UTC(y, m - 1, dd) - Date.UTC(y, 0, 1)) / 864e5) + 1; }
export function normals(s, { south = false } = {}) {
  // south : hémisphère Sud — été = octobre-avril, gelées de printemps = juillet-décembre, d'automne = janvier-juin
  const by = Array.from({ length: 12 }, () => ({ tn: [], tx: [], tm: [], rr: [] }));
  const years = new Map();
  const summerMonths = south ? [10, 11, 12, 1, 2, 3, 4] : [4, 5, 6, 7, 8, 9, 10];
  for (const d of s.days) {
    const b = by[d.m - 1]; if (d.tn != null) b.tn.push(d.tn); if (d.tx != null) b.tx.push(d.tx); if (d.tm != null) b.tm.push(d.tm); if (d.rr != null) b.rr.push(d.rr);
    let Y = years.get(d.y); if (!Y) { Y = { gddSummer: 0, gddYear: 0, frost: 0, lastSpring: null, firstAutumn: null, rr: 0, nTm: 0, nTn: 0 }; years.set(d.y, Y); }
    if (d.tm != null) { Y.nTm++; const g = Math.max(0, d.tm - 10); Y.gddYear += g; if (summerMonths.includes(d.m)) Y.gddSummer += g; }
    if (d.tn != null) { Y.nTn++; if (d.tn <= 0) { Y.frost++; const j = doy(d.y, d.m, d.dd); const spring = south ? d.m >= 7 : d.m <= 7; if (spring) Y.lastSpring = j; else if (Y.firstAutumn == null) Y.firstAutumn = j; } }
    if (d.rr != null) Y.rr += d.rr;
  }
  const mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
  const monthly = by.map((b, i) => ({ tn: mean(b.tn), tx: mean(b.tx), tm: mean(b.tm), rr: b.rr.length ? mean(b.rr) * DAYS[i] : null }));
  const full = [...years.values()].filter(Y => Y.nTm >= 330 && Y.nTn >= 330);
  const avg = k => full.length ? full.reduce((s, Y) => s + Y[k], 0) / full.length : null;
  const ls = full.filter(Y => Y.lastSpring != null).map(Y => Y.lastSpring), fa = full.filter(Y => Y.firstAutumn != null).map(Y => Y.firstAutumn);
  const toDate = j => { if (j == null) return null; const d = new Date(Date.UTC(2001, 0, Math.round(j))); return `${d.getUTCDate()} ${MON[d.getUTCMonth()]}`; };
  const lastSpring = ls.length ? mean(ls) : null, firstAutumn = fa.length ? mean(fa) : null;
  const tnW = Math.max(...monthly.map(m => m.tn)); const iW = monthly.findIndex(m => m.tn === tnW);
  const tnC = Math.min(...monthly.map(m => m.tn)); const iC = monthly.findIndex(m => m.tn === tnC);
  const r1 = v => v == null ? null : Math.round(v * 10) / 10;
  const sIdx = summerMonths.map(m => m - 1);
  const frostFree = lastSpring != null && firstAutumn != null ? Math.round(south ? (firstAutumn + 365 - lastSpring) % 365 : firstAutumn - lastSpring) : null;
  return {
    station: s.name, id: s.id, lat: s.lat, lon: s.lon, alt: s.alt, years: full.length,
    monthly: monthly.map(m => ({ tn: r1(m.tn), tx: r1(m.tx), tm: r1(m.tm), rr: r1(m.rr) })),
    tnWarm: r1(tnW), warmMonth: MON[iW], txWarm: r1(monthly[iW].tx), tnCold: r1(tnC), coldMonth: MON[iC],
    monthsTn12: monthly.filter(m => m.tn >= 12).length, monthsTn18: monthly.filter(m => m.tn >= 18).length,
    gddSummerDaily: Math.round(avg('gddSummer')), gddYearDaily: Math.round(avg('gddYear')),
    gddSummerMonthly: Math.round(sIdx.reduce((s, i) => s + Math.max(0, monthly[i].tm - 10) * DAYS[i], 0)),
    frostDays: r1(avg('frost')), lastSpringFrost: toDate(lastSpring), firstAutumnFrost: toDate(firstAutumn),
    frostFreeDays: frostFree, yearsWithoutSpringFrost: full.length - ls.length,
    rrYear: Math.round(avg('rr')), rrWarmHalf: Math.round(sIdx.slice(0, 6).reduce((s, i) => s + (monthly[i].rr || 0), 0)), dryMonths: monthly.filter(m => m.rr != null && m.rr < 30).length,
  };
}
export function line(name, n) {
  return `${name.padEnd(20)} ${String(n.station).slice(0, 24).padEnd(24)} alt ${String(n.alt).padStart(4)} | tnW ${n.tnWarm} (${n.warmMonth}) txW ${n.txWarm} tnC ${n.tnCold} | GDD été quotidien ${n.gddSummerDaily} (mensuel ${n.gddSummerMonthly}) an ${n.gddYearDaily} | gel ${n.frostDays} j, dernière ${n.lastSpringFrost}, première ${n.firstAutumnFrost}, sans gel ${n.frostFreeDays} j | P ${n.rrYear} mm`;
}
