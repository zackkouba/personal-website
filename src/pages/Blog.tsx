import { PageMeta } from '@/components/PageMeta'

// Hidden from the nav and the sitemap until there are posts.
export default function Blog() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <PageMeta
        title="Writing"
        description="Notes and posts by Zack Kouba."
        path="/blog"
        noindex
      />
      <h1 className="type-h2">Nothing here yet.</h1>
    </div>
  )
}
