import { expect, test } from '@playwright/test';

// Le menu du téléphone reste à portée de pouce : il ne part pas avec la page et ne couvre jamais sa fin.
test('au téléphone, les onglets restent visibles en bas de l’écran pendant la lecture', async ({ page }) => {
  await page.goto('/fr/varietes/carolina-reaper/');
  const nav = page.getByRole('navigation', { name: 'Navigation principale' });
  await page.evaluate(() => window.scrollTo(0, 3000));
  await expect(nav.getByRole('link', { name: 'Mon jardin' })).toBeInViewport();
  const box = (await nav.boundingBox())!;
  expect(box.y + box.height).toBeCloseTo(844, 0);

  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const footer = (await page.locator('.site-footer').boundingBox())!;
  expect(footer.y + footer.height).toBeLessThanOrEqual((await nav.boundingBox())!.y);
});

test('l’onglet actif suit la rubrique, y compris dans ses sous-pages', async ({ page }) => {
  const nav = page.getByRole('navigation', { name: 'Navigation principale' });
  for (const [url, tab, value] of [
    ['/fr/varietes/', 'Catalogue', 'page'],
    ['/fr/varietes/carolina-reaper/', 'Catalogue', 'true'],
    ['/fr/guide/commencer/', 'Guide', 'true'],
    ['/fr/recherche/', 'Recherche', 'page'],
  ] as const) {
    await page.goto(url);
    await expect(nav.getByRole('link', { name: tab })).toHaveAttribute('aria-current', value);
    await expect(nav.locator('[aria-current]')).toHaveCount(1);
  }
});

test('à partir de 700 px, le menu revient en haut de page, sans pictogrammes', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 844 });
  await page.goto('/fr/guide/');
  const nav = page.getByRole('navigation', { name: 'Navigation principale' });
  expect((await nav.boundingBox())!.y).toBeLessThan(100);
  await expect(nav.locator('.site-nav__icon').first()).toBeHidden();
});

test('le pied de page mène au glossaire et à la même page dans l’autre langue', async ({ page }) => {
  await page.goto('/fr/varietes/carolina-reaper/');
  const footer = page.getByRole('contentinfo');
  await footer.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/en\/varietes\/carolina-reaper\/?$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await footer.getByRole('link', { name: 'Glossary' }).click();
  await expect(page).toHaveURL(/\/en\/glossaire\/?$/);

  await page.goto('/app/');
  await expect(footer.getByRole('link', { name: 'Glossaire' })).toBeVisible();
  await expect(footer.getByRole('link', { name: 'English' })).toHaveCount(0);
});

test('à l’accueil du téléphone, la marque ne double pas le grand titre', async ({ page }) => {
  await page.goto('/fr/');
  await expect(page.locator('.site-brand')).toBeHidden();
  await page.goto('/fr/guide/');
  await page.locator('.site-brand').click();
  await expect(page).toHaveURL(/\/fr\/?$/);
});

