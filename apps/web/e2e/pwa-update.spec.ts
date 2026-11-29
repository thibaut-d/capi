import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';

// Signalé le 2026-11-29 : l'application installée ne prenait pas les nouvelles versions. Elle est
// reprise depuis l'arrière-plan sans navigation, et le navigateur ne revérifie sw.js qu'à une
// navigation. Ici : l'application est ouverte, une nouvelle version est déployée, l'application revient
// au premier plan — elle doit installer la nouvelle version et se recharger d'elle-même.
//
// Le « déploiement » modifie le vrai dist/sw.js servi par le serveur de test : le navigateur va
// chercher le script du service worker lui-même, hors de portée de page.route / context.route.
const SW = fileURLToPath(new URL('../dist/sw.js', import.meta.url));

test('l’application ouverte prend la nouvelle version quand elle revient au premier plan', async ({ page }) => {
  const original = readFileSync(SW, 'utf8');
  try {
    await page.goto('/app/', { waitUntil: 'networkidle' });
    await page.evaluate(async () => { await navigator.serviceWorker.ready; });
    await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true);

    // Repère posé dans la page : il disparaît si la page se recharge.
    await page.evaluate(() => { (window as unknown as { avant: boolean }).avant = true; });
    writeFileSync(SW, `${original}\n// nouvelle version`);
    // Retour au premier plan, sans aucune navigation.
    await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
    await expect.poll(
      () => page.evaluate(() => (window as unknown as { avant?: boolean }).avant === true).catch(() => true),
      { timeout: 20_000 },
    ).toBe(false);
  } finally {
    writeFileSync(SW, original);
  }
});
