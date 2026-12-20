// pnpm --filter web build[:production]. Le cache est le dist déjà nécessaire
// dans chaque copie, jamais une archive supplémentaire ni un lien physique.
import { cpSync, existsSync, readFileSync, readdirSync, renameSync, rmdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { git } from './dev-lock.mjs';
import {
  assertUntracked, discard, dist, fingerprint, plainDirectory, readStamp,
  scratch, sha, state, web, writeStamp,
} from './dev-files.mjs';

export const stampPath = root => join(state(root), 'build.json');

export async function inputKey(root, stage, env = process.env) {
  const sources = [
    'packages', 'apps/web/src', 'apps/web/public', 'apps/web/scripts',
    'package.json', 'pnpm-workspace.yaml', 'pnpm-lock.yaml', '.npmrc', 'tsconfig.base.json',
    'node_modules/.pnpm/lock.yaml', 'scripts/lib/dev-build.mjs', 'scripts/lib/dev-files.mjs', 'scripts/dev-web.mjs',
  ];
  for (const name of readdirSync(web(root))) {
    if (name.startsWith('.env') || /\.(json|[mc]?js|ts)$/.test(name)) sources.push('apps/web/' + name);
  }
  const vars = Object.keys(env).filter(k =>
    /^(SITE$|NODE_ENV$|NODE_OPTIONS$|TZ$|LANG$|LC_|PUBLIC_|VITE_|ASTRO_|SOURCE_DATE_EPOCH$|BROWSERSLIST|CI$)/i.test(k)
  ).sort().map(k => [k, env[k]]);
  return sha(JSON.stringify([
    stage, vars, process.version, process.platform, process.arch,
    Intl.DateTimeFormat().resolvedOptions(), new Date().getUTCFullYear(),
    (await fingerprint(root, sources.sort(), true)).digest,
  ]));
}

function peers(root) {
  return git(root, 'worktree', 'list', '--porcelain', '-z').split('\0')
    .filter(field => field.startsWith('worktree '))
    .map(field => resolve(field.slice(9)))
    .filter(path => path !== resolve(root));
}

async function verified(dir, stamp) {
  return stamp?.digest && plainDirectory(dir) && (await fingerprint(dir)).digest === stamp.digest;
}

function checkOutput(dir, stage) {
  for (const name of ['fr/index.html', 'en/index.html', 'app/index.html', 'sw.js', 'pagefind/pagefind-entry.json']) {
    if (!existsSync(join(dir, name))) throw new Error('Sortie incomplète : ' + name);
  }
  const production = stage === 'production';
  const robots = readFileSync(join(dir, 'robots.txt'), 'utf8');
  if (existsSync(join(dir, 'sitemap-index.xml')) !== production ||
      (production ? !robots.includes('Sitemap: ') : !/^Disallow: \/$/m.test(robots))) {
    throw new Error('robots.txt ou sitemap incompatible avec ' + stage);
  }
}

async function publish(root, next, previous, stamp) {
  const target = dist(root);
  let old;
  if (plainDirectory(target)) {
    assertUntracked(root, target);
    old = scratch(root, 'preserved');
    rmdirSync(old);
    renameSync(target, old);
  }
  try {
    renameSync(next, target);
  } catch (error) {
    if (old) renameSync(old, target);
    throw error;
  }
  writeStamp(stampPath(root), stamp);
  if (old) {
    if (await verified(old, previous)) discard(root, old);
    else console.warn('Ancien dist sans preuve ou modifié, conservé dans', old);
  }
}

export async function build(root, stage, compile, { force = false, worktrees = peers } = {}) {
  const start = Date.now();
  const key = await inputKey(root, stage);
  const local = plainDirectory(state(root)) && readStamp(stampPath(root));
  if (!force && local?.key === key && await verified(dist(root), local)) {
    if (key !== await inputKey(root, stage)) throw new Error('Entrées modifiées pendant la vérification');
    console.log('Build vérifié réutilisé', stage, Date.now() - start, 'ms');
    return 'local';
  }
  const next = scratch(root, 'build');
  try {
    let source;
    if (!force) {
      for (const peer of worktrees(root)) {
        if (!plainDirectory(state(peer))) continue;
        const stamp = readStamp(stampPath(peer));
        if (stamp?.key === key && await verified(dist(peer), stamp)) {
          source = { peer, stamp };
          break;
        }
      }
    }
    if (source) {
      console.log('Build identique dans', source.peer);
      cpSync(dist(source.peer), next, { recursive: true, errorOnExist: true, force: false });
    } else {
      await compile(next, stage);
    }
    checkOutput(next, stage);
    const { digest } = await fingerprint(next);
    if (source && source.stamp.digest !== digest) throw new Error('Copie du build modifiée en cours de lecture');
    if (key !== await inputKey(root, stage)) throw new Error('Entrées modifiées pendant le build, résultat écarté');
    await publish(root, next, local, { key, stage, digest });
    console.log(source ? 'Build partagé' : 'Build Astro', stage, Date.now() - start, 'ms');
    return source ? 'shared' : 'compiled';
  } finally {
    if (existsSync(next)) discard(root, next);
  }
}
