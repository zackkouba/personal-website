import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type MdSpan = 1 | 2 | 3 | 4 | 5 | 6
type LgSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12

// Static maps so Tailwind can see every class at build time.
const MD_SPAN: Record<MdSpan, string> = {
  1: 'md:col-span-1',
  2: 'md:col-span-2',
  3: 'md:col-span-3',
  4: 'md:col-span-4',
  5: 'md:col-span-5',
  6: 'md:col-span-6',
}

const LG_SPAN: Record<LgSpan, string> = {
  1: 'lg:col-span-1',
  2: 'lg:col-span-2',
  3: 'lg:col-span-3',
  4: 'lg:col-span-4',
  5: 'lg:col-span-5',
  6: 'lg:col-span-6',
  7: 'lg:col-span-7',
  8: 'lg:col-span-8',
  9: 'lg:col-span-9',
  10: 'lg:col-span-10',
  11: 'lg:col-span-11',
  12: 'lg:col-span-12',
}

type BentoTileProps = {
  span?: { md?: MdSpan; lg?: LgSpan }
  rows?: 1 | 2
  tone?: 'surface' | 'muted'
  radius?: 'hero' | 'tile'
  as?: 'section' | 'article' | 'div'
  interactive?: boolean
  className?: string
  children?: ReactNode
} & Omit<ComponentPropsWithoutRef<'div'>, 'className' | 'children'>

export function BentoTile({
  span = {},
  rows = 1,
  tone = 'surface',
  radius = 'tile',
  as: Component = 'div',
  interactive = false,
  className,
  children,
  ...rest
}: BentoTileProps) {
  return (
    <Component
      className={cn(
        'min-w-0 border border-secondary/20 p-6',
        span.md && MD_SPAN[span.md],
        span.lg && LG_SPAN[span.lg],
        rows === 2 && 'row-span-2',
        tone === 'surface' ? 'bg-surface' : 'bg-surface-muted',
        radius === 'hero' ? 'rounded-hero' : 'rounded-tile',
        interactive && 'transition-colors hover:border-accent',
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  )
}
