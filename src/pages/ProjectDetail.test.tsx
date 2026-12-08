import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { renderAt } from '@/test/render'

const PATH = '/projects/project-template'

test('the template renders every README section in order', () => {
  renderAt(PATH)
  expect(
    screen.getByRole('heading', { level: 1, name: 'Project template' }),
  ).toBeInTheDocument()
  const sections = within(screen.getByRole('article'))
    .getAllByRole('heading', { level: 2 })
    .map((h) => h.textContent)
  expect(sections).toEqual([
    'Overview',
    'Features',
    'Problem',
    'Approach',
    'Outcome',
    'Installation',
    'Usage',
    'Screenshots',
    'At a glance',
    'Built with',
    'Links',
  ])
})

test('installation steps are numbered, with their commands in code blocks', () => {
  renderAt(PATH)
  const install = screen.getByRole('region', { name: 'Installation' })
  const steps = within(install).getAllByRole('listitem')
  expect(steps.length).toBeGreaterThan(1)
  expect(
    within(install).getByText(
      'git clone https://github.com/zackkouba/project-name.git',
    ),
  ).toBeInTheDocument()
})

test('a code block copies its command and confirms it', async () => {
  const user = userEvent.setup()
  const writeText = vi.spyOn(navigator.clipboard, 'writeText')
  renderAt(PATH)
  const install = screen.getByRole('region', { name: 'Installation' })
  await user.click(
    within(install).getAllByRole('button', { name: 'Copy code' })[0]!,
  )
  expect(writeText).toHaveBeenCalledWith(
    'git clone https://github.com/zackkouba/project-name.git\ncd project-name',
  )
  expect(within(install).getAllByRole('status')[0]).toHaveTextContent('Copied')
})

test('the sidebar lists tools with what each one is for, and the repo link', () => {
  renderAt(PATH)
  const builtWith = screen.getByRole('region', { name: 'Built with' })
  expect(within(builtWith).getByText('React')).toBeInTheDocument()
  expect(within(builtWith).getByText('User interface')).toBeInTheDocument()
  const links = screen.getByRole('region', { name: 'Links' })
  expect(
    within(links).getByRole('link', { name: 'Repository' }),
  ).toHaveAttribute('href', 'https://github.com/zackkouba/project-name')
})

test('the at-a-glance facts show status, year and category', () => {
  renderAt(PATH)
  const glance = screen.getByRole('region', { name: 'At a glance' })
  expect(within(glance).getByText('Status').nextSibling).toHaveTextContent(
    'In progress',
  )
  expect(within(glance).getByText('Year').nextSibling).toHaveTextContent('2026')
  expect(within(glance).getByText('Type').nextSibling).toHaveTextContent(
    'Other',
  )
})

test('the template is live but kept out of search results', () => {
  renderAt(PATH)
  expect(
    screen.getByRole('heading', { level: 1, name: 'Project template' }),
  ).toBeInTheDocument()
  expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute(
    'content',
    'noindex',
  )
})
