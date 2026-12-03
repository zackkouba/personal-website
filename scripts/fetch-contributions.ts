/**
 * Build-time fetch of GitHub contribution counts for the home-page heat strip.
 * Writes src/data/contributions.json. Without a token, or if GitHub fails,
 * it copies the committed sample so the build never breaks.
 */
import { copyFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'

export type ContributionDay = { date: string; count: number }
export type ContributionsFile = {
  user: string
  generatedAt: string
  total: number
  days: ContributionDay[]
}

type GraphQLResponse = {
  errors?: unknown[]
  data?: {
    user?: {
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number
          weeks: {
            contributionDays: { date: string; contributionCount: number }[]
          }[]
        }
      }
    } | null
  }
}

const QUERY = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount } }
      }
    }
  }
}`

export async function fetchContributions(
  user: string,
  token: string | undefined,
  fetchImpl: typeof fetch = fetch,
): Promise<ContributionsFile | null> {
  if (!token) return null
  try {
    const response = await fetchImpl('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query: QUERY, variables: { login: user } }),
      signal: AbortSignal.timeout(15_000),
    })
    if (!response.ok) return null
    const json = (await response.json()) as GraphQLResponse
    const calendar =
      json.data?.user?.contributionsCollection.contributionCalendar
    if (json.errors?.length || !calendar) return null
    return {
      user,
      generatedAt: new Date().toISOString(),
      total: calendar.totalContributions,
      days: calendar.weeks.flatMap((week) =>
        week.contributionDays.map((day) => ({
          date: day.date,
          count: day.contributionCount,
        })),
      ),
    }
  } catch {
    return null
  }
}

async function main() {
  const user = process.env.GITHUB_CONTRIB_USER ?? 'zackkouba'
  // An unset Actions secret arrives as '', so take the first non-empty token.
  const token = [process.env.GH_CONTRIB_TOKEN, process.env.GITHUB_TOKEN].find(
    Boolean,
  )
  const outPath = fileURLToPath(
    new URL('../src/data/contributions.json', import.meta.url),
  )
  const samplePath = fileURLToPath(
    new URL('../src/data/contributions.sample.json', import.meta.url),
  )

  const result = await fetchContributions(user, token)
  if (result) {
    writeFileSync(outPath, `${JSON.stringify(result)}\n`)
    console.log(
      `contributions: wrote ${result.days.length} days (${result.total} total)`,
    )
  } else if (process.env.STRICT_CONTRIBUTIONS === '1') {
    console.error(
      `error: refusing to deploy sample contributions (${token ? 'GitHub request failed' : 'no GITHUB_TOKEN set'})`,
    )
    process.exitCode = 1
  } else {
    copyFileSync(samplePath, outPath)
    console.warn(
      `warn: using sample contributions (${token ? 'GitHub request failed' : 'no GITHUB_TOKEN set'})`,
    )
  }
}

const entry = process.argv[1]
if (entry && import.meta.url === pathToFileURL(entry).href) {
  void main()
}
