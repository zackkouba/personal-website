import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { ThemeToggle } from '@/components/ThemeToggle'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { cn } from '@/lib/cn'
import { MobileMenu } from './MobileMenu'
import { NAV_ITEMS } from './navItems'

type Indicator = { left: number; width: number } | null

/** Slides a single bar under the active tab; no animation library needed. */
function useActiveIndicator(pathname: string) {
  const listRef = useRef<HTMLUListElement>(null)
  const [indicator, setIndicator] = useState<Indicator>(null)
  const [animate, setAnimate] = useState(false)

  useLayoutEffect(() => {
    const measure = () => {
      const active = listRef.current?.querySelector<HTMLElement>(
        '[aria-current="page"]',
      )
      setIndicator(
        active ? { left: active.offsetLeft, width: active.offsetWidth } : null,
      )
    }
    measure()
    window.addEventListener('resize', measure)
    return () => {
      window.removeEventListener('resize', measure)
    }
  }, [pathname])

  // Enable the slide only after the first placement, so the bar doesn't fly in on load.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setAnimate(true)
    })
    return () => {
      cancelAnimationFrame(frame)
    }
  }, [])

  return { listRef, indicator, animate }
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const reduceMotion = usePrefersReducedMotion()
  const { pathname } = useLocation()
  const { listRef, indicator, animate } = useActiveIndicator(pathname)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b bg-bg/85 backdrop-blur-md transition-colors',
        scrolled ? 'border-secondary/20' : 'border-transparent',
      )}
    >
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-5 md:grid-cols-[1fr_auto_1fr] md:px-8">
        <Link
          to="/"
          className="justify-self-start text-lg font-bold tracking-tight text-ink [font-stretch:112%]"
        >
          Zack Kouba
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul ref={listRef} className="relative flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'inline-flex h-10 items-center px-4 text-[0.95rem] font-medium transition-colors',
                      isActive ? 'text-ink' : 'text-secondary hover:text-ink',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            {indicator && (
              <span
                aria-hidden="true"
                className={cn(
                  'absolute -bottom-[13px] left-0 h-0.5 rounded-full bg-accent',
                  animate &&
                    !reduceMotion &&
                    'transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                )}
                style={{
                  width: indicator.width - 32,
                  transform: `translateX(${indicator.left + 16}px)`,
                }}
              />
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle />
            <Link
              to="/contact"
              className="inline-flex h-10 items-center rounded-full bg-accent-fill px-5 text-[0.95rem] font-semibold text-on-accent transition-opacity hover:opacity-90"
            >
              Contact
            </Link>
          </div>
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}
