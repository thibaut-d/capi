// Budgets Lighthouse du gate (spec § 8.1) : la fiche Carolina Reaper et la coquille de l'application.
// Le script `lighthouse` vérifie ou construit `dist/` en `STAGE=production` avant d'appeler lhci : hors
// production le site est `noindex` + `robots.txt Disallow` par conception, l'audit `is-crawlable`
// vaut 0 et la catégorie SEO plafonne à 0,66 — la porte ne doit pas dépendre du dernier build fait.
// `staticDistDir` : lhci sert `dist/` lui-même (pas de preview à lancer). Les rapports restent locaux
// (répertoire de travail privé par exécution, nettoyé après succès).
// Chrome : lhci prend le Chrome installé sur la machine ; sinon, `CHROME_PATH` vers un Chromium
// (celui de Playwright convient : `pnpm --filter web exec playwright install chromium`).
// Lighthouse 12 n'a plus de catégorie ni d'audit PWA : l'installabilité (manifeste, service worker,
// hors ligne) est vérifiée par `e2e/app-offline.spec.ts`, pas ici.

const budgets = {
  'categories:performance': ['error', { minScore: 0.9 }],
  'categories:accessibility': ['error', { minScore: 0.95 }],
  'categories:seo': ['error', { minScore: 0.9 }],
  'categories:best-practices': ['warn', { minScore: 0.9 }],
};

module.exports = {
  ci: {
    collect: {
      staticDistDir: `${__dirname}/dist`,
      url: [
        'http://localhost/fr/varietes/index.html',
        'http://localhost/fr/varietes/carolina-reaper/index.html',
        'http://localhost/app/index.html',
      ],
      settings: { preset: 'desktop' },
    },
    assert: {
      assertMatrix: [
        { matchingUrlPattern: '/fr/varietes/', assertions: budgets },
        {
          matchingUrlPattern: '/app/',
          assertions: {
            ...budgets,
            // `/app` est `noindex` par conception (coquille de l'application, rien à indexer) : l'audit
            // `is-crawlable` vaut 0 et pèse 4/10 de la catégorie, qui plafonne donc à 0,6. On garde le
            // budget en avertissement et on exige à la place les audits SEO que la page peut tenir.
            'categories:seo': ['warn', { minScore: 0.9 }],
            'document-title': 'error',
            'html-has-lang': 'error',
            'meta-description': 'error',
            viewport: 'error',
          },
        },
      ],
    },
    upload: { target: 'filesystem', outputDir: './.lighthouseci' },
  },
};
