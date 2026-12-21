import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';

// Signalé le 2026-11-29 : l'application installée ne prenait pas les nouvelles versions. Elle est
// reprise depuis l'arrière-plan sans navigation, et le navigateur ne revérifie sw.js qu'à une
// navigation. Ici : l'application est ouverte, une nouvelle version est déployée, l'application revient
// au premier plan — elle doit installer la nouvelle version et préserver une saisie éventuelle.
//
// Le « déploiement » modifie le vrai dist/sw.js servi par le serveur de test : le navigateur va
// chercher le script du service worker lui-même, hors de portée de page.route / context.route.
const SW = fileURLToPath(new URL('../dist/sw.js', import.meta.url));

test('le jardin reste hors index', async ({ request }) => {
  for (const route of ['/app/', '/app/chez-moi/', '/app/setups/nouveau/']) {
    const response = await request.get(route);
    expect(response.ok()).toBe(true);
    expect(await response.text()).toContain('name="robots" content="noindex"');
  }
  const robots = await request.get('/robots.txt');
  expect(await robots.text()).toMatch(/^Disallow: \/(?:app\/)?$/m);
});

test('une nouvelle version préserve le nom en cours de saisie à 320 px', async ({ page }) => {
  test.slow();
  await page.setViewportSize({ width: 320, height: 640 });
  const original = readFileSync(SW, 'utf8');
  try {
    await page.goto('/app/setups/nouveau', { waitUntil: 'networkidle' });
    await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true);
    const name = page.getByLabel('Nom', { exact: true });
    await name.fill('Ma terrasse');
    await name.blur();
    writeFileSync(SW, original + '\n// mise à jour pendant la saisie');
    await page.evaluate(() => window.dispatchEvent(new Event('online')));
    const dialog = page.getByRole('dialog', { name: 'Mise à jour prête' });
    await expect(dialog).toBeVisible({ timeout: 45_000 });
    expect(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
    await dialog.getByRole('button', { name: 'Continuer ma saisie' }).click();
    await expect(dialog).not.toBeVisible();
    await expect(name).toHaveValue('Ma terrasse');
  } finally {
    writeFileSync(SW, original);
  }
});

test('l’application ouverte prend la nouvelle version quand elle revient au premier plan', async ({ page }) => {
  // Deux installations du service worker (la première, puis la nouvelle version) de ~400 fichiers de
  // pré-cache chacune : 2,4 s au repos, 14 s sous charge (mesuré le 2026-12-06). Plafond élargi,
  // attentes toujours sur l'état observable.
  test.slow();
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
      // La nouvelle version doit s'installer (14 s sous charge) avant de recharger la page.
      { timeout: 45_000 },
    ).toBe(false);
  } finally {
    writeFileSync(SW, original);
  }
});
