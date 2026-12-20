import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import PageHeader from '../components/ui/PageHeader'

const field =
  'w-full border-b border-charcoal/25 bg-transparent py-3 outline-none transition placeholder:text-charcoal/40 focus:border-charcoal'

export default function Contact() {
  const { t } = useTranslation()
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <PageHeader
        eyebrow={t('contact.eyebrow')}
        title={t('contact.title')}
        text={t('contact.text')}
      />

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-16 md:grid-cols-12">
          <form onSubmit={handleSubmit} className="space-y-8 md:col-span-7">
            <input
              className={field}
              type="text"
              placeholder={t('contact.name')}
              required
            />
            <input
              className={field}
              type="email"
              placeholder={t('contact.email')}
              required
            />
            <select className={field} defaultValue="" required>
              <option value="" disabled>
                {t('contact.topic')}
              </option>
              <option value="services">{t('contact.topics.services')}</option>
              <option value="products">{t('contact.topics.products')}</option>
              <option value="other">{t('contact.topics.other')}</option>
            </select>
            <textarea
              className={`${field} resize-none`}
              rows={5}
              placeholder={t('contact.message')}
              required
            />

            <button
              type="submit"
              className="rounded-full bg-charcoal px-8 py-3.5 text-sm text-cream transition hover:bg-charcoal/85"
            >
              {t('contact.send')}
            </button>

            {submitted && (
              <p className="rounded-sm bg-blush px-4 py-3 text-sm">
                {t('contact.notice')}
              </p>
            )}
          </form>

          <aside className="md:col-span-4 md:col-start-9">
            <p className="text-xs uppercase tracking-[0.3em] text-charcoal/60">
              {t('contact.asideTitle')}
            </p>
            <p className="mt-4 text-charcoal/70">{t('contact.asideText')}</p>
          </aside>
        </div>
      </section>
    </>
  )
}