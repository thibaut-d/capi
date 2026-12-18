import { expect, test } from '@playwright/test';

test('les actions du catalogue restent cliquables au-dessus du lien de la carte', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  // voir=2000 : toutes les cartes, quel que soit le nombre de fiches. À voir=200, Rawit (230ᵉ carte
  // à 253 fiches) était masquée ; les tests qui ciblent une carte précise utilisent tous 2000.
  await page.goto('/fr/varietes/?voir=2000');
  const card = page.locator('[data-catalogue-source] [data-id="rawit"]');
  await card.getByRole('button', { name: 'Ça m’intéresse' }).click();
  await expect(card.getByRole('status')).toHaveText('Ajouté aux envies.');
  // Le bouton ne mène pas à la fiche : on reste sur la liste.
  await expect(page).toHaveURL(/\/fr\/varietes\/(\?.*)?$/);
  await card.getByRole('link', { name: 'Voir Mes graines' }).click();
  await expect(page.getByRole('link', { name: 'Rawit', exact: true })).toBeVisible();
});

test('la fiche confirme le choix et mène à la liste conservée après navigation', async ({ page }) => {
  await page.goto('/fr/varietes/rawit/');
  const actions = page.locator('.fiche__seeds');
  await actions.getByRole('button', { name: 'Ça m’intéresse' }).click();
  await expect(actions.getByRole('status')).toHaveText('Ajouté aux envies.');
  await expect(actions.getByRole('button', { name: 'Ça m’intéresse' })).toHaveAttribute('aria-pressed', 'true');
  await actions.getByRole('link', { name: 'Voir Mes graines' }).click();
  const envies = page.locator('section[aria-labelledby="interested-title"]');
  await expect(envies.getByRole('link', { name: 'Rawit', exact: true })).toBeVisible();
  const rawit = envies.getByRole('link', { name: 'Rawit', exact: true });
  await expect(rawit.locator('img')).toHaveAttribute('src', /rawit/);
  // Mesurer uniquement le nom, sans compter la vignette et son crédit.
  expect(await rawit.getByText('Rawit', { exact: true }).evaluate((element) => {
    const text = document.createRange(); text.selectNodeContents(element);
    return text.getClientRects().length;
  })).toBe(1);
  expect((await envies.getByRole('button').boundingBox())!.height).toBeGreaterThanOrEqual(44);

  await page.goto('/fr/varietes/rawit/');
  await expect(actions.getByRole('button', { name: 'Ça m’intéresse' })).toHaveAttribute('aria-pressed', 'true');
  await actions.getByRole('button', { name: 'J’ai les graines' }).click();
  await expect(actions.getByRole('status')).toHaveText('Ajouté à « J’ai les graines ».');
  await actions.getByRole('link', { name: 'Voir Mes graines' }).click();
  await expect(envies.getByRole('link', { name: 'Rawit', exact: true })).toHaveCount(0);
  await expect(page.locator('section[aria-labelledby="owned-title"]').getByRole('link', { name: 'Rawit', exact: true })).toBeVisible();

  await page.goto('/fr/varietes/rawit/');
  await expect(actions.getByRole('button', { name: 'J’ai les graines' })).toHaveAttribute('aria-pressed', 'true');
  await actions.getByRole('button', { name: 'J’ai les graines' }).click();
  await expect(actions.getByRole('status')).toHaveText('Retiré de Mes graines.');
  await actions.getByRole('link', { name: 'Voir Mes graines' }).click();
  await expect(page.getByRole('link', { name: 'Rawit', exact: true })).toHaveCount(0);
});
