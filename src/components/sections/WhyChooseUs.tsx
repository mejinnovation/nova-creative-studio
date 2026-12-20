import { motion } from 'framer-motion'

const reasons = [
  {
    title: 'Detail-first design',
    text: 'Every spacing, color and typeface choice is deliberate.',
  },
  {
    title: 'Ready to use',
    text: 'Digital products are made to be downloaded and used right away.',
  },
  {
    title: 'Clear process',
    text: 'You always know what happens next, from brief to delivery.',
  },
  {
    title: 'Local understanding',
    text: 'Design shaped by Moroccan businesses and their customers.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="bg-sand/50 py-24">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="text-xs uppercase tracking-[0.3em] text-charcoal/60">
            Why Nova
          </p>
          <h2 className="mt-3 font-display text-4xl font-light md:text-5xl">
            A studio built around care.
          </h2>
        </div>

        <ul className="md:col-span-7">
          {reasons.map((r, i) => (
            <motion.li
              key={r.title}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="grid grid-cols-[3rem_1fr] gap-4 border-t border-charcoal/15 py-6 first:border-t-0 first:pt-0"
            >
              <span className="font-display text-xl text-charcoal/40">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="font-display text-2xl">{r.title}</h3>
                <p className="mt-2 text-charcoal/70">{r.text}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}