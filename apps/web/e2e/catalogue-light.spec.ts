import { expect, test } from '@playwright/test';

// Catalogue léger (spec du 2026-11-20) : la page porte le premier lot, le reste vient de /varietes/toutes/.
const full = '[data-catalogue-source] .vcard:not(.vcard--compact)';

test('la page du catalogue ne porte que le premier lot, puis « Voir plus » montre les cartes chargées ensuite', async ({ page, request }) => {
  const html = await (await request.get('/fr/varietes/')).text();
  expect(html.match(/class="vcard[ "]/g)?.length).toBe(24);

  await page.goto('/fr/varietes/');
  await page.getByRole('button', { name: /^Voir 24 de plus/ }).click();
  await expect(page.locator(`${full}:visible`)).toHaveCount(48);
  await expect(page).toHaveURL(/voir=48/);
});

test('la page « toutes les variétés » liste chaque fiche du catalogue, sans JavaScript nécessaire', async ({ page, request }) => {
  const index = await (await request.get('/varieties.index.json')).json() as { id: string; kind: string }[];
  const sold = index.filter((entry) => entry.kind === 'variety').length;
  const infoOnly = index.filter((entry) => entry.kind === 'infoOnly').length;
  const response = await request.get('/fr/varietes/toutes/');
  expect(response.ok()).toBe(true);
  const html = await response.text();
  // Cartes pleines (fiches vendues) puis cartes compactes (fiches « information seulement »).
  const compact = html.match(/class="vcard vcard--compact[ "]/g)?.length ?? 0;
  expect((html.match(/class="vcard[ "]/g)?.length ?? 0) - compact).toBe(sold);
  expect(compact).toBe(infoOnly);
  expect(html).toContain('name="robots" content="noindex"');

  await page.goto('/fr/varietes/toutes/');
  await expect(page.getByRole('heading', { level: 1, name: 'Toutes les variétés' })).toBeVisible();
});

test('un filtre posé tout de suite porte sur toutes les fiches, pas seulement le premier lot', async ({ page, request }) => {
  const index = await (await request.get('/varieties.index.json')).json() as { id: string; kind: string; heatMaxShu?: number }[];
  // Le tri par force met en tête des fiches qui ne sont pas dans le premier lot (tri par goût).
  await page.goto('/fr/varietes/?tri=force');
  const hottest = index.filter((entry) => entry.kind === 'variety' && entry.heatMaxShu !== undefined)
    .sort((a, b) => b.heatMaxShu! - a.heatMaxShu!)[0]!.id;
  await expect(page.locator(`[data-catalogue-source] [data-id="${hottest}"]`)).toBeVisible();
  await expect(page.locator(`${full}:visible`)).toHaveCount(24);
});
