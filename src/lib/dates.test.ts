import { expect, test } from 'vitest'
import { formatRange, formatYearMonth } from './dates'

test('formats a year-month as short month and year', () => {
  expect(formatYearMonth('2024-03')).toBe('Mar 2024')
})

test('formats an open-ended range with Present and an en dash', () => {
  expect(formatRange('2024-03', 'present')).toBe('Mar 2024 – Present')
})

test('formats a closed range', () => {
  expect(formatRange('2021-01', '2024-02')).toBe('Jan 2021 – Feb 2024')
})
