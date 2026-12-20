import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import fr from './locales/fr.json'
import ar from './locales/ar.json'
import enPages from './locales/en.pages.json'
import frPages from './locales/fr.pages.json'
import arPages from './locales/ar.pages.json'

export const languages = [
  { code: 'en', label: 'EN', dir: 'ltr' },
  { code: 'fr', label: 'FR', dir: 'ltr' },
  { code: 'ar', label: 'عربي', dir: 'rtl' },
] as const

function getSavedLanguage(): string {
  try {
    const saved = localStorage.getItem('lang')
    if (languages.some((l) => l.code === saved)) return saved as string
  } catch {
    // storage unavailable
  }
  return 'en'
}

function applyLanguage(code: string) {
  const lang = languages.find((l) => l.code === code) ?? languages[0]
  document.documentElement.lang = lang.code
  document.documentElement.dir = lang.dir
  try {
    localStorage.setItem('lang', lang.code)
  } catch {
    // storage unavailable
  }
}

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: { ...en, ...enPages } },
    fr: { translation: { ...fr, ...frPages } },
    ar: { translation: { ...ar, ...arPages } },
  },
  lng: getSavedLanguage(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

applyLanguage(i18n.language)
i18n.on('languageChanged', applyLanguage)

export default i18n