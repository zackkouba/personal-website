import { Link } from 'react-router'
import { BentoGrid } from '@/components/bento/BentoGrid'
import { BentoTile } from '@/components/bento/BentoTile'
import { PageMeta } from '@/components/PageMeta'
import { profile } from '@/content/profile'
import { skillGroups } from '@/content/skills'

export default function About() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-12">
      <PageMeta
        title="About"
        description="Who Zack Kouba is, how he works, and the tools he uses."
        path="/about"
      />
      <BentoGrid>
        <BentoTile
          as="section"
          radius="hero"
          span={{ md: 4, lg: 8 }}
          aria-labelledby="about-heading"
          className="flex flex-col gap-5 p-8 md:min-h-[22rem] md:p-10"
        >
          <h1 id="about-heading" className="type-h2">
            About me
          </h1>
          {profile.bio.map((paragraph) => (
            <p key={paragraph} className="type-body text-ink/85">
              {paragraph}
            </p>
          ))}
        </BentoTile>

        <BentoTile
          span={{ md: 2, lg: 4 }}
          tone="muted"
          radius="hero"
          className="relative overflow-hidden p-0"
        >
          <img
            src="/placeholders/headshot.svg"
            alt="Zack Kouba"
            width={800}
            height={1000}
            className="h-80 w-full object-cover object-top md:absolute md:inset-0 md:h-full"
          />
        </BentoTile>

        <BentoTile
          as="section"
          span={{ md: 3, lg: 6 }}
          aria-labelledby="how-i-work"
          className="flex flex-col gap-4"
        >
          <h2 id="how-i-work" className="type-h3">
            How I work
          </h2>
          <ul className="flex type-body flex-col gap-3 text-ink/85">
            {profile.howIWork.map((line) => (
              <li key={line} className="border-l-2 border-accent pl-4">
                {line}
              </li>
            ))}
          </ul>
        </BentoTile>

        <BentoTile
          as="section"
          span={{ md: 3, lg: 6 }}
          tone="muted"
          aria-labelledby="training"
          className="flex flex-col gap-3"
        >
          <h2 id="training" className="type-h3">
            Training for an Ironman
          </h2>
          <p className="type-body text-ink/85">
            {/* TODO(zack): race name and date once registered. */}A 2.4-mile
            swim, a 112-mile bike and a 26.2-mile run. A page with every session
            I log is on the way.
          </p>
          <Link
            to="/contact"
            className="mt-auto text-sm font-semibold text-accent underline-offset-4 hover:underline"
          >
            Ask me about it
          </Link>
        </BentoTile>

        <BentoTile
          as="section"
          span={{ md: 6, lg: 12 }}
          aria-labelledby="skills"
          className="flex flex-col gap-6"
        >
          <h2 id="skills" className="type-h3">
            What I use
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {skillGroups.map((group) => (
              <div key={group.group} className="flex flex-col gap-2.5">
                <h3 className="text-sm font-semibold text-secondary">
                  {group.group}
                </h3>
                <ul className="flex flex-col gap-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="font-medium text-ink">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </BentoTile>
      </BentoGrid>
    </div>
  )
}
