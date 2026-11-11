import { expect, test } from '@playwright/test';

// La recherche généraliste (spec catalogue § 3, plan tâche 6) : une barre visible en haut des pages
// Variétés et Guide, un champ + trois portées sur `/recherche`. Le viewport du projet est déjà
// 390 px (playwright.config.ts) : les captures de la barre sans défiler s'y prennent directement.

test('la barre de recherche est visible en haut de la page Variétés, sans défiler', async ({ page }) => {
  await page.goto('/fr/varietes/');
  const bar = page.locator('[data-search-wrap]');
  await expect(bar).toBeInViewport();
  // Le formulaire sans JavaScript pointe vers /fr/recherche avec la portée Variétés présélectionnée.
  const fallback = page.locator('.search-fallback');
  await expect(fallback).toHaveAttribute('action', '/fr/recherche');
  await expect(fallback.locator('input[name="portee"]')).toHaveAttribute('value', 'varietes');
  await expect(page).toHaveScreenshot('varietes-barre.png', { maxDiffPixelRatio: 0.02 });
});

test('taper « reaper » sur la page Variétés ne laisse visible que Carolina Reaper, sans changer de page', async ({ page }) => {
  await page.goto('/fr/varietes/');
  await page.getByTestId('search-input').fill('reaper');
  // Frappe temporisée (150 ms, spec § 3) : la grille se stabilise juste après.
  await expect(page.locator('.vcard:not([hidden])')).toHaveCount(1);
  await expect(page.locator('.vcard:not([hidden])').getByRole('heading', { name: 'Carolina Reaper', exact: true })).toBeVisible();
  // L'attribut ne suffit pas : une carte marquée hidden mais affichée par son CSS passait ce test.
  await expect(page.locator('.vcard').filter({ hasText: 'Aji Charapita' })).toBeHidden();
  await expect(page).toHaveURL(/\/fr\/varietes\/?$/);
  await expect(page).toHaveScreenshot('varietes-reaper.png', { maxDiffPixelRatio: 0.02 });
});

test('vider le champ rend toutes les cartes visibles', async ({ page }) => {
  await page.goto('/fr/varietes/');
  const input = page.getByTestId('search-input');
  await input.fill('reaper');
  await expect(page.locator('.vcard:not([hidden])')).toHaveCount(1);
  await input.fill('');
  // La liste revient à son premier lot ; les autres viennent avec « Voir plus ».
  await expect(page.locator('[data-catalogue-source] .vcard:not(.vcard--compact):visible')).toHaveCount(24);
  await expect(page.getByRole('button', { name: /de plus/ })).toBeVisible();
});

test('une recherche sans résultat sur les Variétés dit « pas encore dans le catalogue »', async ({ page }) => {
  await page.goto('/fr/varietes/');
  await page.getByTestId('search-input').fill('zzzzz');
  await expect(page.getByText('Pas encore dans le catalogue')).toBeVisible();
  await expect(page.locator('.vcard:not([hidden])')).toHaveCount(0);
  await expect(page.locator('.vcard').first()).toBeHidden();
  // L'intertitre d'un groupe entièrement caché disparaît avec ses cartes.
  await expect(page.locator('[data-search-group]')).toBeHidden();
  await expect(page).toHaveScreenshot('varietes-sans-resultat.png', { maxDiffPixelRatio: 0.02 });
});

test('la barre de recherche est visible en haut de l’index du guide, portée Guide présélectionnée', async ({ page }) => {
  await page.goto('/fr/guide/');
  const bar = page.locator('[data-search-wrap]');
  await expect(bar).toBeInViewport();
  const fallback = page.locator('.search-fallback');
  await expect(fallback).toHaveAttribute('action', '/fr/recherche');
  await expect(fallback.locator('input[name="portee"]')).toHaveAttribute('value', 'guide');
  await expect(page).toHaveScreenshot('guide-barre.png', { maxDiffPixelRatio: 0.02 });
});

test('la page /recherche : une requête avec résultats et une sans résultat', async ({ page }) => {
  await page.goto('/fr/recherche/?q=reaper&portee=varietes');
  await expect(page.getByTestId('search-input')).toHaveValue('reaper');
  await expect(page.getByRole('link', { name: 'Carolina Reaper' })).toBeVisible();

  await page.goto('/fr/recherche/');
  await page.getByTestId('search-input').fill('zzzzz');
  await expect(page.getByText('Pas encore dans le catalogue')).toBeVisible();
});

// Sans JavaScript, le champ de l'index du guide reste un vrai formulaire GET.
test('le formulaire de secours du guide fonctionne sans JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/fr/guide/');
  const form = page.locator('.search-fallback');
  await form.locator('input[name="q"]').fill('semer');
  await Promise.all([page.waitForURL(/\/fr\/recherche\?/), form.locator('input[name="q"]').press('Enter')]);
  expect(page.url()).toContain('q=semer');
  expect(page.url()).toContain('portee=guide');
  await context.close();
});
