import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const route = '/guide/page/ma-region-mois-par-mois-le-calendrier-climatique/';

test('le calendrier donne les normales de la ville, avec station et provenance', async ({ page }) => {
  await page.goto('/fr' + route);
  const search = page.getByRole('searchbox', { name: 'Cherche une ville de référence' });
  await search.fill('Lyon');
  await page.getByRole('button', { name: 'Lyon · FR', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Lyon · FR' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Lyon · FR' })).toBeFocused();
  await expect(page.getByRole('table').getByRole('row')).toHaveCount(13);
  await expect(page.getByRole('rowheader', { name: 'janvier' })).toBeVisible();
  await expect(page.getByText('Nuits moyennes', {exact: false})).toContainText('juin, juillet, août et septembre');
  await page.getByText('Station et repères détaillés').click();
  await expect(page.getByText(/Source : Météo-France/)).toBeVisible();
  expect((await new AxeBuilder({page}).withTags(['wcag2a', 'wcag2aa']).analyze()).violations).toEqual([]);
});

test('le calendrier garde l’ordre des mois au sud et accepte des dates sans station', async ({ page }) => {
  await page.goto('/en' + route);
  await page.getByRole('searchbox', { name: 'Search for a reference city' }).fill('Sydney');
  await page.getByRole('button', { name: 'Sydney · AU', exact: true }).click();
  await expect(page.getByRole('rowheader').first()).toHaveText('January');
  await expect(page.getByRole('rowheader').last()).toHaveText('December');
  await page.getByText('Use my own frost dates').click();
  await page.getByLabel('Usual last frost').fill('2026-10-01');
  await page.getByLabel('Usual first frost').fill('2027-04-01');
  await expect(page.getByRole('status')).toHaveText('Between the two dates: 182 days.');
  await page.getByLabel('Usual first frost').fill('2028-04-01');
  await expect(page.getByRole('status')).toContainText('no more than a year apart');
});

test('préserve une date de gel observée quand la moyenne est arrondie à zéro', async ({page}) => {
  await page.goto('/fr' + route);
  await page.getByRole('searchbox').fill('Canton');
  await page.getByRole('button', {name: 'Canton · CN', exact: true}).click();
  await expect(page.getByText('23 décembre', {exact: true})).toBeVisible();
  await expect(page.getByText('Sans donnée', {exact: true})).toBeVisible();
  await page.getByText('Station et repères détaillés').click();
  await expect(page.getByText(/moins de 0,1/)).toBeVisible();
});

test('la géolocalisation indique la distance à la station de référence', async ({browser}) => {
  const context = await browser.newContext({
    geolocation: {latitude: 45.75, longitude: 4.85},
    permissions: ['geolocation'],
  });
  try {
    const page = await context.newPage();
    await page.goto('/fr' + route);
    await page.getByRole('button', {name: 'Utiliser ma position pour trouver une ville'}).click();
    await expect(page.getByText(/Station à environ \d+ km de ta position/)).toBeVisible();
  } finally { await context.close(); }
});

test('la saisie des dates reste disponible si les normales ne chargent pas', async ({page}) => {
  await page.route('**/climat-local.json', route => route.abort());
  await page.goto('/fr' + route);
  await expect(page.getByText('Les normales ne sont pas disponibles pour le moment.')).toBeVisible();
  await page.getByText('Utiliser mes propres dates de gel').click();
  await page.getByLabel('Dernière gelée habituelle').fill('2026-04-15');
  await page.getByLabel('Première gelée habituelle').fill('2026-11-15');
  await expect(page.getByRole('status').last()).toHaveText('Entre les deux dates : 214 jours.');
});
