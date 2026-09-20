// Complément de survey-seed-catalogues.mjs pour les semenciers SANS flux produits public : on part
// du sitemap ou d'une page de liste, on ouvre chaque page produit (400 ms entre deux requêtes) et on
// relève titre, prix, espèce / SHU / stabilité tels qu'annoncés. Même sortie, mêmes champs,
// platform = "html". Une page n'est gardée que si elle ressemble à un produit (titre + prix) et
// parle de piment.
//   node scripts/survey-seed-catalogues-html.mjs [id ...]
import fs from 'node:fs';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128 Safari/537.36 CapiCatalogueSurvey/1 (+lecture seule)';
const OUT = 'docs/content/seed-catalogues.json';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const strip = (h) => (h || '').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&#8211;|&ndash;/g, '–').replace(/&#8217;|&rsquo;|&#039;/g, "'").replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&eacute;/g, 'é').replace(/\s+/g, ' ').trim();
const SPECIES = /\b(?:C(?:apsicum)?\.?\s*)(annuum|chinense|baccatum|frutescens|pubescens|flexuosum|eximium|cardenasii|chacoense|praetermissum|galapagoense|rhomboideum|tovarii)\b/i;
const SHU = /([\d][\d\s.,]{2,}[\d])\s*(?:–|-|to|bis|à|a)?\s*([\d][\d\s.,]{2,}[\d])?\s*(?:SHU|Scoville)/i;
const STAB = [[/\bF1\b/, 'f1'], [/\bF[2-9]\b/, 'selection'], [/\b(unstable|instabil|instable|not (yet )?stable)\b/i, 'unstable'], [/\b(landrace|heirloom|traditionnel|traditional)\b/i, 'landrace'], [/\b(stable|samenfest|stabil|open[- ]pollinated|population)\b/i, 'stable']];
const CHILI = /chil|pepper|piment|peper|paprika|papri|capsicum|peperon|piri|aji|habanero|jalape|cayenne|scotch|naga|reaper|rocoto|tabasco|scorpion|jolokia|7 pot/i;
const PRICE = /(\d{1,4}(?:[.,]\d{2})?)\s?(€|£|CHF|Kč|zł|kr|EUR|GBP)|(€|£|CHF|EUR|GBP)\s?(\d{1,4}(?:[.,]\d{2})?)/;

async function get(url) {
  await sleep(400);
  const r = await fetch(url, { headers: { 'user-agent': UA } });
  if (!r.ok) throw new Error(`${r.status}`);
  return r.text();
}
const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

