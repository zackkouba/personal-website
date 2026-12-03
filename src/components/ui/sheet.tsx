// Adapted from shadcn/ui Sheet (Radix Dialog): right side only, restyled to the
// site's tokens. Slide/fade keyframes live in src/styles/index.css.
import * as React from 'react'
import { XIcon } from 'lucide-react'
import { Dialog as SheetPrimitive } from 'radix-ui'
import { cn } from '@/lib/cn'

const Sheet = SheetPrimitive.Root
const SheetTrigger = SheetPrimitive.Trigger
const SheetClose = SheetPrimitive.Close

function SheetContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content>) {
  return (
    <SheetPrimitive.Portal>
      <SheetPrimitive.Overlay className="sheet-overlay fixed inset-0 z-50 bg-[#121517]/55" />
      <SheetPrimitive.Content
        className={cn(
          'sheet-content fixed inset-y-0 right-0 z-50 flex h-full w-[min(85vw,22rem)] flex-col gap-6 border-l border-secondary/20 bg-bg p-6',
          className,
        )}
        {...props}
      >
        {children}
        <SheetPrimitive.Close className="absolute top-5 right-5 inline-flex size-10 items-center justify-center rounded-full text-secondary transition-colors hover:text-ink">
          <XIcon aria-hidden="true" className="size-5" />
          <span className="sr-only">Close menu</span>
        </SheetPrimitive.Close>
      </SheetPrimitive.Content>
    </SheetPrimitive.Portal>
  )
}

const SheetTitle = SheetPrimitive.Title
const SheetDescription = SheetPrimitive.Description

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetDescription,
}
