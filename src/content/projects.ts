import type { Project } from './schema'

// TODO(zack): replace placeholder projects and screenshots (16:10) in /public/placeholders.
export const projects: Project[] = [
  {
    slug: 'zackkouba-com',
    title: 'zackkouba.com',
    summary:
      'This site: a React portfolio with a build-time GitHub activity strip, deployed to Firebase Hosting.',
    category: 'web',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    featured: true,
    image: '/placeholders/project-1.svg',
    links: {
      live: 'https://zackkouba.com',
      github: 'https://github.com/zackkouba/personal-website',
    },
    detail: {
      problem:
        'I wanted one place that shows my work and my training, without paying for hosting.',
      approach:
        'A static React app on Firebase Hosting, a separate FastAPI service on Cloud Run, and Firestore for data, all inside Google Cloud’s free tier.',
      outcome:
        'A fast site that costs nothing to run and is easy to update from typed content files.',
      screenshots: ['/placeholders/project-1.svg'],
    },
  },
  {
    slug: 'zackkouba-api',
    title: 'api.zackkouba.com',
    summary:
      'The Python API behind this site: contact messages now, Strava-synced training data next.',
    category: 'api',
    stack: ['Python', 'FastAPI', 'Firestore', 'Cloud Run'],
    featured: true,
    image: '/placeholders/project-2.svg',
    links: {},
  },
  {
    slug: 'placeholder-app',
    title: 'Mobile app name',
    summary: 'One sentence on what the app does and who uses it.',
    category: 'app',
    stack: ['React Native', 'TypeScript'],
    featured: false,
    image: '/placeholders/project-3.svg',
    links: {},
  },
  {
    slug: 'placeholder-web',
    title: 'Web project name',
    summary: 'One sentence on what it does and the problem it solves.',
    category: 'web',
    stack: ['Next.js', 'PostgreSQL'],
    featured: false,
    image: '/placeholders/project-4.svg',
    links: {},
  },
  {
    slug: 'placeholder-tool',
    title: 'CLI or script name',
    summary: 'One sentence on the tool and the time it saves.',
    category: 'other',
    stack: ['Python'],
    featured: false,
    image: '/placeholders/project-3.svg',
    links: {},
  },
]
