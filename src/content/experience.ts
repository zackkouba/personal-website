import type { Certification, Education, Role } from './schema'

// TODO(zack): replace with your real roles, newest first. LinkedIn → More → Save to PDF
// gives a clean copy to paste from.
export const roles: Role[] = [
  {
    company: 'Company name',
    title: 'Software Developer',
    start: '2024-03',
    end: 'present',
    location: 'City, ST',
    bullets: [
      'Describe a feature you shipped and the result it had.',
      'Describe a system you improved and by how much.',
      'Describe something you led or owned end to end.',
    ],
    stack: ['TypeScript', 'React', 'Python'],
  },
  {
    company: 'Previous company',
    title: 'Junior Developer',
    start: '2022-06',
    end: '2024-02',
    location: 'City, ST',
    bullets: [
      'Describe a project you contributed to and your part in it.',
      'Describe a problem you solved and how.',
    ],
    stack: ['JavaScript', 'Node.js', 'SQL'],
  },
]

// TODO(zack): your degree(s).
export const education: Education[] = [
  {
    school: 'University name',
    degree: 'B.S. in Computer Science',
    start: '2018-08',
    end: '2022-05',
  },
]

// TODO(zack): certifications, or leave the list empty to hide the section.
export const certifications: Certification[] = []
