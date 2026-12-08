import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { BentoTile } from '@/components/bento/BentoTile'
import { CodeBlock } from '@/components/CodeBlock'
import { ExternalLinks } from '@/components/ExternalLinks'
import { PageMeta } from '@/components/PageMeta'
import { CATEGORY_LABEL } from '@/content/categories'
import { projects } from '@/content/projects'
import type { ProjectStep } from '@/content/schema'
import { projectLinks } from '@/lib/projectLinks'
import NotFound from './NotFound'

function Section({
  id,
  title,
  className = 'flex flex-col gap-4',
  headingClassName = 'type-h3',
  children,
}: {
  id: string
  title: string
  className?: string
  headingClassName?: string
  children: ReactNode
}) {
  return (
    <section aria-labelledby={id} className={className}>
      <h2 id={id} className={headingClassName}>
        {title}
      </h2>
      {children}
    </section>
  )
}

function Steps({
  steps,
  numbered,
}: {
  steps: ProjectStep[]
  numbered: boolean
}) {
  const List = numbered ? 'ol' : 'ul'
  return (
    <List className="flex flex-col gap-6">
      {steps.map((step, i) => (
        <li key={i} className="flex gap-4">
          {numbered && (
            <span
              aria-hidden="true"
              className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-secondary/40 text-sm type-stat text-ink"
            >
              {i + 1}
            </span>
          )}
          <div className="flex min-w-0 flex-1 flex-col gap-2.5">
            <p className="type-body text-ink/85">{step.text}</p>
            {step.code && (
              <CodeBlock code={step.code} language={step.language} />
            )}
          </div>
        </li>
      ))}
    </List>
  )
}

const asideGroup =
  'flex flex-col gap-3 border-b border-secondary/20 pb-5 last:border-b-0 last:pb-0'
const asideHeading = 'text-base font-semibold text-ink'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)
  if (!project) return <NotFound />

  const detail = project.detail
  const links = projectLinks(project.links)
  const primary = links[0]
  const tools: { name: string; use?: string }[] =
    detail?.tools ?? project.stack.map((name) => ({ name }))
  const caseStudy = [
    { id: 'problem', title: 'Problem', body: detail?.problem },
    { id: 'approach', title: 'Approach', body: detail?.approach },
    { id: 'outcome', title: 'Outcome', body: detail?.outcome },
  ].filter((part) => part.body)
  const facts = [
    { term: 'Type', value: CATEGORY_LABEL[project.category] },
    { term: 'Status', value: project.status },
    { term: 'Year', value: project.year },
  ].filter((fact) => fact.value)

  return (
    <article className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-12">
      <PageMeta
        title={project.title}
        description={project.summary}
        path={`/projects/${project.slug}`}
        noindex={project.hidden}
      />
      <Link
        to="/projects"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary transition-colors hover:text-ink"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        All projects
      </Link>

      <header className="mt-6 flex max-w-[68ch] flex-col gap-4">
        <h1 className="type-h2">{project.title}</h1>
        <p className="type-body text-ink/85">{project.summary}</p>
        {primary && (
          <a
            href={primary.href}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex h-11 items-center self-start rounded-full bg-accent-fill px-6 font-semibold text-on-accent transition-opacity hover:opacity-90"
          >
            {primary.cta}
          </a>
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
          width={1600}
          height={900}
          className="aspect-[16/9] w-full object-cover lg:aspect-[21/8]"
        />
      </BentoTile>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex max-w-[68ch] min-w-0 flex-col gap-12 lg:col-span-8">
          {detail?.overview && (
            <Section id="overview" title="Overview">
              {detail.overview.map((paragraph, i) => (
                <p key={i} className="type-body text-ink/85">
                  {paragraph}
                </p>
              ))}
            </Section>
          )}

          {detail?.features && (
            <Section id="features" title="Features">
              <ul className="flex flex-col gap-2 pl-5">
                {detail.features.map((feature, i) => (
                  <li
                    key={i}
                    className="type-body list-disc text-ink/85 marker:text-secondary"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {caseStudy.map((part) => (
            <Section key={part.id} id={part.id} title={part.title}>
              <p className="type-body text-ink/85">{part.body}</p>
            </Section>
          ))}

          {detail?.install && (
            <Section id="installation" title="Installation">
              <Steps steps={detail.install} numbered />
            </Section>
          )}

          {detail?.usage && (
            <Section id="usage" title="Usage">
              <Steps steps={detail.usage} numbered={false} />
            </Section>
          )}

          {detail?.screenshots && (
            <Section id="screenshots" title="Screenshots">
              <div className="grid gap-4 sm:grid-cols-2">
                {detail.screenshots.map((shot, i) => (
                  <img
                    key={i}
                    src={shot.src}
                    alt={shot.alt}
                    width={1600}
                    height={1000}
                    loading="lazy"
                    className="aspect-[16/10] w-full rounded-tile border border-secondary/20 object-cover"
                  />
                ))}
              </div>
            </Section>
          )}
        </div>

        <aside className="min-w-0 lg:col-span-4">
          <BentoTile
            tone="muted"
            className="flex flex-col gap-5 lg:sticky lg:top-24"
          >
            <Section
              id="at-a-glance"
              title="At a glance"
              className={asideGroup}
              headingClassName={asideHeading}
            >
              <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
                {facts.map((fact) => (
                  <div key={fact.term} className="contents">
                    <dt className="text-secondary">{fact.term}</dt>
                    <dd className="font-medium text-ink">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Section>

            <Section
              id="built-with"
              title="Built with"
              className={asideGroup}
              headingClassName={asideHeading}
            >
              <ul className="flex flex-col gap-2.5">
                {tools.map((tool, i) => (
                  <li key={i} className="flex flex-col">
                    <span className="font-medium text-ink">{tool.name}</span>
                    {tool.use && (
                      <span className="text-sm text-secondary">{tool.use}</span>
                    )}
                  </li>
                ))}
              </ul>
            </Section>

            {links.length > 0 && (
              <Section
                id="links"
                title="Links"
                className={asideGroup}
                headingClassName={asideHeading}
              >
                <ExternalLinks links={links} />
              </Section>
            )}
          </BentoTile>
        </aside>
      </div>
    </article>
  )
}
