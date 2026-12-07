import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import hi from './hi.json';

const savedLang = typeof window !== 'undefined' ? localStorage.getItem('hbb_lang') : null;
const defaultLang = savedLang === 'en' || savedLang === 'hi' ? savedLang : 'hi';

i18n.use(initReactI18next).init({
  resources: {
    hi: { translation: hi },
    en: { translation: en },
  },
  lng: defaultLang,
  fallbackLng: 'hi',
  interpolation: {
    escapeValue: false,
  },
});

i18n.on('languageChanged', (lng) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('hbb_lang', lng);
    document.documentElement.lang = lng;
  }
});

if (typeof document !== 'undefined') {
  document.documentElement.lang = defaultLang;
}

export default i18n;
