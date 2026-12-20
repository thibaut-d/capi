import { defineConfig, devices } from '@playwright/test';
import { join } from 'node:path';

const port = Number(process.env.CAPI_TEST_PORT || 4321);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Port de test invalide');
const baseURL = `http://127.0.0.1:${port}`;
const reports = process.env.CAPI_REPORT_DIR;

// Tests de bout en bout sur le site construit (`astro preview` sert `dist/`, service worker compris).
// 127.0.0.1 plutôt que localhost : sous Windows, localhost peut résoudre en IPv6 alors que preview écoute en IPv4.
export default defineConfig({
  testDir: 'e2e',
  retries: process.env.CI ? 1 : 0,
  // Le serveur de préversion et le pré-cache du service worker limitent le débit.
  workers: 2,
  ...(reports ? { outputDir: join(reports, 'test-results') } : {}),
  // Les attentes d'`expect` portent presque toutes sur un état qui arrive après coup : îlot React qui
  // s'hydrate (client:only), liste des variétés chargée par fetch, noms résolus ensuite. Mesuré le
  // 2026-12-06 : sur une machine au repos ces états arrivent en 1 à 3 s ; quand le poste est occupé
  // (un build, une autre session), le même chemin prend 3 à 6 fois plus (installation du service
  // worker : 2,4 s au repos, 14 s à seize processus actifs). Les 5 s par défaut faisaient échouer
  // catalogue (filtres goût), seeds et navigation (« Mon jardin ») une fois sur quelques passes, puis
  // passer seuls. 15 s ne retarde que l'échec d'un vrai défaut ; le test entier reste borné à 30 s.
  expect: { timeout: 15_000 },
  reporter: [['list'], ['html', { open: 'never', ...(reports ? { outputFolder: join(reports, 'playwright-report') } : {}) }]],
  // Les captures de référence sont propres à la plateforme (suffixe -win32 / -linux) : pas de
  // référence Linux encore — la comparaison visuelle tourne en local.
  ignoreSnapshots: !!process.env.CI,
  // `--ignore-lock` : Astro 7 met `preview` en arrière-plan quand il détecte un agent (Claude Code…)
  // et Playwright croit alors le serveur mort ; ce drapeau force le premier plan, sans fichier de verrou.
  // Sous Windows, le démarrage après un build complet peut prendre plus d’une minute.
  webServer: { timeout: 180_000, command: `pnpm preview --host 127.0.0.1 --port ${port} --ignore-lock`, url: `${baseURL}/fr/`, reuseExistingServer: false },
  // Navigateur en français : l'app suit la langue du navigateur (i18n.ts) et les scénarios lisent les libellés fr.
  use: { baseURL, locale: 'fr-FR' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 390, height: 844 } } }],
});
