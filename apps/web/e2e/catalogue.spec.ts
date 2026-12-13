import { expect, test } from '@playwright/test';

// Le catalogue (design § 4.3) : cartes pleines pour ce qui se vend, cartes compactes pour les
// fiches « information seulement ».
//
// Aucun comptage en dur : le catalogue grossit d'une fiche à chaque travail de rédaction, et un
// test qui fige « deux cartes » oblige le rédacteur à modifier du code de test (audit du
// 2026-09-22, § 2.6). On vérifie donc « au moins une carte » et la présence des cartes nommées.
const full = '.vcard:not(.vcard--compact)';

test('le catalogue liste les variétés en cartes, la fiche introuvable en compacte', async ({ page }) => {
  // Plus de 1 100 cartes depuis le lot 58 de l'usine à fiches : filtrer les cartes par leur titre
  // dépasse les 5 s par défaut d'un `expect` quand la machine est chargée.
  test.setTimeout(60_000);
  await page.goto('/fr/varietes/?voir=2000');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Variétés');
  expect(await page.locator(full).count()).toBeGreaterThanOrEqual(1);

  // Le titre exact, pas un `hasText` : le jour où « Carolina Reaper jaune » aura sa fiche, un
  // filtre par texte en attraperait deux et le test deviendrait faux sans prévenir.
  const reaper = page.locator(full).filter({ has: page.getByRole('heading', { name: 'Carolina Reaper', exact: true }) });
  await expect(reaper).toHaveCount(1, { timeout: 15_000 });
  await expect(reaper.getByRole('heading', { name: 'Carolina Reaper', exact: true })).toBeVisible();
  await expect(reaper.getByText('Courante')).toBeVisible();
  // Le goût et la force sont sur la carte ; le SHU, lui, reste dans la fiche (§ 3).
  await expect(reaper.getByRole('group', { name: /Goût/ })).toBeVisible();
  await expect(reaper.getByRole('group', { name: /Force/ })).toBeVisible();
  await expect(reaper).not.toContainText('SHU · 1');

  const pepperX = page.locator('.vcard--compact').filter({ hasText: 'Pepper X' });
  await expect(pepperX).toHaveCount(1, { timeout: 15_000 });
  await expect(pepperX).toContainText('Connue, introuvable dans le commerce');
  await expect(pepperX).toContainText('graines non diffusées');
  // Sans notes : on ne les a pas, on n'en invente pas.
  await expect(pepperX.getByRole('group')).toHaveCount(0);

  await reaper.getByRole('link', { name: 'Carolina Reaper' }).click();
  await expect(page).toHaveURL(/\/fr\/varietes\/carolina-reaper\/$/);
  await expect(page.getByRole('button', { name: 'Comparer' })).toBeVisible();
});

test('les filtres goût 4-5 gardent les cartes statiques et isolent les données inconnues', async ({ page }) => {
  await page.goto('/fr/varietes/?voir=2000');
  await page.getByRole('button', { name: 'Goût' }).click();
  await page.getByRole('checkbox', { name: 'Très bon' }).check();
  await page.getByRole('checkbox', { name: 'Exceptionnel' }).check();

  await expect(page).toHaveURL(/gout=4-5/);
  await expect(page.locator('[data-catalogue-source] [data-id="aji-charapita"]')).toBeVisible();
  await expect(page.locator('[data-catalogue-source] [data-id="carolina-reaper"]')).toBeHidden();
  const unknown = page.locator('.catalogue-filters__unknown');
  await expect(unknown.getByText(/Pas encore connu/)).toBeVisible();
  await unknown.getByText(/Pas encore connu/).click();
  // Le chargement des cartes peut se terminer après l’ouverture de la section.
  await expect(unknown.locator('[data-id]').first()).toBeVisible({ timeout: 15_000 });
});

test('le tri par force suit les maxima SHU observés et les filtres avancés sont accessibles', async ({ page, request }) => {
  await page.goto('/fr/varietes/?voir=2000');
  await page.getByRole('combobox', { name: 'Trier' }).selectOption('heat');
  await expect(page).toHaveURL(/tri=force/);

  const response = await request.get('/varieties.index.json');
  expect(response.ok()).toBe(true);
  const index = await response.json() as { id: string; kind: string; name: { fr: string }; heatMaxShu?: number }[];
  const collator = new Intl.Collator('fr', { sensitivity: 'base', numeric: true });
  const expected = index
    .filter((entry) => entry.kind === 'variety' && entry.heatMaxShu !== undefined)
    .sort((a, b) => b.heatMaxShu! - a.heatMaxShu! || collator.compare(a.name.fr, b.name.fr))
    .map((entry) => entry.id);
  // Lecture répétée : le tri s'applique aux cartes juste après la mise à jour de l'adresse, et une
  // lecture immédiate rendait parfois une liste vide (CI du 2026-11-19).
  const actual = () => page.locator(`${full}[style*="order"]`).evaluateAll((cards) => cards
    .map((card) => ({ id: (card as HTMLElement).dataset.id!, order: Number((card as HTMLElement).style.order) }))
    .sort((a, b) => a.order - b.order)
    .map((entry) => entry.id));
  await expect.poll(async () => (await actual()).slice(0, expected.length)).toEqual(expected);

  const pepperX = index.find((entry) => entry.id === 'pepper-x')!;
  const reaper = index.find((entry) => entry.id === 'carolina-reaper')!;
  expect(pepperX.heatMaxShu).toBeGreaterThan(reaper.heatMaxShu!);
  await page.getByRole('button', { name: 'Plus de filtres' }).click();
  await expect(page.getByRole('group', { name: 'Le piment' })).toBeVisible();
  await expect(page.getByRole('group', { name: 'La culture' })).toBeVisible();
});

