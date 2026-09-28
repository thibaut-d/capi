#!/usr/bin/env node
// Ce que coûte le travail des modèles sur ce dépôt, session par session et sous-agent par
// sous-agent, pour comparer modèles et niveaux d'effort sur des tâches réelles (demande du
// propriétaire, 2026-09-28 : « Opus en effort bas vaut-il Sonnet en effort moyen ou élevé ? »).
//
// Lit les journaux de Claude Code (~/.claude/projects/<dossier du projet>/*.jsonl et leurs
// sous-agents <session>/subagents/*.jsonl) : pour chaque requête, le modèle, l'effort et les tokens
// (entrée, écriture et lecture de cache, sortie dont réflexion). Une requête apparaît une fois par
// bloc de contenu dans le journal : on la compte une seule fois (par requestId).
// Le coût est un **équivalent API** (scripts/model-prices.json), pas le décompte exact d'un
// abonnement ; il sert à comparer, pas à facturer. Les commits faits pendant la fenêtre d'un run
// (git log de ce dépôt) donnent un coût par commit, un proxy de « coût par tâche terminée ».
//
// Usage :
//   node scripts/usage-report.mjs                       toutes les sessions du projet
//   node scripts/usage-report.mjs --since 2026-09-27    à partir d'une date
//   node scripts/usage-report.mjs --session <id>        une session et ses sous-agents
//   node scripts/usage-report.mjs --by model            totaux par modèle et effort
//   node scripts/usage-report.mjs --json                sortie JSON (pour un tableur)
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : undefined; };
const flag = (name) => args.includes(`--${name}`);

const repo = process.cwd();
// Claude Code nomme le dossier du projet d'après son chemin : C:\code\capsicum → C--code-capsicum.
const projectDir = opt('dir') ?? path.join(os.homedir(), '.claude', 'projects', repo.replace(/[:\\/]/g, '-'));
if (!existsSync(projectDir)) { console.error(`Pas de journaux dans ${projectDir} (option --dir pour en donner un autre).`); process.exit(1); }
const prices = JSON.parse(readFileSync(new URL('./model-prices.json', import.meta.url), 'utf8'));

/** Lit un journal et rend ses requêtes, dédoublonnées par requestId. */
function readRun(file) {
  const byRequest = new Map();
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    if (!line.trim()) continue;
    let o;
    try { o = JSON.parse(line); } catch { continue; }
    const u = o.type === 'assistant' ? o.message?.usage : undefined;
    const model = o.message?.model;
    if (!u || !model || model === '<synthetic>') continue;
    const key = o.requestId ?? o.uuid;
    const prev = byRequest.get(key);
    if (!prev || (u.output_tokens ?? 0) >= (prev.u.output_tokens ?? 0)) byRequest.set(key, { u, model, effort: o.effort ?? '?', ts: o.timestamp });
  }
  return [...byRequest.values()];
}

function costOf(req) {
  const p = prices.models[req.model];
  if (!p) return null;
  const u = req.u;
  const w5 = u.cache_creation?.ephemeral_5m_input_tokens ?? 0;
  const w1 = u.cache_creation?.ephemeral_1h_input_tokens ?? (u.cache_creation_input_tokens ?? 0) - w5;
  const m = prices.cacheWriteMultiplier;
  return ((u.input_tokens ?? 0) * p.input + w5 * p.input * m['5m'] + w1 * p.input * m['1h']
    + (u.cache_read_input_tokens ?? 0) * p.cacheRead + (u.output_tokens ?? 0) * p.output) / 1e6;
}

function summarize(file, label, parent) {
  const reqs = readRun(file);
  if (reqs.length === 0) return null;
  const sum = (f) => reqs.reduce((a, r) => a + (f(r.u) ?? 0), 0);
  const models = new Set(reqs.map((r) => `${r.model} · ${r.effort}`));
  const times = reqs.map((r) => r.ts).filter(Boolean).sort();
  const unpriced = reqs.some((r) => costOf(r) === null);
  return {
    run: label, parent, models: [...models].join(', '),
    start: times[0], end: times.at(-1),
    minutes: times.length ? Math.round((Date.parse(times.at(-1)) - Date.parse(times[0])) / 60000) : 0,
    requests: reqs.length,
    input: sum((u) => u.input_tokens),
    cacheWrite: sum((u) => u.cache_creation_input_tokens),
    cacheRead: sum((u) => u.cache_read_input_tokens),
    output: sum((u) => u.output_tokens),
    thinking: sum((u) => u.output_tokens_details?.thinking_tokens),
    costUsd: unpriced ? null : Math.round(reqs.reduce((a, r) => a + costOf(r), 0) * 100) / 100,
    byModel: reqs.reduce((acc, r) => {
      const k = `${r.model} · ${r.effort}`;
      acc[k] ??= { requests: 0, output: 0, costUsd: 0 };
      acc[k].requests++; acc[k].output += r.u.output_tokens ?? 0; acc[k].costUsd += costOf(r) ?? 0;
      return acc;
    }, {}),
  };
}

