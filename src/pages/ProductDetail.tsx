import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { products } from '../data/products'

const tones = {
  blush: 'bg-blush',
  sand: 'bg-sand',
  charcoal: 'bg-charcoal',
}

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find((p) => p.id === id)

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-24">
        <h1 className="font-display text-4xl">Product not found</h1>
        <Link to="/shop" className="mt-6 inline-block underline underline-offset-4">
          Back to shop
        </Link>
      </div>
    )
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <Link
        to="/shop"
        className="inline-flex items-center gap-2 text-sm text-charcoal/60 transition hover:text-charcoal"
      >
        <ArrowLeft size={16} /> Back to shop
      </Link>

      <div className="mt-10 grid gap-12 md:grid-cols-2">
        <div className={`aspect-[4/5] rounded-sm ${tones[product.tone]}`} />

        <div className="flex flex-col justify-center">
          <p className="text-xs uppercase tracking-[0.3em] text-charcoal/60">
            {product.category}
          </p>
          <h1 className="mt-3 font-display text-5xl font-light">
            {product.name}
          </h1>
          <p className="mt-4 text-2xl">{product.price} MAD</p>
          <p className="mt-6 max-w-md text-charcoal/70">{product.description}</p>
          <button
            disabled
            className="mt-10 w-fit cursor-not-allowed rounded-full bg-charcoal/30 px-8 py-3.5 text-sm text-cream"
          >
            Purchase coming soon
          </button>
        </div>
      </div>
    </section>
  )
}