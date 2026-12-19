import { expect, test } from '@playwright/test';

// Tour d'inspection : une capture mobile pleine page par écran, pour relecture par le propriétaire
// (docs/design/captures/<date>/). Ne compare rien : les assertions ne servent qu'à garantir que la
// page est bien rendue avant la capture. Lancé seul : `pnpm --filter web exec playwright test captures`.
const out = process.env.CAPTURES_DIR ?? 'test-results/captures';

const shot = async (page: import('@playwright/test').Page, name: string) => {
  await page.screenshot({ path: `${out}/${name}.png`, fullPage: true });
};

test('accueil, fiche, guide, recherche, 404', async ({ page }) => {
  await page.goto('/fr/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await shot(page, '01-accueil-fr');
  await page.goto('/en/');
  await shot(page, '02-accueil-en');
  await page.goto('/fr/varietes/carolina-reaper/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Carolina Reaper');
  await shot(page, '03-fiche-carolina-reaper-fr');
  await page.goto('/en/varietes/carolina-reaper/');
  await shot(page, '04-fiche-carolina-reaper-en');
  await page.goto('/fr/varietes/pepper-x/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Pepper X');
  await shot(page, '04b-fiche-pepper-x-fr');
  // Ordinateur (design § 4.3) : sommaire collant à gauche, carte résumé collante à droite.
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/fr/varietes/carolina-reaper/');
  await expect(page.getByRole('navigation', { name: 'Sommaire' })).toBeVisible();
  await shot(page, '04c-fiche-carolina-reaper-fr-ordinateur');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/fr/guide/');
  await shot(page, '05-guide');
  await page.goto('/fr/guide/commencer/');
  // Comptage relatif au contenu : le parcours gagnera des pages (audit du 2026-09-22, § 2.6).
  expect(await page.locator('.step-card').count()).toBeGreaterThanOrEqual(1);
  await shot(page, '06-guide-commencer');
  await page.goto('/fr/guide/page/quand-planter/');
  await shot(page, '07-guide-page-planifiee');
  await page.goto('/fr/glossaire/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Glossaire');
  await shot(page, '07b-glossaire');
  await page.goto('/fr/recherche/');
  // Le champ de recherche généraliste (tâche 6) : un îlot `client:only`, monté après le fallback simple.
  const box = page.getByTestId('search-input');
  await box.click();
  await page.keyboard.type('Reaper');
  await page.waitForTimeout(400);
  await shot(page, '08-recherche-reaper');
  await page.goto('/fr/page-inexistante/');
  await shot(page, '09-404');
  // Le catalogue : cartes pleines au téléphone, grille de 2-3 colonnes sur ordinateur (§ 4.3).
  await page.goto('/fr/varietes/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Variétés');
  await shot(page, '18-catalogue-fr');
  await page.getByRole('button', { name: 'Goût' }).click();
  await page.getByRole('checkbox', { name: 'Très bon' }).check();
  await page.getByRole('checkbox', { name: 'Exceptionnel' }).check();
  await shot(page, '18a-catalogue-filtre');
  await page.getByRole('button', { name: 'Plus de filtres' }).click();
  await shot(page, '18b-catalogue-filtres-avances');
  await page.goto('/fr/varietes/classements/meilleurs-gouts/');
  await expect(page.getByRole('heading', { level: 1, name: 'Les meilleurs goûts' })).toBeVisible();
  await shot(page, '18d-classement-meilleurs-gouts');
  await page.goto('/fr/varietes/comparer/?ids=aji-charapita,carolina-reaper,quickfire');
  await expect(page.locator('.compare-card')).toHaveCount(3);
  await shot(page, '18e-comparaison-trois-cartes');
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/fr/varietes/');
  await shot(page, '18c-catalogue-ordinateur');
  await page.setViewportSize({ width: 390, height: 844 });
});

test('application : liste vide, formulaire, erreurs, modèle, enregistrement, réglages', async ({ page }) => {
  await page.goto('/app/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await shot(page, '10-app-liste-vide');
  await page.goto('/app/setups/nouveau');
  await expect(page.getByLabel('Nom')).toBeVisible();
  await shot(page, '11-app-formulaire-vide');
  await page.getByLabel('Contenant').selectOption('ground');
  await page.getByLabel('Volume (L)').fill('10');
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(page.getByRole('alert').first()).toBeVisible();
  await shot(page, '12-app-formulaire-erreurs');
  await page.reload();
  const model = page.getByLabel(/modèle/i);
  await expect(model).toBeVisible();
  const options = await model.locator('option').allTextContents();
  const first = options.find((o) => o && !/aucun/i.test(o));
  if (first) await model.selectOption({ label: first });
  await shot(page, '13-app-formulaire-modele');
  await page.getByLabel('Nom').fill('Étagère du salon');
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(page.getByText('Étagère du salon')).toBeVisible();
  await shot(page, '14-app-liste-un-lieu');
  await page.goto('/app/reglages');
  await expect(page.getByRole('radio').first()).toBeVisible();
  await shot(page, '15-app-reglages-fr');
  await page.getByRole('radio').nth(1).check();
  await page.waitForTimeout(300);
  await shot(page, '16-app-reglages-en');
  await page.goto('/app/');
  await shot(page, '17-app-liste-en');
  await page.evaluate(async () => {
    const db = await new Promise<IDBDatabase>((resolve, reject) => { const request = indexedDB.open('capi'); request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction('plants', 'readwrite');
      tx.objectStore('plants').put({ id: crypto.randomUUID(), crop: 'chili', customVariety: 'Piment du balcon', count: 1, origin: 'seed', status: 'active', startedAt: new Date(Date.now() - 7 * 86_400_000).toISOString() });
      tx.oncomplete = () => resolve(); tx.onerror = () => reject(tx.error);
    });
    db.close();
  });
  await page.reload();
  await expect(page.getByRole('heading', { name: 'My plants' })).toBeVisible();
  await shot(page, '18-app-mes-plantes');
  await page.getByRole('link', { name: /Piment du balcon/ }).click();
  await expect(page.getByRole('heading', { name: 'Piment du balcon' })).toBeVisible();
  await shot(page, '19-app-page-plant');
});

test('application : lieu et emplacements', async ({ page }) => {
  await page.goto('/app/setups/nouveau');
  await page.getByLabel('Nom').fill('Mes quatre pots');
  await page.getByLabel('Contenant').selectOption('pot');
  await page.getByLabel('Volume (L)').fill('12');
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(page.getByRole('link', { name: 'Mes quatre pots' })).toBeVisible();
  const setupId = await page.evaluate(async () => {
    const db = await new Promise<IDBDatabase>((resolve, reject) => { const request = indexedDB.open('capi'); request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
    const setup = await new Promise<{ id: string; name: string; blocks: { container: { count?: number } } }>((resolve, reject) => {
      const tx = db.transaction('setups', 'readwrite');
      const store = tx.objectStore('setups');
      const request = store.getAll();
      let found: { id: string; name: string; blocks: { container: { count?: number } } } | undefined;
      request.onsuccess = () => {
        const entry = request.result.find((item) => item.name === 'Mes quatre pots') as typeof found;
        if (!entry) throw new Error('lieu de capture introuvable');
        entry.blocks.container.count = 4;
        found = entry;
        store.put(entry);
      };
      request.onerror = () => reject(request.error);
      tx.oncomplete = () => resolve(found!);
      tx.onerror = () => reject(tx.error);
    });
    db.close();
    return setup.id;
  });
  await page.getByRole('link', { name: 'Mes quatre pots' }).click();
  await expect(page).toHaveURL(new RegExp(`/app/#/lieux/${setupId}$`));
  await expect(page.getByText('Libre')).toHaveCount(4);
  await page.getByRole('button', { name: 'Ouvrir l’emplacement 1' }).click();
  await page.getByRole('tab', { name: 'Catalogue' }).click();
  await page.getByRole('searchbox').fill('QuickFire');
  await expect(page.getByRole('button', { name: 'QuickFire' })).toBeVisible();
  await shot(page, '20-app-lieu-emplacements');
});
