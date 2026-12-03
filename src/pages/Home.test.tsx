import { screen, within } from '@testing-library/react'
import { expect, test } from 'vitest'
import { renderAt } from '@/test/render'

test('the hero names Zack and offers the two main actions', () => {
  renderAt('/')
  expect(
    screen.getByRole('heading', { level: 1, name: 'Zack Kouba' }),
  ).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'See my projects' })).toHaveAttribute(
    'href',
    '/projects',
  )
  expect(screen.getByRole('link', { name: 'Get in touch' })).toHaveAttribute(
    'href',
    '/contact',
  )
})

test('shows the heat strip', () => {
  renderAt('/')
  expect(
    screen.getByRole('grid', {
      name: 'GitHub contributions over the last year',
    }),
  ).toBeInTheDocument()
})

test('shows exactly the two featured projects', () => {
  renderAt('/')
  const main = screen.getByRole('main')
  expect(within(main).getAllByRole('article')).toHaveLength(2)
  expect(
    within(main).getByRole('heading', { name: 'zackkouba.com' }),
  ).toBeInTheDocument()
  expect(
    within(main).getByRole('heading', { name: 'api.zackkouba.com' }),
  ).toBeInTheDocument()
})

test('has the supporting tiles', () => {
  renderAt('/')
  for (const name of ['Currently', 'Stack', 'Latest role', 'Elsewhere']) {
    expect(screen.getByRole('heading', { name })).toBeInTheDocument()
  }
})