test('le sommaire de la fiche s’ouvre au-dessus des onglets et se referme après un choix', async ({ page }) => {
  await page.goto('/fr/varietes/carolina-reaper/');
  const sheet = page.locator('.toc-sheet');
  // En haut de page, le bouton attend : il cacherait la provenance de l'image du héros.
  await expect(sheet).toBeHidden();
  await page.evaluate(() => window.scrollTo(0, 1200));
  await expect(sheet).toBeVisible();
  await sheet.locator('summary').click();
  const list = sheet.getByRole('navigation', { name: 'Sommaire' });
  await expect(list).toBeVisible();
  await expect(list).toBeInViewport({ ratio: 1 });
  await list.getByRole('link', { name: 'Identité' }).click();
  await expect(page).toHaveURL(/#identite$/);
  await expect(list).toBeHidden();
  await expect(page.locator('#identite')).toBeInViewport();

  await page.evaluate(() => window.scrollTo(0, 1200));
  await sheet.locator('summary').click();
  await page.locator('#identite h2').click();
  await expect(list).toBeHidden();

  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(sheet).toBeHidden();
});

test('la barre de comparaison ne passe ni sous les onglets ni sous le sommaire', async ({ page }) => {
  await page.goto('/fr/varietes/?voir=2000');
  // Attendre que la barre écoute les clics (elle pose aria-pressed sur les boutons statiques).
  await expect(page.locator('[data-id="aji-charapita"] [data-compare]')).toHaveAttribute('aria-pressed', 'false');
  for (const id of ['aji-charapita', 'quickfire']) await page.locator(`[data-id="${id}"]`).getByRole('button', { name: 'Comparer' }).click();
  await page.goto('/fr/varietes/carolina-reaper/');
  await page.evaluate(() => window.scrollTo(0, 1200));
  await expect(page.locator('.toc-sheet')).toBeVisible();
  const bar = (await page.locator('.compare-bar').boundingBox())!;
  const nav = (await page.locator('.site-nav').boundingBox())!;
  const toc = (await page.locator('.toc-sheet').boundingBox())!;
  expect(bar.y + bar.height).toBeLessThanOrEqual(nav.y);
  expect(toc.y + toc.height).toBeLessThanOrEqual(bar.y);

  // En fin de page, rien de flottant ne recouvre le pied de page.
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const footer = (await page.locator('.site-footer').boundingBox())!;
  expect(footer.y + footer.height).toBeLessThanOrEqual((await page.locator('.toc-sheet').boundingBox())!.y);
});

test('Mon jardin en anglais : tout le menu suit la langue et mène au site anglais, sans rechargement', async ({ page }) => {
  await page.goto('/app/reglages');
  const nav = page.locator('.site-nav');
  await expect(nav.getByRole('link', { name: 'Recherche' })).toHaveAttribute('href', '/fr/recherche/');
  await page.getByRole('radio', { name: 'English' }).check();
  await expect(nav.getByRole('link', { name: 'Search' })).toHaveAttribute('href', '/en/recherche/');
  await expect(nav.getByRole('link', { name: 'Catalogue' })).toHaveAttribute('href', '/en/varietes/');
  await expect(nav.getByRole('link', { name: 'My garden' })).toHaveAttribute('href', '/app/');
  const footer = page.getByRole('contentinfo');
  await expect(footer.getByRole('link', { name: 'Settings' })).toBeVisible();
  await expect(footer.getByRole('link', { name: 'Glossary' })).toHaveAttribute('href', '/en/glossaire/');
  await expect(page.locator('.site-brand')).toHaveAttribute('href', '/en/');
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();

  await page.reload();
  await expect(nav.getByRole('link', { name: 'Search' })).toHaveAttribute('href', '/en/recherche/');
  await page.getByRole('radio', { name: 'Français' }).check();
  await expect(nav.getByRole('link', { name: 'Recherche' })).toHaveAttribute('href', '/fr/recherche/');
});

test('le lien de retour mène au niveau au-dessus, sans ajouter de ligne au téléphone', async ({ page }) => {
  // Douze chargements de page à la suite dans un seul test : une page prend ~1 s au repos et 3,5 s
  // quand le poste est chargé (mesuré le 2026-12-06), donc ~40 s pour le total, au-delà des 30 s.
  test.slow();
  for (const [url, name, target] of [
    ['/fr/varietes/quickfire/', 'Retour : Catalogue', /\/fr\/varietes\/$/],
    ['/fr/varietes/classements/', 'Retour : Catalogue', /\/fr\/varietes\/$/],
    ['/fr/varietes/classements/meilleurs-gouts/', 'Retour : Classements', /\/fr\/varietes\/classements\/$/],
    ['/fr/varietes/comparer/?ids=quickfire,rawit', 'Retour : Catalogue', /\/fr\/varietes\/$/],
    ['/fr/guide/commencer/', 'Retour : Suivre un parcours', /\/fr\/guide\/parcours\/$/],
    ['/fr/guide/page/semer-une-graine-de-piment/', 'Retour : Commencer', /\/fr\/guide\/commencer\/$/],
  ] as const) {
    await page.goto(url);
    const back = page.getByRole('link', { name, exact: true });
    expect((await back.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    expect((await back.boundingBox())!.y).toBeLessThan(60);
    await back.click();
    await expect(page).toHaveURL(target);
  }
  await page.goto('/en/varietes/quickfire/');
  await expect(page.getByRole('link', { name: 'Back: Catalogue', exact: true })).toHaveAttribute('href', '/en/varietes/');
  await page.goto('/fr/guide/');
  await expect(page.locator('.site-back')).toHaveCount(0);
  await page.goto('/fr/');
  await expect(page.locator('.site-back')).toHaveCount(0);
});

test('revenir d’une fiche retrouve les filtres et la position dans le catalogue', async ({ page }) => {
  await page.goto('/fr/varietes/', { waitUntil: 'networkidle' });
  await page.locator('.catalogue-filters__trigger').first().click();
  await page.locator('.catalogue-filters__panel').getByLabel('Doux').check();
  await expect(page).toHaveURL(/\?.+/);
  const url = page.url();
  const card = page.locator('[data-catalogue-source] [data-id]:visible').nth(4);
  await card.scrollIntoViewIfNeeded();
  const scrolled = await page.evaluate(() => window.scrollY);
  expect(scrolled).toBeGreaterThan(300);
  await card.locator('.vcard__link').click();
  await expect(page.locator('.site-back')).toBeVisible();
  // Le lien « retour » ne devient un retour arrière (qui garde filtres et position) qu'une fois le
  // script de la page exécuté, au plus tard au DOMContentLoaded ; cliquer avant suit le simple href
  // (le catalogue sans filtres). Même attente que dans show-more.spec.ts.
  await page.waitForLoadState('domcontentloaded');
  await page.locator('.site-back').click();
  await expect(page).toHaveURL(url);
  await expect(page.locator('.catalogue-filters__count')).toBeVisible();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(300);
});

test('dans Mon jardin, le sous-menu garde un repère sur les écrans sans entrée propre', async ({ page }) => {
  const nav = page.locator('.app-nav');
  for (const [url, name] of [['/app/semer', 'Mes plantes'], ['/app/photo', 'Mes plantes'], ['/app/setups/nouveau', 'Mes lieux de culture']] as const) {
    await page.goto(url);
    await expect(nav.locator('[aria-current]')).toHaveCount(1);
    await expect(nav.locator('[aria-current]')).toHaveText(name);
  }
  await page.goto('/app/graines');
  await expect(nav.locator('[aria-current]')).toHaveText('Mes graines');
});

test('ergonomie : commandes d’au moins 44 px, texte d’au moins 14 px, aucun écran vide sans action', async ({ page }) => {
  for (const url of ['/fr/varietes/quickfire/', '/fr/varietes/pepper-x/', '/fr/varietes/comparer/?ids=quickfire,rawit', '/fr/recherche/?q=reaper', '/app/graines', '/app/photo', '/app/reglages']) {
    await page.goto(url, { waitUntil: 'networkidle' });
    const problems = await page.evaluate(() => {
      const found: string[] = [];
      const visible = (el: Element) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden'; };
      for (const el of document.querySelectorAll('button, summary, select, a')) {
        if (!visible(el)) continue;
        const style = getComputedStyle(el);
        // Un lien dans une phrase se lit avec elle ; une carte entière cliquable porte son lien étiré.
        if (el.tagName === 'A' && (style.display === 'inline' || el.matches('.vcard__link, .entry-card__title a, .step-card__title, .image-credit'))) continue;
        if (el.getBoundingClientRect().height < 43.5) found.push(`cible ${el.tagName} « ${el.textContent?.trim().slice(0, 30)} »`);
      }
      const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (texts.nextNode()) {
        const el = texts.currentNode.parentElement!;
        if (!texts.currentNode.textContent?.trim() || !visible(el) || el.closest('.hero__badge')) continue;
        if (parseFloat(getComputedStyle(el).fontSize) < 13.9) found.push(`texte « ${texts.currentNode.textContent.trim().slice(0, 30)} »`);
      }
      return [...new Set(found)];
    });
    expect(problems, url).toEqual([]);
  }
  await page.goto('/app/graines');
  await expect(page.getByRole('link', { name: 'Choisir dans le catalogue' }).first()).toHaveAttribute('href', '/fr/varietes/');
  await page.goto('/app/photo');
  await expect(page.getByRole('link', { name: 'J’ai semé' })).toHaveAttribute('href', '/app/semer');
  await page.goto('/app/semer');
  await expect(page.getByRole('tab', { name: 'Catalogue' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('.sow__varieties button').first()).toBeVisible();
});

test('sur une carte du catalogue, toucher la photo ouvre la fiche, jamais la source de l’image', async ({ page }) => {
  await page.goto('/fr/varietes/');
  const card = page.locator('[data-catalogue-source] .vcard').first();
  await expect(card.locator('a.image-credit')).toHaveCount(0);
  // Le cartouche laisse passer le toucher : on touche à sa place exacte, comme un doigt.
  await card.locator('.image-credit').evaluate((el) => el.scrollIntoView({ block: 'center' }));
  const box = (await card.locator('.image-credit').boundingBox())!;
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await expect(page).toHaveURL(/\/fr\/varietes\/[^/]+\/$/);
});

test('les extraits de recherche ne reprennent ni les boutons ni les crédits', async ({ page }) => {
  await page.goto('/fr/recherche/?q=reaper', { waitUntil: 'networkidle' });
  const text = await page.locator('main').innerText();
  expect(text).not.toMatch(/CC BY|Comparer\.|Ça m’intéresse/);
});