/** Commits de ce dépôt faits entre deux instants (proxy du travail terminé pendant le run). */
function commitsBetween(start, end) {
  if (!start || !end) return 0;
  try {
    const out = execFileSync('git', ['log', '--since', start, '--until', end, '--format=%H'], { cwd: repo, encoding: 'utf8' });
    return out.split('\n').filter(Boolean).length;
  } catch { return 0; }
}

const since = opt('since');
const only = opt('session');
const runs = [];
for (const f of readdirSync(projectDir).filter((x) => x.endsWith('.jsonl'))) {
  const id = f.replace(/\.jsonl$/, '');
  if (only && id !== only) continue;
  const main = summarize(path.join(projectDir, f), `session ${id.slice(0, 8)}`);
  if (main && (!since || main.end >= since)) runs.push(main);
  const subDir = path.join(projectDir, id, 'subagents');
  if (!existsSync(subDir)) continue;
  for (const s of readdirSync(subDir).filter((x) => x.endsWith('.jsonl'))) {
    const metaFile = path.join(subDir, s.replace(/\.jsonl$/, '.meta.json'));
    const meta = existsSync(metaFile) ? JSON.parse(readFileSync(metaFile, 'utf8')) : {};
    const sub = summarize(path.join(subDir, s), `  ↳ ${meta.description ?? s}`, id.slice(0, 8));
    if (sub && (!since || sub.end >= since)) runs.push(sub);
  }
}
runs.sort((a, b) => (a.start ?? '').localeCompare(b.start ?? ''));
for (const r of runs) {
  r.commits = r.parent ? commitsBetween(r.start, r.end) : null;
  r.costPerCommit = r.commits && r.costUsd !== null ? Math.round((r.costUsd / r.commits) * 100) / 100 : null;
}

if (flag('json')) { console.log(JSON.stringify(runs, null, 2)); process.exit(0); }

const k = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)} M` : n >= 1e3 ? `${Math.round(n / 1e3)} k` : String(n));
const usd = (n) => (n === null || n === undefined ? '—' : `${n.toFixed(2)} $`);

if (opt('by') === 'model') {
  const tot = {};
  for (const r of runs) for (const [m, v] of Object.entries(r.byModel)) {
    tot[m] ??= { requests: 0, output: 0, costUsd: 0, runs: 0 };
    tot[m].requests += v.requests; tot[m].output += v.output; tot[m].costUsd += v.costUsd; tot[m].runs++;
  }
  console.log('Modèle · effort'.padEnd(34) + 'runs'.padStart(6) + 'requêtes'.padStart(10) + 'sortie'.padStart(9) + 'coût API'.padStart(11));
  for (const [m, v] of Object.entries(tot).sort((a, b) => b[1].costUsd - a[1].costUsd)) {
    console.log(m.padEnd(34) + String(v.runs).padStart(6) + String(v.requests).padStart(10) + k(v.output).padStart(9) + usd(v.costUsd).padStart(11));
  }
  process.exit(0);
}

console.log('Run'.padEnd(46) + 'modèle · effort'.padEnd(26) + 'min'.padStart(5) + 'req'.padStart(6) + 'sortie'.padStart(8) + 'réflex.'.padStart(8) + 'cache lu'.padStart(10) + 'coût API'.padStart(10) + 'commits'.padStart(9) + '$/commit'.padStart(10));
for (const r of runs) {
  console.log(r.run.slice(0, 45).padEnd(46) + r.models.slice(0, 25).padEnd(26) + String(r.minutes).padStart(5) + String(r.requests).padStart(6)
    + k(r.output).padStart(8) + k(r.thinking).padStart(8) + k(r.cacheRead).padStart(10) + usd(r.costUsd).padStart(10)
    + (r.commits === null ? '' : String(r.commits)).padStart(9) + usd(r.costPerCommit).padStart(10));
}
console.log('\nCoût = équivalent API (scripts/model-prices.json), pour comparer ; les commits d\'un sous-agent sont ceux du dépôt pendant sa fenêtre (d\'autres sessions peuvent y avoir contribué).');
