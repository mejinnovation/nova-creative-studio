import { Link } from 'react-router-dom'

const explore = [
  { to: '/shop', label: 'Shop' },
  { to: '/services', label: 'Creative Services' },
  { to: '/portfolio', label: 'Portfolio' },
]

const studio = [
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
  { to: '/faq', label: 'FAQ' },
]

function FooterColumn({
  title,
  links,
}: {
  title: string
  links: { to: string; label: string }[]
}) {
  return (
    <div>
      <h4 className="text-xs uppercase tracking-[0.3em] text-charcoal/50">
        {title}
      </h4>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.to}>
            <Link
              to={l.to}
              className="text-sm transition hover:text-charcoal/60"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="mt-24 bg-charcoal text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="font-display text-3xl font-light">
            Nova Creative Studio
          </p>
          <p className="mt-4 max-w-sm text-sm text-cream/60">
            Creative services for businesses and digital products for makers,
            designed with care.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 md:col-span-6 [&_a:hover]:text-cream/60 [&_h4]:text-cream/50">
          <FooterColumn title="Explore" links={explore} />
          <FooterColumn title="Studio" links={studio} />
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs uppercase tracking-[0.25em] text-cream/50 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} Nova Creative Studio</p>
          <p>Developed by MEJ Innovation</p>
        </div>
      </div>
    </footer>
  )
}