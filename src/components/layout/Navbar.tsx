import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import novaMark from '../../assets/nova-mark.svg'
import LanguageSwitcher from './LanguageSwitcher'

const links = [
  { to: '/', key: 'nav.home' },
  { to: '/shop', key: 'nav.shop' },
  { to: '/services', key: 'nav.services' },
  { to: '/portfolio', key: 'nav.portfolio' },
  { to: '/about', key: 'nav.about' },
  { to: '/contact', key: 'nav.contact' },
]

export default function Navbar() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-sand bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-5">
        <Link
          to="/"
          className="flex items-center gap-3 font-display text-xl tracking-tight"
        >
                    <img src={novaMark} alt="" className="h-7 w-auto" />
          Nova Creative Studio
        </Link>

        <nav className="hidden gap-10 text-xs uppercase tracking-[0.25em] rtl:tracking-normal lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                isActive
                  ? 'text-charcoal'
                  : 'text-charcoal/50 transition hover:text-charcoal'
              }
            >
              {t(l.key)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <LanguageSwitcher />
          <button
            className="lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-5 border-t border-sand px-6 py-6 text-xs uppercase tracking-[0.25em] rtl:tracking-normal lg:hidden">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>
              {t(l.key)}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}