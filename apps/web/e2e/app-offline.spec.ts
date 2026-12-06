import { expect, test } from '@playwright/test';

test('créer un setup, puis le retrouver hors ligne', async ({ page, context }) => {
  // L'installation du service worker télécharge ~400 fichiers de pré-cache : 2,4 s au repos, 14 s
  // quand le poste est chargé (mesuré le 2026-12-06), davantage avec quatre installations en même
  // temps. On attend l'état observable (le contrôle de la page), seul le plafond du test s'élargit.
  test.slow();
  await page.goto('/app/setups/nouveau');
  await page.getByLabel('Nom').fill('Étagère du salon');
  await page.getByLabel('Volume (L)').fill('10');
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(page.getByText('Étagère du salon')).toBeVisible();
  // Le premier chargement enregistre le service worker ; on attend qu'il contrôle la page avant de couper le réseau.
  await page.waitForFunction(() => navigator.serviceWorker?.controller != null);
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByText('Étagère du salon')).toBeVisible();
});
