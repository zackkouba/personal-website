// Kept apart from schema.ts so pages can use it without bundling Zod.
export const PROJECT_CATEGORIES = ['web', 'app', 'api', 'other'] as const

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]

export const CATEGORY_LABEL: Record<ProjectCategory, string> = {
  web: 'Web',
  app: 'App',
  api: 'API',
  other: 'Other',
}
