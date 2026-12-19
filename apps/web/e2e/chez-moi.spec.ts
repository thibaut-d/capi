import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// Porte B du moteur (spec moteur § 7.1, plan tâche 13) : l'écran « Chez moi » sans profil (la seule
// question : la ville), puis avec Lyon et des réglages de force et de goût. Captures mobiles 390 px
// (viewport du projet), à relire par le propriétaire ; axe sans violation sur les deux états.

const axe = async (page: import('@playwright/test').Page) => {
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(results.violations.map((v) => `${v.id} : ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
};

test('sans profil : « Où cultives-tu ? » et rien d’autre', async ({ page }) => {
  await page.goto('/app/chez-moi');
  await expect(page.getByRole('heading', { name: 'Où cultives-tu ?' })).toBeVisible();
  await expect(page.locator('.vcard')).toHaveCount(0);
  await axe(page);
  await expect(page).toHaveScreenshot('chez-moi-ville.png', { fullPage: true, maxDiffPixelRatio: 0.02 });
});

test('Lyon, force doux → fort, goût à partir de « Bon » : la liste se range', async ({ page }) => {
  // La liste « Possible chez toi » grandit avec le catalogue (près de 1 000 fiches) : l'analyse axe de
  // la page rangée dépasse les 30 s par défaut depuis le lot 50 de l'usine à fiches.
  test.setTimeout(60_000);
  await page.goto('/app/chez-moi');
  await page.getByLabel('Ta ville').fill('Lyon');
  await page.getByRole('button', { name: 'Lyon (FR)' }).click();
  await expect(page.getByText("D'après Lyon")).toBeVisible();
  await expect(page.getByRole('region', { name: 'Possible chez toi' })).toBeVisible();
  await page.getByRole('button', { name: /Force/ }).click();
  await page.getByRole('checkbox', { name: /Doux/ }).check();
  await page.getByRole('checkbox', { name: /Fort/ }).check();
  await page.getByRole('button', { name: 'Fermer' }).click();
  await page.getByRole('button', { name: /Goût/ }).click();
  await page.getByRole('radio', { name: 'Bon', exact: true }).check();
  await page.getByRole('button', { name: 'Fermer' }).click();

  await expect(page.getByRole('button', { name: /Force/ })).toContainText('Doux → Fort');
  await expect(page.getByRole('button', { name: /Goût/ })).toContainText('Bon → Exceptionnel');
  await axe(page);
  // Les onglets et le sommaire sont fixes : ils tomberaient au milieu d'une capture du contenu.
  await page.addStyleTag({ content: '.site-nav, .toc-sheet { visibility: hidden; }' });
  // Écran visible seulement : la page entière s'allonge à chaque lot de fiches et cassait la
  // capture sans que la mise en page ait changé (lots 5 et 6 de l'usine).
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(page).toHaveScreenshot('chez-moi-lyon.png', { maxDiffPixelRatio: 0.02 });
});

test('Mon jardin garde tous les choix visibles après défilement sur mobile', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 560 });
  await page.goto('/app/');
  await page.getByLabel('Ta ville').fill('Lyon');
  await page.getByRole('button', { name: 'Lyon (FR)' }).click();
  for (const [name, position, count] of [['Goût', 'start', 6], ['Force', 'center', 4]] as const) {
    const trigger = page.getByRole('button', { name: new RegExp(name) });
    await trigger.evaluate((el, block) => el.scrollIntoView({ block }), position);
    const y = await page.evaluate(() => window.scrollY);
    await trigger.click();
    const dialog = page.getByRole('dialog', { name });
    const choices = dialog.locator('input');
    await expect(choices).toHaveCount(count);
    for (const choice of await choices.all()) await expect(choice).toBeInViewport({ ratio: 1 });
    await expect(dialog.getByRole('button', { name: 'Fermer' })).toBeInViewport({ ratio: 1 });
    await page.keyboard.press('Escape');
    await expect(trigger).toBeFocused();
    expect(await page.evaluate(() => window.scrollY)).toBe(y);
  }
  await page.setViewportSize({ width: 560, height: 320 });
  await page.getByRole('button', { name: /Goût/ }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('radio', { name: 'Exceptionnel' }).check();
  await expect(dialog.getByRole('button', { name: 'Fermer' })).toBeInViewport({ ratio: 1 });
});

test('les trois portraits du jardin reprennent les vignettes et les crédits du catalogue', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/app/');
  await page.getByLabel('Ta ville').fill('Lyon');
  await page.getByRole('button', { name: 'Lyon (FR)' }).click();
  for (const id of ['corbaci', 'espelette-gorria', 'poblano-ancho']) {
    const card = page.locator(`.chez-moi [data-id="${id}"]`).first();
    const image = card.locator('img');
    await expect(image).toHaveAttribute('src', `/images/varieties/${id}/hero-640.webp`);
    await expect(image).toHaveAttribute('alt', /.+/);
    await expect(card.locator('.image-credit')).toHaveText(/.+/);
    await expect(card.locator('.engine-line')).toHaveText(/.+/);
  }
  const extra = page.locator('.chez-moi details').first();
  await expect(extra.locator('summary')).toBeVisible();
  await expect(page.locator('.chez-moi details article')).toHaveCount(0);
  await extra.locator('summary').click();
  await expect(extra.locator('article').first()).toBeVisible();
  await extra.locator('summary').click();
  await expect(extra.locator('article')).toHaveCount(0);

  const first = page.locator('.chez-moi .vcard:visible img').first();
  await first.scrollIntoViewIfNeeded();
  await expect.poll(() => first.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