// Où trouver les URL produit, par semencier
const SITES = {
  victoriana:   { base: 'https://www.victoriananursery.co.uk', urls: async () => locs(await get('https://www.victoriananursery.co.uk/sitemap.xml')).filter((u) => /\/(Chilli|Sweet)-Pepper-Seed-[^/]+\/?$/.test(u)) },
  passionpiment:{ base: 'https://www.passionpiment.com', urls: async () => locs(await get('https://www.passionpiment.com/store-products-sitemap.xml')) },
  diavolo:      { base: 'https://diavolopiccante.it', urls: async () => [...new Set([...(await get('https://diavolopiccante.it/6-semi-peperoncino')).matchAll(/href="(https:\/\/diavolopiccante\.it\/semi-peperoncino\/[^"]+\.html)"/g)].map((m) => m[1]))] },
  // dreschflegel : pages produit rendues en JavaScript (pas de titre ni de prix dans le HTML servi) — noté inaccessible en statique
  dreschflegel_disabled: { base: 'https://dreschflegel-saatgut.de', urls: async () => { const out = new Set(); for (const c of ['gemuesepaprika', 'gewuerzpaprika', 'peperoni-chili-co.']) { const t = await get(`https://dreschflegel-saatgut.de/saat-pflanzgut/fruchtgemuese-obst/paprika-peperoni-chili-co/${c}/`); for (const m of t.matchAll(/href="(https:\/\/dreschflegel-saatgut\.de\/(?:peperoni|paprika|chili|gewuerzpaprika|gemuesepaprika)-[^"/]+)"/g)) out.add(m[1]); } return [...out]; } },
  ruhlemanns:   { base: 'https://www.kraeuter-und-duftpflanzen.de', urls: async () => locs(await get('https://www.kraeuter-und-duftpflanzen.de/sitemap.xml')).filter((u) => /\/gewuerzpaprika-chili\/[^/]+$/.test(u)) },
  gorol:        { base: 'https://www.gorolchilli.cz', urls: async () => locs(await get('https://www.gorolchilli.cz/sitemap.xml')).filter((u) => /\/eshop\/[^/]+$/.test(u) && !/osivo|novinky|sazenice|omacky|darkov|merch|kolekce/.test(u)) },
  inferno:      { base: 'https://www.inferno-peppers.fr', urls: async () => [...new Set([...(await get('https://www.inferno-peppers.fr/categories/graines')).matchAll(/href="(https:\/\/www\.inferno-peppers\.fr\/produits\/graines\/[^"]+)"/g)].map((m) => m[1]))] },
  pali2razy:    { base: 'https://pali2razy.pl', urls: async () => locs(await get('https://pali2razy.pl/sitemap.xml')).filter((u) => u.split('/').length === 5 && !/poradnik|przepis|o-nas|kontakt|off-topic|sklep|blog|growbox|wysiew|zbior|najostrzejsze|pomidor|courrant|growled|zimowanie|sambal|sliwka|pieczona|slodko|zakwas|serwatka|kapsaicyna|nasiona-chilli|projekt|pielegnacja|ciecie|pikowanie|papryki\/|kielkowanie|skala|suszona|pasta|passata|olej/.test(u)) },   // pages variété (vente sur Allegro)
};

function extract(id, url, html) {
  const og = html.match(/(?:property|name)="og:title"\s+content="([^"]+)"/i) || html.match(/content="([^"]+)"\s+(?:property|name)="og:title"/i) || html.match(/<title>([^<]+)<\/title>/i) || html.match(/<h1[^>]*>([^<]+)<\/h1>/i);
  let name = strip(og ? og[1] : '').replace(/\s*[|–-]\s*[^|–-]*$/, '').trim();
  const text = strip(html).slice(0, 6000);
  const price = [...text.matchAll(new RegExp(PRICE.source, 'g'))].find((m) => !/^0([.,]00)?\s?/.test(m[0]));
  if (!name || !CHILI.test(name + ' ' + url)) return null;
  if (!price && !/ruhlemanns|pali2razy/.test(id)) return null;   // Rühlemann's et Pali2Razy : prix rendus en JS ou vente sur Allegro — pages variété gardées sans prix
  const sp = text.match(SPECIES); const shu = text.match(SHU); const stab = STAB.find(([re]) => re.test(text)); const gen = text.match(/\bF([2-9])\b/);
  return { supplier: id, name, url, categories: [], price: price ? price[0].replace(/\s+/g, ' ') : null, inStock: !/(out of stock|rupture|ausverkauft|vyprodáno|sold out|épuisé)/i.test(text),
    species: sp ? sp[1].toLowerCase() : null, shuText: shu ? shu[0].replace(/\s+/g, ' ') : null, stabilityHint: stab ? stab[1] : null, generation: gen && stab && stab[1] === 'selection' ? 'F' + gen[1] : null,
    excerpt: text.slice(0, 160) };
}

const wanted = process.argv.slice(2);
const result = JSON.parse(fs.readFileSync(OUT, 'utf8'));
for (const [id, site] of Object.entries(SITES)) {
  if (wanted.length && !wanted.includes(id)) continue;
  const t0 = Date.now();
  try {
    const urls = [...new Set(await site.urls())];
    const items = []; let failed = 0;
    for (const u of urls) {
      try { const it = extract(id, u, await get(u)); if (it) items.push(it); } catch { failed++; }
    }
    result.suppliers[id] = { platform: 'html', base: site.base, fetched: new Date().toISOString().slice(0, 10), total: urls.length, chili: items.length, failed, items };
    console.log(`${id}: ${urls.length} pages ouvertes, ${items.length} produits piment, ${failed} échecs (${Math.round((Date.now() - t0) / 1000)} s)`);
  } catch (e) {
    result.suppliers[id] = { platform: 'html', base: site.base, fetched: new Date().toISOString().slice(0, 10), error: String(e.message).slice(0, 120), items: [] };
    console.log(`${id}: ERREUR ${e.message}`);
  }
  fs.writeFileSync(OUT, JSON.stringify(result, null, 1));
}
