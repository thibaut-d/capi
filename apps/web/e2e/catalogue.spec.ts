import { expect, test } from '@playwright/test';

// Le catalogue (design § 4.3) : cartes pleines pour ce qui se vend, cartes compactes pour les
// fiches « information seulement ».
test('le catalogue liste les variétés en cartes, la fiche introuvable en compacte', async ({ page }) => {
  await page.goto('/fr/varietes/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Variétés');
  // Deux fiches au catalogue : la Reaper en carte pleine, Pepper X en compacte.
  await expect(page.locator('.vcard')).toHaveCount(2);

  const reaper = page.locator('.vcard').filter({ hasText: 'Carolina Reaper' });
  await expect(reaper).toHaveCount(1);
  await expect(reaper.getByRole('heading', { name: 'Carolina Reaper' })).toBeVisible();
  await expect(reaper.getByText('Courante')).toBeVisible();
  // Le goût et la force sont sur la carte ; le SHU, lui, reste dans la fiche (§ 3).
  await expect(reaper.getByRole('group', { name: /Goût/ })).toBeVisible();
  await expect(reaper.getByRole('group', { name: /Force/ })).toBeVisible();
  await expect(reaper).not.toContainText('SHU · 1');

  const pepperX = page.locator('.vcard--compact').filter({ hasText: 'Pepper X' });
  await expect(pepperX).toHaveCount(1);
  await expect(pepperX).toContainText('Connue, introuvable dans le commerce');
  await expect(pepperX).toContainText('graines non diffusées');
  // Sans notes : on ne les a pas, on n'en invente pas.
  await expect(pepperX.getByRole('group')).toHaveCount(0);

  await reaper.getByRole('link', { name: 'Carolina Reaper' }).click();
  await expect(page).toHaveURL(/\/fr\/varietes\/carolina-reaper\/$/);
});

// Les features à venir ne sont pas dessinées : ni filtre, ni tri, ni « Mes graines », ni verdict.
test('le catalogue ne dessine aucun bouton mort', async ({ page }) => {
  await page.goto('/fr/varietes/');
  await expect(page.getByRole('button')).toHaveCount(0);
  await expect(page.getByText('Mes graines')).toHaveCount(0);
  await expect(page.getByText('Dehors chez toi')).toHaveCount(0);
});

// Design § 4.3 : la grille passe à 2 colonnes dès 700 px, à 3 dès 1 100 px. Avec une seule carte
// pleine au catalogue, on lit la grille elle-même plutôt que la position de deux cartes.
test('sur ordinateur, la grille de cartes pleines a au moins deux colonnes', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/fr/varietes/');
  const columns = await page.locator('.card-grid').first()
    .evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length);
  expect(columns).toBeGreaterThanOrEqual(2);
  // Les compactes restent en liste d'une seule colonne.
  const compact = await page.locator('.card-grid--compact')
    .evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length);
  expect(compact).toBe(1);
});

// L'accueil est une vitrine : les entrées et les variétés sont des cartes, plus une liste de liens.
test('l’accueil montre ses entrées et une carte de variété', async ({ page }) => {
  await page.goto('/fr/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Capi');
  await expect(page.locator('.entry-card')).toHaveCount(3);
  await expect(page.locator('.vcard')).toHaveCount(2);
  await page.locator('.entry-card').filter({ hasText: 'Catalogue' }).getByRole('link').click();
  await expect(page).toHaveURL(/\/fr\/varietes\/?$/);
});
