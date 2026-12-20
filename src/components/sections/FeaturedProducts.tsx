import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { products } from '../../data/products'
import ProductCard from '../ui/ProductCard'

export default function FeaturedProducts() {
  const { t } = useTranslation()

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-12 flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-charcoal/60">
            {t('featured.eyebrow')}
          </p>
          <h2 className="mt-3 font-display text-4xl font-light md:text-5xl">
            {t('featured.title')}
          </h2>
        </div>
        <Link
          to="/shop"
          className="hidden text-sm underline underline-offset-4 md:block"
        >
          {t('featured.viewAll')}
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {products.slice(0, 4).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}