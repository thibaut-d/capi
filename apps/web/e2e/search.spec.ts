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
  // La barre de l'îlot remplace le formulaire de repli après le chargement : capturer avant donnait
  // l'autre forme sous charge (5 % de pixels différents, lot 14).
  await expect(page.getByTestId('search-input')).toBeVisible();
  // Masques : le compteur et les cartes changent à chaque lot de fiches ; la capture porte sur la barre.
  await expect(page).toHaveScreenshot('varietes-barre.png', { maxDiffPixelRatio: 0.02, mask: [page.locator('.catalogue-filters__count'), page.locator('[data-catalogue-source]')] });
});

// Le catalogue grandit à chaque lot de fiches : un test ne compte jamais les résultats d'un mot
// que plusieurs variétés partagent (« reaper » : Carolina, California, Jay's Pink…). « charapita »
// ne désigne qu'une variété ; c'est elle qui sert aux comptes exacts et à la capture.
test('taper « reaper » sur la page Variétés ne laisse visibles que des Reaper, sans changer de page', async ({ page }) => {
  await page.goto('/fr/varietes/');
  await page.getByTestId('search-input').fill('reaper');
  // Frappe temporisée (150 ms, spec § 3) : la grille se stabilise juste après.
  // L'attribut ne suffit pas : une carte marquée hidden mais affichée par son CSS passait ce test.
  // Attendre d'abord qu'une carte sans rapport disparaisse : la grille est alors filtrée.
  await expect(page.locator('.vcard[data-id="aji-charapita"]')).toBeHidden();
  const visible = page.locator('.vcard:not([hidden])');
  await expect(page.locator('.vcard[data-id="carolina-reaper"]')).toBeVisible();
  for (const name of await visible.getByRole('heading').allTextContents()) expect(name).toMatch(/reaper/i);
  await expect(page).toHaveURL(/\/fr\/varietes\/?$/);
});

test('taper « charapita » ne laisse visible qu’Aji Charapita', async ({ page }) => {
  await page.goto('/fr/varietes/');
  await page.getByTestId('search-input').fill('charapita');
  await expect(page.locator('.vcard:not([hidden])')).toHaveCount(1);
  await expect(page.locator('.vcard:not([hidden])').getByRole('heading', { name: 'Aji Charapita', exact: true })).toBeVisible();
  await expect(page.locator('.vcard[data-id="carolina-reaper"]')).toBeHidden();
  await expect(page).toHaveScreenshot('varietes-une-carte.png', { maxDiffPixelRatio: 0.02 });
});

test('vider le champ rend toutes les cartes visibles', async ({ page }) => {
  await page.goto('/fr/varietes/');
  const input = page.getByTestId('search-input');
  await input.fill('charapita');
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
  // Masques : les suggestions « Peut-être » et le compteur dépendent des fiches publiées.
  await expect(page).toHaveScreenshot('varietes-sans-resultat.png', { maxDiffPixelRatio: 0.02, mask: [page.locator('.search-box__closest'), page.locator('.catalogue-filters__count')] });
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
