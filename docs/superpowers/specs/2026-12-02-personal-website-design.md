# zackkouba.com — Personal Website Plan

## Context
This is a fresh build. The `personal-website` repo (branch `claude-overhaul`) contains only `.gitignore`.

**Goal:** a distinctive, modern React portfolio for a software developer at `zackkouba.com`. It is hosted on Google Cloud's free tier, with the domain at GoDaddy. A separate Python API repo serves `api.zackkouba.com`.

**Phases:**
- **Phase 1:** the portfolio site and the contact form.
- **Phase 2:** an `/ironman` training dashboard.

**Quality bar:** no generic, AI-template look. The work runs through the installed design and quality skills (see *How the work gets done*).

LinkedIn blocks automated access, so experience content stays placeholder until you provide it.

---

## 1. Confirmed decisions
| Area | Decision |
|---|---|
| Repos | **Two repos.** `personal-website` (this one, the site) and `zackkouba-api` (new, FastAPI). They deploy separately. |
| API | Python FastAPI on Cloud Run at `api.zackkouba.com`, with data in Firestore |
| Contact | API → Firestore, plus an email via Resend, with Cloudflare Turnstile and a honeypot field |
| Ironman data | Strava sync (Run/Bike/Swim) plus a manual admin form for lifts |
| Lift types | Arms, Legs, Push, Pull, Chest & Back (one type) |
| Palette | Ghost White `#FEFFFA` (main), Cool Gray `#75787B` (secondary), Frozen Blue `#005F73` (accent) |
| Fonts | **Mona Sans** (variable) for everything. Its width and weight axes create the hierarchy. |
| Signature element | A **code + training heat strip**: Phase 1 shows GitHub contributions, and Phase 2 overlays training days |
| Dark mode | Phase 1 |
| Blog | Route stubbed, hidden from the nav and the sitemap |
| Domains | Apex is canonical. `www` → 301 redirect to apex. DNS stays at GoDaddy. |
| Calendar | Week starts Monday |
| 21st.dev | MCP server added (`claude mcp add … 21st`). Restart Claude Code so its tools load. |

---

## 2. Design direction
These choices come from the frontend-design skill's process: tokens first, then a review against the brief, then the build.

### 2.1 Subject, audience, job
- **Subject:** a software developer who is also training for an Ironman. Both are about steady, measurable, daily effort.
- **Audience:**
  - Recruiters and hiring managers, who need to scan quickly.
  - Fellow developers, who want to dig into projects.
- **Primary job:** show credible, shipped work in under 30 seconds, and make contacting you effortless.

### 2.2 Color tokens
CSS variables are mapped to the Tailwind v4 `@theme`, and dark mode swaps the values.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--bg` | `#FEFFFA` Ghost White | `#121517` | page |
| `--surface` | `#FFFFFF` | `#1B1F22` | primary tiles |
| `--surface-muted` | `#F1F2EE` | `#23282B` | secondary tiles, form fields |
| `--secondary` | `#75787B` Cool Gray | `#8E9194` | borders, icons, meta text ≥ 18px |
| `--ink` | `#1C2023` | `#F3F4EF` | body text |
| `--accent` | `#005F73` Frozen Blue | `#4FB3C9` | links, active tab, focus ring, the heat-strip ramp |
| `--accent-fill` | `#005F73` with white text | `#4FB3C9` with `#121517` text | the single primary action per view |

**Contrast:**
| Text | Background | Ratio | Result |
|---|---|---|---|
| Frozen Blue `#005F73` | Ghost White | about 7.2:1 | passes |
| `#4FB3C9` (dark accent) | dark background | about 7.5:1 | passes |
| Cool Gray `#75787B` | Ghost White | about 4.4:1 | passes for large text and UI only |

Cool Gray falls just short of the 4.5:1 needed for body text, so body text uses `--ink`.

### 2.3 Type (Mona Sans, variable, self-hosted woff2)
| Role | Width | Weight | Size / leading |
|---|---|---|---|
| Name / hero | 125 (expanded) | 800 | `clamp(3rem, 8vw, 6.5rem)` / 0.95, tight tracking |
| H2 | 112 | 700 | `clamp(1.75rem, 3vw, 2.5rem)` / 1.1 |
| H3 / tile title | 100 | 650 | 1.25rem / 1.25 |
| Body | 100 | 400 | 1.0625rem / 1.6, max width **68ch** |
| Stats | 100 | 600 | `font-variant-numeric: tabular-nums` |

