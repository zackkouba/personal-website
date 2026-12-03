import { screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { renderAt } from '@/test/render'

test('offers the résumé as a download', () => {
  renderAt('/experience')
  const link = screen.getByRole('link', { name: 'Download résumé' })
  expect(link).toHaveAttribute('href', '/resume.pdf')
  expect(link).toHaveAttribute('download')
})

test('shows the role timeline and education', () => {
  renderAt('/experience')
  expect(screen.getByRole('list', { name: 'Roles' })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Education' })).toBeInTheDocument()
})
