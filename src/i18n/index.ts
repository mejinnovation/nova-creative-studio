import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

export const languages = [
  { code: 'en', label: 'EN', dir: 'ltr' },
  { code: 'fr', label: 'FR', dir: 'ltr' },
  { code: 'ar', label: 'عربي', dir: 'rtl' },
] as const

const modules = import.meta.glob<Record<string, unknown>>('./locales/*.json', {
  eager: true,
  import: 'default',
})

function bundle(lang: string) {
  return Object.entries(modules)
    .filter(([path]) => path.startsWith(`./locales/${lang}.`))
    .reduce((acc, [, content]) => ({ ...acc, ...content }), {})
}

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
    en: { translation: bundle('en') },
    fr: { translation: bundle('fr') },
    ar: { translation: bundle('ar') },
  },
  lng: getSavedLanguage(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

applyLanguage(i18n.language)
i18n.on('languageChanged', applyLanguage)

export default i18n