The scale is modular (≈1.25) and the type is left-aligned throughout. Mona Sans's `ss01` stylistic set is used for the display text only.

### 2.4 Layout concept
The bento grid is a 12-column grid with a 16px gap (24px at ≥1024px). Tile sizes carry meaning: what matters more is bigger.

**Home at ≥1024px:**
```
┌──────────────────────────────────────────────────────────────────┐
│ Zack Kouba [tri]        About  Experience  Projects     ◐ Contact │
├──────────────────────────────────────────┬───────────────────────┤
│ Zack Kouba                               │                       │
│ (expanded, heavy)                        │   headshot            │
│ One plain sentence on what I build.      │                       │
│ [See my projects]  [Get in touch]        │                       │
├──────────────────────────────────────────┴───────────────────────┤
│ ▪▪▫▪▪▪▪▫▫▪▪▪▪▪▫▪▪▪▪▪▫▪▪▪▫▫▪▪▪  52 weeks × 7 days   ← SIGNATURE  │
│ 1,204 contributions in the last year             less ▫▪▪▪ more  │
├────────────────────────────────┬────────────────┬────────────────┤
│ Featured project (6 cols)      │ Currently      │ Stack          │
│ screenshot + one line + links  │ (3 cols)       │ (3 cols)       │
├────────────────┬───────────────┴────────────────┼────────────────┤
│ Latest role    │ Featured project (6 cols)      │ Elsewhere      │
└────────────────┴────────────────────────────────┴────────────────┘
```
- **Tablet:** 6 columns.
- **Mobile:** 1 column, in this order: hero, headshot, strip (scrolls horizontally, opening on the latest weeks), featured projects, then the rest.

### 2.5 Principles
These are the anti-template rules, and they are checked at every review.
1. **One bold thing.** The heat strip and the expanded name are the only loud elements. Everything else stays quiet.
2. **Tiles are not identical cards.**
   - Radius follows hierarchy: hero 28px, tiles 20px, chips and inputs 10px.
   - There are no drop shadows. Depth comes from `--surface` vs `--surface-muted` plus a 1px border.
   - There are no gradient washes.
3. **Structure encodes information.**
   - No ALL-CAPS eyebrows or labels above headings.
   - No middle-dot meta strings.
   - No "→" appended to buttons.
   - Numbered markers appear only on the experience timeline, which really is a sequence.
4. **Motion has one orchestrated moment.**
   - On first load, the heat-strip cells fill left to right (~600ms). It is skipped under `prefers-reduced-motion`.
   - Otherwise motion only responds to actions: opening the sheet, switching filters, changing months.
   - There are no scroll-triggered fade-ups and no hover lift on every tile. Only interactive tiles respond on hover, with a border color shift.
5. **Copy is plain and specific.**
   - Sentence case.
   - CTAs say what happens ("Send message"), and the toast matches ("Message sent").
   - Errors say how to fix the problem ("Add an email so I can reply").
6. **Quality floor:**
   - Visible focus rings (2px `--accent`, offset 2px).
   - Keyboard-complete navigation and sheet.
   - AA contrast in both themes.
   - Responsive down to 320px.

**Review against the brief:**
- **Fonts:** an earlier draft used Space Grotesk + Inter. That's a default pairing, so it was replaced by single-family Mona Sans with the width axis doing the work.
- **Motion:** scroll-stagger was removed and replaced by the one heat-strip moment.
- **Hover lift:** "hover lift on all tiles" was removed.

---

