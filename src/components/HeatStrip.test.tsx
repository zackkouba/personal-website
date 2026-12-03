import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import type { ContributionsFile } from '@/lib/contributions'
import { HeatStrip } from './HeatStrip'

// Monday 2026-11-16 through Wednesday 2026-12-02: 2 full weeks + 3 days.
const data: ContributionsFile = {
  user: 'zackkouba',
  generatedAt: '2026-12-02T00:00:00Z',
  total: 1204,
  days: Array.from({ length: 17 }, (_, i) => {
    const date = new Date(Date.UTC(2026, 10, 16 + i))
    return { date: date.toISOString().slice(0, 10), count: i % 4 }
  }),
}

test('renders an accessible grid with one labelled cell per day', () => {
  render(<HeatStrip data={data} />)
  const grid = screen.getByRole('grid', {
    name: 'GitHub contributions over the last year',
  })
  expect(within(grid).getAllByRole('row')).toHaveLength(7)
  expect(within(grid).getAllByRole('gridcell')).toHaveLength(17)
})

test('labels cells with count and full date', () => {
  render(<HeatStrip data={data} />)
  expect(
    screen.getByRole('gridcell', {
      name: '3 contributions on Thursday, November 19, 2026',
    }),
  ).toBeInTheDocument()
  expect(
    screen.getByRole('gridcell', {
      name: '1 contribution on Tuesday, November 17, 2026',
    }),
  ).toBeInTheDocument()
  expect(
    screen.getByRole('gridcell', {
      name: 'No contributions on Monday, November 16, 2026',
    }),
  ).toBeInTheDocument()
})

test('only the latest day is in the tab order', () => {
  render(<HeatStrip data={data} />)
  const focusable = screen
    .getAllByRole('gridcell')
    .filter((cell) => cell.tabIndex === 0)
  expect(focusable).toHaveLength(1)
  expect(focusable[0]).toHaveAccessibleName(
    'No contributions on Wednesday, December 2, 2026',
  )
})

test('arrow keys move focus by week and by day', async () => {
  const user = userEvent.setup()
  render(<HeatStrip data={data} />)
  await user.tab()
  expect(document.activeElement).toHaveAccessibleName(
    'No contributions on Wednesday, December 2, 2026',
  )

  await user.keyboard('{ArrowLeft}')
  expect(document.activeElement).toHaveAccessibleName(
    '1 contribution on Wednesday, November 25, 2026',
  )

  await user.keyboard('{ArrowUp}')
  expect(document.activeElement).toHaveAccessibleName(
    'No contributions on Tuesday, November 24, 2026',
  )

  await user.keyboard('{ArrowRight}')
  expect(document.activeElement).toHaveAccessibleName(
    '3 contributions on Tuesday, December 1, 2026',
  )

  await user.keyboard('{ArrowDown}')
  expect(document.activeElement).toHaveAccessibleName(
    'No contributions on Wednesday, December 2, 2026',
  )
})

test('ArrowUp from a Monday moves to the previous Sunday', async () => {
  const user = userEvent.setup()
  render(<HeatStrip data={data} />)
  await user.tab()
  await user.keyboard('{ArrowUp}{ArrowUp}{ArrowUp}')
  expect(document.activeElement).toHaveAccessibleName(
    '1 contribution on Sunday, November 29, 2026',
  )
})

test('shows the yearly total and a legend', () => {
  render(<HeatStrip data={data} />)
  expect(
    screen.getByText('1,204 contributions in the last year'),
  ).toBeInTheDocument()
  expect(screen.getByText('Less')).toBeInTheDocument()
  expect(screen.getByText('More')).toBeInTheDocument()
})

test('focusing a cell shows its label in a tooltip', async () => {
  const user = userEvent.setup()
  render(<HeatStrip data={data} />)
  await user.tab()
  expect(screen.getByRole('tooltip')).toHaveTextContent(
    'No contributions on Wednesday, December 2, 2026',
  )
})

test('the fill animation is skipped when reduced motion is requested', () => {
  const original = window.matchMedia.bind(window)
  window.matchMedia = vi.fn(
    (query: string) =>
      ({
        matches: query.includes('prefers-reduced-motion'),
        media: query,
        onchange: null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }) as unknown as MediaQueryList,
  )
  render(<HeatStrip data={data} />)
  window.matchMedia = original
  for (const cell of screen.getAllByRole('gridcell')) {
    expect(cell).not.toHaveClass('heat-fill')
  }
})

test('animates the fill by default', () => {
  render(<HeatStrip data={data} />)
  expect(screen.getAllByRole('gridcell')[0]).toHaveClass('heat-fill')
})
