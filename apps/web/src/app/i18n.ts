import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import fr from '../i18n/locales/fr.json';
import en from '../i18n/locales/en.json';

// `initAsync: false` (ex-`initImmediate`) : initialisation synchrone, le premier rendu a déjà ses libellés (tests et île React).
void i18next.use(initReactI18next).init({
  resources: { fr: { translation: fr }, en: { translation: en } },
  lng: 'fr',
  fallbackLng: 'fr',
  initAsync: false,
  interpolation: { escapeValue: false },
});

export const i18n = i18next;
