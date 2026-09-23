import { expect, test } from '@playwright/test';

test("la fiche Carolina Reaper s'affiche en fr et en en", async ({ page }) => {
  await page.goto('/fr/varietes/carolina-reaper/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Carolina Reaper');
  await expect(page.getByRole('group', { name: /Goût/ })).toBeVisible();
  await page.goto('/en/varietes/carolina-reaper/');
  await expect(page.getByRole('group', { name: /Taste/ })).toBeVisible();
  // Capture de la version française (celle du brief) : on revient sur /fr/ avant de comparer.
  await page.goto('/fr/varietes/carolina-reaper/');
  await expect(page).toHaveScreenshot('variety-fr.png', { fullPage: true, maxDiffPixelRatio: 0.02 });
});

// Les sections de la maquette validée, dans leur ordre (structure v4 § 3, design § 4).
// `allTextContents` et non `allInnerTexts` : les bandeaux brossés sont mis en capitales par la CSS.
test('la fiche longue rend les sections de la maquette, dans l’ordre', async ({ page }) => {
  await page.goto('/fr/varietes/carolina-reaper/');
  expect(await page.locator('h2').allTextContents()).toEqual([
    'Identité', 'Le piment', 'La culture', 'En chiffres', 'La plante', 'Le fruit', 'Culture',
    'Ça résiste à quoi ?', 'Points forts', 'Faiblesses', 'Conseils', 'Formes et proches', 'Où trouver des graines',
  ]);
  // Un seul h1 : le nom de la variété.
  await expect(page.locator('h1')).toHaveCount(1);
  // « En chiffres » : des grandes cartes à valeur énorme, autant que la fiche a de chiffres — pas
  // un compte figé : une valeur sans provenance se retire (décision du propriétaire, 2026-09-23),
  // et la fiche en perd une carte sans que la maquette change.
  await expect(page.locator('#en-chiffres .stat-card').first()).toBeVisible();
  await expect(page.locator('#en-chiffres .stat-card')).not.toHaveCount(0);
  // Une valeur estimée porte son « ~ » **et** sa raison, dans le flux, sans ouvrir de « Détails ».
  await expect(page.locator('#en-chiffres .stat-card__value').first()).toContainText('~');
  await expect(page.locator('#en-chiffres .stat-card__note').first()).toContainText('estimé');
  // « Où trouver des graines » : trois semenciers en tête, le reste derrière le lien discret.
  await expect(page.locator('#ou-trouver .supplier')).toHaveCount(3);
  await expect(page.getByText('Classés pour l’Europe')).toBeVisible();
  // « Dehors chez toi » et « Calendrier » attendent le moteur : rien n'est inventé.
  await expect(page.getByText('Dehors chez toi')).toHaveCount(0);
});

// Règle de discrétion des détails (design § 5) : un petit lien gris, `<details>` fermé par défaut.
test('les détails sont fermés par défaut et s’ouvrent au clic', async ({ page }) => {
  await page.goto('/fr/varietes/carolina-reaper/');
  const details = page.locator('#le-piment details');
  const body = details.locator('.details__body');
  await expect(details).toHaveJSProperty('open', false);
  await expect(body).toBeHidden();
  await details.locator('summary').click();
  await expect(details).toHaveJSProperty('open', true);
  await expect(body).toBeVisible();
  await expect(body).toContainText('SHU');
});

// Pastille CC : un lien vers la page du fichier, jamais un texte mort (structure § 4.1).
test('chaque image porte sa pastille CC cliquable', async ({ page }) => {
  await page.goto('/fr/varietes/carolina-reaper/');
  const cc = page.getByRole('link', { name: /^Image : / });
  await expect(cc.first()).toHaveAttribute('href', /commons\.wikimedia\.org/);
  // Autant de pastilles que d'images rendues : la fiche n'affiche jamais une photo sans attribution.
  expect(await cc.count()).toBe(await page.locator('.fiche__column img').count());
  expect(await cc.count()).toBeGreaterThanOrEqual(1);
});

// Une photo, une fois. Le manifeste de la Reaper fait pointer héros, fruit, coupe et fleur sur un
// seul fichier Commons : la colonne de lecture ne doit en montrer qu'une occurrence (`claim` dans
// la page). Le nombre de photos suit le contenu — c'est leur unicité qui est la règle.
test('une même photo n’est jamais rendue deux fois dans la colonne de lecture', async ({ page }) => {
  await page.goto('/fr/varietes/carolina-reaper/');
  const sources = await page.locator('.fiche__column img').evaluateAll((els) => els.map((el) => (el as HTMLImageElement).getAttribute('src') ?? ''));
  expect(sources.length).toBeGreaterThanOrEqual(1);
  expect(new Set(sources).size).toBe(sources.length);
  // Les pastilles CC pointent chacune une page de fichier distincte : deux chemins qui citent la
  // même source ne peuvent donc pas se glisser dans la page.
  const credits = await page.locator('.fiche__column .figure__credit, .fiche__column .hero__credit').evaluateAll((els) => els.map((el) => el.getAttribute('href') ?? ''));
  expect(new Set(credits).size).toBe(credits.length);
});

// Le lien d'évitement : la barre de navigation commune met cinq tabulations avant le contenu.
test('le lien d’évitement saute la navigation commune', async ({ page }) => {
  await page.goto('/fr/varietes/carolina-reaper/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Aller au contenu' });
  await expect(skip).toBeFocused();
  await expect(skip).toHaveAttribute('href', '#contenu');
});

// Ordinateur (design § 4.3) : sommaire collant à gauche, colonne de lecture inchangée au centre.
test('sur ordinateur, le sommaire colle à gauche et pointe sur les sections', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/fr/varietes/carolina-reaper/');
  const toc = page.getByRole('navigation', { name: 'Sommaire' });
  await expect(toc).toBeVisible();
  await expect(toc.getByRole('link', { name: 'En chiffres' })).toHaveAttribute('href', '#en-chiffres');
  await expect(page.locator('.summary-card')).toBeVisible();
});

// Fiche « information seulement » (structure v4 § 0.1) : ni notes, ni conseils, ni semenciers —
// la raison de l'absence de graines, l'identité et ce qu'on sait, pour répondre honnêtement.
test('la fiche Pepper X dit pourquoi la graine est introuvable, sans notes', async ({ page }) => {
  await page.goto('/fr/varietes/pepper-x/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Pepper X');
  // Le sommaire d'ordinateur reprend le titre : on cible la colonne de lecture.
  await expect(page.locator('.fiche__column').getByText(/Pourquoi pas de graines/)).toBeVisible();
  await expect(page.getByRole('group', { name: /Goût/ })).toHaveCount(0);
  await expect(page.locator('#ou-trouver')).toHaveCount(0);
  await expect(page.locator('#ce-quon-sait')).toBeVisible();
});
