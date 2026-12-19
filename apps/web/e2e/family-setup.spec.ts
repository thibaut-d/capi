import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 320, height: 680 } });

test('7 Pot garde ses sept cartes après le tri et les membres renvoient à la famille', async ({ page }) => {
  await page.goto('/fr/varietes/familles/7-pot/');
  await page.getByText('Comparer la hauteur et la force').click();
  await expect(page.getByText(/4 fiches sur 7/)).toBeVisible();
  await expect(page.getByText(/7 fiches sur 7/)).toBeVisible();
  await page.getByRole('combobox', { name: 'Trier' }).selectOption('heat');
  const cards = page.locator('[data-catalogue-source] [data-id]:visible');
  await expect(cards).toHaveCount(7);
  await expect(page.locator('[data-id="7-pot-elizabeth"]')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await page.goto('/fr/varietes/7-pot-douglah/');
  await page.locator('.family-link a').click();
  await expect(page).toHaveURL(/familles\/7-pot\//);
});

test('comparer ne modifie rien, choisir un balcon garde le nom et enlève la lampe', async ({ page }) => {
  await page.goto('/app/setups/nouveau');
  await page.getByLabel('Nom').fill('Au sud');
  await page.getByText('Comparer les installations').click();
  await expect(page.getByLabel('Lumière', { exact: true })).toHaveValue('led');
  await page.getByRole('button', { name: 'Choisir Balcon en pot' }).click();
  await expect(page.getByLabel('Nom')).toHaveValue('Au sud');
  await expect(page.getByLabel('Lumière', { exact: true })).toHaveValue('sun');
  await expect(page.getByLabel(/Hauteur disponible/)).toHaveCount(0);
  await expect(page.getByRole('checkbox', { name: 'Terreau', exact: true })).toBeChecked();
});
