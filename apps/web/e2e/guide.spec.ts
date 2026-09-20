import { expect, test } from '@playwright/test';
test('le parcours Commencer liste ses pages, grisées si planifiées', async ({ page }) => {
  await page.goto('/fr/guide/commencer');
  const items = page.getByRole('listitem');
  await expect(items).toHaveCount(5);
  await expect(items.first()).toHaveAttribute('aria-disabled', 'true');
});
