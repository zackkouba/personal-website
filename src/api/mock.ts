import type { ContactInput, ContactResult } from './contact'

/**
 * Stand-in for the API until zackkouba-api is deployed. Include "[429]" in the
 * message to see the rate-limit state.
 */
export async function mockSendContact(
  input: ContactInput,
): Promise<ContactResult> {
  await new Promise((resolve) => setTimeout(resolve, 600))
  if (input.message.includes('[429]'))
    return { ok: false, reason: 'rate_limited' }
  return { ok: true }
}
