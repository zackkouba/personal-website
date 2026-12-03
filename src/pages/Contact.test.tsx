import { act, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { forwardRef, useEffect, useImperativeHandle } from 'react'
import { toast } from 'sonner'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { renderRoute } from '@/test/render'

type TurnstileDoubleState = {
  mode: 'pass' | 'fail' | 'pending'
  lastOptions?: { size?: string }
}

const { sendContact, resetTurnstile, turnstile } = vi.hoisted(() => {
  const state: TurnstileDoubleState = { mode: 'pass' }
  return { sendContact: vi.fn(), resetTurnstile: vi.fn(), turnstile: state }
})

vi.mock('@/api/contact', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/api/contact')>()),
  sendContact,
}))

vi.mock('@marsidev/react-turnstile', () => ({
  Turnstile: forwardRef<
    { reset: () => void },
    {
      onSuccess?: (token: string) => void
      onError?: () => void
      options?: { size?: string }
    }
  >(function TurnstileDouble({ onSuccess, onError, options }, ref) {
    useImperativeHandle(ref, () => ({ reset: resetTurnstile }))
    turnstile.lastOptions = options
    useEffect(() => {
      if (turnstile.mode === 'fail') onError?.()
      else if (turnstile.mode === 'pass') onSuccess?.('test-token')
    }, [onSuccess, onError])
    return <div data-testid="turnstile" />
  }),
}))

beforeEach(() => {
  sendContact.mockReset()
  resetTurnstile.mockReset()
  turnstile.mode = 'pass'
  turnstile.lastOptions = undefined
})
afterEach(() => {
  vi.useRealTimers()
})

async function fillValid(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('Name'), 'Ada Lovelace')
  await user.type(screen.getByLabelText('Email'), 'ada@example.com')
  await user.type(
    screen.getByLabelText('Message'),
    'I would like to talk about a project.',
  )
}

test('empty submit shows each field error tied to its input', async () => {
  const user = userEvent.setup()
  await renderRoute('/contact')
  await user.click(screen.getByRole('button', { name: 'Send message' }))

  for (const [label, message] of [
    ['Name', 'Add your name'],
    ['Email', 'Add an email so I can reply'],
    ['Message', 'Write at least 10 characters'],
  ] as const) {
    const input = screen.getByLabelText(label)
    expect(input).toHaveAccessibleDescription(message)
    expect(input).toHaveAttribute('aria-invalid', 'true')
  }
  expect(sendContact).not.toHaveBeenCalled()
})

test('a successful send shows a toast and clears the form', async () => {
  sendContact.mockResolvedValue({ ok: true })
  const user = userEvent.setup()
  await renderRoute('/contact')
  await fillValid(user)
  await user.click(screen.getByRole('button', { name: 'Send message' }))

  expect(await screen.findByText('Message sent')).toBeInTheDocument()
  expect(screen.getByLabelText('Name')).toHaveValue('')
  expect(sendContact).toHaveBeenCalledWith(
    expect.objectContaining({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      website: '',
      turnstileToken: 'test-token',
    }),
  )
})

test('while sending, the button is disabled and only one request goes out', async () => {
  let resolve: (value: { ok: true }) => void = () => undefined
  sendContact.mockReturnValue(
    new Promise((r) => {
      resolve = r
    }),
  )
  const user = userEvent.setup()
  await renderRoute('/contact')
  await fillValid(user)
  const button = screen.getByRole('button', { name: 'Send message' })
  await user.click(button)
  await user.click(button)

  expect(screen.getByRole('button', { name: 'Sending…' })).toBeDisabled()
  expect(sendContact).toHaveBeenCalledTimes(1)
  await act(async () => {
    resolve({ ok: true })
    await Promise.resolve()
  })
})

test('a rate-limited send explains what to do', async () => {
  sendContact.mockResolvedValue({ ok: false, reason: 'rate_limited' })
  const user = userEvent.setup()
  await renderRoute('/contact')
  await fillValid(user)
  await user.click(screen.getByRole('button', { name: 'Send message' }))
  expect(
    await screen.findByText(
      'Too many messages from this connection. Try again in an hour.',
    ),
  ).toBeInTheDocument()
})

test('a network failure explains what to do and resets the bot check', async () => {
  sendContact.mockResolvedValue({ ok: false, reason: 'network' })
  const user = userEvent.setup()
  await renderRoute('/contact')
  await fillValid(user)
  await user.click(screen.getByRole('button', { name: 'Send message' }))
  expect(
    await screen.findByText(
      "The message didn't send. Check your connection and try again.",
    ),
  ).toBeInTheDocument()
  await waitFor(() => {
    expect(resetTurnstile).toHaveBeenCalled()
  })
})

test('the honeypot is hidden from people and assistive tech', async () => {
  await renderRoute('/contact')
  const honeypot = document.querySelector<HTMLInputElement>(
    'input[name="website"]',
  )!
  expect(honeypot).toHaveAttribute('tabindex', '-1')
  expect(honeypot).toHaveAttribute('autocomplete', 'off')
  expect(honeypot.closest('[aria-hidden="true"]')).not.toBeNull()
})

test('shows direct contact details beside the form', async () => {
  await renderRoute('/contact')
  expect(screen.getByRole('link', { name: 'GitHub' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument()
})

test('a filled honeypot looks like success but sends nothing', async () => {
  const success = vi.spyOn(toast, 'success')
  const user = userEvent.setup()
  await renderRoute('/contact')
  await fillValid(user)
  const honeypot = document.querySelector<HTMLInputElement>(
    'input[name="website"]',
  )!
  await user.type(honeypot, 'https://spam.example')
  await user.click(screen.getByRole('button', { name: 'Send message' }))

  await waitFor(() => {
    expect(success).toHaveBeenCalledWith('Message sent')
  })
  expect(sendContact).not.toHaveBeenCalled()
  expect(document.activeElement).not.toBe(honeypot)
  success.mockRestore()
})

test('when the bot check cannot load, it points to direct email', async () => {
  turnstile.mode = 'fail'
  await renderRoute('/contact')
  expect(await screen.findByRole('alert')).toHaveTextContent(
    "The bot check couldn't load, so the form can't send. Email me at hello@zackkouba.com instead.",
  )
})

test('the bot-check error is announced', async () => {
  turnstile.mode = 'pending'
  const user = userEvent.setup()
  await renderRoute('/contact')
  await fillValid(user)
  await user.click(screen.getByRole('button', { name: 'Send message' }))
  const alerts = screen.getAllByRole('alert').map((a) => a.textContent)
  expect(alerts).toContain("Confirm you're not a bot")
})

test('uses the compact bot check on very narrow screens', async () => {
  const original = window.matchMedia.bind(window)
  window.matchMedia = vi.fn(
    (query: string) =>
      ({
        matches: query === '(max-width: 359px)',
        media: query,
        onchange: null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }) as unknown as MediaQueryList,
  )
  try {
    await renderRoute('/contact')
    expect(turnstile.lastOptions?.size).toBe('compact')
  } finally {
    window.matchMedia = original
  }
})

test('uses the flexible bot check otherwise', async () => {
  await renderRoute('/contact')
  expect(turnstile.lastOptions?.size).toBe('flexible')
})
