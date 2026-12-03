import { expect, test } from '@playwright/test';
import { settle } from './settle';

// Le guide grossit page par page : aucun comptage en dur ici non plus (audit du 2026-09-22, § 2.6).
// Ce qui doit rester vrai quel que soit le volume : le parcours liste ses pages dans l'ordre, une
// page sans corps publié est grisée, et l'entrée du guide mène aux parcours.
test('le parcours Commencer liste ses pages, grisées si elles ne sont pas publiées', async ({ page }) => {
  await page.goto('/fr/guide/commencer/');
  const items = page.locator('.step-card');
  expect(await items.count()).toBeGreaterThanOrEqual(1);
  // Toute page grisée porte le badge « Bientôt » : on ne promet jamais un lien qui n'ouvre rien.
  const disabled = page.locator('.step-card[aria-disabled="true"]');
  for (const item of await disabled.all()) await expect(item.getByText('Bientôt')).toBeVisible();
});

test('l’accueil du guide : cinq boutons dans l’ordre, rien d’autre au-dessus de la ligne de flottaison', async ({ page }) => {
  await page.goto('/fr/guide/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Guide');
  const buttons = page.locator('.image-button');
  await expect(buttons).toHaveText(['Suivre un parcours', 'Mon plant a un problème', 'Chercher', 'Explorer', 'Quel piment choisir ?']);
  await expect(buttons).toHaveCount(5);
  await expect(buttons.nth(4)).toBeInViewport();
  const hrefs = await buttons.evaluateAll((links) => links.map((link) => link.getAttribute('href')));
  expect(hrefs).toEqual([
    '/fr/guide/parcours/',
    '/fr/guide/mon-plant-a-un-probleme/',
    '/fr/recherche/?portee=guide',
    '/fr/guide/explorer/',
    '/fr/guide/page/un-premier-piment-facile/',
  ]);
  await expect(page).toHaveScreenshot('guide-accueil.png', { maxDiffPixelRatio: 0.02 });
});

// Sans setup, aucune suggestion : la ligne discrète n'existe pas.
test('l’accueil du guide ne montre aucune suggestion sans setup', async ({ page }) => {
  await page.goto('/fr/guide/');
  await expect(page.locator('.guide-suggestion')).toHaveCount(0);
});

test('« Suivre un parcours » mène aux parcours', async ({ page }) => {
  await page.goto('/fr/guide/');
  await page.getByRole('link', { name: 'Suivre un parcours' }).click();
  await expect(page).toHaveURL(/\/fr\/guide\/parcours\/?$/);
  const link = page.getByRole('link', { name: 'Commencer', exact: true });
  await expect(link).toBeVisible();
  await link.click();
  await expect(page).toHaveURL(/\/fr\/guide\/commencer\/?$/);
});

test('Explorer : cinq familles, les chapitres qui ont du contenu en lien (page de chapitre ou cible directe), les autres « En préparation »', async ({ page }) => {
  await page.goto('/fr/guide/explorer/');
  const families = page.locator('details.family');
  await expect(families).toHaveCount(5);
  await expect(families.locator('h2')).toHaveText(['Bien démarrer', 'Faire pousser', 'Soigner', 'Récolter', 'Comprendre']);
  for (const family of await families.all()) await family.locator('summary').click();
  await expect(page.locator('.chapter')).toHaveCount(16);
  await expect(page.getByRole('link', { name: 'Les bêtes du jardin' })).toHaveAttribute('href', '/fr/guide/betes/');
  await expect(page.getByRole('link', { name: 'Terreau et coco' })).toHaveAttribute('href', '/fr/guide/chapitre/terreau-coco/');
  await expect(page.getByRole('link', { name: 'Mon plant a un problème' }).last()).toHaveAttribute('href', '/fr/guide/mon-plant-a-un-probleme/');
  await expect(page.locator('.chapter--soon')).toHaveCount(1);
  await expect(page.locator('.chapter--soon').first().getByText('En préparation')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Méthode et glossaire' })).toHaveAttribute('href', '/fr/glossaire/');
  await page.addStyleTag({ content: '.site-nav { visibility: hidden; }' });
  await settle(page);
  await expect(page).toHaveScreenshot('guide-explorer.png', { fullPage: true, maxDiffPixelRatio: 0.02 });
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
