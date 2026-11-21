import { expect, test } from '@playwright/test';

// Catalogue léger (spec du 2026-11-20) : la page porte le premier lot, le reste vient de /varietes/toutes/.
const full = '[data-catalogue-source] .vcard:not(.vcard--compact)';

test('la page du catalogue ne porte que le premier lot, puis « Voir plus » montre les cartes chargées ensuite', async ({ page, request }) => {
  const html = await (await request.get('/fr/varietes/')).text();
  expect(html.match(/class="vcard[ "]/g)?.length).toBe(24);

  await page.goto('/fr/varietes/');
  await page.getByRole('button', { name: /^Voir 24 de plus/ }).click();
  await expect(page.locator(`${full}:visible`)).toHaveCount(48);
  await expect(page).toHaveURL(/voir=48/);
});

test('la page « toutes les variétés » liste chaque fiche du catalogue, en parties, sans JavaScript nécessaire', async ({ page, request }) => {
  const index = await (await request.get('/varieties.index.json')).json() as { id: string; kind: string }[];
  const sold = index.filter((entry) => entry.kind === 'variety').length;
  const infoOnly = index.filter((entry) => entry.kind === 'infoOnly').length;
  // Partie 1, puis autant de parties qu'elle en annonce (lot 30 : la liste d'un seul tenant pesait 1,2 Mo).
  const first = await (await request.get('/fr/varietes/toutes/')).text();
  const parts = Number(/data-catalogue-parts="(\d+)"/.exec(first)?.[1] ?? '1');
  let full = 0;
  let compact = 0;
  for (let part = 1; part <= parts; part += 1) {
    const response = await request.get(part === 1 ? '/fr/varietes/toutes/' : `/fr/varietes/toutes/${part}/`);
    expect(response.ok()).toBe(true);
    const html = await response.text();
    expect(html).toContain('name="robots" content="noindex"');
    // Cartes pleines (fiches vendues) puis cartes compactes (fiches « information seulement »).
    const partCompact = html.match(/class="vcard vcard--compact[ "]/g)?.length ?? 0;
    full += (html.match(/class="vcard[ "]/g)?.length ?? 0) - partCompact;
    compact += partCompact;
  }
  expect(full).toBe(sold);
  expect(compact).toBe(infoOnly);

  await page.goto('/fr/varietes/toutes/');
  await expect(page.getByRole('heading', { level: 1, name: /^Toutes les variétés/ })).toBeVisible();
  if (parts > 1) {
    await page.getByRole('link', { name: 'Variétés suivantes ›' }).click();
    await expect(page).toHaveURL(/\/fr\/varietes\/toutes\/2\/$/);
  }
});

test('un filtre posé tout de suite porte sur toutes les fiches, pas seulement le premier lot', async ({ page, request }) => {
  const index = await (await request.get('/varieties.index.json')).json() as { id: string; kind: string; heatMaxShu?: number }[];
  // Le tri par force met en tête des fiches qui ne sont pas dans le premier lot (tri par goût).
  await page.goto('/fr/varietes/?tri=force');
  const hottest = index.filter((entry) => entry.kind === 'variety' && entry.heatMaxShu !== undefined)
    .sort((a, b) => b.heatMaxShu! - a.heatMaxShu!)[0]!.id;
  // Le tri porte sur tout l'index (plus de 1 200 fiches depuis le lot 66) : sur une machine chargée,
  // la carte la plus forte apparaît après les 5 s par défaut d'un `expect`.
  await expect(page.locator(`[data-catalogue-source] [data-id="${hottest}"]`)).toBeVisible({ timeout: 15_000 });
  await expect(page.locator(`${full}:visible`)).toHaveCount(24);
});
