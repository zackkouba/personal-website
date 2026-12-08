import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, test, vi } from 'vitest'
import { CodeBlock } from './CodeBlock'

afterEach(() => {
  vi.useRealTimers()
})

function promptedLines() {
  return [...document.querySelectorAll('code > span')].map((line) => [
    line.textContent,
    line.hasAttribute('data-prompt'),
  ])
}

test('shell commands get a prompt, but continuation and blank lines do not', () => {
  render(<CodeBlock code={'export FOO=1 \\\n  BAR=2\n\nnpm run dev'} />)
  expect(promptedLines()).toEqual([
    ['export FOO=1 \\', true],
    ['  BAR=2', false],
    ['', false],
    ['npm run dev', true],
  ])
})

test('non-shell code never gets a prompt', () => {
  render(<CodeBlock code={'{\n  "a": 1\n}'} language="text" />)
  expect(promptedLines().every(([, prompted]) => !prompted)).toBe(true)
})

test('copying again restarts the confirmation', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
  render(<CodeBlock code="npm install" />)
  const button = screen.getByRole('button', { name: 'Copy code' })
  await user.click(button)
  expect(await screen.findByText('Copied')).toBeInTheDocument()
  act(() => {
    vi.advanceTimersByTime(1500)
  })
  await user.click(button)
  await act(async () => {
    await Promise.resolve()
  })
  act(() => {
    vi.advanceTimersByTime(1500)
  })
  expect(screen.getByRole('status')).toHaveTextContent('Copied')
  act(() => {
    vi.advanceTimersByTime(600)
  })
  expect(screen.getByRole('status')).toHaveTextContent('')
})
