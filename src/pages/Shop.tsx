import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { products } from '../data/products'
import ProductCard from '../components/ui/ProductCard'

const categories = ['all', ...Array.from(new Set(products.map((p) => p.category)))]

export default function Shop() {
  const { t } = useTranslation()
  const [active, setActive] = useState('all')

  const filtered =
    active === 'all' ? products : products.filter((p) => p.category === active)

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <p className="text-xs uppercase tracking-[0.3em] text-charcoal/60">
        {t('featured.eyebrow')}
      </p>
      <h1 className="mt-3 font-display text-5xl font-light md:text-6xl">
        {t('shop.title')}
      </h1>
      <p className="mt-4 max-w-xl text-charcoal/70">{t('shop.text')}</p>

      <div className="mt-10 flex flex-wrap gap-3">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`rounded-full border px-5 py-2 text-sm transition ${
              active === c
                ? 'border-charcoal bg-charcoal text-cream'
                : 'border-charcoal/20 hover:border-charcoal'
            }`}
          >
            {c === 'all' ? t('shop.all') : t(`categories.${c}`)}
          </button>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}