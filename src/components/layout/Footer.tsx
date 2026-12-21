import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import novaMarkLight from '../../assets/nova-mark-light.svg'

type FooterLink = { to: string; key: string }

const explore: FooterLink[] = [
  { to: '/shop', key: 'nav.shop' },
  { to: '/services', key: 'nav.services' },
  { to: '/portfolio', key: 'nav.portfolio' },
]

const studio: FooterLink[] = [
  { to: '/about', key: 'nav.about' },
  { to: '/contact', key: 'nav.contact' },
  { to: '/faq', key: 'footer.faq' },
]

function FooterColumn({ title, links }: { title: string; links: FooterLink[] }) {
  const { t } = useTranslation()

  return (
    <div>
      <h4 className="text-xs uppercase tracking-[0.3em] text-cream/50">
        {title}
      </h4>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="text-sm transition hover:text-cream/60">
              {t(l.key)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="mt-24 bg-charcoal text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-12">
        <div className="md:col-span-6">
                      <img src={novaMarkLight} alt="" className="mb-6 h-10 w-auto" />
          <p className="font-display text-3xl font-light">
            Nova Creative Studio
          </p>
          <p className="mt-4 max-w-sm text-sm text-cream/60">
            {t('footer.tagline')}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 md:col-span-6">
          <FooterColumn title={t('footer.explore')} links={explore} />
          <FooterColumn title={t('footer.studio')} links={studio} />
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs uppercase tracking-[0.25em] text-cream/50 md:flex-row md:justify-between">
          <p>{t('footer.rights', { year: new Date().getFullYear() })}</p>
          <p>{t('footer.credit')}</p>
        </div>
      </div>
    </footer>
  )
}