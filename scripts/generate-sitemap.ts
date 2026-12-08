/**
 * Writes public/sitemap.xml from the listed projects at build time, so new
 * project slugs are never missing and hidden ones never appear. /blog stays out until it has posts.
 */
import { writeFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ORIGIN = 'https://zackkouba.com'

export function sitemapPaths(projects: { slug: string }[]): string[] {
  return [
    '/',
    '/about',
    '/experience',
    '/projects',
    ...projects.map((project) => `/projects/${project.slug}`),
    '/contact',
  ]
}

export function buildSitemap(paths: string[]): string {
  const urls = paths
    .map((path) => `  <url><loc>${ORIGIN}${path}</loc></url>`)
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
}

async function main() {
  // A variable path keeps the Node tsconfig from type-checking app sources;
  // tsx resolves it at runtime.
  const contentPath = '../src/content/projects.ts'
  const { listedProjects } = (await import(contentPath)) as {
    listedProjects: { slug: string }[]
  }
  const out = fileURLToPath(new URL('../public/sitemap.xml', import.meta.url))
  const paths = sitemapPaths(listedProjects)
  writeFileSync(out, buildSitemap(paths))
  console.log(`sitemap: wrote ${paths.length} URLs`)
}

const entry = process.argv[1]
if (entry && import.meta.url === pathToFileURL(entry).href) {
  void main()
}
