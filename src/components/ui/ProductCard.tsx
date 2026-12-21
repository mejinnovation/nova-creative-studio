import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import type { Product } from '../../data/products'
import { formatPrice } from '../../lib/format'
import { image } from '../../lib/images'

export default function ProductCard({ product }: { product: Product }) {
  const { t, i18n } = useTranslation()
  const name = t(`products.${product.id}.name`)

  return (
    <Link to={`/shop/${product.id}`} className="group block">
      <motion.article whileHover={{ y: -6 }} transition={{ duration: 0.3 }}>
        <img
          src={image(`product-${product.id}`)}
          alt={name}
          loading="lazy"
          className="aspect-[4/5] w-full rounded-sm object-cover transition group-hover:opacity-90"
        />
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-charcoal/50">
              {t(`categories.${product.category}`)}
            </p>
            <h3 className="mt-1 font-display text-xl">{name}</h3>
          </div>
          <p className="shrink-0 text-sm">
            {formatPrice(product.price, i18n.language)}
          </p>
        </div>
      </motion.article>
    </Link>
  )
}