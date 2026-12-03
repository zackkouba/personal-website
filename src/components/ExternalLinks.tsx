import { ArrowUpRight } from 'lucide-react'
import { profile } from '@/content/profile'
import { cn } from '@/lib/cn'

const EXTERNAL_LINKS = [
  { label: 'GitHub', href: `https://github.com/${profile.githubUser}` },
  { label: 'LinkedIn', href: profile.linkedinUrl },
  { label: 'Email', href: `mailto:${profile.email}` },
] as const

export function ExternalLinks({ className }: { className?: string }) {
  return (
    <ul className={cn('flex flex-col', className)}>
      {EXTERNAL_LINKS.map((link) => {
        const external = link.href.startsWith('http')
        return (
          <li
            key={link.label}
            className="border-b border-secondary/20 last:border-b-0"
          >
            <a
              href={link.href}
              {...(external
                ? { target: '_blank', rel: 'noreferrer noopener' }
                : {})}
              className="group flex items-center justify-between py-2.5 font-medium text-ink transition-colors hover:text-accent"
            >
              {link.label}
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 text-secondary transition-colors group-hover:text-accent"
              />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
