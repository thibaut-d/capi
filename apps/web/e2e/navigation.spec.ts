import { expect, test } from '@playwright/test';

// Le menu du téléphone reste à portée de pouce : il ne part pas avec la page et ne couvre jamais sa fin.
test('au téléphone, les onglets restent visibles en bas de l’écran pendant la lecture', async ({ page }) => {
  await page.goto('/fr/varietes/carolina-reaper/');
  const nav = page.getByRole('navigation', { name: 'Navigation principale' });
  await page.evaluate(() => window.scrollTo(0, 3000));
  await expect(nav.getByRole('link', { name: 'Mon jardin' })).toBeInViewport();
  const box = (await nav.boundingBox())!;
  expect(box.y + box.height).toBeCloseTo(844, 0);

  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const footer = (await page.locator('.site-footer').boundingBox())!;
  expect(footer.y + footer.height).toBeLessThanOrEqual((await nav.boundingBox())!.y);
});

test('l’onglet actif suit la rubrique, y compris dans ses sous-pages', async ({ page }) => {
  const nav = page.getByRole('navigation', { name: 'Navigation principale' });
  for (const [url, tab, value] of [
    ['/fr/varietes/', 'Catalogue', 'page'],
    ['/fr/varietes/carolina-reaper/', 'Catalogue', 'true'],
    ['/fr/guide/commencer/', 'Guide', 'true'],
    ['/fr/recherche/', 'Recherche', 'page'],
  ] as const) {
    await page.goto(url);
    await expect(nav.getByRole('link', { name: tab })).toHaveAttribute('aria-current', value);
    await expect(nav.locator('[aria-current]')).toHaveCount(1);
  }
});

test('à partir de 700 px, le menu revient en haut de page, sans pictogrammes', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 844 });
  await page.goto('/fr/guide/');
  const nav = page.getByRole('navigation', { name: 'Navigation principale' });
  expect((await nav.boundingBox())!.y).toBeLessThan(100);
  await expect(nav.locator('.site-nav__icon').first()).toBeHidden();
});

test('le pied de page mène au glossaire et à la même page dans l’autre langue', async ({ page }) => {
  await page.goto('/fr/varietes/carolina-reaper/');
  const footer = page.getByRole('contentinfo');
  await footer.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/en\/varietes\/carolina-reaper\/?$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await footer.getByRole('link', { name: 'Glossary' }).click();
  await expect(page).toHaveURL(/\/en\/glossaire\/?$/);

  await page.goto('/app/');
  await expect(footer.getByRole('link', { name: 'Glossaire' })).toBeVisible();
  await expect(footer.getByRole('link', { name: 'English' })).toHaveCount(0);
});

test('à l’accueil du téléphone, la marque ne double pas le grand titre', async ({ page }) => {
  await page.goto('/fr/');
  await expect(page.locator('.site-brand')).toBeHidden();
  await page.goto('/fr/guide/');
  await page.locator('.site-brand').click();
  await expect(page).toHaveURL(/\/fr\/?$/);
});

test('le sommaire de la fiche s’ouvre au-dessus des onglets et se referme après un choix', async ({ page }) => {
  await page.goto('/fr/varietes/carolina-reaper/');
  const sheet = page.locator('.toc-sheet');
  await sheet.locator('summary').click();
  const list = sheet.getByRole('navigation', { name: 'Sommaire' });
  await expect(list).toBeVisible();
  await expect(list).toBeInViewport({ ratio: 1 });
  await list.getByRole('link', { name: 'Identité' }).click();
  await expect(page).toHaveURL(/#identite$/);
  await expect(list).toBeHidden();
  await expect(page.locator('#identite')).toBeInViewport();

  await sheet.locator('summary').click();
  await page.locator('h1').click();
  await expect(list).toBeHidden();

  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(sheet).toBeHidden();
});

test('la barre de comparaison ne passe ni sous les onglets ni sous le sommaire', async ({ page }) => {
  await page.goto('/fr/varietes/');
  for (const id of ['aji-charapita', 'quickfire']) await page.locator(`[data-id="${id}"]`).getByRole('button', { name: 'Comparer' }).click();
  await page.goto('/fr/varietes/carolina-reaper/');
  const bar = (await page.locator('.compare-bar').boundingBox())!;
  const nav = (await page.locator('.site-nav').boundingBox())!;
  const toc = (await page.locator('.toc-sheet').boundingBox())!;
  expect(bar.y + bar.height).toBeLessThanOrEqual(nav.y);
  expect(toc.y + toc.height).toBeLessThanOrEqual(bar.y);

  // En fin de page, rien de flottant ne recouvre le pied de page.
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const footer = (await page.locator('.site-footer').boundingBox())!;
  expect(footer.y + footer.height).toBeLessThanOrEqual((await page.locator('.toc-sheet').boundingBox())!.y);
});
