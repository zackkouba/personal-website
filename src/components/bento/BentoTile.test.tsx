import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { BentoTile } from './BentoTile'

test('maps spans to responsive column classes', () => {
  render(<BentoTile span={{ md: 3, lg: 6 }}>tile</BentoTile>)
  const tile = screen.getByText('tile')
  expect(tile).toHaveClass('md:col-span-3', 'lg:col-span-6')
})

test('rows=2 spans two rows', () => {
  render(<BentoTile rows={2}>tall</BentoTile>)
  expect(screen.getByText('tall')).toHaveClass('row-span-2')
})

test('muted tone uses the muted surface', () => {
  render(<BentoTile tone="muted">muted</BentoTile>)
  expect(screen.getByText('muted')).toHaveClass('bg-surface-muted')
})

test('defaults to the surface tone and tile radius, with no hover styles', () => {
  render(<BentoTile>plain</BentoTile>)
  const tile = screen.getByText('plain')
  expect(tile).toHaveClass('bg-surface', 'rounded-tile')
  expect(tile.className).not.toMatch(/hover:/)
})

test('interactive tiles change border colour on hover', () => {
  render(<BentoTile interactive>link</BentoTile>)
  expect(screen.getByText('link')).toHaveClass('hover:border-accent')
})

test('hero radius', () => {
  render(<BentoTile radius="hero">hero</BentoTile>)
  expect(screen.getByText('hero')).toHaveClass('rounded-hero')
})

test('renders as the requested element', () => {
  render(
    <BentoTile as="article" aria-label="card">
      x
    </BentoTile>,
  )
  expect(screen.getByRole('article', { name: 'card' })).toBeInTheDocument()
})
