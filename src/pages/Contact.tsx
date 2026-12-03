import { zodResolver } from '@hookform/resolvers/zod'
import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile'
import { useCallback, useRef, useState, type ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import {
  contactFormSchema,
  sendContact,
  type ContactInput,
} from '@/api/contact'
import { BentoGrid } from '@/components/bento/BentoGrid'
import { BentoTile } from '@/components/bento/BentoTile'
import { ExternalLinks } from '@/components/ExternalLinks'
import { PageMeta } from '@/components/PageMeta'
import { Toaster } from '@/components/Toaster'
import { profile } from '@/content/profile'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/cn'

const FAILURE_COPY = {
  rate_limited: 'Too many messages from this connection. Try again in an hour.',
  invalid: 'Some fields need another look. Check them and send again.',
  network: "The message didn't send. Check your connection and try again.",
} as const

const EMPTY: ContactInput = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
  turnstileToken: '',
}

const inputClass =
  'bg-surface-muted text-ink rounded-chip w-full border border-transparent px-4 py-3 transition-colors placeholder:text-secondary hover:border-secondary/40 focus-visible:border-accent aria-[invalid=true]:border-[#B3261E] dark:aria-[invalid=true]:border-[#F2B8B5]'

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string
  label: string
  hint?: string
  error?: string
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-semibold text-ink">
        {label}
        {hint && <span className="font-normal text-secondary"> {hint}</span>}
      </label>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          className="text-sm font-medium text-[#B3261E] dark:text-[#F2B8B5]"
        >
          {error}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  const { theme } = useTheme()
  const turnstile = useRef<TurnstileInstance>(undefined)
  const [failure, setFailure] = useState<string | null>(null)
  const [botCheckFailed, setBotCheckFailed] = useState(false)
  // Turnstile's flexible widget needs 300px; below that the compact one fits.
  const narrow = useMediaQuery('(max-width: 359px)')
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: EMPTY,
  })

  const onToken = useCallback(
    (token: string) => {
      setValue('turnstileToken', token, { shouldValidate: true })
    },
    [setValue],
  )

  const onBotCheckError = useCallback(() => {
    setBotCheckFailed(true)
  }, [])

  const succeed = () => {
    toast.success('Message sent')
    reset(EMPTY)
  }

  const onSubmit = async (values: ContactInput) => {
    setFailure(null)
    if (values.website) {
      // Honeypot filled: act normal so the bot learns nothing, send nothing.
      succeed()
      return
    }
    const result = await sendContact(values)
    if (result.ok) {
      succeed()
    } else {
      setFailure(FAILURE_COPY[result.reason])
      setValue('turnstileToken', '')
    }
    turnstile.current?.reset()
  }

  const describedBy = (field: keyof ContactInput) =>
    errors[field] ? `${field}-error` : undefined

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-12">
      <PageMeta
        title="Contact"
        description="Send Zack Kouba a message about work, a project, or anything else."
        path="/contact"
      />
      <h1 className="type-h2">Get in touch</h1>
      <p className="mt-3 type-body text-ink/80">
        Questions about a project, a role, or the Ironman build-up are all
        welcome. I reply from {profile.email}.
      </p>

      <BentoGrid className="mt-8">
        <BentoTile
          as="section"
          aria-label="Contact form"
          span={{ md: 6, lg: 8 }}
          radius="hero"
          className="p-6 md:p-10"
        >
          <form
            noValidate
            onSubmit={(event) => {
              void handleSubmit(onSubmit)(event)
            }}
            className="flex flex-col gap-5"
          >
            <div className="grid gap-5 md:grid-cols-2">
              <Field id="name" label="Name" error={errors.name?.message}>
                <input
                  id="name"
                  autoComplete="name"
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={describedBy('name')}
                  className={inputClass}
                  {...register('name')}
                />
              </Field>
              <Field id="email" label="Email" error={errors.email?.message}>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={describedBy('email')}
                  className={inputClass}
                  {...register('email')}
                />
              </Field>
            </div>
            <Field
              id="subject"
              label="Subject"
              hint="(optional)"
              error={errors.subject?.message}
            >
              <input
                id="subject"
                aria-invalid={errors.subject ? true : undefined}
                aria-describedby={describedBy('subject')}
                className={inputClass}
                {...register('subject')}
              />
            </Field>
            <Field id="message" label="Message" error={errors.message?.message}>
              <textarea
                id="message"
                rows={6}
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={describedBy('message')}
                className={cn(inputClass, 'resize-y')}
                {...register('message')}
              />
            </Field>

            <div
              aria-hidden="true"
              className="absolute -left-[9999px] h-px w-px overflow-hidden"
            >
              <label htmlFor="website">Website</label>
              <input
                id="website"
                tabIndex={-1}
                autoComplete="off"
                {...register('website')}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Turnstile
                ref={turnstile}
                siteKey={import.meta.env.VITE_TURNSTILE_SITE_KEY}
                options={{ theme, size: narrow ? 'compact' : 'flexible' }}
                onSuccess={onToken}
                onError={onBotCheckError}
                onExpire={() => {
                  setValue('turnstileToken', '')
                }}
              />
              {botCheckFailed ? (
                <p
                  role="alert"
                  className="text-sm font-medium text-[#B3261E] dark:text-[#F2B8B5]"
                >
                  The bot check couldn&apos;t load, so the form can&apos;t send.
                  Email me at {profile.email} instead.
                </p>
              ) : (
                errors.turnstileToken && (
                  <p
                    role="alert"
                    className="text-sm font-medium text-[#B3261E] dark:text-[#F2B8B5]"
                  >
                    {errors.turnstileToken.message}
                  </p>
                )
              )}
            </div>

            {failure && (
              <p
                role="alert"
                className="rounded-chip border-l-2 border-[#B3261E] bg-surface-muted px-4 py-3 text-ink dark:border-[#F2B8B5]"
              >
                {failure}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex h-12 items-center justify-center self-start rounded-full bg-accent-fill px-7 font-semibold text-on-accent transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60"
            >
              {isSubmitting ? 'Sending…' : 'Send message'}
            </button>
          </form>
        </BentoTile>

        <BentoTile
          as="section"
          aria-labelledby="direct"
          span={{ md: 6, lg: 4 }}
          tone="muted"
          className="flex flex-col gap-4 self-start"
        >
          <h2 id="direct" className="type-h3">
            Or reach me directly
          </h2>
          <ExternalLinks />
          <p className="text-sm text-secondary">
            Based in {profile.location}, Central time.
          </p>
        </BentoTile>
      </BentoGrid>
      <Toaster />
    </div>
  )
}
