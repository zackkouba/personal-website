import { expect, test } from 'vitest'
import { projectLinks } from './projectLinks'

test('orders links live, repository, docs, each with its own call to action', () => {
  expect(
    projectLinks({
      live: 'https://a.example',
      github: 'https://github.com/x/y',
      docs: 'https://a.example/docs',
    }),
  ).toEqual([
    {
      label: 'Live site',
      cta: 'Visit the live site',
      href: 'https://a.example',
    },
    {
      label: 'Repository',
      cta: 'View the repository',
      href: 'https://github.com/x/y',
    },
    { label: 'Docs', cta: 'Read the docs', href: 'https://a.example/docs' },
  ])
})

test('a docs-only project gets the docs call to action', () => {
  expect(projectLinks({ docs: 'https://a.example/docs' })[0]?.cta).toBe(
    'Read the docs',
  )
})

test('no links gives an empty list', () => {
  expect(projectLinks({})).toEqual([])
})
