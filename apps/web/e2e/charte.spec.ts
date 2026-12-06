import { expect, test, type Page } from '@playwright/test';

// Homogénéité du rendu (docs/design/charte-graphique.md) : un écart de style sur n'importe quel écran fait échouer
// le test, pour qu'aucun composant ne garde l'ancien design sans qu'on le voie.
const PAGES = [
  '/fr/', '/fr/varietes/', '/fr/varietes/quickfire/', '/fr/varietes/pepper-x/', '/fr/varietes/classements/', '/fr/varietes/classements/meilleurs-gouts/',
  '/fr/varietes/comparer/?ids=aji-charapita,carolina-reaper,quickfire', '/fr/guide/', '/fr/guide/commencer/', '/fr/guide/page/semer-une-graine-de-piment/',
  '/fr/recherche/?q=reaper', '/fr/glossaire/', '/fr/page-inexistante/', '/app/', '/app/chez-moi', '/app/graines', '/app/lieux', '/app/setups/nouveau', '/app/reglages', '/app/semer', '/app/photo',
];

const ecarts = (page: Page) => page.evaluate(() => {
  const found = new Set<string>();
  const label = (el: Element) => `${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]}`;
  const emoji = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{26FF}\u{2B50}\u{2764}]/u;
  const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) {
    if (emoji.test(texts.currentNode.textContent ?? '')) found.add(`emoji : ${label(texts.currentNode.parentElement!)}`);
  }
  for (const el of document.body.querySelectorAll('*')) {
    if (el.getClientRects().length === 0) continue;
    const s = getComputedStyle(el);
    if (/^H[1-3]$/.test(el.tagName) && !/Montserrat|Kaushan/.test(s.fontFamily)) found.add(`titre hors charte : ${label(el)}`);
    if (el.matches('a, button, summary, .chip, .status')) {
      if (parseFloat(s.borderTopLeftRadius) >= 20 && !el.closest('.site-nav')) found.add(`pilule : ${label(el)}`);
      if (parseFloat(s.borderTopWidth) >= 2) found.add(`bord épais : ${label(el)}`);
      const bg = s.backgroundColor;
      if (/rgb\(233, 164, 0\)/.test(bg)) found.add(`fond jaune : ${label(el)}`);
    }
    if (s.boxShadow !== 'none' && !el.closest('.site-nav, .toc-sheet, .hero__badge')) found.add(`ombre : ${label(el)}`);
  }
  return [...found];
});

for (const url of PAGES) {
  test(`charte respectée : ${url}`, async ({ page }) => {
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForTimeout(150);
    expect(await ecarts(page)).toEqual([]);
  });
}

test('une page déjà visitée est servie à jour après un déploiement, et reste lisible hors ligne', async ({ page, context }) => {
  // Installation du service worker (~400 fichiers de pré-cache) : 2,4 s au repos, 14 s sous charge
  // (mesuré le 2026-12-06). On attend l'état observable ; seul le plafond du test s'élargit.
  test.slow();
  let deployed = false;
  await context.route(/\/fr\/varietes\/quickfire\/(index\.html)?$/, async (route) => {
    const response = await route.fetch();
    if (!deployed) return route.fulfill({ response });
    const body = (await response.text()).replace('<html lang="fr"', '<html data-deploy="nouveau" lang="fr"');
    return route.fulfill({ response, body });
  });
  await page.goto('/fr/varietes/quickfire/', { waitUntil: 'networkidle' });
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true);
  await page.reload({ waitUntil: 'networkidle' });
  deployed = true;
  await page.goto('/fr/varietes/quickfire/', { waitUntil: 'networkidle' });
  await expect(page.locator('html')).toHaveAttribute('data-deploy', 'nouveau');

  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Quickfire');
  await context.setOffline(false);
});
