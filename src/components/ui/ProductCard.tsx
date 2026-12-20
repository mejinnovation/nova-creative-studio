import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { Product } from '../../data/products'

const tones = {
  blush: 'bg-blush',
  sand: 'bg-sand',
  charcoal: 'bg-charcoal',
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link to={`/shop/${product.id}`} className="group block">
      <motion.article whileHover={{ y: -6 }} transition={{ duration: 0.3 }}>
        <div
          className={`aspect-[4/5] rounded-sm transition group-hover:opacity-90 ${tones[product.tone]}`}
        />
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-charcoal/50">
              {product.category}
            </p>
            <h3 className="mt-1 font-display text-xl">{product.name}</h3>
          </div>
          <p className="text-sm">{product.price} MAD</p>
        </div>
      </motion.article>
    </Link>
  )
}