import { z } from 'zod'
import { PROJECT_CATEGORIES } from './categories'

export { PROJECT_CATEGORIES, type ProjectCategory } from './categories'

const yearMonth = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/)

/** One README step: what to do, plus an optional command or snippet. */
const StepSchema = z.object({
  text: z.string().min(1),
  code: z.string().optional(),
  /** Shell lines get a `$` prompt; other code is shown as-is. */
  language: z.enum(['shell', 'text']).optional(),
})

export const ProjectSchema = z
  .object({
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
    /** Live at its URL but left off the listing, home page and sitemap. */
    hidden: z.boolean().optional(),
    status: z.enum(['In progress', 'Live', 'Archived']).optional(),
    year: z
      .string()
      .regex(/^\d{4}$/)
      .optional(),
    detail: z
      .object({
        overview: z.array(z.string()).min(1).optional(),
        features: z.array(z.string()).min(1).optional(),
        problem: z.string().optional(),
        approach: z.string().optional(),
        outcome: z.string().optional(),
        /** What each tool does in this project; falls back to `stack`. */
        tools: z
          .array(z.object({ name: z.string(), use: z.string() }))
          .min(1)
          .optional(),
        install: z.array(StepSchema).min(1).optional(),
        usage: z.array(StepSchema).min(1).optional(),
        screenshots: z
          .array(z.object({ src: z.string().startsWith('/'), alt: z.string() }))
          .min(1)
          .optional(),
      })
      .optional(),
  })
  .refine((project) => !(project.hidden && project.featured), {
    error: 'A hidden project cannot be featured',
    path: ['featured'],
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

export type Project = z.infer<typeof ProjectSchema>
export type ProjectStep = z.infer<typeof StepSchema>
export type Role = z.infer<typeof RoleSchema>
export type Profile = z.infer<typeof ProfileSchema>
export type SkillGroup = z.infer<typeof SkillGroupSchema>
export type Education = z.infer<typeof EducationSchema>
export type Certification = z.infer<typeof CertificationSchema>
