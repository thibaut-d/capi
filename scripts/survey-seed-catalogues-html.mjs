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
  // France, ajoutés le 2026-09-22 : boutiques sans flux public (PrestaShop et consorts). On lit la ou
  // les pages de catégorie « piment » (avec pagination) et on garde les liens produit ; le filtre
  // « la page parle de piment » du script écarte ensuite ce qui traîne dans la même catégorie.
  baumaux:      { base: 'https://www.graines-baumaux.fr', urls: async () => {
    const out = new Set();
    for (const cat of ['169904-graines-de-piments-tres-forts', '169945-graines-de-poivrons', '198709-poivrons', '209580-piment']) {
      for (let page = 1; page <= 6; page++) {
        const t = await get(`https://www.graines-baumaux.fr/${cat}?page=${page}`).catch(() => '');
        const before = out.size;
        for (const m of t.matchAll(/href="(https:\/\/www\.graines-baumaux\.fr\/\d+-[a-z0-9\-]+\.html)"/g)) out.add(m[1]);
        if (out.size === before) break;
      }
    }
    return [...out];
  } },
  grainesdefolie: { base: 'https://grainesdefolie.com', urls: async () => {
    const t = await get('https://grainesdefolie.com/95-piments?resultsPerPage=200');
    return [...new Set([...t.matchAll(/href="(https:\/\/grainesdefolie\.com\/piments\/\d+-[a-z0-9\-]+\.html)/g)].map((m) => m[1]))];
  } },
  engrainetoi:  { base: 'https://www.engrainetoi.com', urls: async () => {
    const out = new Set();
    for (let page = 1; page <= 4; page++) {
      const t = await get(`https://www.engrainetoi.com/50-piment?page=${page}`).catch(() => '');
      const before = out.size;
      for (const m of t.matchAll(/href="(https:\/\/www\.engrainetoi\.com\/piment\/\d+-[a-z0-9\-]+\.html)/g)) out.add(m[1]);
      if (out.size === before) break;
    }
    return [...out];
  } },
  grainessemences: { base: 'https://www.graines-semences.com', urls: async () => {
    const t = await get('https://www.graines-semences.com/556-piments-poivrons-paprika-capsicum?resultsPerPage=100');
    return [...new Set([...t.matchAll(/href="(https:\/\/www\.graines-semences\.com\/[a-z0-9\-]+\/\d+-[a-z0-9\-]+\.html)"/g)].map((m) => m[1]))]
      .filter((u) => /piment|poivron|paprika|capsicum|chili/i.test(u));
  } },
  labonnegraine: { base: 'https://www.labonnegraine.com', urls: async () => {
    const t = await get('https://www.labonnegraine.com/424-graines-piments?resultsPerPage=100');
    return [...new Set([...t.matchAll(/href="(https:\/\/www\.labonnegraine\.com\/[a-z0-9\-]+\/\d+-[a-z0-9\-]+\.html)"/g)].map((m) => m[1]))]
      .filter((u) => /piment|poivron|paprika|capsicum|chili/i.test(u));
  } },
  grainesetbio: { base: 'https://www.graines-et-bio.fr', urls: async () => {
    const out = new Set();
    for (let page = 1; page <= 4; page++) {
      const t = await get(`https://www.graines-et-bio.fr/graines-de-poivron-et-piment?page=${page}`).catch(() => '');
      const before = out.size;
      for (const m of t.matchAll(/href="(https:\/\/www\.graines-et-bio\.fr\/graines-de-poivron-et-piment\/[a-z0-9\-]+)"/g)) out.add(m[1]);
      if (out.size === before) break;
    }
    return [...out];
  } },
  grainesdestyle: { base: 'https://www.graines-de-style.fr', urls: async () => {
    const t = await get('https://www.graines-de-style.fr/37-graines-de-piments');
    return [...new Set([...t.matchAll(/href="(https:\/\/www\.graines-de-style\.fr\/graines-de-piments\/\d+-[a-z0-9\-]+\.html)"/g)].map((m) => m[1]))];
  } },
  boistaillis:  { base: 'https://www.ferme-du-bois-taillis.fr', urls: async () => {
    const root = 'https://www.ferme-du-bois-taillis.fr/boutique/semences-potageres/legumes-fruits-graines/piments-graines';
    const t = await get(root);
    const subs = [...new Set([...t.matchAll(/href="(\/boutique\/semences-potageres\/legumes-fruits-graines\/piments-graines\/[a-z0-9\-]+)"/g)].map((m) => 'https://www.ferme-du-bois-taillis.fr' + m[1]))];
    const out = new Set();
    for (const sub of [root, ...subs]) {
      const h = await get(sub).catch(() => '');
      for (const m of h.matchAll(/href="(\/product\/\d+\/[a-z0-9\-]+)"/g)) out.add('https://www.ferme-du-bois-taillis.fr' + m[1]);
    }
    return [...out];
  } },
  pali2razy:    { base: 'https://pali2razy.pl', urls: async () => locs(await get('https://pali2razy.pl/sitemap.xml')).filter((u) => u.split('/').length === 5 && !/poradnik|przepis|o-nas|kontakt|off-topic|sklep|blog|growbox|wysiew|zbior|najostrzejsze|pomidor|courrant|growled|zimowanie|sambal|sliwka|pieczona|slodko|zakwas|serwatka|kapsaicyna|nasiona-chilli|projekt|pielegnacja|ciecie|pikowanie|papryki\/|kielkowanie|skala|suszona|pasta|passata|olej/.test(u)) },   // pages variété (vente sur Allegro)
};

function extract(id, url, html) {
  const og = html.match(/(?:property|name)="og:title"\s+content="([^"]+)"/i) || html.match(/content="([^"]+)"\s+(?:property|name)="og:title"/i) || html.match(/<title>([^<]+)<\/title>/i) || html.match(/<h1[^>]*>([^<]+)<\/h1>/i);
  let name = strip(og ? og[1] : '').replace(/\s*[|–-]\s*[^|–-]*$/, '').trim();
  const full = strip(html).slice(0, 14000);   // 2026-09-22 : certaines boutiques françaises mettent le prix après 6 000 caractères de menu
  // 2026-09-22 : chez Baumaux (et d'autres PrestaShop), le texte de la page contient les résumés des
  // « autres produits de la même catégorie » — espèce et SHU y seraient ceux du voisin. Quand une
  // meta description propre existe, elle seule sert à lire espèce, SHU, stabilité et extrait.
  const meta = html.match(/(?:property|name)="og:description"\s+content="([^"]{80,})"/i) || html.match(/name="description"\s+content="([^"]{80,})"/i);
  const text = meta ? strip(meta[1]) : full;
  const price = [...full.matchAll(new RegExp(PRICE.source, 'g'))].find((m) => !/^0([.,]00)?\s?/.test(m[0]));
  if (!name || !CHILI.test(name + ' ' + url)) return null;
  if (!price && !/ruhlemanns|pali2razy/.test(id)) return null;   // Rühlemann's et Pali2Razy : prix rendus en JS ou vente sur Allegro — pages variété gardées sans prix
  const sp = text.match(SPECIES); const shu = text.match(SHU); const stab = STAB.find(([re]) => re.test(text)); const gen = text.match(/\bF([2-9])\b/);
  return { supplier: id, name, url, categories: [], price: price ? price[0].replace(/\s+/g, ' ') : null, inStock: !/(out of stock|rupture|ausverkauft|vyprodáno|sold out|épuisé)/i.test(full),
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