## 3. How the work gets done (skills and tools)
| When | Skill / tool | Used for |
|---|---|---|
| Before coding | `superpowers:writing-plans` | Turn this plan into a step-by-step implementation plan, with tasks small enough to verify |
| Every library touchpoint | **context7** MCP | Current docs for Tailwind v4, React Router v7, shadcn/ui, Motion, Firebase Hosting, FastAPI, Cloud Run, the Strava API. Nothing is written from memory. |
| Design tokens and every UI pass | `frontend-design` | Apply section 2. Self-critique each page from screenshots, and remove one accessory before calling it done. |
| Component sourcing | **21st** MCP (`21st:21st-ui`) | `search` for references (bento layouts, navbars with animated tab indicator, timelines, date-range pickers). `get_component` for the best 1–2 picks per day (the free tier allows 2 installs/day), restyled to our tokens. `search_logo` for tech-stack and company logos. |
| Base primitives | shadcn/ui CLI | Sheet, Dialog, Popover, Sonner. These are free and unlimited, so 21st installs aren't spent on them. |
| Heat strip, Ironman calendar, totals tiles | `dataviz` | Sequential Frozen Blue ramp, the workout category palette (run its validator for light and dark), legend, tooltip, stat-tile specs |
| API and pure logic | `superpowers:test-driven-development` | Contact validation, rate limit, unit conversions, date-range presets, summary math, Strava type mapping |
| Implementation | `superpowers:subagent-driven-development` (or `executing-plans` if you prefer inline) | Work through the implementation plan task by task |
| Visual QA | **Playwright** MCP plus the `run` skill | Screenshots at 375 / 768 / 1280 widths in light and dark, keyboard walk-through, console errors |
| After each milestone | `simplify`, then `code-review` | Cleanups, then a correctness review |
| Contact endpoint, admin auth | `security-review` | Before those ship |
| Before saying "done" | `superpowers:verification-before-completion` | Show build, lint, test and screenshot evidence |
| End of branch | `superpowers:finishing-a-development-branch` | PR from `claude-overhaul` → `main` |

**21st install budget (2 per day, highest value first):**
- **Day 1:** the navbar with an animated active-tab indicator (adapted to name-left / tabs-center / contact-right), and a bento grid reference.
- **Day 2:** the experience timeline and a project card.
- **Phase 2:** a date-range picker and a calendar month grid, if a good one exists; otherwise built custom.

Run `get_usage` first to confirm the real limits.

---

## 4. Formatting, linting and code standards
**Web repo:**
- **Formatting:** Prettier + `prettier-plugin-tailwindcss` (class sorting).
- **Linting:** ESLint flat config with `typescript-eslint` (strict), `eslint-plugin-react-hooks`, `eslint-plugin-jsx-a11y` and `eslint-plugin-react-refresh`.
- **Types:** TypeScript `strict: true` with `noUncheckedIndexedAccess`.
- **Tests:** Vitest + Testing Library for logic and components.
- **Pre-commit:** `lefthook` runs Prettier, ESLint and `tsc --noEmit` on staged files.
- **Editor:** `.editorconfig` with 2 spaces, LF line endings and a final newline.

**API repo:**
- **Formatting and linting:** Ruff (`ruff format` + `ruff check`, rules E/F/I/UP/B/SIM/S).
- **Types:** `pyright` strict.
- **Tests:** `pytest`.
- **Pre-commit:** `pre-commit` hooks.

**Both repos:**
- CI runs format-check, lint, typecheck and tests before deploy. A failed check blocks the deploy.
- Conventional commit messages.
- A README with setup and run instructions.

---

## 5. Architecture (free-tier friendly)
| Piece | Choice | Why |
|---|---|---|
| Frontend | Vite + React 19 + TS, static SPA | No server needed |
| Hosting | Firebase Hosting on your GCP project | Free quota, SSL, CDN. GCS + Load Balancer would cost about $18/mo. |
| API | FastAPI on Cloud Run, `us-central1` | 2M requests/mo free, scales to zero, supports domain mapping |
| Database | Firestore (Native, `us-central1`) | Always free: 1 GB, 50k reads and 20k writes per day |
| Secrets | Secret Manager | Resend, Turnstile and Strava keys |
| Images | Artifact Registry with a cleanup policy (keep the last 3) | Under the 0.5 GB free tier |
| Jobs | Cloud Scheduler (Phase 2) | Nightly Strava backfill |
| CI/CD | GitHub Actions + Workload Identity Federation, one workflow per repo | No JSON keys |
| Heat strip data | A build-time GitHub GraphQL fetch in the web repo's Actions (`GITHUB_TOKEN` or a read-only PAT), written to `src/data/contributions.json`, with a nightly scheduled rebuild | Zero runtime cost |

