import { expect, test } from '@playwright/test';

test('Mon jardin est accessible depuis les pages publiques, en français et en anglais', async ({ page }) => {
  // Soixante pages chargées (5 largeurs × 2 langues × 6 pages) : les 30 s par défaut ne suffisent
  // pas quand la suite tourne en parallèle sur une machine chargée.
  test.setTimeout(120_000);
  for (const width of [320, 375, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    for (const lang of ['fr', 'en']) {
      for (const path of ['', 'varietes/', 'varietes/rawit/', 'guide/', 'glossaire/', 'recherche/']) {
        await page.goto(`/${lang}/${path}`);
        const garden = page.locator('.site-nav').getByRole('link', { name: lang === 'fr' ? 'Mon jardin' : 'My garden', exact: true });
        await expect(garden).toBeInViewport();
        await expect(garden).toHaveAttribute('href', '/app/');
        expect((await garden.boundingBox())!.height).toBeGreaterThanOrEqual(44);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
      }
    }
  }
});

test('le menu mène aux graines, aux envies et aux lieux de culture', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto('/fr/varietes/');
  await page.locator('.site-nav').getByRole('link', { name: 'Mon jardin' }).click();
  const navigation = page.locator('.app-nav');
  await navigation.getByRole('link', { name: 'Mes graines', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Mes graines' })).toBeVisible();
  await expect(page.locator('#interested-title')).toBeVisible();
  await expect(page.locator('#owned-title')).toBeVisible();
  await expect(page.locator('.site-nav__garden')).toHaveAttribute('aria-current', 'page');
  await navigation.getByRole('link', { name: 'Mes lieux de culture', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Mes lieux de culture' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Nouveau lieu' })).toBeVisible();
  for (const path of ['/app/lieux', '/app/graines', '/app/chez-moi']) {
    await page.goto(path);
    await expect(page.locator('.site-nav__garden')).toHaveAttribute('aria-current', 'page');
  }
});

// Audit du 2026-11-28 : une adresse inconnue dans l'application (service worker installé, ou lien
// interne périmé) affichait le « Not Found » anglais du routeur, sans issue.
const goInApp = (page: import('@playwright/test').Page, path: string) => page.evaluate((to) => {
  history.pushState({}, '', to);
  dispatchEvent(new PopStateEvent('popstate'));
}, path);

test('une adresse inconnue de Mon jardin dit où l’on est et ramène au jardin', async ({ page }) => {
  await page.goto('/app/');
  await expect(page.locator('.app-nav')).toBeVisible();
  await goInApp(page, '/app/nexiste-pas');
  await expect(page.getByRole('heading', { level: 1, name: 'Page introuvable' })).toBeVisible();
  await expect(page.getByText('Not Found')).toHaveCount(0);
  await page.getByRole('link', { name: 'Retour à Mon jardin' }).click();
  await expect(page).toHaveURL(/\/app\/?$/);
  await goInApp(page, '/app/setups');
  await expect(page).toHaveURL(/\/app\/lieux$/);
});
