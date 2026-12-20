// Entrées pnpm de build, e2e, lighthouse et dev:clean. Le verrou couvre aussi
// les lecteurs : pwa-update.spec.ts modifie temporairement le vrai dist/sw.js.
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { join, relative } from 'node:path';
import { parseArgs } from 'node:util';
import { acquire, root } from './lib/dev-lock.mjs';
import { clean, discard, keepReport, legacyHTML, readStamp, scratch, web } from './lib/dev-files.mjs';
import { build, stampPath } from './lib/dev-build.mjs';

const [task, ...args] = process.argv.slice(2);
const cwd = web(root);

function run(script, cli, env = {}, directory = cwd) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [join(cwd, 'node_modules', script), ...cli], {
      cwd: directory, stdio: 'inherit', env: { ...process.env, ...env }, windowsHide: true,
    });
    const interrupt = () => child.kill('SIGTERM');
    process.once('SIGINT', interrupt);
    process.once('SIGTERM', interrupt);
    child.once('error', reject);
    child.once('close', (code, signal) => {
      process.off('SIGINT', interrupt);
      process.off('SIGTERM', interrupt);
      if (code === 0) resolve();
      else reject(new Error(script + ' arrêté : ' + (signal ?? code)));
    });
  });
}

function freePort() {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      server.close(() => resolve(String(port)));
    });
  });
}

async function audit() {
  const dir = scratch(root, task);
  let ok = false;
  try {
    if (task === 'lighthouse') {
      await run('@lhci/cli/src/cli.js', ['autorun', '--config=' + join(cwd, 'lighthouserc.cjs'), ...args], {}, dir);
    } else {
      await run('@playwright/test/cli.js', ['test', ...args], {
        CAPI_TEST_PORT: await freePort(), CAPI_REPORT_DIR: dir,
      });
    }
    ok = true;
  } finally {
    if (ok && !process.env.CAPI_KEEP_REPORTS) discard(root, dir);
    else await keepReport(root, dir);
  }
}

async function main() {
  if (task === 'clean') {
    const { values } = parseArgs({ args, options: {
      apply: { type: 'boolean' }, 'dry-run': { type: 'boolean' }, 'include-build': { type: 'boolean' },
      'legacy-html': { type: 'boolean' },
    } });
    if (values.apply && values['dry-run']) throw new Error('Choisir --dry-run ou --apply');
    await clean(root, { apply: values.apply, includeBuild: values['include-build'] });
    if (values['legacy-html']) await legacyHTML(root, { apply: values.apply });
    return;
  }
  if (!['build', 'build:production', 'e2e', 'lighthouse'].includes(task)) throw new Error('Tâche inconnue');
  const requested = task === 'e2e' ? process.env.STAGE ?? readStamp(stampPath(root))?.stage : process.env.STAGE;
  const stage = task === 'lighthouse' || task === 'build:production' || requested === 'production' ? 'production' : 'preview';
  const building = task.startsWith('build');
  if (building && args.some(arg => !['--force', '--silent', '--verbose'].includes(arg))) {
    // Configurations ponctuelles et destinations personnalisées hors cache.
    await run('astro/bin/astro.mjs', ['build', ...args], { STAGE: stage });
    return;
  }
  await build(root, stage, (dir, mode) => run('astro/bin/astro.mjs',
    ['build', '--outDir', relative(cwd, dir).replaceAll('\\', '/'), ...(building ? args : [])],
    { STAGE: mode, RAYON_NUM_THREADS: '2', GOMAXPROCS: '2' }),
  { force: building && args.includes('--force') });
  if (!building) await audit();
}

const release = await acquire();
try {
  await main();
} finally {
  release();
}
