import { useTranslation } from 'react-i18next'
import { languages } from '../../i18n'

export default function LanguageSwitcher() {
  const { i18n } = useTranslation()

  return (
    <div className="flex items-center gap-3 text-xs">
      {languages.map((l) => (
        <button
          key={l.code}
          onClick={() => i18n.changeLanguage(l.code)}
          aria-label={l.code}
          className={
            i18n.language === l.code
              ? 'text-charcoal'
              : 'text-charcoal/40 transition hover:text-charcoal'
          }
        >
          {l.label}
        </button>
      ))}
    </div>
  )
}