// @ts-check
import { cpSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import pagefind from 'astro-pagefind';
import AstroPWA from '@vite-pwa/astro';
import { isGuidePageUrl, unpublishedPageIds } from './src/lib/planned-pages';

// URL publique du site (hreflang, sitemap, canoniques). En CI, la variable de dépôt GitHub `SITE`
// (`https://<nom>.workers.dev` ou le domaine) la fournit ; vide ou absente → valeur d'attente.
const site = process.env.SITE || 'https://capi.example';
// Étape de publication. `preview` (défaut) : préversion invisible des moteurs — noindex sur toutes
// les pages, robots.txt « Disallow: / », pas de plan du site. `production` : la mise en ligne, décidée
// explicitement (variable de dépôt GitHub `STAGE`, ou `STAGE=production` en local). Le socle ne se
// publie pas en l'état ; tout déploiement d'ici là est une préversion.
const stage = process.env.STAGE === 'production' ? 'production' : 'preview';
// Pages de guide sans corps (status ≠ published) : rendues avec noindex, tenues hors du plan du site.
const unpublished = new Set(unpublishedPageIds());

export default defineConfig({
  site,
  output: 'static',
  integrations: [
    // Vite copie public/ puis Astro relit chaque paire source/destination pour
    // rétablir les dates. Faire les deux en une passe, avant Pagefind et Workbox.
    // Astro écarte déjà les routes qui ont un homonyme dans public/.
    {
      name: 'capi-public',
      hooks: {
        'astro:build:setup': ({ updateConfig }) => {
          updateConfig({ environments: { client: { build: { copyPublicDir: false } } } });
        },
        'astro:build:done': ({ dir, logger }) => {
          const start = Date.now();
          cpSync(new URL('./public/', import.meta.url), dir, {
            recursive: true, preserveTimestamps: true, force: false,
          });
          logger.info(`Ressources publiques copiées en ${Date.now() - start} ms`);
        },
      },
    },
    react(),
    // La racine `/` n'est qu'une redirection noindex vers /fr/ : hors plan du site, sinon l'intégration
    // la prend pour la version « locale par défaut » et double l'alternate fr-FR de chaque page.
    // `/app/**` est l'application (noindex) : rien à indexer non plus. Les pages de guide planifiées
    // sont exclues de même (noindex dans la page, voir src/lib/planned-pages.ts).
    // Pas de plan du site en préversion : rien n'est à indexer.
    ...(stage === 'production'
      ? [
          sitemap({
            filter: (page) => page !== `${site}/`
              && !page.startsWith(`${site}/app/`)
              && !/^\/(fr|en)\/varietes\/comparer\/?$/.test(new URL(page).pathname)
              // Réservoir de cartes du catalogue léger (spec du 2026-11-20), noindex : pas une page à référencer.
              && !/^\/(fr|en)\/varietes\/toutes(\/\d+)?\/?$/.test(new URL(page).pathname)
              && !/\/guide\/page\/[^/]+\/[^/]+/.test(new URL(page).pathname)
              && !isGuidePageUrl(page, unpublished),
            i18n: { defaultLocale: 'fr', locales: { fr: 'fr-FR', en: 'en-GB' } },
          }),
        ]
      : []),
    pagefind(),
    // Pré-cache limité à l'app, l'index léger et la tranche verticale (spec § 2.2) : jamais les
    // milliers de pages du guide/des variétés. `navigateFallback` ne s'applique qu'à `/app/**`
    // (allowlist) pour ne jamais détourner une navigation vers une page statique hors ligne.
    AstroPWA({
      registerType: 'autoUpdate',
      manifest: {
        id: '/app',
        name: 'Brindilo',
        short_name: 'Brindilo',
        description: 'Le compagnon du piment : fiches, guide, ton jardin.',
        lang: 'fr',
        start_url: '/app',
        scope: '/',
        display: 'standalone',
        background_color: '#F8F3E8',
        theme_color: '#F8F3E8',
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        navigateFallback: '/app',
        navigateFallbackAllowlist: [/^\/app/],
        globPatterns: [
          'app/**/*.{html,js,css}',
          'fr/index.html',
          'en/index.html',
          'fr/varietes/carolina-reaper/index.html',
          'fr/guide/**/*.html',
          // Pagefind : le chargeur et l'interface seulement ; les fragments et index (par langue, des
          // dizaines de fichiers qui grossissent avec le guide) passent par le cache d'exécution.
          'pagefind/pagefind.js',
          'pagefind/pagefind-ui.js',
          'pagefind/pagefind-ui.css',
          'pagefind/pagefind-entry.json',
          'fonts/*.woff2',
          'varieties.index.json',
          'climate.index.json',
          'engine.config.json',
          'app/models.json',
          'app/portraits.json',
          '_astro/*.{js,css}',
        ],
        // Caches bornés : 60 entrées / 30 jours, sinon images et fiches s'accumulent sans limite.
        runtimeCaching: [
          { urlPattern: ({ url }) => url.pathname.startsWith('/images/'), handler: 'StaleWhileRevalidate', options: { cacheName: 'images-v2', expiration: { maxEntries: 60, maxAgeSeconds: 30 * 24 * 3600 } } },
          // Le réseau d'abord : en cache d'abord, une fiche déjà vue ressortait dans son ancienne version après un
          // déploiement. Le cache ne sert plus qu'hors ligne ou sur un réseau trop lent. Nouveau nom : l'ancien cache n'est plus lu.
          { urlPattern: ({ url }) => /^\/(fr|en)\/varietes\//.test(url.pathname), handler: 'NetworkFirst', options: { networkTimeoutSeconds: 3, cacheName: 'varieties-v2', expiration: { maxEntries: 60, maxAgeSeconds: 30 * 24 * 3600 } } },
          { urlPattern: ({ url }) => url.pathname.startsWith('/pagefind/'), handler: 'StaleWhileRevalidate', options: { cacheName: 'pagefind', expiration: { maxEntries: 60, maxAgeSeconds: 30 * 24 * 3600 } } },
        ],
      },
    }),
  ],
  i18n: { defaultLocale: 'fr', locales: ['fr', 'en'], routing: { prefixDefaultLocale: true } },
  // Exposé aux pages (Base.astro, robots.txt) sans passer par le client.
  vite: { define: { 'import.meta.env.STAGE': JSON.stringify(stage) } },
});
