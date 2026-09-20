// Semenciers qui bloquent les agents (403) : relevé depuis les pages de liste archivées par la
// Wayback Machine (voie de contournement légitime décidée le 2026-09-19, TODO chantier 2, question 7).
// Pepperworld Hot Shop : 13 pages de liste (pgNr=0..12) archivées en janvier 2026 ; le nom vient
// du slug produit, l'espèce des pages de liste par espèce. Une requête toutes les 3 s (archive.org
// limite fortement). Sortie : même fichier, platform = "wayback", avec la date de l'archive.
//   node scripts/survey-seed-catalogues-wayback.mjs
import fs from 'node:fs';

const OUT = 'docs/content/seed-catalogues.json';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function archived(url) {
  await sleep(3000);
  const r = await fetch(`https://web.archive.org/web/2026/${url}`, { redirect: 'follow' });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  const m = r.url.match(/\/web\/(\d{8})/);
  return { html: await r.text(), snapshot: m ? m[1] : null };
}
const title = (slug) => slug.replace(/-chill?i-seeds?$/, '').replace(/-/g, ' ').replace(/\b([a-z])/g, (c) => c.toUpperCase());

const base = 'https://www.pepperworldhotshop.com';
const items = new Map(); let snapshot = null; let pages = 0;
for (let n = 0; n <= 14; n++) {
  let res;
  try { res = await archived(`${base}/en/seeds/chilli-seeds/?pgNr=${n}`); } catch (e) { console.log(`page ${n}: ${e.message}`); continue; }
  snapshot = snapshot || res.snapshot; pages++;
  const urls = [...new Set([...res.html.matchAll(/https?:\/\/www\.pepperworldhotshop\.com\/en\/seeds\/chilli-seeds\/([a-z0-9-]+)\//g)].map((m) => m[1]))];
  let added = 0;
  for (const slug of urls) if (!items.has(slug)) { items.set(slug, { supplier: 'pepperworld', name: title(slug), url: `${base}/en/seeds/chilli-seeds/${slug}/`, categories: ['chilli-seeds'], price: null, inStock: null, species: null, shuText: null, stabilityHint: null, generation: null, excerpt: '' }); added++; }
  console.log(`page ${n}: ${urls.length} produits, ${added} nouveaux`);
  if (!urls.length) break;
}
// espèce : les pages de liste par espèce (première page seulement, archives incertaines)
for (const [cat, sp] of [['capsicum-annuum-seeds', 'annuum'], ['capsicum-chinense-seeds', 'chinense'], ['capsicum-baccatum-seeds', 'baccatum'], ['capsicum-frutescens-seeds', 'frutescens'], ['capsicum-pubescens-seeds', 'pubescens']]) {
  for (let n = 0; n <= 6; n++) {
    let res; try { res = await archived(`${base}/en/seeds/${cat}/?pgNr=${n}`); } catch { break; }
    const slugs = [...new Set([...res.html.matchAll(/\/en\/seeds\/chilli-seeds\/([a-z0-9-]+)\//g)].map((m) => m[1]))];
    let hit = 0; for (const s of slugs) { const it = items.get(s); if (it && !it.species) { it.species = sp; hit++; } }
    console.log(`${cat} p${n}: ${slugs.length} slugs, ${hit} espèces renseignées`);
    if (slugs.length < 20) break;
  }
}
const result = JSON.parse(fs.readFileSync(OUT, 'utf8'));
result.suppliers.pepperworld = { platform: 'wayback', base, fetched: new Date().toISOString().slice(0, 10), snapshot, total: items.size, chili: items.size, pagesRead: pages, note: 'Boutique 403 aux agents ; relevé depuis les pages de liste archivées (noms tirés des slugs, pas de prix, espèce depuis les listes par espèce).', items: [...items.values()] };
fs.writeFileSync(OUT, JSON.stringify(result, null, 1));
console.log(`pepperworld: ${items.size} produits (archive ${snapshot})`);
