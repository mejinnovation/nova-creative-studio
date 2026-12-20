import { motion } from 'framer-motion'
import PageHeader from '../components/ui/PageHeader'
import { projects } from '../data/projects'

const tones = {
  blush: 'bg-blush',
  sand: 'bg-sand',
  charcoal: 'bg-charcoal text-cream',
}

export default function Portfolio() {
  return (
    <>
      <PageHeader
        eyebrow="Selected work"
        title="Portfolio"
        text="A look at the projects we are proud of. Sample content for now."
      />

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((p) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className={`group relative flex aspect-[4/3] items-end overflow-hidden rounded-sm p-6 ${
                tones[p.tone]
              } ${p.wide ? 'md:col-span-2' : ''}`}
            >
              <div className="absolute inset-0 origin-bottom scale-y-0 bg-charcoal/10 transition duration-500 group-hover:scale-y-100" />
              <div className="relative">
                <p className="text-xs uppercase tracking-[0.25em] opacity-60">
                  {p.type}
                </p>
                <h3 className="mt-1 font-display text-2xl">{p.title}</h3>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  )
}