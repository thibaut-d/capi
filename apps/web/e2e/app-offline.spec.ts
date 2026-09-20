import { expect, test } from '@playwright/test';

test('créer un setup, puis le retrouver hors ligne', async ({ page, context }) => {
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
