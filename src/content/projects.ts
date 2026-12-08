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
      screenshots: [
        {
          src: '/placeholders/project-1.svg',
          alt: 'The zackkouba.com home page',
        },
      ],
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
  {
    // A filled-in example of every section a project page supports. Copy this
    // entry, change the slug, and delete the sections a project doesn't need.
    slug: 'project-template',
    title: 'Project template',
    summary:
      'One sentence on what the project does and who it is for. This page shows every section a project can have.',
    category: 'other',
    stack: ['React', 'TypeScript', 'FastAPI'],
    featured: false,
    hidden: true,
    status: 'In progress',
    year: '2026',
    image: '/placeholders/project-4.svg',
    links: {
      github: 'https://github.com/zackkouba/project-name',
      live: 'https://example.com',
      docs: 'https://example.com/docs',
    },
    detail: {
      overview: [
        'Two or three short paragraphs. Start with what the project is and the problem it solves, in plain words someone outside the field would follow.',
        'Then say who uses it and what changed for them. Numbers help: time saved, requests served, people using it.',
      ],
      features: [
        'One line per feature, starting with what a person can do',
        'Keep each one short enough to scan',
        'Three to six is plenty; link to the docs for the rest',
      ],
      problem:
        'What was slow, broken or missing before this existed, and why it mattered.',
      approach:
        'The key decisions: the architecture, the trade-offs you made, and what you ruled out.',
      outcome:
        'What it does now, measured where you can. Mention anything you would do differently.',
      tools: [
        { name: 'React', use: 'User interface' },
        { name: 'TypeScript', use: 'Type safety across the client' },
        { name: 'FastAPI', use: 'REST API and background jobs' },
        { name: 'Firestore', use: 'Data storage' },
      ],
      install: [
        {
          text: 'Clone the repository and move into it.',
          code: 'git clone https://github.com/zackkouba/project-name.git\ncd project-name',
        },
        {
          text: 'Install the dependencies.',
          code: 'npm install',
        },
        {
          text: 'Copy the example environment file and fill in your keys.',
          code: 'cp .env.example .env.local',
        },
        {
          text: 'Start the development server, then open http://localhost:5173.',
          code: 'npm run dev',
        },
      ],
      usage: [
        {
          text: 'Run the tool against a folder to see a summary.',
          code: 'npx project-name scan ./src',
        },
        {
          text: 'Settings live in a config file at the project root.',
          code: '{\n  "include": ["src"],\n  "format": "table"\n}',
          language: 'text',
        },
      ],
      screenshots: [
        {
          src: '/placeholders/project-3.svg',
          alt: 'Describe what the screenshot shows',
        },
        {
          src: '/placeholders/project-2.svg',
          alt: 'Describe what the screenshot shows',
        },
      ],
    },
  },
]

/** Projects shown on the listing, the home page and in the sitemap. */
export const listedProjects = projects.filter((project) => !project.hidden)
