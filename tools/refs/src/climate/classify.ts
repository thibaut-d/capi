// Copie typée de la fonction classify() de scripts/climate-city-classify.mjs (lignes 77-121),
// sans la récupération réseau (getClimate) ni les console.log de la partie CLI.
import type { ClimateCityNormals } from '@capi/content/schemas';

export const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const DAYS = [31, 28.25, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

export type City = { lat: number; alt: number };
export type Monthly = { tn: number[]; tx: number[]; tm: number[]; pr: (number | null)[] };

/** Comparaison sur douze normales mensuelles, même pour les stations quotidiennes. */
export function classifyNormals(city: Pick<ClimateCityNormals, 'lat' | 'alt' | 'monthly'>) {
  if (city.monthly.length !== 12) return null;
  const data: Monthly = { tn: [], tx: [], tm: [], pr: [] };
  for (const { tn, tx, tm, rr } of city.monthly) {
    if (tn === null || tx === null || tm === null) return null;
    data.tn.push(tn);
    data.tx.push(tx);
    data.tm.push(tm);
    data.pr.push(rr);
  }
  return classify(city, data);
}

export function classify(c: City, d: Monthly) {
  const S = c.lat < 0;
  const tnWarmIdx = d.tn.indexOf(Math.max(...d.tn));
  const tnWarm = d.tn[tnWarmIdx]!, txWarm = d.tx[tnWarmIdx]!, tmWarm = d.tm[tnWarmIdx]!;
  const tnCold = Math.min(...d.tn), coldIdx = d.tn.indexOf(tnCold), tmCold = d.tm[coldIdx]!;
  const summer = S ? [9, 10, 11, 0, 1, 2, 3] : [3, 4, 5, 6, 7, 8, 9];
  const gdd = Math.round(summer.reduce((s, i) => s + Math.max(0, d.tm[i]! - 10) * DAYS[i]!, 0));
  const gddAnnual = Math.round(d.tm.reduce((s, t, i) => s + Math.max(0, t - 10) * DAYS[i]!, 0));
  const m18 = d.tn.filter((t) => t >= 18).length, m12 = d.tn.filter((t) => t >= 12).length;
  const hasPr = d.pr.every((v) => v != null);
  const prAnnual = hasPr ? Math.round(d.pr.reduce((a: number, b) => a + (b as number), 0)) : null;
  const warm6 = S ? [9, 10, 11, 0, 1, 2] : [3, 4, 5, 6, 7, 8];
  const prSummer = hasPr ? Math.round(warm6.reduce((s, i) => s + (d.pr[i] as number), 0)) : null;
  const dry = hasPr ? d.pr.filter((v) => (v as number) < 30).length : null;
  const amp = tmWarm - tmCold;
  let E;
  if (m18 === 12) E = 'E0';
  else if (amp < 8 && tnWarm >= 12 && tnWarm <= 22 && tnCold >= 0 && m18 < 12) E = 'T';
  else if (gdd >= 2000 || (gdd >= 1800 && tnWarm >= 19)) E = 'E1';
  else if (gdd >= 1250) E = 'E2';
  else if (gdd >= 700 || tnWarm >= 13) E = 'E3';
  else E = 'E4';
  const H = tnCold > 5 ? 'H0' : tnCold >= -5 ? 'H1' : 'H2';
  const mods: string[] = [];
  if (tnWarm < 15) mods.push('nuits fraîches');
  if (tnWarm >= 24) mods.push('nuits > 24 °C'); else if (tnWarm >= 21) mods.push('nuits chaudes');
  if (txWarm >= 38 || Math.max(...d.tx) >= 38) mods.push('chaleur extrême');
  const aride = hasPr && ((prAnnual as number) < 300 || (dry as number) >= 9);
  if (aride) mods.push('aride');
  if (hasPr && (prSummer as number) >= 800) mods.push('mousson / été très humide');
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
  else if (E === 'E2') zone = (H === 'H0' || (hasPr && (prSummer as number) >= 450 && tnWarm < 16)) ? 3 : 4;
  else if (E === 'E3') zone = c.alt >= 600 ? 6 : (H === 'H2' ? 8 : 5);
  else zone = 9;
  return { tnWarm, txWarm, tmWarm, warmMonth: MON[tnWarmIdx], tnCold, coldMonth: MON[coldIdx], gdd, gddAnnual, m18, m12, prAnnual, prSummer, dry, amp: +amp.toFixed(1), E, H, mods, zone, txMax: Math.max(...d.tx) };
}