test('le catalogue ne dessine pas les fonctions encore absentes', async ({ page }) => {
  await page.goto('/fr/varietes/?voir=2000');
  await expect(page.getByText('Mes graines')).toHaveCount(0);
});

test('l’index des classements présente les sept questions publiques', async ({ page }) => {
  await page.goto('/fr/varietes/classements/');
  await expect(page.getByRole('heading', { level: 1, name: 'Classements' })).toBeVisible();
  await expect(page.locator('.entry-card')).toHaveCount(7);
  await expect(page.getByRole('link', { name: 'Les meilleurs goûts' })).toHaveAttribute(
    'href',
    '/fr/varietes/classements/meilleurs-gouts/',
  );
});

test('un classement distingue les preuves des estimations sans les faire gagner à égalité', async ({ page }) => {
  await page.goto('/fr/varietes/classements/meilleurs-gouts/?voir=2000');
  await expect(page.getByRole('heading', { level: 1, name: 'Les meilleurs goûts' })).toBeVisible();
  expect(await page.locator('.ranking-row').count()).toBeGreaterThanOrEqual(3);

  const estimated = page.locator('.ranking-row--estimated').first();
  await expect(estimated.getByText('estimé', { exact: true })).toBeVisible();
  expect(await estimated.evaluate((estimate) => {
    const value = estimate.querySelector('.ranking-row__value')?.textContent;
    let previous = estimate.previousElementSibling;
    while (previous) {
      if (!previous.classList.contains('ranking-row--estimated')
        && previous.querySelector('.ranking-row__value')?.textContent === value) return true;
      previous = previous.previousElementSibling;
    }
    return false;
  })).toBe(true);
});

test('un classement encore court le dit et ramène au catalogue', async ({ page, request }) => {
  // Aucun classement figé : ils s'allongent à chaque lot de fiches (« meilleurs superhots » a passé
  // trois lignes au lot 33). On prend le premier classement encore court ; quand il n'y en a plus,
  // la règle (moins de trois lignes) reste couverte par lib/rankings.test.ts.
  const index = await (await request.get('/fr/varietes/classements/')).text();
  const urls = [...new Set([...index.matchAll(/href="(\/fr\/varietes\/classements\/[^"/]+\/)"/g)].map((m) => m[1]!))];
  let sparse: string | undefined;
  for (const url of urls) {
    if ((await (await request.get(url)).text()).includes('class="ranking-sparse"')) { sparse = url; break; }
  }
  test.skip(!sparse, 'aucun classement court : la règle est couverte par lib/rankings.test.ts');
  await page.goto(`${sparse}?voir=2000`);
  await expect(page.getByText(/Peu de variétés notées/)).toBeVisible();
  await expect(page.getByRole('link', { name: 'Voir tout le catalogue ›' })).toHaveAttribute('href', '/fr/varietes/');
  expect(await page.locator('.ranking-row').count()).toBeLessThan(3);
});

test('deux boutons Comparer ouvrent une adresse partageable et ignorent un ancien id inconnu', async ({ page }) => {
  await page.goto('/fr/varietes/?voir=2000');
  // Les boutons sont statiques ; la barre (île React) pose aria-pressed au moment où elle écoute
  // les clics. Cliquer avant, c'est perdre le clic sur une machine chargée.
  await expect(page.locator('[data-id="aji-charapita"] [data-compare]')).toHaveAttribute('aria-pressed', 'false');
  await page.locator('[data-id="aji-charapita"]').getByRole('button', { name: 'Comparer' }).click();
  await page.locator('[data-id="carolina-reaper"]').getByRole('button', { name: 'Comparer' }).click();
  const bar = page.locator('.compare-bar');
  await expect(bar.getByRole('link', { name: 'Comparer (2) ›' })).toBeVisible();
  await bar.getByRole('link').click();
  await expect(page).toHaveURL(/comparer\/\?ids=aji-charapita,carolina-reaper$/);
  await expect(page.locator('.compare-card')).toHaveCount(2);
  await expect(page.getByRole('article', { name: 'Aji Charapita' })).toContainText('La plus goûteuse');

  await page.goto('/fr/varietes/comparer/?ids=aji-charapita,ancien-id,carolina-reaper');
  await expect(page.locator('.compare-card')).toHaveCount(2);
});

test('le cinquième ajout demande avant de remplacer la plus ancienne', async ({ page }) => {
  await page.goto('/fr/varietes/?voir=2000');
  const ids = ['aji-charapita', 'carolina-reaper', 'hungarian-hot-wax', 'quickfire'];
  await expect(page.locator('[data-id="aji-charapita"] [data-compare]')).toHaveAttribute('aria-pressed', 'false');
  for (const id of ids) await page.locator(`[data-id="${id}"]`).getByRole('button', { name: 'Comparer' }).click();
  page.once('dialog', async (dialog) => {
    expect(dialog.message()).toContain('Aji Charapita');
    await dialog.accept();
  });
  await page.locator('[data-id="black-pearl"]').getByRole('button', { name: 'Comparer' }).click();
  await expect.poll(() => page.evaluate(() => localStorage.getItem('capi.compare'))).toContain('black-pearl');
  expect(await page.evaluate(() => localStorage.getItem('capi.compare'))).not.toContain('aji-charapita');
});

// Design § 4.3 : la grille passe à 2 colonnes dès 700 px, à 3 dès 1 100 px. Avec une seule carte
// pleine au catalogue, on lit la grille elle-même plutôt que la position de deux cartes.
test('sur ordinateur, la grille de cartes pleines a au moins deux colonnes', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/fr/varietes/?voir=2000');
  const columns = await page.locator('.card-grid').first()
    .evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length);
  expect(columns).toBeGreaterThanOrEqual(2);
  // Les compactes restent en liste d'une seule colonne.
  const compact = await page.locator('.card-grid--compact')
    .evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length);
  expect(compact).toBe(1);
});

