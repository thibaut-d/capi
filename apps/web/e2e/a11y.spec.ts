import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// Pages représentatives : accueil (vitrine), catalogue, comparaison, fiche variété (fr et en),
// fiche « information seulement », entrée du guide, parcours, glossaire, app (liste) et formulaire.
// `/app` est une île client:only : on attend le premier titre pour analyser l'écran rendu, pas la page vide.
const PAGES: { url: string; ready: 'heading' | 'button' | 'comparison' }[] = [
  { url: '/fr/', ready: 'heading' },
  { url: '/fr/varietes/', ready: 'heading' },
  { url: '/fr/varietes/toutes/', ready: 'heading' },
  { url: '/fr/varietes/comparer/?ids=aji-charapita,carolina-reaper,quickfire', ready: 'comparison' },
  { url: '/fr/varietes/carolina-reaper/', ready: 'heading' },
  { url: '/en/varietes/carolina-reaper/', ready: 'heading' },
  { url: '/fr/varietes/pepper-x/', ready: 'heading' },
  { url: '/fr/guide/', ready: 'heading' },
  { url: '/fr/guide/explorer/', ready: 'heading' },
  { url: '/fr/guide/chapitre/semer/', ready: 'heading' },
  { url: '/fr/guide/mon-plant-a-un-probleme/', ready: 'heading' },
  { url: '/fr/guide/parcours/', ready: 'heading' },
  { url: '/fr/guide/commencer/', ready: 'heading' },
  { url: '/fr/guide/page/en-aquaponie/panne-de-pompe/', ready: 'heading' },
  { url: '/en/guide/parcours/', ready: 'heading' },
  { url: '/fr/glossaire/', ready: 'heading' },
  { url: '/app', ready: 'heading' },
  { url: '/app/setups/nouveau', ready: 'button' },
  { url: '/app/lieux', ready: 'heading' },
];

for (const { url, ready } of PAGES) {
  test(`axe : ${url}`, async ({ page }) => {
    // La première partie de « toutes les variétés » porte 100 cartes pleines (≈ 290 Ko) : axe y passe plus de
    // 30 s quand la suite tourne en parallèle. Avant le découpage (lot 30, 620 fiches d'un seul tenant), il
    // dépassait même 90 s.
    if (url === '/fr/varietes/toutes/') test.setTimeout(90_000);
    await page.goto(url);
    if (ready === 'comparison') await expect(page.locator('.compare-card').first()).toBeVisible();
    else await expect(page.getByRole(ready).first()).toBeVisible();
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(results.violations).toEqual([]);
  });
}
