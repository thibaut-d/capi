import { expect, test } from '@playwright/test';

test('la même fiche garde les voisines du parcours choisi, même au rechargement', async ({ page }) => {
  await page.goto('/fr/guide/en-aquaponie/');
  await page.locator('[data-step-id="ph-en-hydroponie"] a').click();
  await page.reload();
  await expect(page.locator('[data-back]')).toHaveAttribute('href', '/fr/guide/en-aquaponie/');
  await expect(page.locator('.path-progress__label')).toHaveText('Étape 4 sur 6');
  await expect(page.locator('.path-end__next')).toHaveAttribute('href', '/fr/guide/page/en-aquaponie/oxygenation-de-la-solution/');
  await page.locator('[data-path-end]').scrollIntoViewIfNeeded();
  await expect.poll(() => page.evaluate(() => localStorage.getItem('capi.pathProgress'))).toContain('ph-en-hydroponie');
  await page.goto('/fr/guide/en-hydroponie/');
  const step = page.locator('[data-step-id="ph-en-hydroponie"]');
  await expect(step).not.toHaveClass(/is-read/);
  await step.locator('a').click();
  await expect(page.locator('.path-end__next')).toHaveAttribute('href', '/fr/guide/page/en-hydroponie/ec-en-hydroponie/');
  await expect(page.locator('.page-nav a')).toHaveAttribute('href', '/fr/guide/page/en-hydroponie/preparer-une-solution-nutritive/');
  await page.goto('/fr/guide/page/ph-en-hydroponie/');
  await expect(page.locator('[data-path-end]')).toHaveCount(0);
});

test('la reprise et la lecture intégrale restent distinctes', async ({ page }) => {
  await page.goto('/fr/guide/en-aquaponie/');
  await page.locator('[data-path-cta]').click();
  await page.locator('[data-path-end]').scrollIntoViewIfNeeded();
  await expect.poll(() => page.evaluate(() => localStorage.getItem('capi.pathProgress'))).toContain('aquaponie-cultiver-avec-des-poissons');
  await page.locator('[data-back]').click();
  await expect(page.locator('[data-path-cta]')).toHaveAttribute('href', '/fr/guide/page/en-aquaponie/choisir-ses-poissons-pour-une-aquaponie/');
  await page.locator('[data-step-id="panne-de-pompe"] a').click();
  await expect(page.locator('[data-screen]')).toHaveCount(8);
  await page.getByRole('link', { name: 'Lire l’article complet' }).click();
  await expect(page.locator('[data-screen]')).toHaveCount(9);
});

test('les articles restent accessibles par les deux chapitres de diagnostic', async ({ page }) => {
  await page.goto('/fr/guide/explorer/');
  for (const id of ['probleme', 'betes']) {
    await expect(page.locator(`a[href="/fr/guide/chapitre/${id}/"]`)).toHaveCount(1);
  }
});

test.describe('sans JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('le parcours reste lisible sur petit écran', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto('/en/guide/parcours/');
    await expect(page.getByText('Pages outside a path')).toHaveCount(0);
    await page.getByRole('link', { name: 'In living soil', exact: true }).click();
    await page.locator('[data-path-cta]').click();
    await expect(page.locator('[data-back]')).toHaveAttribute('href', '/en/guide/sol-vivant/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
