// Adapted from shadcnui-blocks "Experience Timeline" (timeline-02, via 21st.dev):
// rail + markers kept; markers show the role's position because the list is a
// real sequence (spec §2.5); restyled to the site's tokens.
import type { Role } from '@/content/schema'
import { formatRange } from '@/lib/dates'

export function Timeline({ roles }: { roles: Role[] }) {
  return (
    <div className="relative ml-4">
      <span
        aria-hidden="true"
        className="absolute inset-y-2 left-0 w-px bg-secondary/25"
      />
      <ol aria-label="Roles">
        {roles.map((role, index) => (
          <li
            key={`${role.company}-${role.start}`}
            className="relative pb-12 pl-10 last:pb-0"
          >
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 flex size-8 -translate-x-1/2 items-center justify-center rounded-full border border-secondary/40 bg-bg text-sm type-stat text-ink"
            >
              {index + 1}
            </span>
            <div className="flex flex-col gap-3">
              <div>
                <h3 className="type-h3">{role.title}</h3>
                <p className="mt-0.5 text-ink/80">
                  {role.company}
                  <span className="text-secondary">, {role.location}</span>
                </p>
                <p className="mt-1 text-sm text-secondary">
                  {formatRange(role.start, role.end)}
                </p>
              </div>
              <ul className="type-body list-disc space-y-1.5 pl-5 text-ink/85 marker:text-secondary">
                {role.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <ul aria-label="Stack" className="flex flex-wrap gap-1.5">
                {role.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-chip bg-surface-muted px-2.5 py-1 text-xs font-medium text-ink/80"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
