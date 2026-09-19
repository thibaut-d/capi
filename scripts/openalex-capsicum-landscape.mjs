#!/usr/bin/env node
// Paysage bibliométrique de la recherche sur Capsicum, calculé depuis l'API OpenAlex (données CC0) :
//   - institutions les plus prolifiques (toutes périodes et 2016-2026), pays, revues ;
//   - auteurs les plus prolifiques, avec ORCID, dernière affiliation connue et travail le plus cité ;
//   - pour chaque institution de tête, ses principaux auteurs sur le sujet.
// Le corpus = travaux dont le titre ou le résumé contient « capsicum » ou un nom usuel du piment
// (chili / chile / chilli / hot / bell / sweet pepper) ou « capsaicinoid ». Le terme « pepper » seul
// n'est pas utilisé : il ramène le poivre (Piper).
//
// Usage : node scripts/openalex-capsicum-landscape.mjs [sortie.json]
// Sortie par défaut : docs/content/capsicum-research-landscape.json

import { promises as fs } from 'node:fs';
import { createHash } from 'node:crypto';

const OUT = process.argv[2] || 'docs/content/capsicum-research-landscape.json';
const API = 'https://api.openalex.org';
const CORPUS = 'title_and_abstract.search:capsicum OR "chili pepper" OR "chile pepper" OR "chilli pepper" OR "hot pepper" OR "bell pepper" OR "sweet pepper" OR capsaicinoid';
const RECENT = 'publication_year:2016-2026';
const TOP_INSTITUTIONS = 60;
const TOP_AUTHORS = 100;
const AUTHORS_PER_INSTITUTION = 4;
// OpenAlex limite les appels anonymes à un budget quotidien (≈ 1 000 requêtes, remise à zéro à minuit UTC) :
// chaque réponse est mise en cache pour qu'une reprise ne redépense rien.
const CACHE = 'tmp/research/openalex-cache';
await fs.mkdir(CACHE, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(path, params) {
  const url = new URL(API + path);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const cacheFile = `${CACHE}/${createHash('sha1').update(url.href).digest('hex')}.json`;
  try { return JSON.parse(await fs.readFile(cacheFile, 'utf8')); } catch { /* pas en cache */ }
  for (let attempt = 0; attempt < 40; attempt++) {
    const res = await fetch(url);
    if (res.ok) { const json = await res.json(); await fs.writeFile(cacheFile, JSON.stringify(json)); return json; }
    if (res.status === 404) { await fs.writeFile(cacheFile, 'null'); return null; } // identifiant fusionné ou retiré
    const body = await res.text();
    if (body.includes('Insufficient budget')) throw new Error(`budget OpenAlex épuisé (remise à zéro à minuit UTC) : ${body.slice(0, 200)}`);
    // limitation des recherches anonymes sous charge : on respecte retryAfter quand il est donné
    let wait = Math.min(60000, 3000 * 2 ** attempt);
    try { const ra = JSON.parse(body).retryAfter; if (ra) wait = ra * 1000 + 500; } catch { /* corps non JSON */ }
    console.error(`  ${res.status} ${body.slice(0, 80).replace(/\s+/g, ' ')} → attente ${Math.round(wait / 1000)} s`);
    await sleep(wait);
  }
  throw new Error(`abandon ${url}`);
}
const id = (key) => key.split('/').pop();
const groupBy = async (filter, field, n) =>
  (await get('/works', { filter, group_by: field, per_page: n })).group_by
    .map((g) => ({ id: id(g.key), name: g.key_display_name, count: g.count }));

// --- Corpus ------------------------------------------------------------------------------------
const total = (await get('/works', { filter: CORPUS, per_page: 1 })).meta.count;
const totalRecent = (await get('/works', { filter: `${CORPUS},${RECENT}`, per_page: 1 })).meta.count;
console.error(`corpus : ${total} travaux, dont ${totalRecent} depuis 2016`);

const institutions = await groupBy(CORPUS, 'authorships.institutions.id', TOP_INSTITUTIONS);
const institutionsRecent = await groupBy(`${CORPUS},${RECENT}`, 'authorships.institutions.id', TOP_INSTITUTIONS);
const countries = await groupBy(CORPUS, 'authorships.countries', 30);
const countriesRecent = await groupBy(`${CORPUS},${RECENT}`, 'authorships.countries', 30);
const sources = await groupBy(CORPUS, 'primary_location.source.id', 40);
const authors = await groupBy(CORPUS, 'authorships.author.id', TOP_AUTHORS);
const authorsRecent = await groupBy(`${CORPUS},${RECENT}`, 'authorships.author.id', TOP_AUTHORS);

// --- Détail des institutions ---------------------------------------------------------------------
const instIds = [...new Set([...institutions, ...institutionsRecent].map((i) => i.id))];
const institutionDetails = {};
for (const iid of instIds) {
  const inst = (await get(`/institutions/${iid}`, {})) || { display_name: [...institutions, ...institutionsRecent].find((i) => i.id === iid).name };
  const recent = institutionsRecent.find((i) => i.id === iid)?.count ?? 0;
  const topAuthors = await groupBy(`${CORPUS},authorships.institutions.id:${iid}`, 'authorships.author.id', AUTHORS_PER_INSTITUTION);
  const topics = await groupBy(`${CORPUS},authorships.institutions.id:${iid}`, 'primary_topic.id', 5);
  institutionDetails[iid] = {
    id: iid, name: inst.display_name, country: inst.country_code, type: inst.type,
    homepage: inst.homepage_url, ror: inst.ror, openalex: `https://openalex.org/${iid}`,
    capsicumWorks: institutions.find((i) => i.id === iid)?.count ?? null, capsicumWorksSince2016: recent,
    topics: topics.map((t) => t.name), topAuthors,
  };
  console.error(`institution ${inst.display_name} (${inst.country_code})`);
  await sleep(1100); // requêtes booléennes larges : 1 par seconde sans clé
}

// --- Détail des auteurs -----------------------------------------------------------------------
const PSEUDO = /GBIF|Royal Botanic Garden|CAB International|CABI|EPPO|GLIS of|Unknown/i; // jeux de données et organisations comptés comme auteurs
const authorIds = [...new Set([...authors, ...authorsRecent, ...Object.values(institutionDetails).flatMap((i) => i.topAuthors)]
  .filter((a) => !PSEUDO.test(a.name)).map((a) => a.id))];
const authorDetails = {};
let budgetStop = null;
for (const aid of authorIds) {
  try { await authorDetail(aid); } catch (e) {
    if (!/budget/.test(e.message)) throw e;
    budgetStop = `${e.message} — ${Object.keys(authorDetails).length}/${authorIds.length} auteurs détaillés ; relancer demain, le cache garde le reste`;
    console.error(budgetStop); break;
  }
}
async function authorDetail(aid) {
  const a = (await get(`/authors/${aid}`, {})) || { display_name: [...authors, ...authorsRecent].find((x) => x.id === aid)?.name ?? aid };
  const best = (await get('/works', { filter: `${CORPUS},authorships.author.id:${aid}`, sort: 'cited_by_count:desc', per_page: 1, select: 'id,title,publication_year,doi,cited_by_count,primary_location' })).results[0];
  const capsicumCount = authors.find((x) => x.id === aid)?.count ?? (await get('/works', { filter: `${CORPUS},authorships.author.id:${aid}`, per_page: 1 })).meta.count;
  const recent = authorsRecent.find((x) => x.id === aid)?.count ?? null;
  authorDetails[aid] = {
    id: aid, name: a.display_name, orcid: a.orcid, openalex: `https://openalex.org/${aid}`,
    worksCount: a.works_count, citedByCount: a.cited_by_count,
    lastKnownInstitutions: (a.last_known_institutions || []).map((i) => ({ id: id(i.id), name: i.display_name, country: i.country_code })),
    capsicumWorks: capsicumCount, capsicumWorksSince2016: recent,
    topics: (a.topics || []).slice(0, 4).map((t) => t.display_name),
    mostCitedCapsicumWork: best ? { title: best.title, year: best.publication_year, doi: best.doi, citedBy: best.cited_by_count, source: best.primary_location?.source?.display_name ?? null } : null,
  };
  console.error(`auteur ${a.display_name}`);
  await sleep(1100); // requêtes booléennes larges : 1 par seconde sans clé
}

await fs.writeFile(OUT, JSON.stringify({
  generatedAt: new Date().toISOString().slice(0, 10), corpusFilter: CORPUS, totalWorks: total, totalWorksSince2016: totalRecent,
  incomplete: budgetStop,
  institutions, institutionsRecent, countries, countriesRecent, sources, authors, authorsRecent, institutionDetails, authorDetails,
}, null, 1) + '\n');
console.error(`écrit ${OUT}`);
