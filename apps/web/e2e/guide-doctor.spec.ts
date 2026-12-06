import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// Plant Doctor, écran d'entrée « Qu'est-ce que tu vois ? » (décision du 2026-12-02), à 390 px
// (playwright.config.ts). La barre de navigation fixe est masquée pour les captures pleine page.
const HIDE_FIXED = '.site-nav, .toc-sheet, .compare-bar { visibility: hidden; }';
const CAPTURES = 'C:/code/capsicum/tmp/captures-guide-pilotes';

test('le bouton « Mon plant a un problème » de l’accueil mène à l’écran, cinq groupes dans l’ordre', async ({ page }) => {
  await page.goto('/fr/guide/');
  await page.getByRole('link', { name: 'Mon plant a un problème' }).click();
  await expect(page).toHaveURL(/\/fr\/guide\/mon-plant-a-un-probleme\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText("Qu'est-ce que tu vois ?");
  await expect(page.locator('.doctor-group__title')).toHaveText(['Feuilles', 'Tiges', 'Fleurs et fruits', 'Racines et terreau', 'Petites bêtes']);
});

test('vingt-sept symptômes ouvrent une page ; aucun n’est encore « en préparation »', async ({ page }) => {
  await page.goto('/fr/guide/mon-plant-a-un-probleme/');
  const gnats = page.getByRole('link', { name: 'Petites mouches au-dessus du terreau' });
  await expect(gnats).toHaveAttribute('href', '/fr/guide/des-moucherons-au-dessus-du-terreau/');
  await expect(page.getByRole('link', { name: 'Feuilles jaunes' })).toHaveAttribute('href', '/fr/guide/page/feuilles-jaunes/');
  await expect(page.getByRole('link', { name: 'Fleurs qui tombent' })).toHaveAttribute('href', '/fr/guide/page/fleurs-qui-tombent/');
  await expect(page.getByRole('link', { name: 'Fruit noir au bout' })).toHaveAttribute('href', '/fr/guide/page/fruit-noir-au-bout/');
  await expect(page.getByRole('link', { name: 'Taches sur les feuilles' })).toHaveAttribute('href', '/fr/guide/page/taches-sur-les-feuilles/');
  await expect(page.getByRole('link', { name: 'Feuilles tordues' })).toHaveAttribute('href', '/fr/guide/page/feuilles-tordues/');
  await expect(page.getByRole('link', { name: 'Petites bêtes sous les feuilles' })).toHaveAttribute('href', '/fr/guide/page/petites-betes-sous-les-feuilles/');
  await expect(page.locator('.doctor-symptom__link')).toHaveCount(27);
  await expect(page.getByRole('link', { name: 'Feuilles collantes', exact: true })).toHaveCount(1);
  const pictures = page.locator('.doctor-symptom__link img');
  // trois symptômes n'ont pas encore d'image (TODO-IMAGES) : cloques, choc, fruits déformés
  await expect(pictures).toHaveCount(24);
  expect(await pictures.evaluateAll((images) => Promise.all(images.map(async (image) => {
    const img = image as HTMLImageElement;
    img.loading = 'eager';
    await img.decode();
    return img.naturalWidth > 0 && !!img.alt;
  })))).toEqual(Array(24).fill(true));

  await expect(page.locator('.doctor-symptom')).toHaveCount(27);
  await expect(page.getByText('En préparation')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Racines brunes' })).toHaveAttribute('href', '/fr/guide/page/racines-brunes/');

  await gnats.click();
  await expect(page).toHaveURL(/\/fr\/guide\/des-moucherons-au-dessus-du-terreau\/$/);
});

for (const id of ['feuilles-jaunes', 'fleurs-qui-tombent', 'fruit-noir-au-bout', 'taches-sur-les-feuilles', 'feuilles-tordues', 'petites-betes-sous-les-feuilles', 'feuilles-molles-qui-tombent', 'terreau-qui-reste-mouille', 'des-fleurs-mais-pas-de-fruits', 'croute-dure-ou-blanche-sur-le-terreau', 'du-vert-sur-le-terreau', 'petits-champignons-dans-le-terreau', 'tige-noire-ou-molle', 'plant-qui-ne-grandit-plus', 'tige-violette', 'fruits-fendus', 'fruits-qui-ne-murissent-pas', 'fruit-perce-ou-pique', 'trous-dans-les-feuilles', 'bords-des-feuilles-bruns', 'racines-brunes', 'feuilles-collantes', 'cloques-sous-les-feuilles', 'choc-apres-rempotage', 'coup-de-soleil-sur-les-fruits', 'fruits-deformes']) {
  test(`la page ${id} s’ouvre depuis l’écran d’entrée et passe axe`, async ({ page }) => {
    await page.goto('/fr/guide/mon-plant-a-un-probleme/');
    await page.locator(`a[href="/fr/guide/page/${id}/"]`).click();
    await expect(page).toHaveURL(new RegExp(`/fr/guide/page/${id}/$`));
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(results.violations).toEqual([]);
  });
}

test('le chapitre « Mon plant a un problème » d’Explorer ouvre le même écran', async ({ page }) => {
  await page.goto('/fr/guide/explorer/');
  for (const family of await page.locator('details.family').all()) await family.locator('summary').click();
  await page.getByRole('link', { name: 'Mon plant a un problème' }).last().click();
  await expect(page).toHaveURL(/\/fr\/guide\/mon-plant-a-un-probleme\/$/);
});

for (const url of ['/fr/guide/mon-plant-a-un-probleme/', '/en/guide/mon-plant-a-un-probleme/']) {
  test(`axe : ${url}`, async ({ page }) => {
    await page.goto(url);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(results.violations).toEqual([]);
  });
}

test('capture de l’écran, à 390 px', async ({ page }) => {
  await page.goto('/fr/guide/mon-plant-a-un-probleme/');
  await page.addStyleTag({ content: HIDE_FIXED });
  await page.locator('.doctor-group__picture, .doctor-symptom__picture').evaluateAll((images) => Promise.all(images.map((image) => { const img = image as HTMLImageElement; img.loading = 'eager'; return img.decode(); })));
  await expect(page).toHaveScreenshot('guide-plant-doctor.png', { fullPage: true, maxDiffPixelRatio: 0.02 });
});

test.describe('capture 390 × 844, échelle 2', () => {
  test.use({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  test('11-plant-doctor.png', async ({ page }) => {
    await page.goto('/fr/guide/mon-plant-a-un-probleme/');
    await page.addStyleTag({ content: HIDE_FIXED });
    await page.locator('.doctor-group__picture, .doctor-symptom__picture').evaluateAll((images) => Promise.all(images.map((image) => { const img = image as HTMLImageElement; img.loading = 'eager'; return img.decode(); })));
    await page.screenshot({ path: `${CAPTURES}/11-plant-doctor.png`, fullPage: true });
  });
});
