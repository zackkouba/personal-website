import { screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { renderAt } from '@/test/render'

test('shows skill groups in order', () => {
  renderAt('/about')
  const headings = screen
    .getAllByRole('heading', { level: 3 })
    .map((h) => h.textContent)
  expect(headings).toEqual([
    'Languages',
    'Frontend',
    'Backend',
    'Cloud',
    'Tools',
  ])
})

test('has a training tile', () => {
  renderAt('/about')
  expect(screen.getByText('Training for an Ironman')).toBeInTheDocument()
})

test('has exactly one h1', () => {
  renderAt('/about')
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
})
