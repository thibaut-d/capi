import { expect, test } from '@playwright/test';

test("la fiche Carolina Reaper s'affiche en fr et en en", async ({ page }) => {
  await page.goto('/fr/varietes/carolina-reaper/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Carolina Reaper');
  await expect(page.getByRole('group', { name: /Goût/ })).toBeVisible();
  await page.goto('/en/varietes/carolina-reaper/');
  await expect(page.getByRole('group', { name: /Taste/ })).toBeVisible();
  // Capture de la version française (celle du brief) : on revient sur /fr/ avant de comparer.
  await page.goto('/fr/varietes/carolina-reaper/');
  await expect(page).toHaveScreenshot('variety-fr.png', { fullPage: true, maxDiffPixelRatio: 0.02 });
});

// Fiche « information seulement » (structure v4 § 0.1) : ni notes, ni conseils — la raison de
// l'absence de graines et l'identité, pour que la recherche réponde honnêtement.
test('la fiche Pepper X dit pourquoi la graine est introuvable, sans notes', async ({ page }) => {
  await page.goto('/fr/varietes/pepper-x/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Pepper X');
  await expect(page.getByText(/Pourquoi pas de graines/)).toBeVisible();
  await expect(page.getByRole('group', { name: /Goût/ })).toHaveCount(0);
});
