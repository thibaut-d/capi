import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { captureDirectory as CAPTURES } from './capture-directory';

// Les pages de chapitre (`/<lang>/guide/chapitre/<id>/`) : la question d'entrée, des sections de cartes,
// le lien depuis Explorer. Le chapitre « Semer et lancer les plants » sert de témoin. La barre de
// navigation fixe est masquée pour les captures pleine page.
const HIDE_FIXED = '.site-nav, .toc-sheet, .compare-bar { visibility: hidden; }';

test('Explorer : tous les chapitres ont une page ou une cible, aucun « En préparation »', async ({ page }) => {
  await page.goto('/fr/guide/explorer/');
  for (const family of await page.locator('details.family').all()) await family.locator('summary').click();
  await expect(page.locator('.chapter')).toHaveCount(16);
  await expect(page.locator('.chapter--soon')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'La vie invisible du sol' })).toHaveAttribute('href', '/fr/guide/chapitre/vie-invisible/');
  await expect(page.getByRole('link', { name: 'Semer et lancer les plants' })).toHaveAttribute('href', '/fr/guide/chapitre/semer/');
  await page.getByRole('link', { name: 'Semer et lancer les plants' }).click();
  await expect(page).toHaveURL(/\/fr\/guide\/chapitre\/semer\/$/);
});

test('le chapitre Semer : sa question, ses sections dans l’ordre, des cartes qui ouvrent des pages', async ({ page }) => {
  await page.goto('/fr/guide/chapitre/semer/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Semer et lancer les plants');
  await expect(page.getByText('Comment réussir le départ ?')).toBeVisible();
  await expect(page.locator('.chapter-section__title')).toHaveText(['Comprendre la germination', 'Semer', 'Les premières semaines', 'Repiquer et endurcir']);
  const semer = page.locator('[data-chapter-section="semer"]');
  await expect(semer.getByRole('link', { name: 'Semer', exact: true })).toHaveAttribute('href', '/fr/guide/page/semer-une-graine-de-piment/');
  await expect(page.locator('[data-chapter-card]').first().locator('img')).toHaveAttribute('src', /^\/images\//);
  await page.addStyleTag({ content: HIDE_FIXED });
  await page.evaluate(async () => { await Promise.all([...document.images].map((img) => { img.loading = 'eager'; return img.decode().catch(() => undefined); })); });
  expect(await page.evaluate(() => [...document.images].filter((img) => !img.naturalWidth).map((img) => img.src))).toEqual([]);
  await expect(page).toHaveScreenshot('chapitre-semer.png', { fullPage: true, maxDiffPixelRatio: 0.02 });
});

test('un chapitre inconnu n’est pas routé', async ({ request }) => {
  const response = await request.get('/fr/guide/chapitre/chapitre-inexistant/');
  expect(response.status()).toBe(404);
});

for (const url of ['/fr/guide/chapitre/semer/', '/en/guide/chapitre/semer/', '/fr/guide/chapitre/terreau-coco/', '/fr/guide/chapitre/probleme/']) {
  test(`axe : ${url}`, async ({ page }) => {
    await page.goto(url);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(results.violations).toEqual([]);
  });
}

test.describe('capture de revue', () => {
  test.use({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  test('/fr/guide/chapitre/semer/ en pleine page', async ({ page }) => {
    await page.goto('/fr/guide/chapitre/semer/');
    await page.addStyleTag({ content: HIDE_FIXED });
    await page.evaluate(async () => { await Promise.all([...document.images].map((img) => { img.loading = 'eager'; return img.decode().catch(() => undefined); })); });
    expect(await page.evaluate(() => [...document.images].filter((img) => !img.naturalWidth).map((img) => img.src))).toEqual([]);
    await page.screenshot({ path: `${CAPTURES}/12-chapitre-semer.png`, fullPage: true });
  });
});
