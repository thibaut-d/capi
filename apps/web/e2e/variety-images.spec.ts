import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('les illustrations chargent et leur provenance reste visible sur les fiches et la comparaison', async ({ page, request }) => {
  await page.goto('/fr/varietes/');
  const sources = await page.locator('[data-catalogue-source] img[src$="hero-illustration.webp"]').evaluateAll((images) =>
    [...new Set(images.map((image) => (image as HTMLImageElement).src))]);
  expect(sources.length).toBeGreaterThan(0);
  for (const source of sources) {
    const response = await request.get(source);
    expect(response.ok(), source).toBe(true);
    expect(response.headers()['content-type']).toContain('image/webp');
  }

  for (const width of [320, 375, 390, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/fr/varietes/aji-amarillo/');
    const hero = page.locator('.hero');
    await expect(hero.getByText('Image générée', { exact: true })).toBeVisible();
    const illustration = hero.locator('img');
    await expect(illustration).toBeVisible();
    expect(await illustration.evaluate((image) => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    if (width === 1280) await expect(page.locator('.summary-card .image-kind')).toBeVisible();
  }
  expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()).violations).toEqual([]);

  await page.goto('/en/varietes/aji-amarillo/');
  await expect(page.locator('.hero').getByText('Generated image', { exact: true })).toBeVisible();
  await page.goto('/fr/varietes/comparer/?ids=aji-amarillo,carolina-reaper');
  await expect(page.locator('.compare-card')).toHaveCount(2);
  await expect(page.locator('.compare-card .image-kind')).toHaveCount(1);
  expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()).violations).toEqual([]);
});
