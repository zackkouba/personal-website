import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import type { Role } from '@/content/schema'
import { Timeline } from './Timeline'

const roles: Role[] = [
  {
    company: 'Newer Co',
    title: 'Senior Developer',
    start: '2024-03',
    end: 'present',
    location: 'Remote',
    bullets: ['Shipped the thing.'],
    stack: ['React'],
  },
  {
    company: 'Older Co',
    title: 'Developer',
    start: '2021-01',
    end: '2024-02',
    location: 'Chicago, IL',
    bullets: ['Built the other thing.', 'Fixed the slow thing.'],
    stack: ['Python', 'SQL'],
  },
]

test('renders one numbered item per role, newest first', () => {
  render(<Timeline roles={roles} />)
  const items = Array.from(screen.getByRole('list', { name: 'Roles' }).children)
  expect(items).toHaveLength(2)
  expect(items[0]).toHaveTextContent('1')
  expect(items[0]).toHaveTextContent('Senior Developer')
  expect(items[0]).toHaveTextContent('Newer Co')
  expect(items[1]).toHaveTextContent('2')
  expect(items[1]).toHaveTextContent('Older Co')
})

test('shows formatted date ranges', () => {
  render(<Timeline roles={roles} />)
  expect(screen.getByText('Mar 2024 – Present')).toBeInTheDocument()
  expect(screen.getByText('Jan 2021 – Feb 2024')).toBeInTheDocument()
})

test('lists bullets and stack for each role', () => {
  render(<Timeline roles={roles} />)
  expect(screen.getByText('Fixed the slow thing.')).toBeInTheDocument()
  expect(screen.getByText('SQL')).toBeInTheDocument()
})
