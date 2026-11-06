import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { i18n } from '../i18n';
import { applyChromeLang } from '../../lib/site-chrome';

export type Lang = 'fr' | 'en';
export const LANGS: readonly Lang[] = ['fr', 'en'];
type LangState = { lang: Lang; setLang: (lang: Lang) => void };

// Bascule i18next et l'attribut `lang` du document (lecteurs d'écran, césure) ; `document` est
// absent dans les tests Node purs et au rendu serveur.
function applyLang(lang: Lang): void {
  void i18n.changeLanguage(lang);
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
    applyChromeLang(lang);
  }
}

/**
 * Langue de l'app, persistée dans `localStorage` (clé `capi.lang`). Changer la langue bascule
 * aussi i18next et `<html lang>` ; à la réhydratation, la langue mémorisée l'emporte sur celle du navigateur.
 */
export const useLangStore = create<LangState>()(
  persist(
    (set) => ({
      lang: i18n.language === 'en' ? 'en' : 'fr',
      setLang: (lang) => {
        applyLang(lang);
        set({ lang });
      },
    }),
    {
      name: 'capi.lang',
      onRehydrateStorage: () => (state) => {
        if (state) applyLang(state.lang);
      },
    },
  ),
);
