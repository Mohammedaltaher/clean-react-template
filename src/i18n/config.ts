import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import enTranslations from './locales/en.json';
import arTranslations from './locales/ar.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: enTranslations,
      },
      ar: {
        translation: arTranslations,
      },
    },
    lng: 'ar', // Set Arabic as default language
    fallbackLng: 'ar',
    supportedLngs: ['en', 'ar'],
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

// Set initial document attributes and title based on detected/stored language
const applyLanguageAttributes = (language: string) => {
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = language;
  document.title = language === 'ar'
    ? 'القالب - القالب'
    : 'Template - Template';
};

applyLanguageAttributes(i18n.language);

// Keep document attributes and title in sync when language changes
i18n.on('languageChanged', (lng) => {
  applyLanguageAttributes(lng);
});

export default i18n;
