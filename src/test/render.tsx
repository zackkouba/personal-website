import { act, render } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { routes } from '@/routes'

export function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  const utils = render(<RouterProvider router={router} />)
  return { router, ...utils }
}

/** Like renderAt, but waits for lazy routes (e.g. /contact) to load first. */
export async function renderRoute(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  await act(async () => {
    while (!router.state.initialized) {
      await new Promise((resolve) => setTimeout(resolve, 0))
    }
  })
  const utils = render(<RouterProvider router={router} />)
  return { router, ...utils }
}
