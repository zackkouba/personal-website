import { LayoutGroup, motion, MotionConfig } from 'motion/react'
import { useSearchParams } from 'react-router'
import { PageMeta } from '@/components/PageMeta'
import { ProjectCard } from '@/components/ProjectCard'
import { projects } from '@/content/projects'
import { PROJECT_CATEGORIES, type ProjectCategory } from '@/content/schema'
import { cn } from '@/lib/cn'

const FILTERS: { label: string; value: ProjectCategory | null }[] = [
  { label: 'All', value: null },
  { label: 'Web', value: 'web' },
  { label: 'Apps', value: 'app' },
  { label: 'APIs & backend', value: 'api' },
  { label: 'Other', value: 'other' },
]

function parseCategory(value: string | null): ProjectCategory | null {
  return PROJECT_CATEGORIES.find((c) => c === value) ?? null
}

export default function Projects() {
  const [params, setParams] = useSearchParams()
  const category = parseCategory(params.get('category'))
  const visible = category
    ? projects.filter((project) => project.category === category)
    : projects

  const choose = (value: ProjectCategory | null) => {
    setParams(value ? { category: value } : {}, { replace: true })
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-12">
      <PageMeta
        title="Projects"
        description="Web apps, APIs and other things Zack Kouba has built."
        path="/projects"
      />
      <h1 className="type-h2">Projects</h1>
      <p className="mt-3 type-body text-ink/80">
        Things I&apos;ve built, from full web apps to the APIs and tools behind
        them.
      </p>

      <div
        role="group"
        aria-label="Filter by category"
        className="mt-8 flex flex-wrap gap-2"
      >
        {FILTERS.map((filter) => {
          const pressed = filter.value === category
          return (
            <button
              key={filter.label}
              type="button"
              aria-pressed={pressed}
              onClick={() => {
                choose(filter.value)
              }}
              className={cn(
                'h-10 rounded-chip border px-4 text-sm font-semibold transition-colors',
                pressed
                  ? 'border-transparent bg-accent-fill text-on-accent'
                  : 'border-secondary/40 text-ink hover:border-accent',
              )}
            >
              {filter.label}
            </button>
          )
        })}
      </div>

      <MotionConfig reducedMotion="user">
        <LayoutGroup>
          <div className="mt-6 grid grid-flow-row-dense grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12 lg:gap-6">
            {visible.map((project) => (
              <motion.div
                key={project.slug}
                layout
                transition={{ type: 'spring', stiffness: 400, damping: 40 }}
                className={cn(
                  'flex',
                  project.featured
                    ? 'md:col-span-6 lg:col-span-8'
                    : 'md:col-span-3 lg:col-span-4',
                )}
              >
                <ProjectCard
                  project={project}
                  size={project.featured ? 'feature' : 'compact'}
                  className="w-full"
                />
              </motion.div>
            ))}
          </div>
        </LayoutGroup>
      </MotionConfig>
      {visible.length === 0 && (
        <p className="mt-6 type-body text-ink/80">
          Nothing in this category yet. Choose All to see every project.
        </p>
      )}
    </div>
  )
}
