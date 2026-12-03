import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export function BentoGrid({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12 lg:gap-6',
        className,
      )}
    >
      {children}
    </div>
  )
}
