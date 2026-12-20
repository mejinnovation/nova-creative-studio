import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import PageHeader from '../components/ui/PageHeader'
import { services } from '../data/services'

export default function Services() {
  const { t } = useTranslation()

  return (
    <>
      <PageHeader
        eyebrow={t('services.eyebrow')}
        title={t('services.pageTitle')}
        text={t('services.pageText')}
      />

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <ul>
          {services.map((s, i) => (
            <li
              key={s.id}
              className="grid items-start gap-6 border-t border-charcoal/15 py-10 md:grid-cols-12"
            >
              <span className="font-display text-xl text-charcoal/40 md:col-span-1">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h2 className="font-display text-3xl md:col-span-4">
                {t(`services.items.${s.id}.title`)}
              </h2>
              <p className="text-charcoal/70 md:col-span-5">
                {t(`services.items.${s.id}.description`)}
              </p>
              <s.icon
                size={28}
                strokeWidth={1.25}
                className="md:col-span-2 md:justify-self-end"
              />
            </li>
          ))}
        </ul>

        <div className="border-t border-charcoal/15 pt-12">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-sm text-cream transition hover:bg-charcoal/85"
          >
            {t('services.cta')}
            <ArrowRight
              size={16}
              className="transition group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
            />
          </Link>
        </div>
      </section>
    </>
  )
}