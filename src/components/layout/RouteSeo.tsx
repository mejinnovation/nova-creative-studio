import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const routes: Record<string, string> = {
  '/shop': 'shop',
  '/services': 'services',
  '/portfolio': 'portfolio',
  '/about': 'about',
  '/contact': 'contact',
  '/faq': 'faq',
}

export default function RouteSeo() {
  const { pathname } = useLocation()
  const { t, i18n } = useTranslation()
  const site = t('seo.site')

  const productId = pathname.startsWith('/shop/') ? pathname.split('/')[2] : null

  let title: string
  let description: string

  if (pathname === '/') {
    title = t('seo.home.title')
    description = t('seo.home.description')
  } else if (productId && i18n.exists(`products.${productId}.name`)) {
    title = `${t(`products.${productId}.name`)} | ${site}`
    description = t(`products.${productId}.description`)
  } else {
    const key = routes[pathname] ?? 'notFound'
    title = `${t(`seo.${key}.title`)} | ${site}`
    description = t(`seo.${key}.description`)
  }

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
    </>
  )
}