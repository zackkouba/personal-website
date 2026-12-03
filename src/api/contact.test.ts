import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { contactSchema, sendContact, type ContactInput } from './contact'

const input: ContactInput = {
  name: 'Ada',
  email: 'ada@example.com',
  subject: 'Hello',
  message: 'A message long enough.',
  website: '',
  turnstileToken: 'token',
}

describe('sendContact against the real API', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_API_MOCK', 'false')
    vi.stubEnv('VITE_API_URL', 'http://api.test')
  })
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  function respond(status: number) {
    const fetchMock = vi.fn().mockResolvedValue(new Response('{}', { status }))
    vi.stubGlobal('fetch', fetchMock)
    return fetchMock
  }

  test('202 is success and posts JSON to /v1/contact', async () => {
    const fetchMock = respond(202)
    await expect(sendContact(input)).resolves.toEqual({ ok: true })
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(url).toBe('http://api.test/v1/contact')
    expect(init.method).toBe('POST')
    expect(JSON.parse(init.body as string)).toEqual(input)
  })

  test('429 is rate limited', async () => {
    respond(429)
    await expect(sendContact(input)).resolves.toEqual({
      ok: false,
      reason: 'rate_limited',
    })
  })

  test('400 and 422 are invalid', async () => {
    respond(422)
    await expect(sendContact(input)).resolves.toEqual({
      ok: false,
      reason: 'invalid',
    })
    respond(400)
    await expect(sendContact(input)).resolves.toEqual({
      ok: false,
      reason: 'invalid',
    })
  })

  test('5xx is a network failure', async () => {
    respond(500)
    await expect(sendContact(input)).resolves.toEqual({
      ok: false,
      reason: 'network',
    })
  })

  test('a thrown fetch is a network failure', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')))
    await expect(sendContact(input)).resolves.toEqual({
      ok: false,
      reason: 'network',
    })
  })
})

describe('contactSchema', () => {
  test('rejects a filled honeypot', () => {
    expect(contactSchema.safeParse({ ...input, website: 'spam' }).success).toBe(
      false,
    )
  })
  test('allows an empty subject', () => {
    expect(contactSchema.safeParse({ ...input, subject: '' }).success).toBe(
      true,
    )
  })
  test('uses the exact field messages', () => {
    const result = contactSchema.safeParse({
      ...input,
      name: '',
      email: 'nope',
      message: 'short',
      turnstileToken: '',
    })
    expect(result.success).toBe(false)
    const messages: Record<string, string> = Object.fromEntries(
      (result.error?.issues ?? []).map((issue): [string, string] => [
        String(issue.path[0]),
        issue.message,
      ]),
    )
    expect(messages).toEqual({
      name: 'Add your name',
      email: 'Add an email so I can reply',
      message: 'Write at least 10 characters',
      turnstileToken: "Confirm you're not a bot",
    })
  })
})
