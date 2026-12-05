import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { settle } from './settle';

// Les écrans des pilotes du guide visuel (spec « guide visuel pilotes », § 2 et § 4), à 390 px
// (playwright.config.ts). La barre de navigation fixe est masquée pour les captures pleine page :
// sinon elle flotte au milieu de l'image.
const HIDE_FIXED = '.site-nav, .toc-sheet, .compare-bar { visibility: hidden; }';

const THINGS = ['perlite', 'vermiculite', 'pouzzolane', 'pierre-ponce', 'fibre-de-coco', 'billes-d-argile', 'biochar', 'lombricompost', 'bti'];
const BEASTS = ['sciaride', 'collembole', 'enchytreide', 'stratiolaelaps-scimitus', 'steinernema-feltiae', 'puceron', 'aleurode', 'tetranyque', 'coccinelle'];

const PAGES = [
  '/fr/guide/',
  '/fr/guide/explorer/',
  '/fr/guide/pot-et-sol/',
  '/fr/guide/pot-et-sol/perlite/',
  '/fr/guide/pot-et-sol/billes-d-argile/',
  '/fr/guide/betes/',
  '/fr/guide/betes/sciaride/',
  '/fr/guide/page/est-ce-vraiment-un-ravageur/',
  '/fr/guide/page/perlite-pouzzolane-ou-pierre-ponce/',
];

async function stable(page: Page, url: string) {
  await page.goto(url);
  await page.addStyleTag({ content: HIDE_FIXED });
  await settle(page);
}

for (const url of PAGES) {
  test(`axe : ${url}`, async ({ page }) => {
    await page.goto(url);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    // Les détails repliés sont ouverts : axe analyse aussi leur contenu.
    await page.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true; }));
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(results.violations).toEqual([]);
  });
}

test('toutes les fiches de choses et de bêtes sont construites avec leur photo', async ({ page }) => {
  for (const [folder, ids] of [['pot-et-sol', THINGS], ['betes', BEASTS]] as const) {
    for (const id of ids) {
      await page.goto(`/fr/guide/${folder}/${id}/`);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      const hero = page.locator('.thing-hero img, .beast-hero img');
      expect(await hero.evaluate((image) => (image as HTMLImageElement).naturalWidth), id).toBeGreaterThan(0);
    }
  }
});

test('accueil : cinq boutons, aucun autre lien dans la page au-dessus de la ligne de flottaison', async ({ page }) => {
  await stable(page, '/fr/guide/');
  const buttons = page.locator('main .image-button');
  await expect(buttons).toHaveCount(5);
  const links = page.locator('main a');
  for (const link of await links.all()) {
    if (await link.evaluate((el) => !el.classList.contains('image-button'))) await expect(link).not.toBeInViewport();
  }
  await expect(buttons.nth(4)).toBeInViewport();
});

test('Explorer : cinq familles, plus aucun chapitre « En préparation »', async ({ page }) => {
  await stable(page, '/fr/guide/explorer/');
  await expect(page.locator('details.family')).toHaveCount(5);
  for (const family of await page.locator('details.family').all()) await family.locator('summary').click();
  await expect(page.locator('.chapter--soon')).toHaveCount(0);
});

test('catalogue : neuf fiches, le filtre « Aérer » masque le lombricompost', async ({ page }) => {
  await stable(page, '/fr/guide/pot-et-sol/');
  await expect(page.locator('[data-thing-card]')).toHaveCount(9);
  await expect(page).toHaveScreenshot('pilotes-catalogue.png', { fullPage: true, maxDiffPixelRatio: 0.02 });
  await page.getByRole('button', { name: 'Aérer', exact: true }).click();
  await expect(page.locator('[data-thing-card][data-id="lombricompost"]')).toBeHidden();
  await expect(page.locator('[data-thing-card][data-id="perlite"]')).toBeVisible();
  await expect(page).toHaveScreenshot('pilotes-catalogue-aerer.png', { fullPage: true, maxDiffPixelRatio: 0.02 });
});

