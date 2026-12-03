/**
 * Writes public/sitemap.xml from the project content at build time, so new
 * project slugs are never missing. /blog stays out until it has posts.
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
  const { projects } = (await import(contentPath)) as {
    projects: { slug: string }[]
  }
  const out = fileURLToPath(new URL('../public/sitemap.xml', import.meta.url))
  writeFileSync(out, buildSitemap(sitemapPaths(projects)))
  console.log(`sitemap: wrote ${projects.length + 6} URLs`)
}

const entry = process.argv[1]
if (entry && import.meta.url === pathToFileURL(entry).href) {
  void main()
}
