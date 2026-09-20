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
