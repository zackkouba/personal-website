import { z } from 'zod'
import { mockSendContact } from './mock'

export const contactSchema = z.object({
  name: z.string().trim().min(1, { error: 'Add your name' }).max(100),
  email: z.email({ error: 'Add an email so I can reply' }),
  subject: z.string().trim().max(150),
  message: z
    .string()
    .trim()
    .min(10, { error: 'Write at least 10 characters' })
    .max(5000),
  /** Honeypot: people never see it, so any value means a bot. */
  website: z.string().max(0),
  turnstileToken: z.string().min(1, { error: "Confirm you're not a bot" }),
})

export type ContactInput = z.infer<typeof contactSchema>

/**
 * The form accepts any honeypot value so a bot (or an over-eager autofill) is
 * never stuck on an error it can't see; onSubmit drops those submissions.
 */
export const contactFormSchema = contactSchema.extend({ website: z.string() })

export type ContactResult =
  { ok: true } | { ok: false; reason: 'rate_limited' | 'invalid' | 'network' }

/**
 * POST {VITE_API_URL}/v1/contact. Wire contract for zackkouba-api:
 * body = ContactInput, success = 202 { "status": "accepted" }.
 */
export async function sendContact(input: ContactInput): Promise<ContactResult> {
  if (import.meta.env.VITE_API_MOCK === 'true') return mockSendContact(input)

  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/v1/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    })
    if (response.status === 202) return { ok: true }
    if (response.status === 429) return { ok: false, reason: 'rate_limited' }
    if (response.status === 400 || response.status === 422)
      return { ok: false, reason: 'invalid' }
    return { ok: false, reason: 'network' }
  } catch {
    return { ok: false, reason: 'network' }
  }
}
