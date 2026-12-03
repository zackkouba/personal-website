import { afterEach, describe, expect, test, vi } from 'vitest'
import {
  applyTheme,
  persistTheme,
  readStoredTheme,
  resolveInitialTheme,
} from './theme'

afterEach(() => {
  vi.restoreAllMocks()
  localStorage.clear()
  document.documentElement.classList.remove('dark')
})

describe('resolveInitialTheme', () => {
  test('a stored dark preference wins over the system', () => {
    expect(resolveInitialTheme('dark', false)).toBe('dark')
  })
  test('a stored light preference wins over the system', () => {
    expect(resolveInitialTheme('light', true)).toBe('light')
  })
  test('falls back to the system preference when nothing is stored', () => {
    expect(resolveInitialTheme(null, true)).toBe('dark')
  })
  test('ignores garbage values', () => {
    expect(resolveInitialTheme('garbage', false)).toBe('light')
  })
})

describe('storage access', () => {
  test('readStoredTheme returns null when storage throws', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    expect(readStoredTheme()).toBeNull()
  })
  test('persistTheme does not throw when storage throws', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    expect(() => {
      persistTheme('dark')
    }).not.toThrow()
  })
  test('persistTheme round-trips through readStoredTheme', () => {
    persistTheme('dark')
    expect(readStoredTheme()).toBe('dark')
  })
})

test('applyTheme toggles the dark class on the root element', () => {
  applyTheme('dark')
  expect(document.documentElement.classList.contains('dark')).toBe(true)
  applyTheme('light')
  expect(document.documentElement.classList.contains('dark')).toBe(false)
})
