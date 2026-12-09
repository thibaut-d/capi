import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const route = '/guide/page/ma-region-mois-par-mois-le-calendrier-climatique/';

test('le calendrier donne les normales de la ville, avec station et provenance', async ({ page }) => {
  await page.goto('/fr' + route);
  const search = page.getByRole('searchbox', { name: 'Cherche une ville de référence' });
  await search.fill('Lyon');
  await page.getByRole('button', { name: 'Lyon · FR', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Lyon · FR' })).toBeVisible();
  await expect(page.getByRole('table').getByRole('row')).toHaveCount(13);
  await expect(page.getByRole('rowheader', { name: 'janvier' })).toBeVisible();
  await page.getByText('Station et repères détaillés').click();
  await expect(page.getByText(/Source : Météo-France/)).toBeVisible();
  expect((await new AxeBuilder({page}).withTags(['wcag2a', 'wcag2aa']).analyze()).violations).toEqual([]);
});

test('le calendrier garde l’ordre des mois au sud et accepte des dates sans station', async ({ page }) => {
  await page.goto('/en' + route);
  await page.getByRole('searchbox', { name: 'Search for a reference city' }).fill('Sydney');
  await page.getByRole('button', { name: 'Sydney · AU', exact: true }).click();
  await expect(page.getByRole('rowheader').first()).toHaveText('January');
  await expect(page.getByRole('rowheader').last()).toHaveText('December');
  await page.getByText('Use my own frost dates').click();
  await page.getByLabel('Usual last frost').fill('2026-10-01');
  await page.getByLabel('Usual first frost').fill('2027-04-01');
  await expect(page.getByRole('status')).toHaveText('Between the two dates: 182 days.');
});
