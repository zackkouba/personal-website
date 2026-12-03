import { act, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { renderAt } from '@/test/render'

type Listener = (event: { matches: boolean }) => void

function mockDesktopQuery() {
  const listeners = new Set<Listener>()
  const original = window.matchMedia.bind(window)
  window.matchMedia = vi.fn((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: (_: string, listener: Listener) =>
      listeners.add(listener),
    removeEventListener: (_: string, listener: Listener) =>
      listeners.delete(listener),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })) as unknown as typeof window.matchMedia
  return {
    becomeDesktop: () => {
      listeners.forEach((listener) => {
        listener({ matches: true })
      })
    },
    restore: () => {
      window.matchMedia = original
    },
  }
}

describe('Navbar', () => {
  let restore: (() => void) | undefined
  afterEach(() => {
    restore?.()
    restore = undefined
  })

  test('shows the three tabs in order and no Blog tab', () => {
    renderAt('/')
    const nav = screen.getByRole('navigation', { name: 'Main' })
    const tabs = within(nav)
      .getAllByRole('link')
      .map((link) => link.textContent)
    expect(tabs).toEqual(['About', 'Experience', 'Projects'])
    expect(screen.queryByRole('link', { name: 'Blog' })).toBeNull()
  })

  test('the name links home and Contact links to /contact', () => {
    renderAt('/about')
    expect(screen.getByRole('link', { name: 'Zack Kouba' })).toHaveAttribute(
      'href',
      '/',
    )
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute(
      'href',
      '/contact',
    )
  })

  test('marks the current tab with aria-current', () => {
    renderAt('/projects')
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(within(nav).getByRole('link', { name: 'Projects' })).toHaveAttribute(
      'aria-current',
      'page',
    )
  })

  test('the mobile menu lists the tabs and Contact, and closes on navigation', async () => {
    const user = userEvent.setup()
    const { router } = renderAt('/')

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    const dialog = screen.getByRole('dialog')
    for (const name of ['About', 'Experience', 'Projects', 'Contact']) {
      expect(within(dialog).getByRole('link', { name })).toBeInTheDocument()
    }

    await user.click(within(dialog).getByRole('link', { name: 'Experience' }))
    expect(router.state.location.pathname).toBe('/experience')
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  test('the mobile menu highlights the current page', async () => {
    const user = userEvent.setup()
    renderAt('/projects')
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    const link = within(screen.getByRole('dialog')).getByRole('link', {
      name: 'Projects',
    })
    expect(link).toHaveClass('text-accent')
    expect(link.className).not.toContain('=>')
  })

  test('the mobile menu closes when the viewport becomes desktop-sized', async () => {
    const media = mockDesktopQuery()
    restore = media.restore
    const user = userEvent.setup()
    renderAt('/')

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    act(() => {
      media.becomeDesktop()
    })
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})

test('unknown paths render the not-found page', () => {
  renderAt('/nope')
  expect(screen.getByText("This page doesn't exist.")).toBeInTheDocument()
  expect(
    screen.getByRole('link', { name: 'Go to the home page' }),
  ).toHaveAttribute('href', '/')
})

test('a skip link points at the main content', () => {
  renderAt('/')
  expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute(
    'href',
    '#main',
  )
})