test('catalogue : des filtres sans résultat disent « Aucune fiche », « Tout afficher » rétablit tout', async ({ page }) => {
  await stable(page, '/fr/guide/pot-et-sol/');
  await page.getByRole('button', { name: 'Aérer', exact: true }).click();
  await page.getByRole('button', { name: 'Sol vivant' }).click();
  // Aérer + sol vivant : aucune fiche ne porte les deux (si le contenu change, ce test le dit).
  await expect(page.getByText('Aucune fiche pour ces choix')).toBeVisible();
  await expect(page.locator('[data-thing-card]:visible')).toHaveCount(0);
  await expect(page).toHaveScreenshot('pilotes-catalogue-vide.png', { maxDiffPixelRatio: 0.02 });
  await page.getByRole('button', { name: 'Tout afficher' }).click();
  await expect(page.locator('[data-thing-card]:visible')).toHaveCount(9);
  await expect(page.getByText('Aucune fiche pour ces choix')).toBeHidden();
});

test('fiche perlite : repère de sécurité visible, « En savoir plus » replié', async ({ page }) => {
  await stable(page, '/fr/guide/pot-et-sol/perlite/');
  await expect(page.locator('.safety-note summary')).toBeVisible();
  const more = page.locator('details.details');
  await expect(more).toHaveJSProperty('open', false);
  await expect(more.locator('.details__body')).toBeHidden();
  await expect(page).toHaveScreenshot('pilotes-perlite.png', { fullPage: true, maxDiffPixelRatio: 0.02 });
  await more.locator('summary').click();
  await expect(more.locator('.details__body')).toBeVisible();
  await expect(page).toHaveScreenshot('pilotes-perlite-ouverte.png', { fullPage: true, maxDiffPixelRatio: 0.02 });
});

test('liste des bêtes : quatorze fiches', async ({ page }) => {
  await stable(page, '/fr/guide/betes/');
  await expect(page.locator('main a[href^="/fr/guide/betes/"]')).toHaveCount(14);
  await expect(page).toHaveScreenshot('pilotes-betes.png', { fullPage: true, maxDiffPixelRatio: 0.02 });
});

test('fiche sciaride : verdict « À surveiller » en texte', async ({ page }) => {
  await stable(page, '/fr/guide/betes/sciaride/');
  await expect(page.locator('.beast-roles').getByText('À surveiller').first()).toBeVisible();
  await expect(page).toHaveScreenshot('pilotes-sciaride.png', { fullPage: true, maxDiffPixelRatio: 0.02 });
});

test('étape des sosies : cinq cartes, cinq verdicts en texte', async ({ page }) => {
  await stable(page, '/fr/guide/page/est-ce-vraiment-un-ravageur/');
  const cards = page.locator('#compare .lookalike');
  await expect(cards).toHaveCount(5);
  await expect(cards.locator('.lookalike__verdict')).toHaveText([/À surveiller/, /Sans danger/, /Sans danger/, /Utile/, /Sans danger/]);
  await expect(page).toHaveScreenshot('pilotes-sosies.png', { fullPage: true, maxDiffPixelRatio: 0.02 });
});

// Le nom latin et les « Autres noms » sont dans un `<details>` replié : Pagefind doit tout de même les indexer.
test('Pagefind trouve une fiche par son nom latin et par un synonyme replié', async ({ page }) => {
  await page.goto('/fr/guide/');
  const find = (term: string) => page.evaluate(async (query) => {
    const entry = '/pagefind/pagefind.js';
    const pagefind = await import(/* @vite-ignore */ entry);
    const search = await pagefind.search(query);
    return Promise.all(search.results.map(async (r: { data: () => Promise<{ url: string }> }) => (await r.data()).url));
  }, term);
  expect(await find('LECA')).toContain('/fr/guide/pot-et-sol/billes-d-argile/');
  expect(await find('hydrobilles')).toContain('/fr/guide/pot-et-sol/billes-d-argile/');
  expect(await find('Steinernema feltiae')).toContain('/fr/guide/betes/steinernema-feltiae/');
});
