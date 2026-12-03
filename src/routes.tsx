import type { RouteObject } from 'react-router'
import { RootLayout } from '@/components/layout/RootLayout'
import About from '@/pages/About'
import Blog from '@/pages/Blog'
import Experience from '@/pages/Experience'
import Home from '@/pages/Home'
import NotFound from '@/pages/NotFound'
import ProjectDetail from '@/pages/ProjectDetail'
import Projects from '@/pages/Projects'

export const routes: RouteObject[] = [
  {
    path: '/',
    Component: RootLayout,
    // Shown for a frame while a lazy route (contact) loads on a direct visit.
    HydrateFallback: () => <div className="min-h-screen bg-bg" />,
    children: [
      { index: true, Component: Home },
      { path: 'about', Component: About },
      { path: 'experience', Component: Experience },
      { path: 'projects', Component: Projects },
      { path: 'projects/:slug', Component: ProjectDetail },
      {
        path: 'contact',
        lazy: async () => ({
          Component: (await import('@/pages/Contact')).default,
        }),
      },
      { path: 'blog', Component: Blog },
      { path: '*', Component: NotFound },
    ],
  },
]
