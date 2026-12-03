import { useCallback, useSyncExternalStore } from 'react'
import { applyTheme, persistTheme, type Theme } from '@/lib/theme'

// The inline script in index.html applies the initial theme before first paint,
// so the root element's class is the source of truth.
const listeners = new Set<() => void>()

function getSnapshot(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function setTheme(theme: Theme) {
  applyTheme(theme)
  persistTheme(theme)
  listeners.forEach((listener) => {
    listener()
  })
}

export function useTheme(): { theme: Theme; toggle: () => void } {
  const theme = useSyncExternalStore<Theme>(
    subscribe,
    getSnapshot,
    () => 'light',
  )
  const toggle = useCallback(() => {
    setTheme(getSnapshot() === 'dark' ? 'light' : 'dark')
  }, [])
  return { theme, toggle }
}
