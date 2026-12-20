const locales: Record<string, string> = {
  en: 'en-MA',
  fr: 'fr-MA',
  ar: 'ar-MA',
}

export function formatPrice(amount: number, lang: string) {
  return new Intl.NumberFormat(locales[lang] ?? 'en-MA', {
    style: 'currency',
    currency: 'MAD',
    maximumFractionDigits: 0,
  }).format(amount)
}