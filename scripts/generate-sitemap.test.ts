import { expect, test } from 'vitest'
import { buildSitemap, sitemapPaths } from './generate-sitemap.ts'

test('lists the public pages and every project, but not the blog', () => {
  const paths = sitemapPaths([{ slug: 'alpha' }, { slug: 'beta' }])
  expect(paths).toEqual([
    '/',
    '/about',
    '/experience',
    '/projects',
    '/projects/alpha',
    '/projects/beta',
    '/contact',
  ])
})

test('renders absolute URLs in sitemap XML', () => {
  const xml = buildSitemap(['/', '/about'])
  expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>')
  expect(xml).toContain('<loc>https://zackkouba.com/</loc>')
  expect(xml).toContain('<loc>https://zackkouba.com/about</loc>')
  expect(xml).not.toContain('/blog')
})
