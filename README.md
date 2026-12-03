# zackkouba.com

Personal site for Zack Kouba: a static React app hosted on Firebase Hosting
(Google Cloud). The API at `api.zackkouba.com` lives in a separate repo,
`zackkouba-api`.

## Requirements

- Node 22.22 or newer (`nvm use` reads `.nvmrc`)

## Scripts

| Command                                                 | What it does                                                                    |
| ------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `npm run dev`                                           | Start the dev server at http://localhost:5173                                   |
| `npm run build`                                         | Fetch GitHub contributions, write the sitemap, type-check, and build to `dist/` |
| `npm run preview`                                       | Serve the production build locally                                              |
| `npm test`                                              | Run the test suite (Vitest)                                                     |
| `npm run lint` / `npm run typecheck` / `npm run format` | Code quality                                                                    |

A pre-commit hook (lefthook) checks formatting, lint, and types on staged files.

## Editing content

All copy lives in typed files under `src/content/`; search for `TODO(zack)` to
find placeholders.

| File            | Holds                                              |
| --------------- | -------------------------------------------------- |
| `profile.ts`    | Name, headline, one-liner, bio, "Currently", links |
| `experience.ts` | Roles (newest first), education, certifications    |
| `projects.ts`   | Projects; exactly two should be `featured`         |
| `skills.ts`     | Skill groups on the About page                     |

Images go in `public/` (replace `public/placeholders/*`, `public/resume.pdf`,
`public/og.png`, and `public/favicon.svg`).

## Environment variables

| Variable                  | Dev                     | Prod                        |
| ------------------------- | ----------------------- | --------------------------- |
| `VITE_API_URL`            | `http://localhost:8000` | `https://api.zackkouba.com` |
| `VITE_API_MOCK`           | `true`                  | `true` until the API ships  |
| `VITE_TURNSTILE_SITE_KEY` | Cloudflare test key     | your Turnstile site key     |

The heat strip reads GitHub contributions at build time using `GITHUB_TOKEN`
(or `GH_CONTRIB_TOKEN`). Without one, the build uses sample data and prints a
warning.

## Deploying

See [docs/SETUP.md](docs/SETUP.md) for billing, budget alerts, uptime checks,
GoDaddy DNS, and connecting GitHub Actions. Pushes to `main` deploy once that's
done; a nightly job refreshes the heat strip.
