import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import Backend from 'i18next-http-backend';

import commonEn from './locales/en/common.json';
import commonHi from './locales/hi/common.json';

const resources = {
    en: {
        common: commonEn,
    },
    hi: {
        common: commonHi,
    },
};

i18n
    // .use(Backend) // Not using backend for now, loading directly
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'en',
        defaultNS: 'common',
        interpolation: {
            escapeValue: false, // not needed for react as it escapes by default
        },
        detection: {
            order: ['localStorage', 'navigator'],
            caches: ['localStorage'],
        },
    });

export default i18n;
