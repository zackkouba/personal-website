import { Link } from 'react-router'
import { BentoGrid } from '@/components/bento/BentoGrid'
import { BentoTile } from '@/components/bento/BentoTile'
import { ExternalLinks } from '@/components/ExternalLinks'
import { HeatStrip } from '@/components/HeatStrip'
import { PageMeta } from '@/components/PageMeta'
import { ProjectCard } from '@/components/ProjectCard'
import { roles } from '@/content/experience'
import { profile } from '@/content/profile'
import { listedProjects } from '@/content/projects'
import { skillGroups } from '@/content/skills'
import { loadContributions } from '@/lib/contributions'
import { formatRange } from '@/lib/dates'

const contributions = loadContributions()

export default function Home() {
  const [firstFeature, secondFeature] = listedProjects.filter((p) => p.featured)
  const latestRole = roles[0]
  const stack = skillGroups.flatMap((group) => group.items).slice(0, 9)

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-12">
      <PageMeta description={profile.oneLiner} path="/" />
      <BentoGrid>
        <BentoTile
          as="section"
          radius="hero"
          span={{ md: 4, lg: 8 }}
          className="flex flex-col justify-end gap-6 p-8 md:min-h-[26rem] md:p-10"
        >
          <h1 className="type-display text-ink">Zack Kouba</h1>
          <div className="flex flex-col gap-2">
            <p className="type-h3 text-ink">{profile.headline}</p>
            <p className="type-body text-ink/80">{profile.oneLiner}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/projects"
              className="inline-flex h-12 items-center rounded-full bg-accent-fill px-6 font-semibold text-on-accent transition-opacity hover:opacity-90"
            >
              See my projects
            </Link>
            <Link
              to="/contact"
              className="inline-flex h-12 items-center rounded-full border border-secondary/40 px-6 font-semibold text-ink transition-colors hover:border-accent"
            >
              Get in touch
            </Link>
          </div>
        </BentoTile>

        <BentoTile
          span={{ md: 2, lg: 4 }}
          tone="muted"
          radius="hero"
          className="overflow-hidden p-0"
        >
          <img
            src="/placeholders/headshot.svg"
            alt="Zack Kouba"
            width={800}
            height={1000}
            className="h-full max-h-80 w-full object-cover object-top md:max-h-none"
          />
        </BentoTile>

        <BentoTile as="section" span={{ md: 6, lg: 12 }} aria-label="Activity">
          <HeatStrip data={contributions} />
        </BentoTile>

        {firstFeature && (
          <ProjectCard
            project={firstFeature}
            size="feature"
            span={{ md: 6, lg: 6 }}
          />
        )}

        <BentoTile
          as="section"
          span={{ md: 3, lg: 3 }}
          tone="muted"
          aria-labelledby="currently"
          className="flex flex-col gap-3 max-md:order-1"
        >
          <h2 id="currently" className="type-h3">
            Currently
          </h2>
          <p className="leading-relaxed text-ink/80">{profile.currently}</p>
          <p className="mt-auto text-sm text-secondary">
            {profile.location}, Central time
          </p>
        </BentoTile>

        <BentoTile
          as="section"
          span={{ md: 3, lg: 3 }}
          aria-labelledby="stack"
          className="flex flex-col gap-3 max-md:order-1"
        >
          <h2 id="stack" className="type-h3">
            Stack
          </h2>
          <ul className="flex flex-wrap gap-1.5">
            {stack.map((tech) => (
              <li
                key={tech}
                className="rounded-chip bg-surface-muted px-2.5 py-1 text-sm font-medium text-ink/80"
              >
                {tech}
              </li>
            ))}
          </ul>
        </BentoTile>

        {latestRole && (
          <BentoTile
            as="section"
            span={{ md: 3, lg: 3 }}
            aria-labelledby="latest-role"
            interactive
            className="flex flex-col gap-3 max-md:order-1"
          >
            <h2 id="latest-role" className="type-h3">
              Latest role
            </h2>
            <div>
              <p className="font-semibold text-ink">{latestRole.title}</p>
              <p className="text-ink/80">{latestRole.company}</p>
              <p className="mt-1 text-sm text-secondary">
                {formatRange(latestRole.start, latestRole.end)}
              </p>
            </div>
            <Link
              to="/experience"
              className="mt-auto text-sm font-semibold text-accent underline-offset-4 hover:underline"
            >
              Full experience
            </Link>
          </BentoTile>
        )}

        {secondFeature && (
          <ProjectCard
            project={secondFeature}
            size="feature"
            span={{ md: 6, lg: 6 }}
          />
        )}

        <BentoTile
          as="section"
          span={{ md: 3, lg: 3 }}
          tone="muted"
          aria-labelledby="elsewhere"
          className="flex flex-col gap-2 max-md:order-1"
        >
          <h2 id="elsewhere" className="type-h3">
            Elsewhere
          </h2>
          <ExternalLinks />
        </BentoTile>
      </BentoGrid>
    </div>
  )
}
