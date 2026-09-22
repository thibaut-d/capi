// Relève les catalogues complets des semenciers-producteurs (TODO chantier 2, étape 1) depuis
// leurs flux produits publics — API WooCommerce Store (/wp-json/wc/store/v1/products) ou
// Shopify (/products.json) — et écrit docs/content/seed-catalogues.json : un relevé brut
// (nom vendeur, URL, catégories, prix, espèce et SHU tels qu'annoncés, indices de stabilité),
// sans interprétation. Lecture seule, séquentielle, 400 ms entre deux requêtes.
//   node scripts/survey-seed-catalogues.mjs [id ...]      (sans argument : tous)
import fs from 'node:fs';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128 Safari/537.36 CapiCatalogueSurvey/1 (+lecture seule)';
const OUT = 'docs/content/seed-catalogues.json';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const strip = (h) => (h || '').replace(/<[^>]+>/g, ' ').replace(/&#8211;|&ndash;/g, '–').replace(/&#8217;|&rsquo;/g, "'").replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n))).replace(/\s+/g, ' ').trim();

// Adapters : id → { platform, base, chiliCategory? }
const SITES = {
  fatalii:     { platform: 'woo', base: 'https://fataliiseeds.net' },
  tummelsta:   { platform: 'woo', base: 'https://tummelstachili.com' },
  seaspring:   { platform: 'woo', base: 'https://seaspringseeds.co.uk' },
  chillichump: { platform: 'woo', base: 'https://chillichumpseeds.com' },
  coqhot:      { platform: 'woo', base: 'https://www.coqhot.com' },
  chilibaron:  { platform: 'woo', base: 'https://chilibaron.ch' },
  peperhof:    { platform: 'woo', base: 'https://peperhof.be' },
  chililovers: { platform: 'woo', base: 'https://chililovers.nu' },
  svenskafron: { platform: 'woo', base: 'https://xn--svenskafrn-mcb.se' },
  reddragon:   { platform: 'woo', base: 'https://www.reddragonseeds.co.uk' },
  southdevon:  { platform: 'shopify', base: 'https://southdevonchillifarm.co.uk' },
  semillas:    { platform: 'shopify', base: 'https://www.semillas.de' },
  sowdiverse:  { platform: 'shopify', base: 'https://sowdiverse.ie' },
  bjarnes:     { platform: 'shopify', base: 'https://www.barney.dk' },
  kweek:       { platform: 'shopify', base: 'https://kwekerijkweek.be' },
  // France, ajoutés le 2026-09-22 (relevé docs/content/seed-suppliers-france.md) : le niveau d'une
  // lignée compte tous les vendeurs à catalogue propre, pas seulement les producteurs spécialisés.
  boutiquevegetale: { platform: 'woo', base: 'https://www.boutique-vegetale.com' },
  alsagarden:  { platform: 'woo', base: 'https://www.alsagarden.com' },
  laboiteagraines: { platform: 'woo', base: 'https://www.laboiteagraines.com' },
  grainesgrelin: { platform: 'woo', base: 'https://www.graines-grelin-grelinette.fr' },
  millevarietes: { platform: 'woo', base: 'https://www.millevarietesanciennes.org' },
  grainelibre: { platform: 'woo', base: 'https://www.graine-libre.com' },
  plantspro:   { platform: 'woo', base: 'https://plants-pro.com' },
  saintemarthe:{ platform: 'shopify', base: 'https://www.fermedesaintemarthe.com' },
  willemse:    { platform: 'shopify', base: 'https://www.willemsefrance.fr' },
};

const SPECIES = /\b(?:C(?:apsicum)?\.?\s*)(annuum|chinense|baccatum|frutescens|pubescens|flexuosum|eximium|cardenasii|chacoense|praetermissum|galapagoense|rhomboideum|tovarii)\b/i;
const SHU = /([\d][\d\s.,]{2,}[\d])\s*(?:–|-|to|bis|à|a)?\s*([\d][\d\s.,]{2,}[\d])?\s*(?:SHU|Scoville)/i;
const STAB = [[/\bF1\b/, 'f1'], [/\bF[2-9]\b/, 'selection'], [/\b(unstable|instabil|instable|ostabil|not (yet )?stable)\b/i, 'unstable'], [/\b(landrace|heirloom|traditionnel|traditional)\b/i, 'landrace'], [/\b(stable|samenfest|stabil|open[- ]pollinated|population)\b/i, 'stable']];
// « chilensk » = chilien en danois (barney.dk vend des arbres du Chili) ; le tri fin des sauces, matériel
// et autres plantes se fait ensuite par docs/content/seed-catalogues-exclusions.json (lignées)
const CHILI = /(?<![a-z])(?<!du )chil(?!ensk|ien)|pepper(?!mint)|piment|peper(?!omi)|paprika|capsicum|peperon|(?<![a-z])piri|(?<![a-z])aji(?![a-z])|habanero|jalape|cayenne|scotch|(?<![a-z])naga|reaper|rocoto|tabasco|scorpion|jolokia|7 pot/i;   // « chilensk » = chilien en danois ; lookbehind : ni « Achillée », ni « Cocotier du Chili », ni « Peppermint »

function parse(text) {
  const sp = text.match(SPECIES); const shu = text.match(SHU);
  const stab = STAB.find(([re]) => re.test(text));
  const gen = text.match(/\bF([2-9])\b/);
  return {
    species: sp ? sp[1].toLowerCase() : null,
    shuText: shu ? shu[0].replace(/\s+/g, ' ') : null,
    stabilityHint: stab ? stab[1] : null,
    generation: gen && stab && stab[1] === 'selection' ? 'F' + gen[1] : null,
  };
}

async function get(url) {
  await sleep(400);
  const r = await fetch(url, { headers: { 'user-agent': UA, accept: 'application/json' } });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
}

async function woo(id, site) {
  const out = [];
  for (let page = 1; page < 60; page++) {
    const items = await get(`${site.base}/wp-json/wc/store/v1/products?per_page=100&page=${page}`);
    if (!items.length) break;
    for (const p of items) {
      const cats = (p.categories || []).map((c) => c.slug);
      const text = `${p.name} ${strip(p.short_description)} ${strip(p.description)} ${cats.map((c) => c.replace(/^c-/, 'capsicum-').replace(/-/g, ' ')).join(' ')}`;
      out.push({
        supplier: id, name: strip(p.name), url: p.permalink, categories: cats,
        isChili: CHILI.test(cats.join(' ') + ' ' + p.name) || SPECIES.test(text),
        price: p.prices ? `${(Number(p.prices.price) / 10 ** (p.prices.currency_minor_unit ?? 2)).toFixed(2)} ${p.prices.currency_code}` : null,
        inStock: p.is_in_stock ?? null,
        ...parse(text),
        excerpt: strip(p.short_description || p.description).slice(0, 160),
      });
    }
    if (items.length < 100) break;
  }
  return out;
}

async function shopify(id, site) {
  const out = [];
  for (let page = 1; page < 40; page++) {
    const j = await get(`${site.base}/products.json?limit=250&page=${page}`);
    const items = j.products || [];
    if (!items.length) break;
    for (const p of items) {
      const text = `${p.title} ${p.product_type} ${(p.tags || []).join(' ')} ${strip(p.body_html)}`;
      const v = (p.variants || [])[0] || {};
      out.push({
        supplier: id, name: strip(p.title), url: `${site.base}/products/${p.handle}`,
        categories: [p.product_type, ...(p.tags || [])].filter(Boolean).map(String),
        isChili: CHILI.test(`${p.product_type} ${p.title} ${(p.tags || []).join(' ')}`) || SPECIES.test(text),
        price: v.price ? `${v.price}` : null, inStock: v.available ?? null,
        ...parse(text),
        excerpt: strip(p.body_html).slice(0, 160),
      });
    }
    if (items.length < 250) break;
  }
  return out;
}

const wanted = process.argv.slice(2);
const prev = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : { suppliers: {} };
const result = { $schema: 'seed-catalogues/v1', updated: new Date().toISOString().slice(0, 10), method: 'Flux produits publics (API WooCommerce Store, Shopify products.json), lecture seule. Relevé brut : espèce, SHU et stabilité sont extraits par expression régulière du texte du vendeur — ce sont ses mots, pas des faits. isChili est une heuristique sur les catégories et le nom.', suppliers: prev.suppliers || {} };
for (const [id, site] of Object.entries(SITES)) {
  if (wanted.length && !wanted.includes(id)) continue;
  try {
    const t0 = Date.now();
    const items = site.platform === 'woo' ? await woo(id, site) : await shopify(id, site);
    const chili = items.filter((i) => i.isChili);
    // on ne garde que les produits piment (les autres — tomates, fleurs, sauces — ne servent pas au catalogue)
    result.suppliers[id] = { platform: site.platform, base: site.base, fetched: result.updated, total: items.length, chili: chili.length, items: chili.map(({ isChili, ...i }) => i) };
    console.log(`${id}: ${items.length} produits, ${chili.length} piment (${Math.round((Date.now() - t0) / 1000)} s)`);
  } catch (e) {
    result.suppliers[id] = { platform: site.platform, base: site.base, fetched: result.updated, error: String(e.message).slice(0, 120), items: [] };
    console.log(`${id}: ERREUR ${e.message}`);
  }
  fs.writeFileSync(OUT, JSON.stringify(result, null, 1));
}