### Repo layout
**`personal-website`:**
```
src/
  components/   Navbar, ThemeToggle, BentoGrid, BentoTile, HeatStrip, ProjectCard, Timeline…
  components/ui/  shadcn primitives
  pages/        Home, About, Experience, Projects, ProjectDetail, Contact, Blog (hidden), NotFound
  content/      profile.ts, experience.ts, projects.ts, skills.ts   (Zod-validated)
  data/         contributions.json (generated)
  api/          schema.d.ts (openapi-typescript), client.ts (openapi-fetch)
  mocks/        mock API responses (VITE_API_MOCK=true)
  styles/       tokens.css, fonts.css
public/placeholders/
scripts/fetch-contributions.ts
docs/SETUP.md
.github/workflows/deploy.yml, nightly.yml
firebase.json, .firebaserc
```
`VITE_API_URL` is `http://localhost:8000` in dev and `https://api.zackkouba.com` in prod. `npm run gen:api` regenerates the API types, so CI's typecheck catches changes in the API's shape.

**`zackkouba-api`:**
```
app/ (main.py, routers/, models/, services/), tests/, Dockerfile, pyproject.toml (uv)
.github/workflows/deploy.yml
```

---

## 6. Phase 1 — Portfolio site

### Navbar (`src/components/Navbar.tsx`)
- **Left:** "Zack Kouba" (Mona Sans, width 112, weight 700) linking to `/`. Phase 2 adds a custom triathlon icon next to it, linking to `/ironman`.
- **Center:** About, Experience, Projects. The active tab gets a Frozen Blue indicator that slides between tabs (`motion` `layoutId`).
- **Right:** the theme toggle, then the **Contact** pill (`--accent-fill`).
- **Mobile (<768px):**
  - The name is on the left and a hamburger is on the right.
  - The hamburger opens a shadcn Sheet from the right with the tabs, the theme toggle and a full-width Contact button.
  - The sheet closes on navigation and on Esc, and traps focus.
- **Behavior:** sticky, with an `--bg` 85% background + backdrop blur. A 1px border appears after scrolling.

### Pages
1. **`/` Home:** the layout in §2.4. The heat strip is the signature element.
   - Hovering or focusing a cell shows a tooltip with the date and count.
   - The strip is keyboard-navigable as a grid.
   - It has an accessible text summary.
2. **`/about`:**
   - Bio and photo.
   - "How I work" section.
   - A training tile, which in Phase 2 links to `/ironman`.
   - A skills bento grouped as Languages, Frontend, Backend, Cloud and Tools, with logos from 21st `search_logo`.
3. **`/experience`:**
   - A numbered vertical timeline of roles: logo, title, dates, impact bullets, tech.
   - Education and certifications.
   - A "Download résumé" button.
4. **`/projects`:**
   - Filter chips: All, Web, Apps, APIs & backend, Other. The filter is kept in the URL.
   - Featured cards span 2× width.
   - `/projects/:slug` covers problem, approach, stack, screenshots and outcome.
5. **`/contact`:**
   - **Form:** name, email, subject, message, a honeypot field and Turnstile.
   - **Next to the form:** an email, LinkedIn, GitHub and location tile.
   - **Feedback:** "Send message" → "Message sent" toast. Errors appear inline next to the field.
6. **`/blog`:** hidden stub.
7. **404 page:** plain copy with a link home.

**SEO:**
- Per-page title, meta and OG tags (`react-helmet-async`).
- A canonical link to the apex domain.
- `sitemap.xml`, `robots.txt` and favicons.
- An SPA rewrite in `firebase.json`.

### API Phase 1 (`zackkouba-api`)
- **`POST /v1/contact`:**
  1. Validates the payload.
  2. Verifies Turnstile.
  3. Checks the honeypot.
  4. Applies a per-IP-hash rate limit (a Firestore doc with a TTL).
  5. Saves the message to `contact_messages`.
  6. Sends you an email via Resend.
  7. Returns 202.
- **`GET /healthz`:** health check.
- **CORS:** allows the apex, `www` and `localhost:5173`.
- **Cloud Run:** min 0 and max 2 instances, 512 MiB, and a dedicated service account (`datastore.user` plus `secretAccessor`).

---

