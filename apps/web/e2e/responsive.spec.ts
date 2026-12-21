import { expect, test, type Page } from '@playwright/test';

// Régressions de lecture : les retours à la ligne doivent fonctionner à 320 px,
// avec les libellés anglais et les données réelles, sans cacher les débordements.
async function expectReadableWidth(page: Page) {
  const overflow = await page.evaluate(() => {
    const root = document.documentElement;
    const selectors = [
      '.site-nav', '.app-nav', '.page-header', '.vcard', '.info-row',
      '.rating-row', '.stat-card', '.details__body', '.catalogue-filters',
      '.catalogue-filters label', '.entry-card', '.step-card', '.link-list li', '.field',
      '.compare-card', '.compare-card__scores > div',
    ].join(',');
    const containers = [...document.querySelectorAll<HTMLElement>(selectors)]
      .filter((element) => element.getClientRects().length > 0);
    return {
      document: root.scrollWidth > root.clientWidth + 1,
      containers: containers
        .filter((element) => element.scrollWidth > element.clientWidth + 1)
        .map((element) => ({ className: element.className, text: element.textContent?.trim().slice(0, 100) })),
    };
  });
  expect(overflow).toEqual({ document: false, containers: [] });
}

for (const width of [320, 375, 390, 768, 1280]) {
  for (const lang of ['fr', 'en']) {
    test(`lecture sans débordement : ${width} px, ${lang}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      for (const path of ['', 'guide/', 'guide/commencer/', 'guide/page/semer-une-graine-de-piment/', 'glossaire/']) {
        const response = await page.goto(`/${lang}/${path}`);
        expect(response?.ok(), path).toBe(true);
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        await page.evaluate(() => document.fonts.ready);
        await expectReadableWidth(page);
      }

      await page.goto(`/${lang}/varietes/`);
      const filters = page.locator('.catalogue-filters');
      await expect(filters).toBeVisible();
      await filters.locator('.catalogue-filters__trigger').first().click();
      await filters.locator('.catalogue-filters__actions button').click();
      await expect(filters.locator('.catalogue-filters__more')).toBeVisible();
      await expectReadableWidth(page);

      await page.goto(`/${lang}/varietes/carolina-reaper/`);
      await expect(page.locator('.fiche-engine')).toBeVisible();
      await page.locator('.details').evaluateAll((details) => {
        details.forEach((element) => { (element as HTMLDetailsElement).open = true; });
      });
      await expectReadableWidth(page);

      await page.goto(`/${lang}/varietes/comparer/?ids=aji-charapita,carolina-reaper,quickfire`);
      await expect(page.locator('.compare-card')).toHaveCount(3);
      await expectReadableWidth(page);

      await page.evaluate((language) => {
        localStorage.setItem('capi.lang', JSON.stringify({ state: { lang: language }, version: 0 }));
      }, lang);
      await page.goto('/app/setups/nouveau');
      await expect(page.locator('main form:visible')).toBeVisible();
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expectReadableWidth(page);
    });
  }
}

test('navigation et actions principales : cibles tactiles et lien d’évitement', async ({ page }) => {
  await page.goto('/fr/varietes/');
  await expect(page.locator('.catalogue-filters')).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#contenu$/);

  for (const selector of ['.site-nav a', '.catalogue-filters__trigger', '.vcard__compare', '.seed-buttons button']) {
    // Les cartes au-delà du premier lot sont masquées : on mesure ce qui se voit.
    // Mesure répétée jusqu'à stabilité : les îles (graines, comparaison) finissent de se monter après
    // la page, et une mesure prise pendant ce montage échouait par intermittence.
    await expect.poll(async () => {
      const heights = await page.locator(`${selector}:visible`).evaluateAll((elements) => elements.map((element) => element.getBoundingClientRect().height));
      return heights.length > 0 && heights.every((height) => height >= 44);
    }, { message: `${selector} : au moins une cible, toutes de 44 px ou plus` }).toBe(true);
  }
});

test('les illustrations du parcours et des pages du guide sont servies', async ({ page, request }) => {
  await page.goto('/fr/guide/commencer/');
  const links = await page.locator('.step-card__title').evaluateAll((elements) =>
    elements.map((element) => (element as HTMLAnchorElement).href));
  const images = new Set<string>();
  for (const link of links) {
    await page.goto(link);
    const sources = await page.locator('.screen__media img').evaluateAll((elements) =>
      elements.map((element) => (element as HTMLImageElement).src));
    sources.forEach((source) => images.add(source));
  }
  expect(images.size).toBeGreaterThan(0);
  for (const source of images) {
    const response = await request.get(source);
    expect(response.ok(), source).toBe(true);
    expect(response.headers()['content-type'], source).toContain('image/webp');
  }
});