test('le chargement du catalogue ne fait ni disparaître ni sauter les cartes', async ({ page }) => {
  await page.addInitScript(() => {
    (window as unknown as { cls: number }).cls = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) (window as unknown as { cls: number }).cls += (entry as PerformanceEntry & { value: number }).value;
    }).observe({ type: 'layout-shift', buffered: true });
  });
  await page.goto('/fr/varietes/', { waitUntil: 'networkidle' });
  await expect(page.locator('.catalogue-filters__count')).toBeVisible();
  const served = await (await page.request.get('/fr/varietes/')).text();
  const first = /data-id="([^"]+)"/.exec(served)![1];
  await expect(page.locator(full).first()).toHaveAttribute('data-id', first!);
  expect(await page.evaluate(() => (window as unknown as { cls: number }).cls)).toBeLessThan(0.1);
});

// L'accueil oriente (décision du 2026-11-29) : « Commencer » d'abord, six variétés faciles en vraie
// photo et le lien vers tout le catalogue, puis le guide et Mon jardin.
test('l’accueil : Commencer, des variétés faciles en vraie photo, le guide et Mon jardin', async ({ page }) => {
  await page.goto('/fr/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Brindilo');
  await expect(page).toHaveTitle('Brindilo');
  await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute('content', 'Brindilo');
  const manifest = await page.request.get('/manifest.webmanifest');
  expect(await manifest.json()).toMatchObject({ name: 'Brindilo', short_name: 'Brindilo' });
  const start = page.locator('.home-start');
  await expect(start.getByRole('heading', { name: 'Commencer' })).toBeVisible();
  await expect(start.getByRole('link', { name: 'Commencer' })).toHaveAttribute('href', /\/fr\/guide\/page\/[^/]+\/$/);
  const cards = page.locator(full);
  const count = await cards.count();
  expect(count).toBeGreaterThanOrEqual(1);
  expect(count).toBeLessThanOrEqual(6);
  // Une vraie photo : jamais la mention « Générée » sur ces cartes.
  await expect(cards.locator('.image-credit', { hasText: 'Générée' })).toHaveCount(0);
  await expect(cards.first().getByRole('link')).toHaveAttribute('href', /\/fr\/varietes\/[^/]+\/$/);
  for (const entry of ['Guide', 'Mon jardin']) {
    await expect(page.locator('.entry-card').filter({ hasText: entry })).toHaveCount(1);
  }
  await page.getByRole('link', { name: 'Tout le catalogue ›' }).click();
  await expect(page).toHaveURL(/\/fr\/varietes\/?$/);
});

// La barre de navigation commune (Base.astro) : aucune page n'est une impasse — depuis la
// recherche, le glossaire ou une 404, on revient au catalogue et au guide.
for (const url of ['/fr/recherche/', '/fr/glossaire/', '/fr/guide/', '/fr/page-inexistante/']) {
  test(`la navigation commune mène au catalogue et au guide depuis ${url}`, async ({ page }) => {
    await page.goto(url);
    const nav = page.getByRole('navigation', { name: 'Navigation principale' });
    await expect(nav.getByRole('link', { name: 'Catalogue' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Guide' })).toBeVisible();
    await nav.getByRole('link', { name: 'Catalogue' }).click();
    await expect(page).toHaveURL(/\/fr\/varietes\/?$/);
  });
}

test('à 320 px le nom tient dans la fiche avec ou sans portrait', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  for (const path of ['/fr/varietes/orange-blaze-f1/', '/en/varietes/melrose/', '/fr/varietes/carmen-f1/']) {
    await page.goto(path);
    await page.evaluate(async () => { await document.fonts.ready; });
    await expect(page.locator('.hero__title')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(320);
  }
});
