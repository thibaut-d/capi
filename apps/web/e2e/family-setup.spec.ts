import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 320, height: 680 } });

test('7 Pot garde ses sept cartes après le tri et les membres renvoient à la famille', async ({ page }) => {
  await page.goto('/fr/varietes/familles/7-pot/');
  await page.getByText('Comparer la hauteur et la force').click();
  await expect(page.getByText(/4 fiches sur 7/)).toBeVisible();
  await expect(page.getByText(/7 fiches sur 7/)).toBeVisible();
  await page.getByRole('combobox', { name: 'Trier' }).selectOption('heat');
  const cards = page.locator('[data-catalogue-source] [data-id]:visible');
  await expect(cards).toHaveCount(7);
  await expect(page.locator('[data-id="7-pot-elizabeth"]')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await page.goto('/fr/varietes/7-pot-douglah/');
  await page.locator('.family-link a').click();
  await expect(page).toHaveURL(/familles\/7-pot\//);
});

test('comparer ne modifie rien, choisir un balcon garde le nom et enlève la lampe', async ({ page }) => {
  await page.goto('/app/setups/nouveau');
  await page.getByLabel('Nom').fill('Au sud');
  await page.getByText('Comparer les installations').click();
  await expect(page.getByLabel('Lumière', { exact: true })).toHaveValue('led');
  await page.getByRole('button', { name: 'Choisir Balcon en pot' }).click();
  await expect(page.getByLabel('Nom')).toHaveValue('Au sud');
  await expect(page.getByLabel('Lumière', { exact: true })).toHaveValue('sun');
  await expect(page.getByLabel(/Hauteur disponible/)).toHaveCount(0);
  await expect(page.getByRole('checkbox', { name: 'Terreau', exact: true })).toBeChecked();
});

test('Rocoto garde le second lot au retour de la fiche', async ({ page }) => {
  await page.goto('/fr/varietes/familles/rocoto/');
  const cards = page.locator('[data-catalogue-source] [data-id]:visible');
  const more = page.locator('[data-catalogue-more] button');
  await expect(more).toBeVisible();
  await expect(cards).toHaveCount(24);
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  const color = page.getByRole('button', { name: 'Couleur', exact: true });
  expect(await color.evaluate((button) => {
    const range = document.createRange();
    range.selectNodeContents(button);
    return range.getClientRects().length;
  })).toBe(1);
  await more.click();
  await expect(cards).toHaveCount(47);
  await expect(page.locator('[data-id="rocopica"]')).toHaveCount(0);
  await expect(page).toHaveURL(/voir=48/);
  const last = cards.last();
  const id = await last.getAttribute('data-id');
  await last.locator('a').first().click();
  await expect(page).toHaveURL(new RegExp('/varietes/' + id + '/'));
  await page.goBack();
  await expect(cards).toHaveCount(47);
  await expect(more).toHaveCount(0);
});

test('budget et temps restent indépendants et propres à chaque modèle', async ({ page }) => {
  await page.goto('/app/setups/nouveau');
  await page.getByText('Comparer les installations').click();
  await page.getByText('Tes limites', { exact: true }).click();
  await page.getByLabel('Budget de départ (€)').fill('10,5');
  await page.getByLabel('Temps disponible (min/semaine)').fill('20');
  const pot = page.locator('.card').filter({ hasText: 'Balcon en pot' });
  await pot.getByText('Tes estimations').click();
  await page.getByLabel('Achats pour Balcon en pot (€)').fill('11');
  await page.getByLabel('Entretien pour Balcon en pot (min/semaine)').fill('20');
  await expect(pot.getByText('Au-dessus de ta limite')).toBeVisible();
  await expect(pot.getByText('Dans ta limite')).toBeVisible();
  await expect(pot.getByText(/Prévois 0,5 € de plus/)).toBeVisible();
  const lock = page.getByLabel('Garder ce budget');
  await lock.check();
  await expect(page.getByLabel('Budget de départ (€)')).not.toBeEditable();
  await expect(pot.getByText(/réduis les achats de 0,5 €/)).toBeVisible();
  await expect(page.getByLabel('Temps disponible (min/semaine)')).toBeEditable();
  await lock.uncheck();
  await expect(page.getByLabel('Budget de départ (€)')).toBeEditable();
  const garden = page.locator('.card').filter({ hasText: 'Jardin en pleine terre' });
  await garden.getByText('Tes estimations').click();
  await expect(garden.getByText('Estimation manquante')).toHaveCount(2);
  await expect(page.getByLabel('Budget de départ (€)')).toHaveValue('10,5');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('comparer deux modèles laisse le formulaire et les limites en place', async ({ page }) => {
  await page.goto('/app/setups/nouveau');
  await page.getByLabel('Nom').fill('Au sud');
  await page.getByText('Comparer les installations').click();
  await page.getByText('Tes limites', { exact: true }).click();
  await page.getByLabel('Budget de départ (€)').fill('15');
  await page.getByLabel('Garder ce budget').check();
  const select = page.getByLabel('Comparer avec');
  await select.selectOption('balcon-en-pot');
  const garden = page.locator('.card').filter({ hasText: 'Jardin en pleine terre' });
  await expect(garden.getByText('Balcon → Jardin')).toBeVisible();
  await expect(garden.getByText('Pot → Pleine terre')).toBeVisible();
  await select.selectOption('etagere-led-coco');
  await expect(garden.getByText('LED → Soleil')).toBeVisible();
  await expect(garden.getByText('Non précisé → Jardin')).toBeVisible();
  await expect(page.getByLabel('Nom')).toHaveValue('Au sud');
  await expect(page.getByLabel('Budget de départ (€)')).not.toBeEditable();
  await expect(page.getByLabel('Lumière', { exact: true })).toHaveValue('led');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('les cinq noms voisins restent à part des membres', async ({ page }) => {
  await page.goto('/fr/varietes/familles/rocoto/');
  const group = page.locator('details').filter({ hasText: 'Noms proches à vérifier' });
  await group.locator('summary').click();
  await expect(group.getByRole('link')).toHaveCount(5);
  await expect(page.locator('[data-catalogue-source] [data-id="rocoto-grande"]')).toHaveCount(0);
  await group.getByRole('link', { name: /Grande Rojo/ }).click();
  await expect(page).toHaveURL(/varietes\/rocoto-grande\//);
});

test('la comparaison guidée respecte la lumière et le volume saisis', async ({ page }) => {
  await page.goto('/app/setups/nouveau');
  await page.getByText('Me guider en 3 étapes').click();
  await page.getByRole('button', { name: 'Étagère' }).click();
  await page.getByRole('button', { name: 'Continuer', exact: true }).click();
  await page.getByLabel('Volume (L)').fill('5');
  await page.getByLabel(/Hauteur disponible/).fill('40');
  await page.getByRole('button', { name: 'Continuer', exact: true }).click();
  await page.getByLabel('Lumière', { exact: true }).selectOption('window');
  await page.getByLabel('Orientation de la fenêtre').selectOption('SE');
  await page.getByText('Comparer avec mes choix').click();
  const shelf = page.locator('form .card').filter({ hasText: 'Étagère LED en coco' });
  await expect(shelf.getByText('Hauteur à vérifier')).toBeVisible();
  await expect(shelf.getByText('Pot plus grand · 10 L')).toBeVisible();
  await expect(shelf.getByText('Lumière différente · LED')).toBeVisible();
  await page.getByLabel('Lumière', { exact: true }).selectOption('led');
  await expect(shelf.getByText('Lumière différente · LED')).toHaveCount(0);
  await expect(page.getByLabel('Orientation de la fenêtre')).toHaveCount(0);
  await page.getByLabel(/Lumière au niveau des feuilles/).fill('350');
  await expect(shelf.getByText('Lumière du modèle non mesurée')).toBeVisible();
  await page.getByRole('button', { name: 'Retour', exact: true }).click();
  await expect(page.getByLabel('Volume (L)')).toHaveValue('5');
  await expect(page.getByLabel(/Hauteur disponible/)).toHaveValue('40');
});

test('Sugar Rush regroupe trois fiches et garde le croisement à part', async ({ page }) => {
  await page.goto('/fr/varietes/');
  await page.getByTestId('search-input').fill('Sugar Rush');
  await page.locator('.search-box .family-link a').click();
  await expect(page).toHaveURL(/familles[/]sugar-rush[/]/);
  await expect(page.locator('[data-catalogue-source] [data-id]:visible')).toHaveCount(3);
  await expect(page.locator('[data-catalogue-source] [data-id="bih-jolokia-sugar-rush"]')).toHaveCount(0);
  await expect(page.getByRole('link', { name: /Bih Jolokia/ })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

for (const [query, slug, count] of [
  ['aji fantasy', 'aji-fantasy', 2], ['Testanera', 'serie-testanera', 3], ['jalapeno', 'type-jalapeno', 18],
  ['Scotch Bonnet', 'scotch-bonnet-type', 6],
  ['Bode', 'type-bode', 2],
  ['Cheiro', 'cheiro', 7],
  ['Khang Starr', 'khang-starr', 8],
  ['Fadda', 'fadda', 13],
  ['Drax', 'drax', 16],
  ['NuMex', 'numex', 24],
  ['Habanero', 'habanero', 45],
  ['Cayenne', 'type-cayenne', 26],
  ['Bhut Jolokia', 'type-bhut-jolokia', 2],
  ['Naga', 'naga', 9],
  ['Scorpion', 'scorpion', 9],
  ['Reaper', 'reaper', 16],
  ['BBG', 'bbg', 14],
  ['Pasilla', 'pasilla', 2],
] as const) {
  test('accès à la famille ' + query + ' depuis le catalogue', async ({ page }) => {
    await page.goto('/fr/varietes/');
    await page.getByTestId('search-input').fill(query);
    await page.locator('.search-box .family-link a').click();
    await expect(page).toHaveURL(new RegExp('/familles/' + slug + '/'));
    if (count > 24) await page.locator('[data-catalogue-more] button').click();
    await expect(page.locator('[data-catalogue-source] [data-id]:visible')).toHaveCount(count);
    if (slug === 'type-jalapeno') {
      for (const id of ['jalapeno-m', 'jalapeno-ruben']) {
        await expect(page.locator(`[data-id="${id}"] a[href="/fr/varietes/${id}/"]`).first()).toBeVisible();
      }
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  });
}

test('corriger et effacer l’exposition après enregistrement du lieu', async ({ page }) => {
  await page.goto('/app/setups/nouveau');
  await page.getByLabel(/Partir d.un modèle/).selectOption('fenetre-en-pot');
  await page.getByLabel('Nom').fill('Rebord cuisine');
  await page.getByLabel('Orientation de la fenêtre').selectOption('SE');
  await page.getByRole('button', { name: 'Enregistrer', exact: true }).click();
  await page.getByRole('link', { name: 'Rebord cuisine' }).click();
  await page.getByText('Fenêtre · Sud-est').click();
  const select = page.getByLabel('Orientation de la fenêtre', { exact: true });
  const save = page.getByRole('button', { name: 'Enregistrer l’orientation' });
  await select.selectOption('W');
  await save.click();
  await expect(page.getByText('Fenêtre · Ouest')).toBeVisible();
  await page.reload();
  await page.getByText('Fenêtre · Ouest').click();
  await expect(select).toHaveValue('W');
  await select.selectOption('');
  await save.click();
  await expect(page.getByText('Indiquer l’orientation de la fenêtre')).toBeVisible();
  await page.reload();
  await page.getByText('Indiquer l’orientation de la fenêtre').click();
  await expect(select).toHaveValue('');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
