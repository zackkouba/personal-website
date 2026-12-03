import { Toaster as Sonner } from 'sonner'
import { useTheme } from '@/hooks/useTheme'

export function Toaster() {
  const { theme } = useTheme()
  return (
    <Sonner
      theme={theme}
      position="bottom-center"
      toastOptions={{
        classNames: {
          toast:
            '!bg-surface !text-ink !border-secondary/30 !rounded-tile !font-sans',
        },
      }}
    />
  )
}