## 7. Phase 2 — `/ironman`

### Layout
- **Desktop:** the calendar takes the left 2/3. The right 1/3 holds the filter tile, then the totals tiles.
- **Mobile:** the filter and totals come first, then the calendar.
- The same token system applies, and the dataviz skill governs the colors and stat tiles.

### Calendar (custom)
- **Grid:** a 7-column month grid starting Monday, with `‹ Month Year ›` and a Today button. Changing months slides the grid in the direction of travel.
- **Chips:** `[icon] Run – 6.2 mi` / `[icon] Swim – 2,000 yd` / `[icon] Push – 45m`.
- **Mobile:** each day shows colored dots, and tapping a day opens a sheet with its workouts.
- **Category colors** (one `workoutTypes.ts` file, validated with dataviz):

  | Category | Light | Dark |
  |---|---|---|
  | Run | `#D23A00` | `#FF6A33` |
  | Bike | `#5B8C2A` | `#8BC34A` |
  | Swim | `#005F73` | `#4FB3C9` |
  | Lifts | `#75787B` | `#A3A6A9` |

  Chips use a ~12% tint fill, a 3px left border and `--ink` text.
- **Icons (lucide):** Footprints, Bike, Waves, Dumbbell.

### Filter and totals
- **Presets:** past 7 days, past 30 days, this month, past 3 months, year to date, and past X days.
- **Custom range:** a range picker for a specific date range.
- **URL state:** the filter is kept in the URL.
- **Totals tiles:**
  - Distance: Run mi, Bike mi, Swim yd.
  - Time: Arms, Legs, Push, Pull, Chest & Back.
  - Each shows a session count, with tabular numbers.

### Heat strip, Phase 2
The training days are overlaid on the home heat strip from `GET /v1/activity?days=365`, so it shows code and training together.

### Data and API
- **Firestore `workouts`:**
  ```
  { id, date, start_time, type: run|bike|swim|arms|legs|push|pull|chest_back,
    distance_m?, duration_s, source: strava|manual, strava_id?, title?, notes? }
  ```
- **Public endpoints:** `GET /v1/workouts` and `GET /v1/workouts/summary`.
- **Admin endpoints:**
  - `POST`, `PATCH` and `DELETE` on `/v1/workouts`.
  - Sign-in is Firebase Auth (Google), restricted to your UID.
  - These back the `/ironman/admin` lift form.
- **Strava:**
  - OAuth connect.
  - A webhook that upserts by `strava_id`.
  - A nightly backfill.
  - Type mapping: Run/TrailRun → run, Ride/VirtualRide → bike, Swim → swim.

---

## 8. Your setup checklist
Also saved as `docs/SETUP.md`.

### A. Link billing
1. Go to **console.cloud.google.com → Billing** and create a billing account with a card (skip if you already have one).
2. **Billing → My projects** → your project → **⋮ → Change billing** → select the account.
   - CLI: `gcloud billing projects link PROJECT_ID --billing-account=XXXXXX-XXXXXX-XXXXXX`
3. If you're on the free trial, click **Activate full account** before it ends. Otherwise billing closes and the site goes down. You still only pay for usage above the free tier.
4. In the **Firebase console → Add project**, pick the existing GCP project. Billing puts it on the **Blaze** plan, and Hosting's free quota still applies.

### B. Budget alerts
1. **Billing → Budgets & alerts → Create budget:**
   - **Scope:** your project, all services. Leave "include credits" unchecked.
   - **Amount:** $5/month.
   - **Thresholds:**
     - 10%, 50%, 90% and 100% of actual spend.
     - 100% of forecasted spend.
   - **Notifications:** email billing admins and users.
2. Budgets **only alert; they don't cap spending.** The real guardrails are in the config:
   - Cloud Run allows at most 2 instances.
   - Artifact Registry runs a cleanup policy.
   - Firestore reads are cached.
3. After the first week, check **Billing → Reports** grouped by service. It should show $0.00.

### C. Uptime monitors (free)
1. **Monitoring → Alerting → Edit notification channels** → add Email (and optionally the Google Cloud mobile app).
2. **Monitoring → Uptime checks → Create:**
   - `https://zackkouba.com`, every 5 min.
   - `https://api.zackkouba.com/healthz`, every 5 min, expecting 200 and `ok`.
   - Attach an email alert policy to each check.
