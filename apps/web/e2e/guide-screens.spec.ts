import { expect, test } from '@playwright/test';

// Le parcours du guide en écrans (spec « guide en écrans »). Viewport 390 px (playwright.config.ts).
const SEMER = '/fr/guide/page/semer-une-graine-de-piment/';

test('aucune consigne de rédaction n’est affichée, ni sur la page ni sur le parcours', async ({ page }) => {
  for (const url of [SEMER, '/fr/guide/commencer/']) {
    await page.goto(url);
    const text = await page.locator('main, body').first().innerText();
    expect(text).not.toMatch(/Forme attendue|Message principal/);
  }
});

test('la page Semer : repère d’étape, écrans, « En savoir plus » replié', async ({ page }) => {
  await page.goto(SEMER);
  await expect(page.getByText('Étape 3 sur 7')).toBeVisible();
  await expect(page.locator('[data-screen]')).toHaveCount(6);
  await expect(page.getByRole('heading', { level: 2, name: 'Garde le godet au chaud' })).toBeVisible();
  const chaud = page.locator('#au-chaud');
  // Le photoréaliste remplace le dessin retiré ; sa provenance reste lisible.
  await expect(chaud.locator('img')).toHaveCount(1);
  await expect(chaud.locator('.image-credit')).toHaveText('Générée');
  const width = await chaud.locator('img').evaluate(async (image: HTMLImageElement) => {
    image.loading = 'eager';
    await image.decode();
    return image.naturalWidth;
  });
  expect(width).toBeGreaterThan(0);
  const detail = chaud.getByText(/germe en 8 jours/);
  await expect(detail).toBeHidden();
  await chaud.getByText('En savoir plus').click();
  await expect(detail).toBeVisible();
  await expect(chaud.getByRole('link', { name: /INRAE/ })).toBeVisible();
  await expect(page).toHaveScreenshot('semer-haut.png', { maxDiffPixelRatio: 0.02 });
});

test('fin de page : l’étape suivante mène plus loin, la dernière clôt le parcours', async ({ page }) => {
  await page.goto(SEMER);
  await expect(page.getByText('Étape 3 terminée')).toBeVisible();
  await expect(page.getByText('Parcours terminé')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Étape suivante : Les premières semaines' })).toHaveAttribute('href', '/fr/guide/page/les-premieres-semaines/');
  await page.goto('/fr/guide/page/recolter/');
  await expect(page.getByText('Étape 7 sur 7')).toBeVisible();
  await expect(page.getByText('Parcours terminé')).toBeVisible();
});

test('lire la page jusqu’au bout la coche dans le parcours', async ({ page }) => {
  await page.goto(SEMER);
  await page.locator('[data-path-end]').scrollIntoViewIfNeeded();
  await expect.poll(() => page.evaluate(() => localStorage.getItem('capi.pathProgress'))).toContain('semer-une-graine-de-piment');
  await page.goto('/fr/guide/commencer/');
  await expect(page.locator('[data-step-id="semer-une-graine-de-piment"]')).toHaveClass(/is-read/);
  await expect(page.locator('[data-step-id="le-cycle-complet-du-piment"]')).not.toHaveClass(/is-read/);
});

test('le parcours : sept étapes, toutes ouvertes, « Commencer » mène à la première', async ({ page }) => {
  await page.goto('/fr/guide/commencer/');
  await expect(page.locator('[data-step-id]')).toHaveCount(7);
  await expect(page.locator('[data-step-id] a')).toHaveCount(7);
  await expect(page.getByText('Bientôt')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Commencer', exact: true })).toHaveAttribute('href', '/fr/guide/page/le-cycle-complet-du-piment/');
  await expect(page).toHaveScreenshot('parcours-commencer.png', { maxDiffPixelRatio: 0.02 });
});

test('stockage refusé : les pages s’affichent sans erreur', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('refusé'); } });
  });
  await page.goto(SEMER);
  await page.locator('[data-path-end]').scrollIntoViewIfNeeded();
  await page.goto('/fr/guide/commencer/');
  await expect(page.locator('[data-step-id]')).toHaveCount(7);
  expect(errors).toEqual([]);
});
