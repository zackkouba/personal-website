import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { BentoTile } from '@/components/bento/BentoTile'
import { PageMeta } from '@/components/PageMeta'
import { projects } from '@/content/projects'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)
  if (!project) return <NotFound />

  const links = [
    project.links.live && { label: 'Live site', href: project.links.live },
    project.links.github && { label: 'Code', href: project.links.github },
    project.links.docs && { label: 'Docs', href: project.links.docs },
  ].filter((link): link is { label: string; href: string } => Boolean(link))

  const sections = project.detail
    ? [
        { heading: 'Problem', body: project.detail.problem },
        { heading: 'Approach', body: project.detail.approach },
        { heading: 'Outcome', body: project.detail.outcome },
      ]
    : []

  return (
    <article className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-12">
      <PageMeta
        title={project.title}
        description={project.summary}
        path={`/projects/${project.slug}`}
      />
      <Link
        to="/projects"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary transition-colors hover:text-ink"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        All projects
      </Link>

      <header className="mt-6 flex flex-col gap-4">
        <h1 className="type-h2">{project.title}</h1>
        <p className="type-body text-ink/85">{project.summary}</p>
        <ul aria-label="Stack" className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-chip bg-surface-muted px-2.5 py-1 text-sm font-medium text-ink/80"
            >
              {tech}
            </li>
          ))}
        </ul>
        {links.length > 0 && (
          <div className="flex gap-3">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-11 items-center rounded-full border border-secondary/40 px-5 font-semibold text-ink transition-colors hover:border-accent"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <BentoTile
        radius="hero"
        tone="muted"
        className="mt-8 overflow-hidden p-0"
      >
        <img
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          className="aspect-[16/9] w-full object-cover"
        />
      </BentoTile>

      {sections.length > 0 && (
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {sections.map((section) => (
            <section key={section.heading} className="flex flex-col gap-2">
              <h2 className="type-h3">{section.heading}</h2>
              <p className="type-body text-ink/85">{section.body}</p>
            </section>
          ))}
        </div>
      )}
    </article>
  )
}
