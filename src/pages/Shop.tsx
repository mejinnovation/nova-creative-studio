import { useState } from 'react'
import { products } from '../data/products'
import ProductCard from '../components/ui/ProductCard'

const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))]

export default function Shop() {
  const [active, setActive] = useState('All')

  const filtered =
    active === 'All' ? products : products.filter((p) => p.category === active)

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <p className="text-xs uppercase tracking-[0.3em] text-charcoal/60">
        Digital products
      </p>
      <h1 className="mt-3 font-display text-5xl font-light md:text-6xl">Shop</h1>
      <p className="mt-4 max-w-xl text-charcoal/70">
        Downloadable templates, guides and presentations, made to be used
        straight away.
      </p>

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
            {c}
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