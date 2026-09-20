import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import fr from '../i18n/locales/fr.json';
import en from '../i18n/locales/en.json';

// Langue de départ : celle du navigateur si c'est l'anglais, sinon le français ; toujours `fr` sous
// Vitest (`MODE === 'test'`) pour que les tests ne dépendent pas de la machine. La langue mémorisée
// par le store (`capi.lang`) prend ensuite le relais à la réhydratation.
const initialLang = (): 'fr' | 'en' =>
  typeof navigator !== 'undefined' && import.meta.env.MODE !== 'test' && navigator.language.startsWith('en') ? 'en' : 'fr';

// `initAsync: false` (ex-`initImmediate`) : initialisation synchrone, le premier rendu a déjà ses libellés (tests et île React).
void i18next.use(initReactI18next).init({
  resources: { fr: { translation: fr }, en: { translation: en } },
  lng: initialLang(),
  fallbackLng: 'fr',
  initAsync: false,
  interpolation: { escapeValue: false },
});

export const i18n = i18next;
