import { Link } from 'react-router'
import { PageMeta } from '@/components/PageMeta'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <PageMeta
        title="Page not found"
        description="This page doesn't exist."
        path="/404"
        noindex
      />
      <h1 className="type-h2">This page doesn&apos;t exist.</h1>
      <p className="mt-4 type-body text-secondary">
        The link may be old, or the address may have a typo.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block font-semibold text-accent underline underline-offset-4"
      >
        Go to the home page
      </Link>
    </div>
  )
}
