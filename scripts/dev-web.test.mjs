// Exécution autonome : node --test scripts/dev-web.test.mjs
import assert from 'node:assert/strict';
import {
  existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, symlinkSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { acquire, git } from './lib/dev-lock.mjs';
import { build, inputKey } from './lib/dev-build.mjs';
import { clean, dist, keepReport, legacyHTML, scratch, state, web } from './lib/dev-files.mjs';

function put(dir, name, data = 'abc') {
  const file = join(dir, name);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, data);
}

function fixture(t) {
  const root = mkdtempSync(join(realpathSync(tmpdir()), 'capi-dev-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  git(root, 'init', '-q');
  for (const name of [
    'packages/content/fiche.json', 'packages/tokens/dist/tokens.css', 'apps/web/src/page.astro',
    'apps/web/public/photo.webp', 'apps/web/scripts/image.mjs', 'apps/web/astro.config.mjs',
    'package.json', 'pnpm-workspace.yaml', 'pnpm-lock.yaml', '.npmrc', 'tsconfig.base.json',
    'node_modules/.pnpm/lock.yaml', 'scripts/lib/dev-build.mjs', 'scripts/lib/dev-files.mjs', 'scripts/dev-web.mjs',
  ]) put(root, name);
  return root;
}

function compile(dir, stage) {
  for (const path of ['fr/index.html', 'en/index.html', 'app/index.html', 'sw.js', 'pagefind/pagefind-entry.json']) put(dir, path);
  if (stage === 'production') put(dir, 'sitemap-index.xml');
  put(dir, 'robots.txt', stage === 'production' ? 'Sitemap: test' : 'Disallow: /');
}

test('la clé dépend des octets, des options, des ajouts et des dépendances installées', async t => {
  const root = fixture(t);
  const key = () => inputKey(root, 'production', {});
  const first = await key();
  assert.notEqual(await inputKey(root, 'preview', {}), first);
  for (const env of [{ SITE: 'x' }, { PUBLIC_X: 'y' }, { VITE_X: 'z' }]) {
    assert.notEqual(await inputKey(root, 'production', env), first);
  }
  for (const name of ['packages/content/fiche.json', 'packages/tokens/dist/tokens.css', 'apps/web/src/page.astro',
    'apps/web/public/photo.webp', 'node_modules/.pnpm/lock.yaml', 'pnpm-lock.yaml', 'apps/web/astro.config.mjs']) {
    put(root, name, 'xyz');
    assert.notEqual(await key(), first, name);
    put(root, name);
  }
  put(root, 'tmp/backup/fiche.json');
  assert.equal(await key(), first);
  put(root, 'apps/web/.env.local');
  assert.notEqual(await key(), first);
});

test('réutilisation locale et entre copies, sans partager les écritures de sw.js', async t => {
  const a = fixture(t);
  const b = fixture(t);
  const never = () => assert.fail('compilation superflue');
  assert.equal(await build(a, 'production', compile), 'compiled');
  assert.equal(await build(a, 'production', never), 'local');
  assert.equal(await build(b, 'production', never, { worktrees: () => [a] }), 'shared');
  put(dist(b), 'sw.js', 'local');
  assert.equal(readFileSync(join(dist(a), 'sw.js'), 'utf8'), 'abc');
  assert.equal(await build(b, 'production', compile), 'compiled');
  const old = readdirSync(state(b)).find(name => name.startsWith('preserved-'));
  assert.equal(readFileSync(join(state(b), old, 'sw.js'), 'utf8'), 'local');
  assert.equal(await build(b, 'preview', compile), 'compiled');
  assert.equal(existsSync(join(dist(b), 'sitemap-index.xml')), false);
});

test('un échec, un build incomplet ou des entrées instables ne publient rien', async t => {
  const root = fixture(t);
  await build(root, 'production', compile);
  await assert.rejects(build(root, 'preview', () => { throw new Error('test'); }), /test/);
  await assert.rejects(build(root, 'preview', () => {}), /incomplète/);
  await assert.rejects(build(root, 'preview', (dir, stage) => {
    compile(dir, stage);
    put(root, 'apps/web/src/add.ts');
  }), /modifiées/);
  assert.ok(existsSync(join(dist(root), 'sitemap-index.xml')));
  assert.deepEqual(readdirSync(state(root)), ['build.json']);
});

test('nettoyage borné aux reçus intacts, sans lien, sauvegarde, dépôt ou fichier suivi', async t => {
  const root = fixture(t);
  const dirs = Array.from({ length: 5 }, () => {
    const dir = scratch(root, 'e2e');
    put(dir, 'output/log');
    return dir;
  });
  for (const dir of dirs) await keepReport(root, dir);
  const [good, edited, tracked, linked, nested] = dirs;
  put(edited, 'output/log', 'xyz');
  git(root, 'add', '--', tracked);
  put(root, 'tmp/chrome-profile-123/backup.txt');
  symlinkSync(join(root, 'tmp'), join(linked, 'link'), 'junction');
  put(nested, '.git/HEAD');
  const logs = [];
  const log = (...args) => logs.push(args.join(' '));
  assert.deepEqual(await clean(root, { log }), { count: 1, bytes: 3 });
  assert.ok(logs.some(line => line.includes('log') && line.includes('3 octets')));
  assert.ok(existsSync(good));
  assert.deepEqual(await clean(root, { apply: true, log }), { count: 1, bytes: 3 });
  assert.equal(existsSync(good), false);
  for (const dir of dirs.slice(1)) assert.ok(existsSync(dir));
  assert.ok(existsSync(join(root, 'tmp/chrome-profile-123/backup.txt')));
});

test('le build exige une option explicite et une sortie intacte', async t => {
  const root = fixture(t);
  await build(root, 'production', compile);
  const log = () => {};
  assert.equal((await clean(root, { apply: true, log })).count, 0);
  assert.equal((await clean(root, { includeBuild: true, log })).count, 7);
  put(dist(root), 'notes.txt');
  assert.equal((await clean(root, { apply: true, includeBuild: true, log })).count, 0);
  assert.ok(existsSync(join(dist(root), 'notes.txt')));
});

test('une deuxième session attend la libération du verrou', async t => {
  const root = fixture(t);
  const release = await acquire(root);
  let entered = false;
  const waiting = acquire(root).then(done => { entered = true; done(); });
  await new Promise(resolve => setTimeout(resolve, 100));
  release();
  assert.equal(entered, false);
  await waiting;
});

test('ancien HTML régénéré à l’octet près, JSON, dernier audit et annotations conservés', async t => {
  const root = fixture(t);
  const dir = join(web(root), '.lighthouseci');
  const names = ['01', '02', '03'].map(day => 'localhost-app_index_html-2026_12_' + day + '_00_00_00.report.');
  for (const prefix of names) {
    put(dir, prefix + 'json', '{"lighthouseVersion":"12","value":"html"}');
    put(dir, prefix + 'html', 'html');
  }
  put(dir, 'manifest.json', JSON.stringify([{ htmlPath: names[2] + 'html' }]));
  put(dir, names[1] + 'html', 'annotation');
  const run = apply => legacyHTML(root, { apply, log() {} }, data => data.value);
  assert.deepEqual(await run(false), { count: 1, bytes: 4 });
  assert.deepEqual(await run(true), { count: 1, bytes: 4 });
  for (const prefix of names) assert.ok(existsSync(join(dir, prefix + 'json')));
  assert.ok(existsSync(join(dir, names[1] + 'html')));
  assert.ok(existsSync(join(dir, names[2] + 'html')));
});
