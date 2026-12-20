import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import PageHeader from '../components/ui/PageHeader'
import { faqIds } from '../data/faqs'

export default function FAQ() {
  const { t } = useTranslation()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <>
      <PageHeader eyebrow={t('faq.eyebrow')} title={t('faq.title')} />

      <section className="mx-auto max-w-3xl px-6 pb-20">
        {faqIds.map((id, i) => {
          const open = openIndex === i
          return (
            <div key={id} className="border-t border-charcoal/15 last:border-b">
              <button
                onClick={() => setOpenIndex(open ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-start"
                aria-expanded={open}
              >
                <span className="font-display text-2xl">
                  {t(`faq.items.${id}.q`)}
                </span>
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
                    <p className="max-w-xl pb-6 text-charcoal/70">
                      {t(`faq.items.${id}.a`)}
                    </p>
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