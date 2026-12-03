import { spawnSync } from 'node:child_process'
import { expect, test } from 'vitest'

function run(env: Record<string, string>) {
  const clean = { ...process.env }
  delete clean.GITHUB_TOKEN
  delete clean.GH_CONTRIB_TOKEN
  delete clean.STRICT_CONTRIBUTIONS
  return spawnSync('npx', ['tsx', 'scripts/fetch-contributions.ts'], {
    env: { ...clean, ...env },
    encoding: 'utf8',
  })
}

test('local builds fall back to sample data', () => {
  expect(run({}).status).toBe(0)
}, 20_000)

test('deploy builds refuse to ship sample data', () => {
  const result = run({ STRICT_CONTRIBUTIONS: '1' })
  expect(result.status).not.toBe(0)
  expect(result.stderr).toContain('refusing to deploy sample contributions')
}, 20_000)
