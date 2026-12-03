import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, test } from 'vitest'
import { ThemeToggle } from './ThemeToggle'

afterEach(() => {
  localStorage.clear()
  document.documentElement.classList.remove('dark')
})

test('switches to dark and relabels itself', async () => {
  const user = userEvent.setup()
  render(<ThemeToggle />)

  await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }))

  expect(document.documentElement.classList.contains('dark')).toBe(true)
  expect(
    screen.getByRole('button', { name: 'Switch to light theme' }),
  ).toBeInTheDocument()
  expect(localStorage.getItem('theme')).toBe('dark')
})
