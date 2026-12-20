import { useState, type FormEvent } from 'react'
import PageHeader from '../components/ui/PageHeader'

const field =
  'w-full border-b border-charcoal/25 bg-transparent py-3 outline-none transition placeholder:text-charcoal/40 focus:border-charcoal'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk about your project."
        text="Tell us a little about what you need and we will get back to you."
      />

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-16 md:grid-cols-12">
          <form onSubmit={handleSubmit} className="space-y-8 md:col-span-7">
            <input className={field} type="text" placeholder="Your name" required />
            <input className={field} type="email" placeholder="Email address" required />
            <select className={field} defaultValue="" required>
              <option value="" disabled>
                What is this about?
              </option>
              <option>Creative services</option>
              <option>Digital products</option>
              <option>Something else</option>
            </select>
            <textarea
              className={`${field} resize-none`}
              rows={5}
              placeholder="Your message"
              required
            />

            <button
              type="submit"
              className="rounded-full bg-charcoal px-8 py-3.5 text-sm text-cream transition hover:bg-charcoal/85"
            >
              Send message
            </button>

            {submitted && (
              <p className="rounded-sm bg-blush px-4 py-3 text-sm">
                This form is not connected yet. Sending will be enabled soon.
              </p>
            )}
          </form>

          <aside className="md:col-span-4 md:col-start-9">
            <p className="text-xs uppercase tracking-[0.3em] text-charcoal/60">
              Studio details
            </p>
            <p className="mt-4 text-charcoal/70">
              Email, location and opening hours will appear here.
            </p>
          </aside>
        </div>
      </section>
    </>
  )
}