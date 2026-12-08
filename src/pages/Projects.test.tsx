import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { listedProjects, projects } from '@/content/projects'
import { renderAt } from '@/test/render'

function cardTitles() {
  return within(screen.getByRole('main'))
    .getAllByRole('article')
    .map((card) => within(card).getByRole('heading').textContent)
}

test('the category query param filters projects and marks its chip', () => {
  renderAt('/projects?category=api')
  const apiTitles = listedProjects
    .filter((p) => p.category === 'api')
    .map((p) => p.title)
  expect(cardTitles()).toEqual(apiTitles)
  expect(
    screen.getByRole('button', { name: 'APIs & backend' }),
  ).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute(
    'aria-pressed',
    'false',
  )
})

test('choosing All clears the filter', async () => {
  const user = userEvent.setup()
  const { router } = renderAt('/projects?category=web')
  await user.click(screen.getByRole('button', { name: 'All' }))
  expect(router.state.location.search).toBe('')
  expect(cardTitles()).toHaveLength(listedProjects.length)
})

test('choosing a chip writes the category to the URL', async () => {
  const user = userEvent.setup()
  const { router } = renderAt('/projects')
  await user.click(screen.getByRole('button', { name: 'Apps' }))
  expect(router.state.location.search).toBe('?category=app')
  expect(cardTitles()).toEqual(
    projects.filter((p) => p.category === 'app').map((p) => p.title),
  )
})

test('an unknown category shows everything', () => {
  renderAt('/projects?category=bogus')
  expect(cardTitles()).toHaveLength(listedProjects.length)
  expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
})

test('a project with details renders its case study', () => {
  const project = projects.find((p) => p.detail)!
  renderAt(`/projects/${project.slug}`)
  expect(
    screen.getByRole('heading', { level: 1, name: project.title }),
  ).toBeInTheDocument()
  for (const name of ['Problem', 'Approach', 'Outcome']) {
    expect(screen.getByRole('heading', { name })).toBeInTheDocument()
  }
})

test('a project without details still renders its summary', () => {
  const project = projects.find((p) => !p.detail)!
  renderAt(`/projects/${project.slug}`)
  expect(
    screen.getByRole('heading', { level: 1, name: project.title }),
  ).toBeInTheDocument()
  expect(screen.getByText(project.summary)).toBeInTheDocument()
})

test('an unknown slug renders the not-found page', () => {
  renderAt('/projects/nope')
  expect(screen.getByText("This page doesn't exist.")).toBeInTheDocument()
})

test('hidden projects stay off the listing', () => {
  renderAt('/projects')
  expect(cardTitles()).not.toContain('Project template')
  expect(cardTitles()).toHaveLength(projects.filter((p) => !p.hidden).length)
})
