import { expect, test, vi } from 'vitest'
import { fetchContributions } from './fetch-contributions.ts'

const payload = {
  data: {
    user: {
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: 7,
          weeks: [
            {
              contributionDays: [
                { date: '2026-11-29', contributionCount: 2 },
                { date: '2026-11-30', contributionCount: 0 },
              ],
            },
            {
              contributionDays: [{ date: '2026-12-01', contributionCount: 5 }],
            },
          ],
        },
      },
    },
  },
}

test('returns null without a token', async () => {
  const fetchImpl = vi.fn()
  await expect(
    fetchContributions('zackkouba', undefined, fetchImpl),
  ).resolves.toBeNull()
  expect(fetchImpl).not.toHaveBeenCalled()
})

test('returns null when GitHub responds with an error status', async () => {
  const fetchImpl = vi
    .fn()
    .mockResolvedValue(new Response('nope', { status: 500 }))
  await expect(
    fetchContributions('zackkouba', 'token', fetchImpl),
  ).resolves.toBeNull()
})

test('returns null when the request throws', async () => {
  const fetchImpl = vi.fn().mockRejectedValue(new Error('offline'))
  await expect(
    fetchContributions('zackkouba', 'token', fetchImpl),
  ).resolves.toBeNull()
})

test('returns null when GraphQL reports errors', async () => {
  const fetchImpl = vi
    .fn()
    .mockResolvedValue(Response.json({ errors: [{ message: 'bad' }] }))
  await expect(
    fetchContributions('zackkouba', 'token', fetchImpl),
  ).resolves.toBeNull()
})

test('flattens weeks into days and keeps the total', async () => {
  const fetchImpl = vi.fn().mockResolvedValue(Response.json(payload))
  const result = await fetchContributions('zackkouba', 'token', fetchImpl)
  expect(result?.user).toBe('zackkouba')
  expect(result?.total).toBe(7)
  expect(result?.days).toEqual([
    { date: '2026-11-29', count: 2 },
    { date: '2026-11-30', count: 0 },
    { date: '2026-12-01', count: 5 },
  ])
  const [url, init] = fetchImpl.mock.calls[0] as [string, RequestInit]
  expect(url).toBe('https://api.github.com/graphql')
  expect((init.headers as Record<string, string>).Authorization).toBe(
    'Bearer token',
  )
})
