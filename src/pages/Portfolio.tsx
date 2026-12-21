import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import PageHeader from '../components/ui/PageHeader'
import { projects } from '../data/projects'
import { image } from '../lib/images'

export default function Portfolio() {
  const { t } = useTranslation()

  return (
    <>
      <PageHeader
        eyebrow={t('portfolio.eyebrow')}
        title={t('portfolio.title')}
        text={t('portfolio.pageText')}
      />

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="group relative aspect-[4/3] overflow-hidden rounded-sm"
            >
              <img
                src={image(`project-${p.id}`)}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-5 start-5 rounded-sm bg-cream/90 px-4 py-3 backdrop-blur">
                <p className="text-[10px] uppercase tracking-[0.25em] text-charcoal/60">
                  {t(`services.items.${p.service}.title`)}
                </p>
                <h3 className="font-display text-lg">
                  {t('portfolio.sample', { n: p.id })}
                </h3>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  )
}