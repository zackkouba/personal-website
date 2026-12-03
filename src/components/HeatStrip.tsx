import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react'
import {
  intensityLevel,
  toWeekColumns,
  type ContributionDay,
  type ContributionsFile,
} from '@/lib/contributions'
import { cn } from '@/lib/cn'
import { placeTooltip } from '@/lib/placeTooltip'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

const LEVEL_CLASS = [
  'bg-heat-0',
  'bg-heat-1',
  'bg-heat-2',
  'bg-heat-3',
  'bg-heat-4',
] as const

const FILL_DURATION_MS = 600

const dateFormat = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
})
const monthFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  timeZone: 'UTC',
})

function utc(date: string) {
  return new Date(`${date}T00:00:00Z`)
}

function cellLabel(day: ContributionDay): string {
  const when = dateFormat.format(utc(day.date))
  if (day.count === 0) return `No contributions on ${when}`
  if (day.count === 1) return `1 contribution on ${when}`
  return `${day.count.toLocaleString('en-US')} contributions on ${when}`
}

type Position = { col: number; row: number }

export function HeatStrip({ data }: { data: ContributionsFile }) {
  const columns = useMemo(() => toWeekColumns(data.days), [data.days])
  const max = useMemo(
    () => data.days.reduce((m, d) => Math.max(m, d.count), 0),
    [data.days],
  )
  const reduceMotion = usePrefersReducedMotion()

  const last = useMemo<Position>(() => {
    const col = columns.length - 1
    const row = columns[col]?.findLastIndex((d) => d !== null) ?? 0
    return { col, row }
  }, [columns])

  const [focus, setFocus] = useState<Position>(last)
  const [active, setActive] = useState<Position | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const tooltipRef = useRef<HTMLDivElement>(null)
  const cellRefs = useRef(new Map<string, HTMLDivElement>())
  const [tooltipPos, setTooltipPos] = useState<ReturnType<
    typeof placeTooltip
  > | null>(null)

  // Measure before paint so the tooltip never flashes in the wrong place.
  useLayoutEffect(() => {
    if (!active) return
    const place = () => {
      const cell = cellRefs.current.get(`${active.col}:${active.row}`)
      const container = containerRef.current
      const tooltip = tooltipRef.current
      if (!cell || !container || !tooltip) return
      setTooltipPos(
        placeTooltip(
          cell.getBoundingClientRect(),
          container.getBoundingClientRect(),
          tooltip.offsetWidth,
        ),
      )
    }
    place()
    const scroller = scrollRef.current
    scroller?.addEventListener('scroll', place, { passive: true })
    return () => {
      scroller?.removeEventListener('scroll', place)
    }
  }, [active])

  // Open on the most recent weeks when the strip is narrower than its content.
  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollLeft = el.scrollWidth
  }, [])

  const dayAt = (p: Position) => columns[p.col]?.[p.row] ?? null

  const move = (p: Position) => {
    if (!dayAt(p)) return
    setFocus(p)
    setActive(p)
    cellRefs.current.get(`${p.col}:${p.row}`)?.focus()
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const { col, row } = focus
    const targets: Record<string, Position> = {
      ArrowLeft: { col: col - 1, row },
      ArrowRight: { col: col + 1, row },
      ArrowUp: row === 0 ? { col: col - 1, row: 6 } : { col, row: row - 1 },
      ArrowDown: row === 6 ? { col: col + 1, row: 0 } : { col, row: row + 1 },
    }
    const target = targets[event.key]
    if (!target) return
    event.preventDefault()
    move(target)
  }

  // Month label above the first week column that contains the 1st (or the first column).
  const monthLabels = columns.map((week, col) => {
    const first = week.find((d) => d !== null)
    if (!first) return null
    const starts = col === 0 || week.some((d) => d?.date.endsWith('-01'))
    if (!starts) return null
    const labelDay = week.find((d) => d?.date.endsWith('-01')) ?? first
    return monthFormat.format(utc(labelDay.date))
  })

  const activeDay = active ? dayAt(active) : null
  const gridTemplate = {
    gridTemplateColumns: `repeat(${columns.length}, minmax(var(--heat-min), 1fr))`,
  }

  return (
    <div ref={containerRef} className="relative flex flex-col gap-4">
      <div
        ref={scrollRef}
        className="relative -mx-1 overflow-x-auto overscroll-x-contain px-1 pt-1 pb-2 [--heat-min:11px]"
      >
        <div
          className="relative w-full"
          style={{
            minWidth: `calc(${columns.length} * (var(--heat-min) + 3px))`,
          }}
        >
          <div
            aria-hidden="true"
            className="mb-1.5 grid gap-[3px] text-xs text-secondary"
            style={gridTemplate}
          >
            {monthLabels.map((label, col) => (
              <span key={col} className="whitespace-nowrap">
                {label}
              </span>
            ))}
          </div>

          <div
            role="grid"
            tabIndex={-1}
            aria-label="GitHub contributions over the last year"
            className="flex flex-col gap-[3px]"
            onKeyDown={onKeyDown}
            onMouseLeave={() => {
              setActive(null)
            }}
          >
            {Array.from({ length: 7 }, (_, row) => (
              <div
                key={row}
                role="row"
                className="grid gap-[3px]"
                style={gridTemplate}
              >
                {columns.map((week, col) => {
                  const day = week[row] ?? null
                  if (!day) return <span key={col} role="presentation" />
                  const isFocus = focus.col === col && focus.row === row
                  return (
                    <div
                      key={col}
                      ref={(el) => {
                        const key = `${col}:${row}`
                        if (el) cellRefs.current.set(key, el)
                        else cellRefs.current.delete(key)
                      }}
                      role="gridcell"
                      aria-label={cellLabel(day)}
                      tabIndex={isFocus ? 0 : -1}
                      onFocus={() => {
                        setFocus({ col, row })
                        setActive({ col, row })
                      }}
                      onBlur={() => {
                        setActive(null)
                      }}
                      onMouseEnter={() => {
                        setActive({ col, row })
                      }}
                      className={cn(
                        'aspect-square w-full rounded-[3px] focus-visible:outline-offset-1',
                        LEVEL_CLASS[intensityLevel(day.count, max)],
                        !reduceMotion && 'heat-fill',
                      )}
                      style={
                        reduceMotion
                          ? undefined
                          : {
                              animationDelay: `${Math.round((col * FILL_DURATION_MS) / columns.length)}ms`,
                            }
                      }
                    />
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {activeDay && (
        <div
          ref={tooltipRef}
          role="tooltip"
          className={cn(
            'pointer-events-none absolute top-0 left-0 z-10 rounded-chip bg-ink px-3 py-1.5 text-xs font-medium whitespace-nowrap text-bg',
            !tooltipPos && 'invisible',
            tooltipPos && !tooltipPos.below && '-translate-y-full',
          )}
          style={
            tooltipPos
              ? { left: tooltipPos.left, top: tooltipPos.top }
              : undefined
          }
        >
          {cellLabel(activeDay)}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <p className="type-stat text-ink">
          {data.total.toLocaleString('en-US')} contributions in the last year
        </p>
        <div
          className="flex items-center gap-1.5 text-secondary"
          aria-hidden="true"
        >
          <span>Less</span>
          {LEVEL_CLASS.map((cls) => (
            <span key={cls} className={cn('size-3 rounded-[3px]', cls)} />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  )
}
