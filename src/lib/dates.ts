const monthYear = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

/** "2024-03" → "Mar 2024". */
export function formatYearMonth(value: string): string {
  return monthYear.format(new Date(`${value}-01T00:00:00Z`))
}

/** "Mar 2024 – Present" or "Jan 2021 – Feb 2024" (en dash). */
export function formatRange(start: string, end: string): string {
  const to = end === 'present' ? 'Present' : formatYearMonth(end)
  return `${formatYearMonth(start)} – ${to}`
}
