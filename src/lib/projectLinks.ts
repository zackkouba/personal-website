import type { Project } from '@/content/schema'

export type ProjectLink = { label: string; cta: string; href: string }

/** A project's external links in display order: live site, repository, docs. */
export function projectLinks(links: Project['links']): ProjectLink[] {
  return [
    links.live && {
      label: 'Live site',
      cta: 'Visit the live site',
      href: links.live,
    },
    links.github && {
      label: 'Repository',
      cta: 'View the repository',
      href: links.github,
    },
    links.docs && { label: 'Docs', cta: 'Read the docs', href: links.docs },
  ].filter((link): link is ProjectLink => Boolean(link))
}
