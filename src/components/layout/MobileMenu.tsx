import { Menu } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { ThemeToggle } from '@/components/ThemeToggle'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { cn } from '@/lib/cn'
import { NAV_ITEMS } from './navItems'

const DESKTOP_QUERY = '(min-width: 768px)'

export function MobileMenu() {
  const [open, setOpen] = useState(false)
  // Plain onClick instead of SheetClose asChild: Radix Slot stringifies
  // NavLink's function-style className, which drops the active styling.
  const close = () => {
    setOpen(false)
  }

  // Close if the viewport grows past the mobile breakpoint while the menu is open.
  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY)
    const onChange = (event: { matches: boolean }) => {
      if (event.matches) setOpen(false)
    }
    query.addEventListener('change', onChange)
    return () => {
      query.removeEventListener('change', onChange)
    }
  }, [])

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Open menu"
        className="inline-flex size-10 items-center justify-center rounded-full text-ink md:hidden"
      >
        <Menu aria-hidden="true" className="size-6" />
      </SheetTrigger>
      <SheetContent>
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">Site navigation</SheetDescription>
        <nav aria-label="Mobile" className="mt-12">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={close}
                  className={({ isActive }) =>
                    cn(
                      'block py-2 text-3xl font-bold tracking-tight [font-stretch:112%]',
                      isActive ? 'text-accent' : 'text-ink',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto flex flex-col gap-4">
          <div className="flex items-center justify-between text-secondary">
            <span className="text-sm">Theme</span>
            <ThemeToggle />
          </div>
          <Link
            to="/contact"
            onClick={close}
            className="inline-flex h-12 items-center justify-center rounded-full bg-accent-fill text-base font-semibold text-on-accent"
          >
            Contact
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  )
}
