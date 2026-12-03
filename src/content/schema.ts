import { z } from 'zod'

export const PROJECT_CATEGORIES = ['web', 'app', 'api', 'other'] as const

const yearMonth = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/)

export const ProjectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  summary: z.string().min(1),
  category: z.enum(PROJECT_CATEGORIES),
  stack: z.array(z.string()).min(1),
  featured: z.boolean(),
  image: z.string().startsWith('/'),
  links: z.object({
    live: z.url().optional(),
    github: z.url().optional(),
    docs: z.url().optional(),
  }),
  detail: z
    .object({
      problem: z.string(),
      approach: z.string(),
      outcome: z.string(),
      screenshots: z.array(z.string().startsWith('/')),
    })
    .optional(),
})

export const RoleSchema = z.object({
  company: z.string().min(1),
  title: z.string().min(1),
  start: yearMonth,
  end: z.union([yearMonth, z.literal('present')]),
  location: z.string(),
  logo: z.string().startsWith('/').optional(),
  bullets: z.array(z.string()).min(1),
  stack: z.array(z.string()),
})

export const ProfileSchema = z.object({
  name: z.literal('Zack Kouba'),
  headline: z.string(),
  oneLiner: z.string(),
  location: z.string(),
  timezone: z.literal('America/Chicago'),
  currently: z.string(),
  email: z.email(),
  githubUser: z.literal('zackkouba'),
  linkedinUrl: z.literal('https://www.linkedin.com/in/zack-kouba/'),
  bio: z.array(z.string()).min(1),
  howIWork: z.array(z.string()).min(1),
})

export const SkillGroupSchema = z.object({
  group: z.enum(['Languages', 'Frontend', 'Backend', 'Cloud', 'Tools']),
  items: z.array(z.string()).min(1),
})

export const EducationSchema = z.object({
  school: z.string(),
  degree: z.string(),
  start: yearMonth,
  end: yearMonth,
})

export const CertificationSchema = z.object({
  name: z.string(),
  issuer: z.string(),
  issued: yearMonth,
  url: z.url().optional(),
})

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]
export type Project = z.infer<typeof ProjectSchema>
export type Role = z.infer<typeof RoleSchema>
export type Profile = z.infer<typeof ProfileSchema>
export type SkillGroup = z.infer<typeof SkillGroupSchema>
export type Education = z.infer<typeof EducationSchema>
export type Certification = z.infer<typeof CertificationSchema>
