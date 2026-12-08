import { Link } from 'react-router'
import { BentoTile } from '@/components/bento/BentoTile'
import { CATEGORY_LABEL } from '@/content/categories'
import type { Project } from '@/content/schema'
import { cn } from '@/lib/cn'
import { projectLinks } from '@/lib/projectLinks'

type ProjectCardProps = {
  project: Project
  size?: 'feature' | 'compact'
  className?: string
  span?: Parameters<typeof BentoTile>[0]['span']
}

export function ProjectCard({
  project,
  size = 'compact',
  className,
  span,
}: ProjectCardProps) {
  const external = projectLinks(project.links)

  const feature = size === 'feature'

  return (
    <BentoTile
      as="article"
      interactive
      span={span}
      aria-labelledby={`project-${project.slug}`}
      className={cn(
        'flex flex-col overflow-hidden p-0',
        feature && 'lg:grid lg:grid-cols-[1.1fr_1fr]',
        className,
      )}
    >
      <div
        className={cn(
          'relative aspect-[16/10] bg-surface-muted',
          feature && 'lg:aspect-auto',
        )}
      >
        <img
          src={project.image}
          alt=""
          loading="lazy"
          className="absolute inset-0 size-full object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <h2 id={`project-${project.slug}`} className="type-h3">
          <Link
            to={`/projects/${project.slug}`}
            className="transition-colors hover:text-accent"
          >
            {project.title}
          </Link>
        </h2>
        <p className="leading-relaxed text-ink/80">{project.summary}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-2" aria-label="Stack">
          <li className="rounded-chip border border-secondary/30 px-2.5 py-1 text-xs font-medium text-secondary">
            {CATEGORY_LABEL[project.category]}
          </li>
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-chip bg-surface-muted px-2.5 py-1 text-xs font-medium text-ink/80"
            >
              {tech}
            </li>
          ))}
        </ul>
        {external.length > 0 && (
          <div className="flex gap-4 text-sm font-semibold">
            {external.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                className="text-accent underline-offset-4 hover:underline"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </BentoTile>
  )
}
