import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import { services } from '../data/services'

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Creative services"
        title="Design for businesses that care about detail."
        text="From first sketch to final files, we shape your brand with intention."
      />

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <ul>
          {services.map((s, i) => (
            <li
              key={s.id}
              className="grid items-start gap-6 border-t border-charcoal/15 py-10 md:grid-cols-12"
            >
              <span className="font-display text-xl text-charcoal/40 md:col-span-1">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h2 className="font-display text-3xl md:col-span-4">{s.title}</h2>
              <p className="text-charcoal/70 md:col-span-5">{s.description}</p>
              <s.icon
                size={28}
                strokeWidth={1.25}
                className="md:col-span-2 md:justify-self-end"
              />
            </li>
          ))}
        </ul>

        <div className="border-t border-charcoal/15 pt-12">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-sm text-cream transition hover:bg-charcoal/85"
          >
            Start a project
            <ArrowRight
              size={16}
              className="transition group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>
    </>
  )
}