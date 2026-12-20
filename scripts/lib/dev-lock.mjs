// Une seule tâche lourde par dépôt, y compris depuis un autre worktree.
// Le noyau libère le port à la sortie, même après un arrêt brutal. Aucun fichier
// de verrou à voler sur la foi d'un âge ou d'un PID éventuellement recyclé.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { realpathSync } from 'node:fs';
import { createServer } from 'node:net';
import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('../../', import.meta.url));

export function git(directory, ...args) {
  return execFileSync('git', args, { cwd: directory, encoding: 'utf8', windowsHide: true });
}

export async function acquire(directory = root) {
  const common = realpathSync(git(directory, 'rev-parse', '--path-format=absolute', '--git-common-dir').trim());
  const id = process.platform === 'win32' ? common.toLowerCase() : common;
  const port = 20000 + createHash('sha256').update(id).digest().readUInt16BE() % 12000;
  const server = createServer(socket => socket.destroy());
  const start = Date.now();
  let waiting = false;
  for (;;) {
    try {
      await new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen({ host: '127.0.0.1', port, exclusive: true }, resolve);
      });
      server.removeAllListeners('error');
      // Les scripts d'import conservent le verrou jusqu'à leur sortie.
      server.unref();
      return () => server.close();
    } catch (error) {
      if (error.code !== 'EADDRINUSE' || Date.now() - start > 60 * 60 * 1000) throw error;
      server.removeAllListeners('listening');
      if (!waiting) console.log('Une tâche lourde est en cours. Attente du port local', port);
      waiting = true;
      await sleep(900 + Math.random() * 400);
    }
  }
}

export async function limitImages(sharp) {
  await acquire();
  sharp.concurrency(2);
  sharp.cache({ memory: 16, files: 0, items: 32 });
}
