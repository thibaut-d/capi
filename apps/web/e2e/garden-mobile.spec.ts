import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 320, height: 680 } });

test('une place propose les actions à côté du choix et oublie le choix masqué', async ({ page }) => {
  await page.goto('/app/setups/nouveau');
  await page.getByLabel('Nom').fill('Balcon');
  await page.getByLabel('Volume (L)').fill('10');
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await page.getByText('Balcon', { exact: true }).first().click();
  await page.locator('.slot-card button').first().click();
  await page.getByRole('tab', { name: 'Catalogue' }).click();
  const choices = page.locator('.slot-choice');
  await expect(choices).toHaveCount(12);
  await page.getByRole('button', { name: 'Voir plus', exact: true }).click();
  await expect(choices).toHaveCount(24);
  await choices.nth(11).getByRole('button').click();
  await expect(choices.nth(11).locator('.slot-sheet__actions')).toBeInViewport({ ratio: 1 });
  await page.getByRole('searchbox').fill('espelette');
  const button = page.getByRole('button', { name: 'Espelette Gorria' });
  await button.click();
  const selected = choices.filter({ has: button });
  await expect(selected.locator('img')).toHaveAttribute('src', /espelette-gorria/);
  await expect(selected.getByRole('link')).toHaveAttribute('href', '/fr/varietes/espelette-gorria/');
  await expect(selected.getByText('Ajouter aux candidats')).toBeVisible();
  expect((await selected.boundingBox())!.height).toBeLessThan(560);
  await page.getByRole('tab', { name: 'Envies' }).click();
  await expect(page.locator('.slot-sheet__actions')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('du portrait aux plantes passées, même après la dernière culture', async ({ page }) => {
  test.slow();
  await page.goto('/fr/varietes/espelette-gorria/');
  const seeds = page.locator('.fiche__seeds');
  await seeds.getByRole('button', { name: 'Ça m’intéresse' }).click();
  await seeds.getByRole('link', { name: 'Voir Mes graines' }).click();
  await expect(page.locator('.seeds-list img')).toHaveAttribute('src', /espelette-gorria/);
  for (let i = 0; i < 2; i++) {
    await page.goto('/app/semer');
    const choice = page.getByRole('button', { name: 'Espelette Gorria', exact: true });
    await expect(choice.locator('img')).toHaveAttribute('src', /espelette-gorria/);
    await choice.click();
    await page.getByRole('tab', { name: 'Catalogue' }).click();
    const save = page.getByRole('button', { name: 'Enregistrer le semis' });
    await expect(save).toBeDisabled();
    await page.locator('.sow input').first().fill('espelette');
    await choice.click();
    await save.click();
    await expect(page.locator('.plant-screen__timeline')).toBeVisible();
  }
  await page.goto('/app/photo');
  for (const n of [1, 2]) await expect(page.getByRole('button', { name: `Espelette Gorria · Plant ${n}` })).toBeVisible();
  await page.goto('/app/');
  for (const n of [1, 2]) {
    await page.locator('.wall__plant a').first().click();
    await page.locator('summary').filter({ hasText: 'Terminer' }).click();
    await page.getByRole('button', { name: 'Terminer' }).click();
    await expect(page.locator('.past-plants a')).toHaveCount(n);
  }
  await page.getByText('Plantes passées').click();
  await page.locator('.past-plants a').first().click();
  await expect(page.getByText('Culture terminée')).toBeVisible();
  await expect(page.locator('.plant-screen__timeline')).toContainText('Semé');
  await expect(page.locator('.plant-screen button, .plant-screen a[href*="photo"]')).toHaveCount(0);
});
