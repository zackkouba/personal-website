import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

type Rule = {
  source?: string
  destination?: string
  headers?: { key: string; value: string }[]
}
const config = JSON.parse(readFileSync('firebase.json', 'utf8')) as {
  hosting: { rewrites: Rule[]; headers: Rule[] }
}

test('HTML routes are revalidated on every visit, not just /index.html', () => {
  const noCache = config.hosting.headers.find((rule) =>
    rule.headers?.some(
      (h) => h.key === 'Cache-Control' && h.value === 'no-cache',
    ),
  )
  expect(noCache?.source).toBe('!/assets/**')
})

test('a missing hashed asset is a real 404, not index.html', () => {
  expect(config.hosting.rewrites).toEqual([
    { source: '!/assets/**', destination: '/index.html' },
  ])
})
