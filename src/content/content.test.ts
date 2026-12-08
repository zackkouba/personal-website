import { describe, expect, test } from 'vitest'
import { certifications, education } from './experience'
import { profile } from './profile'
import { listedProjects, projects } from './projects'
import { roles } from './experience'
import {
  CertificationSchema,
  EducationSchema,
  ProfileSchema,
  ProjectSchema,
  RoleSchema,
  SkillGroupSchema,
  PROJECT_CATEGORIES,
} from './schema'
import { skillGroups } from './skills'

describe('content parses against its schema', () => {
  test('profile', () => {
    expect(() => ProfileSchema.parse(profile)).not.toThrow()
  })
  test('roles', () => {
    roles.forEach((role) => expect(() => RoleSchema.parse(role)).not.toThrow())
  })
  test('projects', () => {
    projects.forEach((project) =>
      expect(() => ProjectSchema.parse(project)).not.toThrow(),
    )
  })
  test('skill groups', () => {
    skillGroups.forEach((group) =>
      expect(() => SkillGroupSchema.parse(group)).not.toThrow(),
    )
  })
  test('education and certifications', () => {
    education.forEach((item) =>
      expect(() => EducationSchema.parse(item)).not.toThrow(),
    )
    certifications.forEach((item) =>
      expect(() => CertificationSchema.parse(item)).not.toThrow(),
    )
  })
})

test('profile has the confirmed fixed values', () => {
  expect(profile.name).toBe('Zack Kouba')
  expect(profile.timezone).toBe('America/Chicago')
  expect(profile.githubUser).toBe('zackkouba')
  expect(profile.linkedinUrl).toBe('https://www.linkedin.com/in/zack-kouba/')
})

test('project slugs are unique', () => {
  const slugs = projects.map((project) => project.slug)
  expect(new Set(slugs).size).toBe(slugs.length)
})

test('exactly two listed projects are featured', () => {
  expect(listedProjects.filter((project) => project.featured)).toHaveLength(2)
})

test('every category has at least one project', () => {
  for (const category of PROJECT_CATEGORIES) {
    expect(
      listedProjects.some((project) => project.category === category),
    ).toBe(true)
  }
})

test('roles are ordered newest first', () => {
  const starts = roles.map((role) => role.start)
  expect(starts).toEqual([...starts].sort().reverse())
})

test('skill groups appear in the fixed order', () => {
  expect(skillGroups.map((group) => group.group)).toEqual([
    'Languages',
    'Frontend',
    'Backend',
    'Cloud',
    'Tools',
  ])
})

test('the schema rejects a project that is both hidden and featured', () => {
  const base = projects[0]!
  expect(
    ProjectSchema.safeParse({ ...base, hidden: true, featured: true }).success,
  ).toBe(false)
  expect(
    ProjectSchema.safeParse({ ...base, hidden: true, featured: false }).success,
  ).toBe(true)
})

test('a project needs at least one screenshot if it lists any', () => {
  const base = projects[0]!
  expect(
    ProjectSchema.safeParse({
      ...base,
      detail: { ...base.detail, screenshots: [] },
    }).success,
  ).toBe(false)
})
