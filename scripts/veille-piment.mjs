#!/usr/bin/env node
// Digest de veille « piment » : ce qui est paru depuis N jours chez les sources surveillées par
// docs/content/veille-piment.md — publications (PubMed, Crossref, bioRxiv), vidéos (flux RSS YouTube
// des créateurs), billets (flux RSS de blogs et de revues). Aucune clé, aucune dépendance ; imprime
// un markdown sur la sortie standard, à lire ou à coller dans tmp/research/.
//
// Usage : node scripts/veille-piment.mjs [jours=30] > tmp/research/veille-YYYY-MM-DD.md

const DAYS = Number(process.argv[2] || 30);
const since = new Date(Date.now() - DAYS * 86400e3);
const iso = (d) => d.toISOString().slice(0, 10);
const UA = { headers: { 'User-Agent': 'Mozilla/5.0 (veille Capi)' } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const text = async (url) => { const r = await fetch(url, UA); if (!r.ok) throw new Error(`${r.status} ${url}`); return r.text(); };
const json = async (url) => JSON.parse(await text(url));
const out = [];
const h = (s) => out.push(`\n## ${s}\n`);
const li = (s) => out.push(`- ${s}`);

// Corpus commun : mêmes mots-clés que la bibliométrie (jamais « pepper » seul → poivre).
const KEYWORDS = /capsicum|chil+i pepper|chile pepper|hot pepper|bell pepper|sweet pepper|capsaicinoid|habanero|jalape[ñn]o/i;
const PUBMED_TERM = '(Capsicum[tiab] OR Capsicum[MeSH] OR "chili pepper"[tiab] OR "chile pepper"[tiab] OR "chilli pepper"[tiab] OR "hot pepper"[tiab] OR "bell pepper"[tiab] OR "sweet pepper"[tiab] OR capsaicinoid*[tiab]) NOT (rat[tiab] OR mice[tiab] OR TRPV1[tiab] OR patients[tiab])';

out.push(`# Veille piment — ${iso(since)} → ${iso(new Date())} (${DAYS} jours)\n`);

// --- PubMed -----------------------------------------------------------------------------------
try {
  const E = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/';
  const q = new URLSearchParams({ db: 'pubmed', term: PUBMED_TERM, datetype: 'edat', mindate: iso(since).replace(/-/g, '/'), maxdate: iso(new Date()).replace(/-/g, '/'), retmax: 200, retmode: 'json' });
  const ids = (await json(`${E}esearch.fcgi?${q}`)).esearchresult.idlist;
  h(`PubMed — ${ids.length} notices (requête : \`${PUBMED_TERM}\`)`);
  for (let i = 0; i < ids.length; i += 100) {
    await sleep(400);
    const s = await json(`${E}esummary.fcgi?db=pubmed&retmode=json&id=${ids.slice(i, i + 100).join(',')}`);
    for (const id of ids.slice(i, i + 100)) {
      const d = s.result[id]; if (!d) continue;
      li(`[${d.title}](https://pubmed.ncbi.nlm.nih.gov/${id}/) — ${(d.authors || []).slice(0, 3).map((a) => a.name).join(', ')}${d.authors?.length > 3 ? ' et al.' : ''}, *${d.source}* ${d.pubdate}`);
    }
  }
} catch (e) { li(`PubMed indisponible : ${e.message}`); }

// --- Crossref (revues non indexées par PubMed : Scientia Horticulturae, HortScience, Acta Hort.) --
try {
  const q = new URLSearchParams({ 'query.bibliographic': 'capsicum pepper', filter: `from-pub-date:${iso(since)},type:journal-article`, rows: 100, sort: 'published', order: 'desc', select: 'DOI,title,container-title,author,published' });
  const items = (await json(`https://api.crossref.org/works?${q}`)).message.items.filter((w) => KEYWORDS.test(w.title?.[0] || ''));
  h(`Crossref — ${items.length} articles dont le titre parle de piment`);
  for (const w of items) li(`[${w.title[0]}](https://doi.org/${w.DOI}) — ${(w.author || []).slice(0, 3).map((a) => `${a.given ?? ''} ${a.family ?? ''}`.trim()).join(', ')}, *${w['container-title']?.[0] ?? ''}* ${w.published?.['date-parts']?.[0]?.join('-') ?? ''}`);
} catch (e) { li(`Crossref indisponible : ${e.message}`); }

// --- bioRxiv (prépublications, catégorie plant biology) --------------------------------------------
try {
  const found = [];
  // pages de 30, filtrées côté serveur sur la catégorie plant biology ; « total » = taille de l'intervalle
  for (let cursor = 0, total = 1; cursor < total && cursor < 3000; ) {
    const d = await json(`https://api.biorxiv.org/details/biorxiv/${iso(since)}/${iso(new Date())}/${cursor}/json?category=plant_biology`);
    const col = d.collection || [];
    total = Number(d.messages?.[0]?.total ?? 0);
    for (const p of col) if (/plant/i.test(p.category) && KEYWORDS.test(`${p.title} ${p.abstract}`)) found.push(p);
    if (!col.length) break;
    cursor += col.length;
    await sleep(150);
  }
  h(`bioRxiv — ${found.length} prépublications (plant biology)`);
  for (const p of found) li(`[${p.title}](https://doi.org/${p.doi}) — ${p.authors.split(';').slice(0, 3).join(';')}, ${p.date}`);
} catch (e) { li(`bioRxiv indisponible : ${e.message}`); }

// --- Grands pays producteurs : mots-clés en langue locale (Crossref + DOAJ) ------------------------------
// Ce que PubMed ne voit pas : revues indonésiennes, indiennes, turques, mexicaines, brésiliennes, vietnamiennes.
// Les portails chinois, coréens, japonais et thaïs n'ont pas d'API ouverte : voir veille-piment.md § 7.
const LOCAL = [
  ['Indonésie — cabai', 'cabai', /\bcabai|\bcabe\b/i],
  ['Inde — chilli', 'chilli', /\bchil+i\b/i],
  ['Turquie — biber', 'biber', /\bbiber/i],
  ['Espagne — pimiento', 'pimiento', /pimiento/i],
  ['Mexique — chile habanero, jalapeño, serrano, poblano', 'chile habanero jalapeño', /\bchiles?\b.*(habanero|jalape|serrano|poblano|manzano|piqu[ií]n|ancho|de árbol)|(habanero|jalape|serrano|poblano).*\bchiles?\b/i],
  ['Brésil — pimentão, pimenta', 'pimentão', /piment[aã]o|\bpimentas?\b/i],
  ['Vietnam — ớt', 'ớt', /\bớt\b/i],
  ['Chine — 辣椒', '辣椒', /辣椒/],
];
h('Grands pays producteurs — Crossref par mot-clé local, puis DOAJ');
for (const [name, q, rx] of LOCAL) {
  const doajTerm = /^(chile|ớt)/.test(q) ? null : q.split(' ')[0]; // « chile » (le pays) et « ớt » (trop court) bruitent DOAJ
  try {
    const p = new URLSearchParams({ 'query.title': q, filter: `from-pub-date:${iso(since)}`, rows: 40, sort: 'published', order: 'desc', select: 'DOI,title,container-title,published' });
    const items = (await json(`https://api.crossref.org/works?${p}`)).message.items.filter((w) => rx.test(w.title?.[0] || ''));
    let doaj = null;
    if (doajTerm) try { doaj = (await json(`https://doaj.org/api/search/articles/${encodeURIComponent(doajTerm)}?pageSize=1`)).total; } catch { /* DOAJ optionnel */ }
    out.push(`
**${name}** — ${items.length} titres Crossref depuis ${iso(since)}${doaj !== null ? ` ; DOAJ : ${doaj} articles au total pour « ${doajTerm} »` : ''}`);
    for (const w of items.slice(0, 12)) li(`[${w.title[0]}](https://doi.org/${w.DOI}) — *${w['container-title']?.[0] ?? ''}* ${w.published?.['date-parts']?.[0]?.join('-') ?? ''}`);
  } catch (e) { out.push(`
**${name}** — indisponible (${e.message.slice(0, 60)})`); }
  await sleep(1000);
}

// --- Flux RSS / Atom : revues, blogs, chaînes YouTube ------------------------------------------------
const FEEDS = [
  ['Scientia Horticulturae', 'https://rss.sciencedirect.com/publication/science/03044238', true],
  ['Frontiers in Plant Science', 'https://www.frontiersin.org/journals/plant-science/rss', true],
  ['PhytoKeys', 'https://phytokeys.pensoft.net/rss/', true],
  ['Springer — recherche « capsicum »', 'https://link.springer.com/search.rss?query=capsicum', false],
  ['Pepper Geek (blog)', 'https://peppergeek.com/feed/', false],
  ['ChilliChump (blog)', 'https://chillichump.com/feed/', false],
  ['Pepper Geek (YouTube)', 'https://www.youtube.com/feeds/videos.xml?channel_id=UCG-J2_z3TY01ccmS9bOkW8Q', false],
  ['ChilliChump (YouTube)', 'https://www.youtube.com/feeds/videos.xml?channel_id=UC4DkhcEize6uISv9xeTsNaA', false],
  ['Khang Starr', 'https://www.youtube.com/feeds/videos.xml?channel_id=UCY4xCRgQSOv73U1j1NcAvrA', false],
  ['Peter Stanley', 'https://www.youtube.com/feeds/videos.xml?channel_id=UC1Q982V20QQWVpl7joczn6A', false],
  ['7 Pot Club', 'https://www.youtube.com/feeds/videos.xml?channel_id=UCU4vyHQ7cVAmTj-fP1vM0lA', false],
  ['Clifton Chilli Club', 'https://www.youtube.com/feeds/videos.xml?channel_id=UCLWnwhh5RzXEF36w4354Bsw', false],
  ['The Hippy Seed Company', 'https://www.youtube.com/feeds/videos.xml?channel_id=UCNeV5BiFJPEYiLci3GuwbvQ', false],
  ['Chilihead77', 'https://www.youtube.com/feeds/videos.xml?channel_id=UCdwlN-lbeRFM_1Zzsqa01zg', false],
  ['Chili Pepper Madness', 'https://www.youtube.com/feeds/videos.xml?channel_id=UC2VP-UJuszHFPnTYa7BsSqA', false],
  ['Refining Fire Chiles', 'https://www.youtube.com/feeds/videos.xml?channel_id=UC6-6i5XaoFjqVWjYavsJTig', false],
  ['Semillas La Palma', 'https://www.youtube.com/feeds/videos.xml?channel_id=UCE8oaFp0UlS6FEEhKrPVPQQ', false],
  ['Passion Piment (fr)', 'https://www.youtube.com/feeds/videos.xml?channel_id=UCmDmFSw0PblQ-9zPMfMm9xw', false],
  ['Chilli Brothers Pimentas (pt)', 'https://www.youtube.com/feeds/videos.xml?channel_id=UC20waKElAWpoPMYIJA52gEQ', false],
  ['Chili Klaus (dk)', 'https://www.youtube.com/feeds/videos.xml?channel_id=UCj1lgD9Xs3HBN-KxRnuZ4YQ', false],
  ['South Devon Chilli Farm', 'https://www.youtube.com/feeds/videos.xml?channel_id=UCk8Q05s9XlEPRpGYJBKQXew', false],
  ['Sea Spring Seeds', 'https://www.youtube.com/feeds/videos.xml?channel_id=UCfZtoYQwmLpJ3k6BYVH4aFw', false],
  ['Jimmy Pickles Pepper Channel', 'https://www.youtube.com/feeds/videos.xml?channel_id=UCsVDr1rbs1_c03zh_R_lQgw', false],
];
const unesc = (s) => s.replace(/<!\[CDATA\[|\]\]>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();
const parseFeed = (xml) => [...xml.matchAll(/<(?:item|entry)\b[\s\S]*?<\/(?:item|entry)>/g)].map((m) => {
  const b = m[0];
  const get = (tag) => unesc((b.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`)) || [, ''])[1]);
  const link = get('link') || (b.match(/<link[^>]*href="([^"]+)"/) || [, ''])[1];
  const date = get('pubDate') || get('published') || get('updated') || get('dc:date');
  return { title: get('title'), link, date: date ? new Date(date) : null };
});
h('Flux RSS — nouveautés depuis ' + iso(since));
for (const [name, url, filterKeyword] of FEEDS) {
  try {
    const items = parseFeed(await text(url)).filter((i) => (!i.date || i.date >= since) && (!filterKeyword || KEYWORDS.test(i.title)));
    if (items.length) { out.push(`\n**${name}** (${items.length})`); for (const i of items.slice(0, 15)) li(`[${i.title}](${i.link})${i.date ? ' — ' + iso(i.date) : ''}`); }
  } catch (e) { out.push(`\n**${name}** — flux indisponible (${e.message.slice(0, 60)})`); }
  await sleep(200);
}

out.push('\n---\nÀ ouvrir aussi à la main (pas de flux exploitable) : HortiDaily rubrique poivrons, newsroom WorldVeg, actualités INRAE et Embrapa Hortaliças, forum thehotpepper.com, r/HotPeppers ; voir docs/content/veille-piment.md.');
console.log(out.join('\n'));
