const ORIGIN = 'https://zackkouba.com'

type PageMetaProps = {
  /** Omit on the home page: the title is then just the name. */
  title?: string
  description: string
  path: string
  noindex?: boolean
}

/** React 19 hoists these elements into <head>. */
export function PageMeta({ title, description, path, noindex }: PageMetaProps) {
  const fullTitle = title ? `${title} | Zack Kouba` : 'Zack Kouba'
  const url = `${ORIGIN}${path}`
  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {/* A noindex page shouldn't name itself the canonical URL. */}
      {!noindex && <link rel="canonical" href={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${ORIGIN}/og.png`} />
      <meta name="twitter:card" content="summary_large_image" />
      {noindex && <meta name="robots" content="noindex" />}
    </>
  )
}
