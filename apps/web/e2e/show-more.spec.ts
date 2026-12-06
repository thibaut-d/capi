import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

const visibleCards = '[data-catalogue-source] .vcard:not(.vcard--compact):visible';

// Comme `settle`, mais seulement pour les photos des cartes montrées : le catalogue porte plus de
// deux cents cartes masquées, et en charger toutes les photos dépassait 30 s sous charge (2026-12-06).
async function settleVisible(page: Page) {
  await page.evaluate(async () => {
    const images = [...document.images].filter((img) => img.getClientRects().length > 0);
    for (const img of images) img.loading = 'eager';
    await Promise.all(images.map((img) => img.decode().catch(() => undefined)));
  });
}

test('le catalogue montre 24 variétés, puis 24 de plus à la demande', async ({ page }) => {
  await page.goto('/fr/varietes/', { waitUntil: 'networkidle' });
  await expect(page.locator(visibleCards)).toHaveCount(24);
  // Les fiches « information seulement » ne viennent qu'une fois toute la liste montrée.
  await expect(page.locator('[data-catalogue-source] .vcard--compact:visible')).toHaveCount(0);
  const more = page.getByRole('button', { name: /^Voir 24 de plus/ });
  await expect(more).toBeVisible();
  // Les photos différées n'ont pas de hauteur tant qu'elles ne sont pas chargées : sans `settle`, la
  // hauteur du premier lot (mesurée tôt) et celle des deux lots (mesurée plus tard) ne comptaient
  // pas les mêmes images, et l'écart variait avec la charge du poste.
  await settleVisible(page);
  const firstLotHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  await more.click();
  await expect(page.locator(visibleCards)).toHaveCount(48);
  await expect(page).toHaveURL(/[?&]voir=48/);
  // Au clavier, on reprend à la première nouvelle carte.
  await expect(page.locator(`${visibleCards} >> nth=24`).locator('a').first()).toBeFocused();
  await settleVisible(page);

  // Les photos allongent les cartes. Le défilement doit grandir du même ordre
  // que le premier lot, avec une marge d'un écran pour les écarts entre cartes.
  const { height, viewport } = await page.evaluate(() => ({
    height: document.documentElement.scrollHeight,
    viewport: window.innerHeight,
  }));
  expect(height).toBeLessThan(2 * firstLotHeight + viewport);
});

test('filtres et recherche portent sur tout le catalogue, puis repartent du premier lot', async ({ page }) => {
  await page.goto('/fr/varietes/?voir=48', { waitUntil: 'networkidle' });
  await expect(page.locator(visibleCards)).toHaveCount(48);
  // « charapita » : une seule variété, quel que soit le nombre de fiches (voir search.spec.ts).
  await page.locator('.search-box input[type=search]').fill('charapita');
  await expect(page.locator(visibleCards)).toHaveCount(1);
  await expect(page.locator('[data-catalogue-source] [data-id="aji-charapita"]')).toBeVisible();
  await expect(page.getByRole('button', { name: /de plus/ })).toHaveCount(0);
  await page.locator('.search-box input[type=search]').fill('');
  await expect(page.locator(visibleCards)).toHaveCount(24);
  await expect(page).not.toHaveURL(/voir=/);
});

test('revenir d’une fiche retrouve la même longueur de liste et la même position', async ({ page }) => {
  await page.goto('/fr/varietes/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /^Voir 24 de plus/ }).click();
  // La longueur de liste s'inscrit dans l'adresse : partir vers la fiche avant, c'est revenir sans elle.
  await expect(page).toHaveURL(/voir=48/);
  const card = page.locator(visibleCards).nth(30);
  await card.scrollIntoViewIfNeeded();
  const id = await card.getAttribute('data-id');
  await card.locator('.vcard__link').click();
  await expect(page).toHaveURL(new RegExp(`/fr/varietes/${id}/$`));
  // Le lien « retour » ne devient un retour arrière (qui garde voir=48) qu'une fois le script de la
  // page exécuté, au plus tard au DOMContentLoaded ; cliquer avant suit le simple href.
  await page.waitForLoadState('domcontentloaded');
  await page.locator('.site-back').click();
  await expect(page).toHaveURL(/voir=48/);
  await expect(page.locator(visibleCards)).toHaveCount(48);
  await expect(page.locator(`[data-catalogue-source] [data-id="${id}"]`)).toBeInViewport();
});

test('un classement montre 24 variétés, puis la suite', async ({ page }) => {
  await page.goto('/fr/varietes/classements/meilleurs-gouts/');
  const rows = page.locator('.ranking-row:visible');
  const total = await page.locator('.ranking-row').count();
  test.skip(total <= 24, 'classement trop court pour un second lot');
  await expect(rows).toHaveCount(24);
  await page.getByRole('button', { name: /de plus/ }).click();
  await expect(rows).toHaveCount(Math.min(48, total));
  await expect(page).toHaveURL(/voir=48/);
});
