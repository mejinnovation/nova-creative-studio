import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function Hero() {
  const { t } = useTranslation()

  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-16 md:grid-cols-12 md:pt-28">
      <motion.div
        className="md:col-span-7"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <p className="mb-6 text-xs uppercase tracking-[0.3em] text-charcoal/60">
          {t('hero.eyebrow')}
        </p>
        <h1 className="font-display text-5xl font-light leading-[1.05] tracking-tight md:text-7xl">
          {t('hero.titleStart')} <em className="italic">{t('hero.titleEm')}</em>
        </h1>
        <p className="mt-8 max-w-lg text-lg text-charcoal/70">
          {t('hero.text')}
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            to="/shop"
            className="group inline-flex items-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-sm text-cream transition hover:bg-charcoal/85"
          >
            {t('hero.ctaShop')}
            <ArrowRight
              size={16}
              className="transition group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
            />
          </Link>
          <a
            href="#services"
            className="rounded-full border border-charcoal/20 px-7 py-3.5 text-sm transition hover:border-charcoal"
          >
            {t('hero.ctaServices')}
          </a>
        </div>
      </motion.div>

      <motion.div
        className="md:col-span-5"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-blush">
          <div className="absolute -bottom-16 -right-16 h-72 w-72 rounded-full bg-sand" />
          <p className="absolute bottom-6 left-6 text-xs uppercase tracking-[0.25em] text-charcoal/50">
            Image placeholder
          </p>
        </div>
      </motion.div>
    </section>
  )
}