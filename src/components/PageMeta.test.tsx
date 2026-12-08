import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import { PageMeta } from './PageMeta'

test('sets the title, description and canonical URL', () => {
  render(<PageMeta title="About" description="About Zack." path="/about" />)
  expect(document.title).toBe('About | Zack Kouba')
  expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://zackkouba.com/about',
  )
  expect(
    document.head.querySelector('meta[name="description"]'),
  ).toHaveAttribute('content', 'About Zack.')
  expect(
    document.head.querySelector('meta[property="og:url"]'),
  ).toHaveAttribute('content', 'https://zackkouba.com/about')
  expect(
    document.head.querySelector('meta[property="og:image"]'),
  ).toHaveAttribute('content', 'https://zackkouba.com/og.png')
})

test('the home page title is just the name', () => {
  render(<PageMeta description="Home." path="/" />)
  expect(document.title).toBe('Zack Kouba')
})

test('a noindex page does not claim a canonical URL', () => {
  render(<PageMeta title="Draft" description="Draft." path="/draft" noindex />)
  expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute(
    'content',
    'noindex',
  )
  expect(document.head.querySelector('link[rel="canonical"]')).toBeNull()
})
