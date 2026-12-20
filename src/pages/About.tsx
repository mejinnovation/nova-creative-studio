import PageHeader from '../components/ui/PageHeader'

const values = [
  {
    title: 'Intention',
    text: 'Nothing goes into a design without a reason.',
  },
  {
    title: 'Craft',
    text: 'We sweat the small details so the big picture feels effortless.',
  },
  {
    title: 'Clarity',
    text: 'Good design is easy to understand, easy to use and easy to trust.',
  },
]

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="A creative studio with a love for considered design."
      />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-blush">
            <div className="absolute -bottom-16 -left-16 h-72 w-72 rounded-full bg-sand" />
            <p className="absolute bottom-6 right-6 text-xs uppercase tracking-[0.25em] text-charcoal/50">
              Image placeholder
            </p>
          </div>
        </div>

        <div className="space-y-6 text-lg text-charcoal/70 md:col-span-6 md:col-start-7">
          <p>
            Nova Creative Studio helps businesses present themselves with
            clarity and character, and offers digital products for creators who
            want to work with beautiful, ready-to-use files.
          </p>
          <p>
            Write your studio story here: who you are, what drives you, and
            what clients can expect when they work with you.
          </p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs uppercase tracking-[0.3em] text-charcoal/60">
            What guides us
          </p>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="border-t border-charcoal/15 pt-6">
                <h2 className="font-display text-3xl">{v.title}</h2>
                <p className="mt-3 text-charcoal/70">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}