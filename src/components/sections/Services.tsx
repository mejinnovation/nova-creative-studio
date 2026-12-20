import { motion } from 'framer-motion'
import { services } from '../../data/services'

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-xs uppercase tracking-[0.3em] text-charcoal/60">
          Creative services
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-4xl font-light md:text-5xl">
          Thoughtful design for businesses that care about detail.
        </h2>

        <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-sand bg-sand sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-white p-8 transition hover:bg-cream"
            >
              <s.icon size={28} strokeWidth={1.25} />
              <h3 className="mt-8 font-display text-2xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                {s.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}