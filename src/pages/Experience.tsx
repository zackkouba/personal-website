import { Download } from 'lucide-react'
import { BentoGrid } from '@/components/bento/BentoGrid'
import { BentoTile } from '@/components/bento/BentoTile'
import { PageMeta } from '@/components/PageMeta'
import { Timeline } from '@/components/Timeline'
import { certifications, education, roles } from '@/content/experience'
import { formatYearMonth } from '@/lib/dates'

export default function Experience() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-12">
      <PageMeta
        title="Experience"
        description="Zack Kouba's roles, education and certifications."
        path="/experience"
      />
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-10">
        <h1 className="type-h2">Experience</h1>
        <a
          href="/resume.pdf"
          download
          className="inline-flex h-11 items-center gap-2 rounded-full border border-secondary/40 px-5 font-semibold text-ink transition-colors hover:border-accent"
        >
          <Download aria-hidden="true" className="size-4" />
          Download résumé
        </a>
      </div>
      <BentoGrid>
        <BentoTile
          as="section"
          aria-label="Work history"
          span={{ md: 6, lg: 8 }}
          className="p-8 md:p-10"
        >
          <Timeline roles={roles} />
        </BentoTile>

        <div className="flex flex-col gap-4 md:col-span-6 lg:col-span-4 lg:gap-6">
          <BentoTile
            as="section"
            tone="muted"
            aria-labelledby="education"
            className="flex flex-col gap-4"
          >
            <h2 id="education" className="type-h3">
              Education
            </h2>
            {education.map((item) => (
              <div key={item.school}>
                <p className="font-semibold text-ink">{item.degree}</p>
                <p className="text-ink/80">{item.school}</p>
                <p className="mt-1 text-sm text-secondary">
                  {formatYearMonth(item.start)} – {formatYearMonth(item.end)}
                </p>
              </div>
            ))}
          </BentoTile>

          {certifications.length > 0 && (
            <BentoTile
              as="section"
              aria-labelledby="certifications"
              className="flex flex-col gap-4"
            >
              <h2 id="certifications" className="type-h3">
                Certifications
              </h2>
              <ul className="flex flex-col gap-3">
                {certifications.map((cert) => (
                  <li key={cert.name}>
                    <p className="font-semibold text-ink">{cert.name}</p>
                    <p className="text-sm text-secondary">
                      {cert.issuer}, {formatYearMonth(cert.issued)}
                    </p>
                  </li>
                ))}
              </ul>
            </BentoTile>
          )}
        </div>
      </BentoGrid>
    </div>
  )
}
