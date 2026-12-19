import { defineConfig, devices } from '@playwright/test';

// Tests de bout en bout sur le site construit (`astro preview` sert `dist/`, service worker compris).
// 127.0.0.1 plutôt que localhost : sous Windows, localhost peut résoudre en IPv6 alors que preview écoute en IPv4.
export default defineConfig({
  testDir: 'e2e',
  retries: process.env.CI ? 1 : 0,
  // Quatre processus : le serveur de préversion (un seul processus Node) est le goulot, huit navigateurs
  // ne vont pas plus vite (2,3 min dans les deux cas) mais font dépasser les délais du service worker
  // (installation du pré-cache) et des captures pleine page d'un test à l'autre. En CI, le réglage par
  // défaut de Playwright (la moitié des cœurs du runner) : forcer quatre processus sur le runner GitHub
  // faisait échouer captures.spec et chez-moi.spec par délai dépassé depuis le 2026-12-03 (3c7c9ffd).
  ...(process.env.CI ? {} : { workers: 4 }),
  // Les attentes d'`expect` portent presque toutes sur un état qui arrive après coup : îlot React qui
  // s'hydrate (client:only), liste des variétés chargée par fetch, noms résolus ensuite. Mesuré le
  // 2026-12-06 : sur une machine au repos ces états arrivent en 1 à 3 s ; quand le poste est occupé
  // (un build, une autre session), le même chemin prend 3 à 6 fois plus (installation du service
  // worker : 2,4 s au repos, 14 s à seize processus actifs). Les 5 s par défaut faisaient échouer
  // catalogue (filtres goût), seeds et navigation (« Mon jardin ») une fois sur quelques passes, puis
  // passer seuls. 15 s ne retarde que l'échec d'un vrai défaut ; le test entier reste borné à 30 s.
  expect: { timeout: 15_000 },
  reporter: [['list'], ['html', { open: 'never' }]],
  // Les captures de référence sont propres à la plateforme (suffixe -win32 / -linux) : pas de
  // référence Linux encore — la comparaison visuelle tourne en local.
  ignoreSnapshots: !!process.env.CI,
  // `--ignore-lock` : Astro 7 met `preview` en arrière-plan quand il détecte un agent (Claude Code…)
  // et Playwright croit alors le serveur mort ; ce drapeau force le premier plan, sans fichier de verrou.
  // Sous Windows, le démarrage après un build complet peut prendre plus d’une minute.
  webServer: { timeout: 180_000, command: 'pnpm preview --host 127.0.0.1 --port 4321 --ignore-lock', url: 'http://127.0.0.1:4321/fr/', reuseExistingServer: !process.env.CI },
  // Navigateur en français : l'app suit la langue du navigateur (i18n.ts) et les scénarios lisent les libellés fr.
  use: { baseURL: 'http://127.0.0.1:4321', locale: 'fr-FR' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 390, height: 844 } } }],
});
