// Ouvre une page dans le Chrome installé (headless par défaut) piloté par CDP, laisse le JS du site
// s'exécuter, et récupère soit le premier PDF servi (domaine Fetch), soit le DOM rendu.
// Passe là où curl et WebFetch sont bloqués : journals.ashs.org (PDF gratuits derrière une app JS),
// extension.okstate.edu, worldveg.tind.io. Ne passe PAS les défis Cloudflare complets (thehotpepper.com,
// wildflower.org) ni les contenus derrière connexion (garden.org).
//
// Usage :
//   node scripts/fetch-with-chrome.mjs <url> <fichier.pdf> [url-de-page-préalable]   → premier PDF reçu
//   DUMP=15000 node scripts/fetch-with-chrome.mjs <url> <fichier.html>                → DOM après 15 s
//   MATCH_URL=1  → enregistre la réponse dont l'URL est exactement <url> (HTML, JSON…)
//   LOG=1        → liste les réponses réseau ; HEADED=1 → fenêtre réelle hors écran
// Profil Chrome jetable propre à chaque lancement (mkdtemp, hors git, supprimé à la fin)
// et port de débogage libre choisi par le système : plusieurs agents peuvent lancer le script en même
// temps sans se fermer leurs Chrome les uns les autres (incident du lot 17, 2026-11-20, port 9334 fixe).
import { spawn } from 'node:child_process';
import { promises as fs } from 'node:fs';
import { createServer } from 'node:net';
import { acquire, root } from './lib/dev-lock.mjs';
import { discard, keepReport, scratch } from './lib/dev-files.mjs';

const [url, outFile, warmup] = process.argv.slice(2);
const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
await acquire();
const port = await new Promise((resolve, reject) => {
  const server = createServer();
  server.once('error', reject);
  server.listen(0, '127.0.0.1', () => { const { port: free } = server.address(); server.close(() => resolve(free)); });
});
const profile = scratch(root, 'chrome');
const proc = spawn(chrome, [...(process.env.HEADED ? ['--window-position=-32000,-32000', '--window-size=1200,900', '--disable-blink-features=AutomationControlled'] : ['--headless=new', '--disable-gpu', '--no-sandbox']), `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  '--user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const closed = new Promise(resolve => proc.once('close', resolve));
const stop = () => proc.kill();
process.once('SIGINT', stop);
process.once('SIGTERM', stop);
let ws;
try {
  await Promise.race([
    capture(),
    new Promise((_, reject) => {
      proc.once('error', reject);
      proc.once('exit', () => reject(new Error('Chrome interrompu')));
    }),
  ]);
} finally {
  ws?.close();
  stop();
  await closed;
  try { discard(root, profile); } catch { await keepReport(root, profile); }
  process.off('SIGINT', stop);
  process.off('SIGTERM', stop);
}

async function capture() {
  let targets;
  for (let i = 0; i < 30; i++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(300); } }
  const page = targets?.find((t) => t.type === 'page');
  if (!page) throw new Error('Démarrage de Chrome impossible');
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  let id = 0; const pending = new Map(); let saved = false;
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  ws.onmessage = async (m) => {
    const d = JSON.parse(m.data);
    if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); return; }
    if (d.method === 'Fetch.requestPaused') {
      const p = d.params;
      if (process.env.LOG) console.log(p.responseStatusCode, (p.responseHeaders||[]).find((h)=>h.name.toLowerCase()==='content-type')?.value, p.request.url.slice(0,110));
      const ct = (p.responseHeaders || []).find((h) => h.name.toLowerCase() === 'content-type')?.value || '';
      if (!saved && p.responseStatusCode === 200 && (ct.includes('pdf') || (process.env.MATCH_URL && p.request.url === url))) {
        const body = await send('Fetch.getResponseBody', { requestId: p.requestId });
        const buf = Buffer.from(body.result.body, body.result.base64Encoded ? 'base64' : 'utf8');
        await fs.writeFile(outFile, buf); saved = true;
        console.log('saved', outFile, buf.length, 'bytes', ct);
      }
      send('Fetch.continueRequest', { requestId: p.requestId });
    }
  };
  await send('Page.enable');
  if (warmup) { await send('Page.navigate', { url: warmup }); await sleep(8000); }
  await send('Fetch.enable', { patterns: [{ urlPattern: '*', requestStage: 'Response' }] });
  await send('Page.navigate', { url });
  if (process.env.DUMP) { await sleep(Number(process.env.DUMP)); const r = await send('Runtime.evaluate', { expression: 'document.documentElement.outerHTML', returnByValue: true }); await fs.writeFile(outFile, r.result.result.value); saved = true; console.log('dumped', outFile); }
  for (let i = 0; i < 40 && !saved; i++) await sleep(1000);
  if (!saved) console.log('not captured');
}
