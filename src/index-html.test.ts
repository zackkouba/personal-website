import { expect, test } from 'vitest'
import indexHtml from '../index.html?raw'

test('index.html carries site-wide link-preview tags for crawlers without JS', () => {
  const doc = new DOMParser().parseFromString(indexHtml, 'text/html')
  const meta = (selector: string) =>
    doc.head.querySelector(`meta[${selector}]`)?.getAttribute('content')
  expect(meta('property="og:title"')).toBe('Zack Kouba')
  expect(meta('property="og:description"')).toBeTruthy()
  expect(meta('property="og:image"')).toBe('https://zackkouba.com/og.png')
  expect(meta('property="og:url"')).toBe('https://zackkouba.com/')
  expect(meta('name="twitter:card"')).toBe('summary_large_image')
})
