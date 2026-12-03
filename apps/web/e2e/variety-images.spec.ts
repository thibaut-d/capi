import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('les portraits générés chargent et leur provenance reste visible sur les fiches et la comparaison', async ({ page, request }) => {
  await page.goto('/fr/varietes/');
  await expect(page.locator('[data-catalogue-source] img[src$="hero-illustration.webp"]')).toHaveCount(0);
  const sources = await page.locator('[data-catalogue-source] .vcard').filter({ has: page.getByText('Générée', { exact: true }) }).locator('img').evaluateAll((images) =>
    [...new Set(images.map((image) => (image as HTMLImageElement).src))]);
  expect(sources.length).toBeGreaterThan(0);
  for (const source of sources) {
    const response = await request.get(source);
    expect(response.ok(), source).toBe(true);
    expect(response.headers()['content-type']).toContain('image/webp');
  }

  for (const width of [320, 375, 390, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/fr/varietes/7-pot-primo/');
    const hero = page.locator('.hero');
    await expect(hero.locator('.image-credit')).toHaveText('Générée');
    const illustration = hero.locator('img');
    await expect(illustration).toBeVisible();
    expect(await illustration.evaluate((image) => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  }
  expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()).violations).toEqual([]);

  await page.goto('/en/varietes/7-pot-primo/');
  await expect(page.locator('.hero .image-credit')).toHaveText('Generated');
  await page.goto('/fr/varietes/comparer/?ids=7-pot-primo,carolina-reaper');
  await expect(page.locator('.compare-card')).toHaveCount(2);
  // La même provenance que sur la fiche : « Générée » pour l'une, la licence et son lien pour la photo de la Reaper.
  await expect(page.locator('.compare-card .image-credit')).toHaveText(['Générée', 'CC BY']);
  await expect(page.locator('.compare-card a.image-credit')).toHaveAttribute('href', /commons\.wikimedia\.org/);
  expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()).violations).toEqual([]);
});

test('la provenance est au même endroit sur toutes les images : en bas à droite, dans l’image', async ({ page }) => {
  for (const [url, selector] of [
    ['/fr/varietes/7-pot-primo/', '.hero__media'], ['/fr/varietes/carolina-reaper/', '.hero__media'], ['/fr/varietes/carolina-reaper/', '#le-fruit .figure'],
    ['/fr/varietes/', '.vcard__media'], ['/fr/guide/page/semer-une-graine-de-piment/', '.screen__media'], ['/fr/', '.home-start__figure'],
  ] as const) {
    await page.goto(url);
    const holder = page.locator(selector).first();
    const credit = holder.locator('.image-credit');
    await expect(credit).toHaveCount(1);
    // Visible et non recouvert : à sa place, on touche l'image ou le cartouche, jamais un élément flottant.
    await credit.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    expect(await credit.evaluate((el) => {
      const r = el.getBoundingClientRect();
      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return !!hit && !hit.closest('.site-nav, .toc-sheet, .compare-bar');
    }), url).toBe(true);
    const image = (await holder.locator('img').boundingBox())!;
    const box = (await credit.boundingBox())!;
    expect(box.x + box.width, url).toBeLessThanOrEqual(image.x + image.width + 1);
    expect(box.x, url).toBeGreaterThan(image.x + image.width / 2);
    expect(box.y + box.height, url).toBeLessThanOrEqual(image.y + image.height + 1);
    expect(box.y, url).toBeGreaterThan(image.y + image.height / 2);
  }
});
