import type { SkillGroup } from './schema'

// TODO(zack): trim or extend to match what you actually use.
export const skillGroups: SkillGroup[] = [
  { group: 'Languages', items: ['TypeScript', 'Python', 'SQL'] },
  { group: 'Frontend', items: ['React', 'Tailwind CSS', 'Vite'] },
  { group: 'Backend', items: ['FastAPI', 'Node.js', 'PostgreSQL'] },
  { group: 'Cloud', items: ['Google Cloud', 'Firebase', 'Docker'] },
  { group: 'Tools', items: ['Git', 'GitHub Actions', 'Vitest'] },
]
