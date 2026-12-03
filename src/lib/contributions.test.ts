import { describe, expect, test } from 'vitest'
import {
  intensityLevel,
  toWeekColumns,
  type ContributionDay,
} from './contributions'

function days(start: string, count: number): ContributionDay[] {
  const out: ContributionDay[] = []
  const date = new Date(`${start}T00:00:00Z`)
  for (let i = 0; i < count; i++) {
    out.push({ date: date.toISOString().slice(0, 10), count: i })
    date.setUTCDate(date.getUTCDate() + 1)
  }
  return out
}

describe('toWeekColumns', () => {
  test('pads a partial week starting on Wednesday (weeks start Monday)', () => {
    const columns = toWeekColumns(days('2026-12-02', 3))
    expect(columns).toHaveLength(1)
    expect(columns[0]!.map((d) => d?.date ?? null)).toEqual([
      null,
      null,
      '2026-12-02',
      '2026-12-03',
      '2026-12-04',
      null,
      null,
    ])
  })

  test('14 days starting on a Monday make two full columns', () => {
    const columns = toWeekColumns(days('2026-11-30', 14))
    expect(columns).toHaveLength(2)
    expect(columns.every((col) => col.length === 7 && col.every(Boolean))).toBe(
      true,
    )
    expect(columns[1]![6]!.date).toBe('2026-12-13')
  })

  test('returns no columns for no days', () => {
    expect(toWeekColumns([])).toEqual([])
  })
})

describe('intensityLevel', () => {
  test('zero contributions is level 0', () => {
    expect(intensityLevel(0, 10)).toBe(0)
  })
  test('the smallest non-zero count is level 1', () => {
    expect(intensityLevel(1, 10)).toBe(1)
  })
  test('the maximum is level 4', () => {
    expect(intensityLevel(10, 10)).toBe(4)
  })
  test('the middle buckets by quartile', () => {
    expect(intensityLevel(5, 10)).toBe(2)
    expect(intensityLevel(6, 10)).toBe(3)
  })
  test('a zero maximum never divides by zero', () => {
    expect(intensityLevel(5, 0)).toBe(0)
  })
})
