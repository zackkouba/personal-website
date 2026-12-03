import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { ThemeToggle } from '@/components/ThemeToggle'
import { cn } from '@/lib/cn'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { MobileMenu } from './MobileMenu'
import { NAV_ITEMS } from './navItems'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const reduceMotion = usePrefersReducedMotion()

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
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'relative inline-flex h-10 items-center px-4 text-[0.95rem] font-medium transition-colors',
                      isActive ? 'text-ink' : 'text-secondary hover:text-ink',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-indicator"
                          aria-hidden="true"
                          className="absolute inset-x-4 -bottom-[13px] h-0.5 rounded-full bg-accent"
                          transition={
                            reduceMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 500, damping: 40 }
                          }
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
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
