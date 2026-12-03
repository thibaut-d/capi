import { expect, test } from '@playwright/test';
import { settle } from './settle';

test("la fiche Carolina Reaper s'affiche en fr et en en", async ({ page }) => {
  await page.goto('/fr/varietes/carolina-reaper/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Carolina Reaper');
  await expect(page.getByRole('group', { name: /Goût/ })).toBeVisible();
  await page.goto('/en/varietes/carolina-reaper/');
  await expect(page.getByRole('group', { name: /Taste/ })).toBeVisible();
  // Capture de la version française (celle du brief) : on revient sur /fr/ avant de comparer.
  await page.goto('/fr/varietes/carolina-reaper/');
  // Le bloc « Chez toi » est une île chargée après la page : la capturer avant ou après changeait
  // la hauteur de 269 px d'une passe à l'autre.
  await expect(page.locator('#chez-toi')).toBeVisible();
  // Les onglets et le sommaire sont fixes : ils tomberaient au milieu d'une capture du contenu.
  await page.addStyleTag({ content: '.site-nav, .toc-sheet { visibility: hidden; }' });
  await settle(page);
  await expect(page).toHaveScreenshot('variety-fr.png', { fullPage: true, maxDiffPixelRatio: 0.02 });
});

// Les sections de la maquette validée, dans leur ordre (structure v4 § 3, design § 4).
// `allTextContents` et non `allInnerTexts` : les bandeaux brossés sont mis en capitales par la CSS.
test('la fiche longue rend les sections de la maquette, dans l’ordre', async ({ page }) => {
  await page.goto('/fr/varietes/carolina-reaper/');
  expect(await page.locator('h2').allTextContents()).toEqual([
    'Identité', 'Le piment', 'La culture', 'En chiffres', 'La plante', 'Le fruit', 'Culture',
    'Points forts', 'Faiblesses', 'Conseils', 'Formes et proches', 'Où trouver des graines',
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
  // Sans ville dans le profil, pas de ligne « Dehors chez toi » : un lien vers « Chez moi » (spec moteur § 7.2).
  await expect(page.getByRole('link', { name: 'Où cultives-tu ?' })).toBeVisible();
  await expect(page.getByText('Dehors chez toi')).toHaveCount(0);
});

// Porte A (spec moteur § 7.2, plan tâche 14) : un profil Lyon écrit dans la base de l'appareil, puis
// la fiche nomme Lyon, donne le verdict, le calendrier en quinzaines et la carte d'une étagère.
test('avec un profil Lyon et une étagère, la fiche dit ce que ça donne chez toi', async ({ page }) => {
  await page.goto('/fr/varietes/carolina-reaper/');
  // L'îlot a ouvert (et créé) la base : on y écrit le profil et un lieu, puis on recharge.
  await expect(page.getByRole('link', { name: 'Où cultives-tu ?' })).toBeVisible();
  await page.evaluate(async () => {
    const db = await new Promise<IDBDatabase>((ok, ko) => { const r = indexedDB.open('capi'); r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error); });
    const now = new Date().toISOString();
    await new Promise<void>((ok, ko) => {
      const tx = db.transaction(['profile', 'setups'], 'readwrite');
      tx.objectStore('profile').put({ id: 'me', schemaVersion: 1, city: { name: 'Lyon', country: 'FR' }, means: {}, updatedAt: now });
      tx.objectStore('setups').put({ id: 'etagere', name: 'Étagère du salon', blocks: { schemaVersion: 1, environment: { kind: 'shelf', usableHeightCm: 60 }, container: { kind: 'pot', volumeL: 10 }, light: { sources: [{ kind: 'led', ppfd: 450 }] } }, archived: false, createdAt: now, updatedAt: now });
      tx.oncomplete = () => ok(); tx.onerror = () => ko(tx.error);
    });
    db.close();
  });
  await page.reload();
  const island = page.locator('#chez-toi');
  await expect(island.getByText('Dehors chez toi (Lyon)')).toBeVisible();
  await expect(island.getByRole('heading', { name: 'Calendrier chez toi' })).toBeVisible();
  await expect(island.getByText('Étagère du salon')).toBeVisible();
  // Les onglets et le sommaire sont fixes : ils tomberaient au milieu d'une capture du contenu.
  await page.addStyleTag({ content: '.site-nav, .toc-sheet { visibility: hidden; }' });
  await expect(island).toHaveScreenshot('variety-chez-toi-lyon.png', { maxDiffPixelRatio: 0.02 });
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
  const credits = await page.locator('.fiche__column a.image-credit').evaluateAll((els) => els.map((el) => el.getAttribute('href') ?? ''));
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

// Audit du 2026-11-28 : un picto sans règle CSS s'affichait en carré noir, et la note « Taillé court »
// perdait ses pictos pleins (couleur non déclarée). Chaque picto rendu doit avoir un masque, et chaque
// picto plein d'une note une couleur.
for (const url of ['/fr/varietes/carolina-reaper/', '/fr/varietes/chiltepin/', '/fr/varietes/']) {
  test(`pictos dessinés et notes pleines visibles : ${url}`, async ({ page }) => {
    await page.goto(url);
    const broken = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.icon[data-icon]:not([data-icon^="aroma-"])')]
      .filter((el) => getComputedStyle(el, '::before').maskImage === 'none')
      .map((el) => el.dataset.icon));
    expect([...new Set(broken)], 'pictos sans masque (carré noir)').toEqual([]);
    const invisible = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('[data-testid="rating-icon"][data-on="true"]')]
      .filter((el) => ['rgba(0, 0, 0, 0)', 'transparent', ''].includes(getComputedStyle(el).backgroundColor))
      .map((el) => el.closest('.rating-row')?.getAttribute('aria-label')));
    expect([...new Set(invisible)], 'notes dont les pictos pleins sont invisibles').toEqual([]);
  });
}

// Décision du 2026-11-28 (REDACTION.md § 7.9) : la citation de vendeur quitte le texte visible et
// s'affiche, mot pour mot, dans « Sources ».
test('les citations de vendeurs ne s’affichent que dans Sources', async ({ page }) => {
  await page.goto('/fr/varietes/7-pot-burgundy/');
  const quote = 'modnes til en flot bordeaux farve';
  // innerText ne lit que ce qui est rendu : « Sources » est encore fermé.
  expect(await page.locator('main').innerText()).not.toContain(quote);
  const sources = page.locator('.closing details').last();
  await sources.locator('summary').click();
  await expect(sources.locator('.quote-list')).toContainText(quote);
  await expect(sources.locator('.quote-list')).toContainText('Bjarne');
});
