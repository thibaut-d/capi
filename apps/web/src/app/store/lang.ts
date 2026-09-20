import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { i18n } from '../i18n';

export type Lang = 'fr' | 'en';
export const LANGS: readonly Lang[] = ['fr', 'en'];
type LangState = { lang: Lang; setLang: (lang: Lang) => void };

/**
 * Langue de l'app, persistée dans `localStorage` (clé `capi.lang`). Changer la langue bascule
 * aussi i18next ; à la réhydratation, la langue mémorisée l'emporte sur celle du navigateur.
 */
export const useLangStore = create<LangState>()(
  persist(
    (set) => ({
      lang: i18n.language === 'en' ? 'en' : 'fr',
      setLang: (lang) => {
        void i18n.changeLanguage(lang);
        set({ lang });
      },
    }),
    {
      name: 'capi.lang',
      onRehydrateStorage: () => (state) => {
        if (state) void i18n.changeLanguage(state.lang);
      },
    },
  ),
);
