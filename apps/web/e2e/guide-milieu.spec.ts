import { expect, test, type Page } from '@playwright/test';
import { captureDirectory as CAPTURES } from './capture-directory';

// Décision du 2026-12-02 : le lieu de culture porte « Dans quoi poussent tes plants ? » et le guide s'en
// sert (« pour toi » dans Explorer, ligne de suggestion de l'accueil). Le lieu est créé par le formulaire.
const HIDE_FIXED = '.site-nav, .toc-sheet, .compare-bar { visibility: hidden; }';

async function createSetupWithCoco(page: Page) {
  await page.goto('/app/setups/nouveau');
  await page.getByLabel('Nom').fill('Tente coco');
  await page.getByRole('checkbox', { name: 'Fibre de coco' }).check();
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(page.getByRole('link', { name: 'Tente coco' })).toBeVisible();
}

test('les parcours indiquent le milieu du lieu sans cacher les autres choix', async ({ page }) => {
  await page.goto('/fr/guide/parcours/');
  await expect(page.locator('[data-path-match]:visible')).toHaveCount(0);
  await createSetupWithCoco(page);
  await page.goto('/fr/guide/parcours/');
  await expect(page.locator('[data-path-match="en-coco"]')).toBeVisible();
  await expect(page.locator('[data-path-match="en-terreau"]')).toBeHidden();
  await expect(page.locator('a[href="/fr/guide/en-terreau/"]')).toBeVisible();
});

test('le formulaire du lieu pose la question du milieu, avec « Je ne sais pas » exclusif', async ({ page }) => {
  await page.goto('/app/setups/nouveau');
  const group = page.getByRole('group', { name: 'Dans quoi poussent tes plants ?' });
  await expect(group).toBeVisible();
  await expect(group.getByText('Un mélange coco + perlite compte comme coco.')).toBeVisible();
  await group.getByRole('checkbox', { name: 'Terreau' }).check();
  await group.getByRole('checkbox', { name: 'Fibre de coco' }).check();
  await group.getByRole('checkbox', { name: 'Je ne sais pas' }).check();
  await expect(group.getByRole('checkbox', { name: 'Terreau' })).not.toBeChecked();
  await expect(group.getByRole('checkbox', { name: 'Fibre de coco' })).not.toBeChecked();
});

test('un lieu en coco : « pour toi » sur Terreau et coco dans Explorer, et la ligne de l’accueil du guide', async ({ page }) => {
  await createSetupWithCoco(page);

  await page.goto('/fr/guide/');
  const line = page.locator('.guide-suggestion a');
  await expect(line).toHaveText('Pour ton lieu en coco : ce qu’on met dans le pot');
  await expect(line).toHaveAttribute('href', '/fr/guide/pot-et-sol/');

  await page.goto('/fr/guide/explorer/');
  for (const family of await page.locator('details.family').all()) await family.locator('summary').click();
  const chapter = page.locator('.chapter', { has: page.getByRole('link', { name: 'Terreau et coco' }) });
  await expect(chapter.getByText('pour toi')).toBeVisible();
  await expect(page.locator('.chapter__foryou')).toHaveCount(1);
  // Remonté en tête de sa famille « Faire pousser » ; les autres chapitres gardent l'ordre du plan.
  await expect(page.locator('details.family').nth(1).locator('.chapter').first()).toContainText('Terreau et coco');
});

test('sans milieu, Explorer garde l’ordre du plan et aucune marque', async ({ page }) => {
  await page.goto('/fr/guide/explorer/');
  await expect(page.locator('details.family')).toHaveCount(5);
  await expect(page.locator('.chapter__foryou')).toHaveCount(0);
  await expect(page.locator('details.family').nth(1).locator('.chapter').first()).toContainText('Lumière, température et climat');
});

test('aucun mot des cartes du milieu n’est coupé, à 360 et 390 px', async ({ page }) => {
  for (const width of [360, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/app/setups/nouveau');
    await expect(page.locator('.check-card__label').first()).toBeVisible();
    // Un mot coupé en fin de ligne occuperait deux rectangles : chaque mot doit n’en avoir qu’un.
    const broken = await page.locator('.check-card__label').evaluateAll((labels) => {
      const out: string[] = [];
      for (const label of labels) {
        const node = label.firstChild as Text;
        for (const m of (node.textContent ?? '').matchAll(/\S+/g)) {
          const range = document.createRange();
          range.setStart(node, m.index ?? 0);
          range.setEnd(node, (m.index ?? 0) + m[0].length);
          if (range.getClientRects().length > 1) out.push(m[0]);
        }
      }
      return out;
    });
    expect(broken, `largeur ${width}`).toEqual([]);
  }
});

test('les crédits des photos s’ouvrent sous la question', async ({ page }) => {
  await page.goto('/app/setups/nouveau');
  const credits = page.locator('details.photo-credits');
  await credits.getByText('Photos : crédits').click();
  await expect(credits.getByRole('listitem')).toHaveCount(5);
  await expect(credits.getByRole('link', { name: 'Voir la photo' }).first()).toHaveAttribute('href', /commons\.wikimedia\.org/);
});

test.describe('captures pour relecture', () => {
  test.use({ deviceScaleFactor: 2 });
  test('la question du milieu, puis Explorer avec « pour toi »', async ({ page }) => {
    await page.goto('/app/setups/nouveau');
    await page.addStyleTag({ content: HIDE_FIXED });
    const group = page.getByRole('group', { name: 'Dans quoi poussent tes plants ?' });
    await group.getByRole('checkbox', { name: 'Fibre de coco' }).check();
    await group.getByRole('checkbox', { name: 'Terreau' }).check();
    await group.scrollIntoViewIfNeeded();
    await page.screenshot({ path: `${CAPTURES}/09-question-milieu.png`, fullPage: true });

    await createSetupWithCoco(page);
    await page.goto('/fr/guide/explorer/');
    await page.addStyleTag({ content: HIDE_FIXED });
    await page.locator('details.family').nth(1).locator('summary').click();
    await expect(page.locator('.chapter__foryou')).toHaveCount(1);
    await page.screenshot({ path: `${CAPTURES}/10-explorer-pour-toi.png`, fullPage: true });
  });
});
