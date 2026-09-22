import { expect, test } from '@playwright/test';

// Le guide grossit page par page : aucun comptage en dur ici non plus (audit du 2026-09-22, § 2.6).
// Ce qui doit rester vrai quel que soit le volume : le parcours liste ses pages dans l'ordre, une
// page sans corps publié est grisée, et l'entrée du guide mène aux parcours.
test('le parcours Commencer liste ses pages, grisées si elles ne sont pas publiées', async ({ page }) => {
  await page.goto('/fr/guide/commencer/');
  const items = page.locator('.step-list__item');
  expect(await items.count()).toBeGreaterThanOrEqual(1);
  // Toute page grisée porte le badge « Bientôt » : on ne promet jamais un lien qui n'ouvre rien.
  const disabled = page.locator('.step-list__item[aria-disabled="true"]');
  for (const item of await disabled.all()) await expect(item.getByText('Bientôt')).toBeVisible();
});

test('l’entrée du guide mène au parcours', async ({ page }) => {
  await page.goto('/fr/guide/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Guide');
  const link = page.getByRole('link', { name: 'Commencer' });
  await expect(link).toBeVisible();
  await link.click();
  await expect(page).toHaveURL(/\/fr\/guide\/commencer\/?$/);
});

// Le glossaire a ses ancres : un terme cité ailleurs doit pouvoir y renvoyer (décision du 2026-09-22).
test('le glossaire liste ses termes, chacun sous son ancre', async ({ page }) => {
  await page.goto('/fr/glossaire/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Glossaire');
  const terms = page.locator('section.section[id]');
  expect(await terms.count()).toBeGreaterThanOrEqual(1);
  const first = terms.first();
  await expect(first).toHaveAttribute('id', /.+/);
  await expect(first.getByRole('heading', { level: 2 })).toBeVisible();
});
