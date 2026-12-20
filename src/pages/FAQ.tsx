import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import { faqs } from '../data/faqs'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <>
      <PageHeader eyebrow="FAQ" title="Frequently asked questions." />

      <section className="mx-auto max-w-3xl px-6 pb-20">
        {faqs.map((f, i) => {
          const open = openIndex === i
          return (
            <div key={f.question} className="border-t border-charcoal/15 last:border-b">
              <button
                onClick={() => setOpenIndex(open ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
                aria-expanded={open}
              >
                <span className="font-display text-2xl">{f.question}</span>
                {open ? <Minus size={20} /> : <Plus size={20} />}
              </button>

              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-xl pb-6 text-charcoal/70">{f.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </section>
    </>
  )
}