3. Optionally, alert when the Cloud Run 5xx count exceeds 5 in 5 min.

### D. APIs and database
1. Enable the services:
   ```
   gcloud services enable run.googleapis.com firestore.googleapis.com secretmanager.googleapis.com \
     artifactregistry.googleapis.com cloudscheduler.googleapis.com iamcredentials.googleapis.com
   ```
2. **Firestore → Create database → Native mode**, location `us-central1`. The location is permanent.

### E. GoDaddy DNS
Go to **My Products → zackkouba.com → DNS**.
1. **Delete GoDaddy's defaults:**
   - Delete the "Parked" `@` A record.
   - Delete the `www` CNAME.
   - Turn off Forwarding.
2. **Firebase Hosting → Add custom domain:**
   - `zackkouba.com`: add the TXT record and the A records it shows.
   - `www.zackkouba.com`: choose **Redirect to zackkouba.com**, then add the records it shows.
3. **Cloud Run → Manage custom domains** → `api.zackkouba.com` → add CNAME `api` → `ghs.googlehosted.com`.
4. **Resend:** add its SPF and DKIM records. Optionally add a DMARC TXT at `_dmarc`.
5. **Timing:** SSL certificates appear automatically within about 1–24 hours.

### F. Accounts
- **Resend:** free plan. Verify the domain and create an API key.
- **Cloudflare Turnstile:** create a widget for `zackkouba.com` and `localhost`. It gives you a site key and a secret.
- **GitHub:**
  - Create the empty `zackkouba-api` repo; it can be private.
  - I'll script the Workload Identity Federation setup for both repos.
- **21st.dev:** done. Restart Claude Code so the MCP tools load.
- **Phase 2:**
  - A Strava API app. Set the callback domain to `api.zackkouba.com`.
  - Firebase Auth with Google sign-in enabled.

---

## 9. Build order
1. `writing-plans`: produce the detailed task list from this document.
2. **Scaffold the web repo:** Vite, TypeScript, Tailwind v4, tokens, Mona Sans, lint and format tooling, lefthook, CI checks.
3. **Navbar, theme and layout shell:** check with Playwright in both themes at three widths.
4. **Home bento and heat strip:** includes the build-time contributions fetch.
5. **Remaining pages:** About, Experience, Projects, Contact (against mocks), 404.
6. **First deploy:** Firebase Hosting and DNS (you do checklist A–E).
7. **API repo, TDD:** contact endpoint, then deploy to Cloud Run, map the domain and switch the site off mocks.
8. **Review and ship:** `simplify`, `code-review`, `security-review`, verification, then a PR to `main`.
9. **Phase 2:** the API workouts, Strava and admin endpoints (TDD), then the `/ironman` UI, then the heat-strip overlay.

## 10. Verification
- **Web:**
  - `npm run lint && npm run typecheck && npm test && npm run build` all pass.
  - Playwright screenshots at 375 / 768 / 1280 in both themes.
  - A keyboard-only walk-through of the nav, the sheet and the form.
  - Lighthouse ≥ 95 for performance, accessibility and SEO.
- **Design self-critique:** each page is checked against the §2.5 principles before it's called done.
- **API:**
  - `ruff`, `pyright` and `pytest` (with the Firestore emulator) all pass.
  - `curl` against `/healthz` succeeds locally and in prod.
- **End to end:**
  - A live contact submission creates the Firestore doc and sends the email.
  - `www` returns a 301 to the apex.
  - The uptime checks are green.
- **Cost:** Billing Reports shows $0.00 after a week.

## 11. Remaining TODOs (yours)
- **Content** (placeholders until provided):
  - Experience. LinkedIn → More → Save to PDF works.
  - Education and certifications.
  - Bio and one-liner, location, and "Currently" text.
  - Projects with categories and links.
  - GitHub username, LinkedIn URL and public email.
  - Résumé PDF.
- **Images:**
  - Headshot.
  - Project screenshots (16:10).
  - OG image (1200×630).
  - Favicon / monogram.
  - The Phase 2 triathlon icon. It must be custom, because the M-dot logo is trademarked.
- **Setup:** checklist A–F.
