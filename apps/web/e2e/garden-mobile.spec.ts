import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 320, height: 680 } });

test('une place propose les actions à côté du choix et oublie le choix masqué', async ({ page }) => {
  await page.goto('/app/setups/nouveau');
  await page.getByLabel('Nom').fill('Balcon');
  await page.getByLabel('Volume (L)').fill('10');
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await page.getByText('Balcon', { exact: true }).first().click();
  await page.locator('.slot-card button').first().click();
  await page.getByRole('tab', { name: 'Catalogue' }).click();
  const choices = page.locator('.slot-choice');
  await expect(choices).toHaveCount(12);
  await page.getByRole('button', { name: 'Voir plus', exact: true }).click();
  await expect(choices).toHaveCount(24);
  await choices.nth(11).getByRole('button').click();
  await expect(choices.nth(11).locator('.slot-sheet__actions')).toBeInViewport({ ratio: 1 });
  await page.getByRole('searchbox').fill('espelette');
  const button = page.getByRole('button', { name: 'Espelette Gorria' });
  await button.click();
  const selected = choices.filter({ has: button });
  await expect(selected.locator('img')).toHaveAttribute('src', /espelette-gorria/);
  await expect(selected.getByRole('link')).toHaveAttribute('href', '/fr/varietes/espelette-gorria/');
  await expect(selected.getByText('Ajouter aux candidats')).toBeVisible();
  expect((await selected.boundingBox())!.height).toBeLessThan(560);
  await page.getByRole('tab', { name: 'Envies' }).click();
  await expect(page.locator('.slot-sheet__actions')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('du portrait aux plantes passées, même après la dernière culture', async ({ page }) => {
  test.slow();
  await page.goto('/fr/varietes/espelette-gorria/');
  const seeds = page.locator('.fiche__seeds');
  await seeds.getByRole('button', { name: 'Ça m’intéresse' }).click();
  await seeds.getByRole('link', { name: 'Voir Mes graines' }).click();
  await expect(page.locator('.seeds-list img')).toHaveAttribute('src', /espelette-gorria/);
  for (let i = 0; i < 2; i++) {
    await page.goto('/app/semer');
    const choice = page.getByRole('button', { name: 'Espelette Gorria', exact: true });
    await expect(choice.locator('img')).toHaveAttribute('src', /espelette-gorria/);
    await choice.click();
    await page.getByRole('tab', { name: 'Catalogue' }).click();
    const save = page.getByRole('button', { name: 'Enregistrer le semis' });
    await expect(save).toBeDisabled();
    await page.locator('.sow input').first().fill('espelette');
    await choice.click();
    await save.click();
    await expect(page.locator('.plant-screen__timeline')).toBeVisible();
    await expect(page).toHaveURL(/\/app\/#\/plantes\/[\w-]+$/);
    await page.reload();
    await expect(page.locator('.plant-screen__timeline')).toContainText('Semé');
  }
  await page.goto('/app/photo');
  for (const n of [1, 2]) await expect(page.getByRole('button', { name: `Espelette Gorria · Plant ${n}` })).toBeVisible();
  await page.goto('/app/');
  for (const n of [1, 2]) {
    await page.locator('.wall__plant a').first().click();
    await page.locator('summary').filter({ hasText: 'Terminer' }).click();
    await page.getByRole('button', { name: 'Terminer' }).click();
    await expect(page.locator('.past-plants a')).toHaveCount(n);
  }
  await page.getByText('Plantes passées').click();
  await page.locator('.past-plants a').first().click();
  await expect(page.getByText('Culture terminée')).toBeVisible();
  await expect(page.locator('.plant-screen__timeline')).toContainText('Semé');
  await expect(page.locator('.plant-screen button, .plant-screen a[href*="photo"]')).toHaveCount(0);
});

test('une étagère garde la mesure saisie et la fibre de coco après rechargement', async ({ page }) => {
  await page.goto('/app/setups/nouveau');
  await page.getByLabel(/Partir d.un modèle/).selectOption('etagere-led-coco');
  await expect(page.getByRole('checkbox', { name: 'Fibre de coco' })).toBeChecked();
  const height = page.getByLabel('Hauteur disponible (cm)');
  await expect(height).toHaveValue('');
  await height.fill('0');
  await page.getByLabel('Environnement').selectOption('openAir');
  await expect(height).toHaveCount(0);
  await page.getByLabel('Environnement').selectOption('shelf');
  await expect(height).toHaveValue('');
  await height.fill('48,5');
  const light = page.getByLabel('Lumière', { exact: true });
  const ppfd = page.getByLabel(/au niveau des feuilles/);
  await ppfd.fill('0');
  await light.selectOption('sun');
  await expect(ppfd).toHaveCount(0);
  await light.selectOption('led');
  await expect(ppfd).toHaveValue('');
  await ppfd.fill('400,5');
  await page.getByLabel('Nom').fill('Étagère haute');
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await page.getByRole('link', { name: 'Étagère haute' }).click();
  await expect(page.getByText('Hauteur disponible · 48,5 cm')).toBeVisible();
  await page.reload();
  await page.getByText('Hauteur disponible · 48,5 cm').click();
  await expect(page.getByText('Lumière reçue · 400,5 µmol/m²/s')).toBeVisible();
  await height.fill('55');
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(page.getByText('Hauteur disponible · 55 cm')).toBeVisible();
  await page.reload();
  await expect(page.getByText('Hauteur disponible · 55 cm')).toBeVisible();
  await page.getByText('Lumière reçue · 400,5 µmol/m²/s').click();
  await ppfd.fill('-1');
  const saveLight = page.getByRole('button', { name: 'Enregistrer la lumière' });
  await saveLight.click();
  await expect(page.getByText(/Indique une mesure supérieure/)).toBeVisible();
  await ppfd.clear();
  await saveLight.click();
  await expect(page.getByText('Indiquer la lumière reçue')).toBeVisible();
  await page.reload();
  await expect(page.getByText('Indiquer la lumière reçue')).toBeVisible();
  await expect(page.getByText('Hauteur disponible · 55 cm')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('la serre affiche ses hypothèses quand on active le choix', async ({ page }) => {
  await page.goto('/app/chez-moi');
  await page.getByLabel('Ta ville').fill('Lyon');
  await page.getByRole('button', { name: 'Lyon (FR)' }).click();
  const shelter = page.getByRole('button', { name: /une serre ou un abri/i });
  await shelter.click();
  const note = page.locator('.chez-moi__head').getByText(/Le calcul ajoute 2 °C aux moyennes et aux températures de nuit/);
  await expect(note).toBeVisible();
  await expect(note).toContainText('limites liées au gel de 21 jours');
  const effect = page.getByText('Effet estimé à Lyon');
  await effect.click();
  await expect(page.getByText(/Début de saison ·/)).toBeVisible();
  await expect(page.getByText('Fin de saison · 21 jours plus tard')).toBeVisible();
  const toggle = () => shelter.evaluate((element) => {
    const style = getComputedStyle(element, '::after');
    return { track: style.backgroundColor, thumb: style.backgroundImage };
  });
  const active = await toggle();
  expect(active.track).not.toBe('rgba(0, 0, 0, 0)');
  expect(active.thumb).toContain('radial-gradient');
  await shelter.click();
  await expect(note).toHaveCount(0);
  await expect(effect).toHaveCount(0);
  expect((await toggle()).thumb).not.toBe(active.thumb);
  const early = page.getByRole('button', { name: /semer tôt sous lampe/i });
  await early.click();
  const gain = page.locator('.chez-moi__head').getByText(/150 degrés-jours/);
  await expect(gain).toBeVisible();
  await early.click();
  await expect(gain).toHaveCount(0);
});

test('le parcours guidé garde les mesures et revient au formulaire avant tout enregistrement', async ({ page }) => {
  await page.goto('/app/setups/nouveau');
  const click = (name: string) => page.getByRole('button', { name, exact: true }).click();
  await click('Me guider en 3 étapes');
  await expect(page.getByRole('button', { name: 'Tente', exact: true })).toBeInViewport({ ratio: 1 });
  await click('Tente');
  await click('Continuer');
  const height = page.getByLabel('Hauteur disponible (cm)');
  await height.fill('0');
  await click('Continuer');
  await expect(page.getByRole('alert')).toBeVisible();
  await height.fill('85,5');
  await click('Continuer');
  await click('Retour');
  await expect(height).toHaveValue('85,5');
  await click('Continuer');
  await click('Revoir mes choix');
  await expect(page.getByLabel('Environnement')).toHaveValue('tent');
  await expect(height).toHaveValue('85,5');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
