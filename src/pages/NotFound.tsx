import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import PageHeader from '../components/ui/PageHeader'

export default function NotFound() {
  const { t } = useTranslation()

  return (
    <>
      <PageHeader
        eyebrow={t('notFound.eyebrow')}
        title={t('notFound.title')}
        text={t('notFound.text')}
      />
      <div className="mx-auto max-w-7xl px-6 pb-20">
        <Link
          to="/"
          className="inline-block rounded-full bg-charcoal px-7 py-3.5 text-sm text-cream transition hover:bg-charcoal/85"
        >
          {t('notFound.back')}
        </Link>
      </div>
    </>
  )
}