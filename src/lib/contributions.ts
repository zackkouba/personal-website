export type ContributionDay = { date: string; count: number }

export type ContributionsFile = {
  user: string
  generatedAt: string
  total: number
  days: ContributionDay[]
}

/** 0 = Monday … 6 = Sunday, computed in UTC from a YYYY-MM-DD string. */
function mondayIndex(date: string): number {
  const day = new Date(`${date}T00:00:00Z`).getUTCDay()
  return (day + 6) % 7
}

/**
 * Groups consecutive days into week columns of 7 slots, Monday first.
 * Slots before the first day and after the last day are null.
 */
export function toWeekColumns(
  days: ContributionDay[],
): (ContributionDay | null)[][] {
  const columns: (ContributionDay | null)[][] = []
  let current: (ContributionDay | null)[] = []

  days.forEach((day, index) => {
    const slot = mondayIndex(day.date)
    if (index === 0) current = Array<ContributionDay | null>(slot).fill(null)
    else if (slot === 0) {
      columns.push(current)
      current = []
    }
    current.push(day)
  })

  if (current.length > 0) {
    while (current.length < 7) current.push(null)
    columns.push(current)
  }
  return columns
}

export function intensityLevel(count: number, max: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0 || max <= 0) return 0
  const level = Math.ceil((4 * count) / max)
  return Math.min(4, Math.max(1, level)) as 1 | 2 | 3 | 4
}

const generated = import.meta.glob<ContributionsFile>(
  '../data/contributions.json',
  { eager: true, import: 'default' },
)
const sample = import.meta.glob<ContributionsFile>(
  '../data/contributions.sample.json',
  { eager: true, import: 'default' },
)

/** The build-time file when it exists, otherwise the committed sample. */
export function loadContributions(): ContributionsFile {
  const file =
    generated['../data/contributions.json'] ??
    sample['../data/contributions.sample.json']
  if (!file) throw new Error('No contributions data found')
  return file
}
