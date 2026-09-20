// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import pagefind from 'astro-pagefind';

const site = 'https://capi.example'; // remplacé par le domaine quand il existe

export default defineConfig({
  site,
  output: 'static',
  integrations: [
    react(),
    // La racine `/` n'est qu'une redirection noindex vers /fr/ : hors plan du site, sinon l'intégration
    // la prend pour la version « locale par défaut » et double l'alternate fr-FR de chaque page.
    // `/app/**` est l'application (noindex) : rien à indexer non plus.
    sitemap({ filter: (page) => page !== `${site}/` && !page.startsWith(`${site}/app/`), i18n: { defaultLocale: 'fr', locales: { fr: 'fr-FR', en: 'en-GB' } } }),
    pagefind(),
  ],
  i18n: { defaultLocale: 'fr', locales: ['fr', 'en'], routing: { prefixDefaultLocale: true } },
});
