import { useTranslation } from 'react-i18next'
import PageHeader from '../components/ui/PageHeader'

const values = ['intention', 'craft', 'clarity']

export default function About() {
  const { t } = useTranslation()

  return (
    <>
      <PageHeader eyebrow={t('about.eyebrow')} title={t('about.title')} />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-blush">
            <div className="absolute -bottom-16 -left-16 h-72 w-72 rounded-full bg-sand" />
            <p className="absolute bottom-6 right-6 text-xs uppercase tracking-[0.25em] text-charcoal/50">
              Image placeholder
            </p>
          </div>
        </div>

        <div className="space-y-6 text-lg text-charcoal/70 md:col-span-6 md:col-start-7">
          <p>{t('about.p1')}</p>
          <p>{t('about.p2')}</p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs uppercase tracking-[0.3em] text-charcoal/60">
            {t('about.guides')}
          </p>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {values.map((v) => (
              <div key={v} className="border-t border-charcoal/15 pt-6">
                <h2 className="font-display text-3xl">
                  {t(`about.values.${v}.title`)}
                </h2>
                <p className="mt-3 text-charcoal/70">
                  {t(`about.values.${v}.text`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}