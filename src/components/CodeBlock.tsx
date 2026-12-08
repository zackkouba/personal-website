import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { ProjectStep } from '@/content/schema'
import { cn } from '@/lib/cn'

type CodeBlockProps = {
  code: string
  /** Shell lines get a `$` prompt, which is never copied. */
  language?: ProjectStep['language']
  className?: string
}

export function CodeBlock({
  code,
  language = 'shell',
  className,
}: CodeBlockProps) {
  // A counter rather than a boolean, so copying again restarts the timer.
  const [copyCount, setCopyCount] = useState(0)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (copyCount === 0) return
    const timer = setTimeout(() => {
      setCopied(false)
    }, 2000)
    return () => {
      clearTimeout(timer)
    }
  }, [copyCount])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setCopyCount((count) => count + 1)
    } catch {
      // Clipboard blocked (permissions, insecure context): the text stays selectable.
    }
  }

  return (
    <div
      className={cn(
        'flex items-start rounded-chip bg-[#1C2023] text-[#F3F4EF] dark:bg-surface-muted dark:text-ink',
        className,
      )}
    >
      <pre className="min-w-0 flex-1 overflow-x-auto py-3.5 pl-4 font-mono text-[0.875rem] leading-relaxed">
        <code>
          {code.split('\n').map((line, i, lines) => {
            // A prompt starts each command, not a blank line or a line
            // continuing the previous one with a trailing backslash.
            const prompted =
              language === 'shell' &&
              line.trim() !== '' &&
              !lines[i - 1]?.trimEnd().endsWith('\\')
            return (
              <span
                key={i}
                data-prompt={prompted ? '' : undefined}
                className="block min-h-[1lh] data-prompt:before:mr-3 data-prompt:before:text-[#8E9194] data-prompt:before:content-['$'] data-prompt:before:select-none"
              >
                {line}
              </span>
            )
          })}
        </code>
      </pre>
      <button
        type="button"
        aria-label="Copy code"
        onClick={() => {
          void copy()
        }}
        className="m-1.5 inline-flex size-9 shrink-0 items-center justify-center rounded-chip text-[#B9BCBE] transition-colors hover:bg-white/10 hover:text-white dark:text-secondary dark:hover:bg-ink/10 dark:hover:text-ink"
      >
        {copied ? (
          <Check aria-hidden="true" className="size-4" />
        ) : (
          <Copy aria-hidden="true" className="size-4" />
        )}
      </button>
      <span role="status" className="sr-only">
        {copied ? 'Copied' : ''}
      </span>
    </div>
  )
}
