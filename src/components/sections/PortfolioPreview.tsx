import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { projects } from '../../data/projects'

const tones = {
  blush: 'bg-blush',
  sand: 'bg-sand',
  charcoal: 'bg-charcoal text-cream',
}

export default function PortfolioPreview() {
  const { t } = useTranslation()

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <p className="text-xs uppercase tracking-[0.3em] text-charcoal/60">
        {t('portfolio.eyebrow')}
      </p>
      <h2 className="mt-3 font-display text-4xl font-light md:text-5xl">
        {t('portfolio.title')}
      </h2>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {projects.map((p) => (
          <motion.article
            key={p.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className={`group relative flex aspect-[4/3] items-end overflow-hidden rounded-sm p-6 ${
              tones[p.tone]
            } ${p.wide ? 'md:col-span-2' : ''}`}
          >
            <div className="absolute inset-0 origin-bottom scale-y-0 bg-charcoal/10 transition duration-500 group-hover:scale-y-100" />
            <div className="relative">
              <p className="text-xs uppercase tracking-[0.25em] opacity-60">
                {t(`services.items.${p.service}.title`)}
              </p>
              <h3 className="mt-1 font-display text-2xl">
                {t('portfolio.sample', { n: p.id })}
              </h3>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}