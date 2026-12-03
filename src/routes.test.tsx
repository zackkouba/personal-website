import { screen, within } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import { projects } from '@/content/projects'
import { renderAt, renderRoute } from '@/test/render'

const PUBLIC_PATHS = [
  '/',
  '/about',
  '/experience',
  '/projects',
  `/projects/${projects[0]!.slug}`,
  '/contact',
]

describe.each(PUBLIC_PATHS)('%s', (path) => {
  test('has a titled page with a canonical link and one h1', async () => {
    await renderRoute(path)
    expect(document.title).toMatch(/Zack Kouba$/)
    expect(
      document.head.querySelector('link[rel="canonical"]'),
    ).toHaveAttribute(
      'href',
      `https://zackkouba.com${path === '/' ? '/' : path}`,
    )
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })
})

test('the hidden blog stub is not indexed', () => {
  renderAt('/blog')
  expect(screen.getByText('Nothing here yet.')).toBeInTheDocument()
  expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute(
    'content',
    'noindex',
  )
})

test('the not-found page is not indexed', () => {
  renderAt('/nope')
  expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute(
    'content',
    'noindex',
  )
})

test('opening the lazy contact route directly renders without a fallback warning', async () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)
  renderAt('/contact')
  expect(
    await screen.findByRole('heading', { level: 1, name: 'Get in touch' }),
  ).toBeInTheDocument()
  expect(warn).not.toHaveBeenCalledWith(
    expect.stringContaining('HydrateFallback'),
  )
  warn.mockRestore()
})

test('project cards sit directly under the page h1 as h2s', async () => {
  await renderRoute('/projects')
  const titles = screen
    .getAllByRole('heading', { level: 2 })
    .map((heading) => heading.textContent)
  expect(titles).toContain(projects[0]!.title)
  expect(screen.queryAllByRole('heading', { level: 3 })).toHaveLength(0)
})

test.each(['/', '/about'])(
  '%s gives the headshot intrinsic dimensions so it does not shift layout',
  async (path) => {
    await renderRoute(path)
    const headshot = screen.getByRole('img', { name: 'Zack Kouba' })
    expect(headshot).toHaveAttribute('width')
    expect(headshot).toHaveAttribute('height')
  },
)

test('navigating to another page starts at the top', async () => {
  const scrollTo = vi
    .spyOn(window, 'scrollTo')
    .mockImplementation(() => undefined)
  const user = (await import('@testing-library/user-event')).default.setup()
  await renderRoute('/about')
  scrollTo.mockClear()
  await user.click(
    within(screen.getByRole('navigation', { name: 'Main' })).getByRole('link', {
      name: 'Experience',
    }),
  )
  expect(scrollTo).toHaveBeenCalledWith(0, 0)
  scrollTo.mockRestore()
})
