import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { products } from '../data/products'
import { formatPrice } from '../lib/format'
import { image } from '../lib/images'

export default function ProductDetail() {
  const { t, i18n } = useTranslation()
  const { id } = useParams()
  const product = products.find((p) => p.id === id)

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-24">
        <h1 className="font-display text-4xl">{t('product.notFound')}</h1>
        <Link to="/shop" className="mt-6 inline-block underline underline-offset-4">
          {t('product.back')}
        </Link>
      </div>
    )
  }

  const name = t(`products.${product.id}.name`)

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <Link
        to="/shop"
        className="inline-flex items-center gap-2 text-sm text-charcoal/60 transition hover:text-charcoal"
      >
        <ArrowLeft size={16} className="rtl:rotate-180" /> {t('product.back')}
      </Link>

      <div className="mt-10 grid gap-12 md:grid-cols-2">
        <img
          src={image(`product-${product.id}`)}
          alt={name}
          className="aspect-[4/5] w-full rounded-sm object-cover"
        />

        <div className="flex flex-col justify-center">
          <p className="text-xs uppercase tracking-[0.3em] text-charcoal/60">
            {t(`categories.${product.category}`)}
          </p>
          <h1 className="mt-3 font-display text-5xl font-light">{name}</h1>
          <p className="mt-4 text-2xl">
            {formatPrice(product.price, i18n.language)}
          </p>
          <p className="mt-6 max-w-md text-charcoal/70">
            {t(`products.${product.id}.description`)}
          </p>
          <button
            disabled
            className="mt-10 w-fit cursor-not-allowed rounded-full bg-charcoal/30 px-8 py-3.5 text-sm text-cream"
          >
            {t('product.soon')}
          </button>
        </div>
      </div>
    </section>
  )
}