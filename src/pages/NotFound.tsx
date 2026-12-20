import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader'

export default function NotFound() {
  return (
    <>
      <PageHeader
        eyebrow="Error 404"
        title="This page could not be found."
        text="The page may have moved, or the address may be incorrect."
      />
      <div className="mx-auto max-w-7xl px-6 pb-20">
        <Link
          to="/"
          className="inline-block rounded-full bg-charcoal px-7 py-3.5 text-sm text-cream transition hover:bg-charcoal/85"
        >
          Back to home
        </Link>
      </div>
    </>
  )
}