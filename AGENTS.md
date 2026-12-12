<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# HireLoop Client: Agent Instructions

Next.js 16 App Router client for a job-search/recruiting product. Implemented today:
the marketing landing page, email/password sign-up/sign-in, job browsing with search +
category/type filters, a job detail page with apply, and role-gated dashboard shells.
Recruiter job management (list, create, detail, edit, delete) and the seeker
applications page are real; other dashboard nav links point at pages that do not exist
yet. Everything under `app/assets/` is reference material, not implemented behavior.
`CLAUDE.md` just imports this file. There is no test framework and no CI workflow — do
not claim tests passed.

## Commands

- `npm run dev` / `npm run build` / `npm run start` — standard Next.js 16.
- `npm run lint` — bare `eslint` across the repo (not `next lint`).
- `npm run typecheck` — `tsc --noEmit`.
- `npm run format` — Prettier writes only `**/*.{ts,tsx}`; CSS/MD/JSON are untouched.
- On this Windows shell `npm` is blocked by PowerShell execution policy; use
  `npm.cmd run <script>` (or `cmd /c npm run <script>`).
- Known-failing baseline (do not attribute to your change, but report if it shifts):
  - `typecheck` — one error at `app/(auth)/auth-form.tsx:84`: `String(requestedRole)`
    is passed where Better Auth expects the `"seeker" | "recruiter" | "admin"` union.
  - `lint` — three errors: `app/components/DeleteJobDialog.tsx:84` (two
    `react/no-unescaped-entities` for `"…"` around the job title) and
    `hooks/use-mobile.ts:14` (`react-hooks/set-state-in-effect`; shadcn-generated,
    used by `components/ui/sidebar.tsx`).

## Routing and layout

- `app/layout.tsx` wraps **every** route in `SiteHeader`, `ThemeProvider`, and a
  `react-hot-toast` `<Toaster>`, inside a `bg-[#010103]` column. So dashboard routes
  also render the marketing header; it is session-aware and links to
  `/dashboard/<role>` for the signed-in user.
- `app/(auth)/sign-in/page.tsx` and `sign-up/page.tsx` are thin wrappers around the
  shared client component `app/(auth)/auth-form.tsx` (driven by a `mode` prop). The
  form opens at `/sign-in?redirectTo=…` (set by the apply button) and reads that param,
  but after a successful sign-in it unconditionally `router.push("/")`, so the job
  page is not restored.
- Dashboard auth is enforced in layouts, not middleware:
  `app/dashboard/layout.tsx` redirects to `/sign-in` when there is no session and
  renders the role-aware sidebar; `app/dashboard/{seeker,recruiter,admin}/layout.tsx`
  call `requireDashboardRole(<role>)` from `lib/dashboard-session.ts`, which redirects
  cross-role users to their own home. `app/dashboard/page.tsx` redirects to
  `dashboardHomeByRole[role]`. Unknown/missing roles fall back to `"seeker"` via
  `getDashboardRole` in `lib/dashboard.ts`.
- `app/dashboard/seeker/page.tsx`, `app/dashboard/recruiter/page.tsx`, and
  `app/dashboard/admin/page.tsx` are still placeholders (the admin one is empty).
- Real dashboard pages: `app/dashboard/recruiter/jobs/{,new,[id],[id]/edit}` and
  `app/dashboard/seeker/applications`. Most other `app/components/DashboardSidebar.tsx`
  links (e.g. saved jobs, billing, company, admin users) have no route yet — expect
  404s; don't "fix" them by inventing pages unless asked.
- `app/api/auth/[...all]/route.ts` is the only route handler
  (`toNextJsHandler(auth)`).
- Images are imported from `app/images/` and `app/logos/` (e.g.
  `@/app/images/logo.png`), not `public/`, which contains only `.gitkeep`.
  `globe-hero.png` and `hero-dots.png` are derived assets for the landing hero; keep
  `globe.png` as the source.
- `components/` holds shared components, `components/ui/` is shadcn-generated,
  `app/components/` holds route-local components (`DashboardSidebar`, `GetJobsCard`,
  `DeleteJobDialog`), and `components/site-hero.tsx` / `components/site-header.tsx`
  are the landing chrome. Don't flatten this split.

## Auth, roles, and env

- `lib/auth.ts`: Better Auth with email/password (`autoSignIn: false`), Google provider
  from `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET`, and the Mongo adapter into database
  `hireloopDB`. The Mongo client is created at module scope — reuse it, do not open a
  client per request.
- The connection string variable is `MONGODB_CLIENT_URI`. `MONGODB_URI` in
  `app/assets/server-deploy.md` is stale (that doc also describes a separate Express
  backend, not this repo).
- Base URL: the server reads `BETTER_AUTH_URL` and falls back to
  `BETTER_AUTH_BASE_URL` (`lib/auth.ts`); the browser client reads
  `BETTER_AUTH_BASE_URL` with an `http://localhost:3000` fallback
  (`lib/auth-client.ts`). Set `BETTER_AUTH_BASE_URL` for the browser and
  `BETTER_AUTH_URL` for the server (or set both to the same value).
- `lib/auth-client.ts` is browser-only. Server Components must use `auth.api.*` from
  `lib/auth.ts` (or the `getDashboardUser` cache helper); never import `authClient` in
  server code.
- `user.additionalFields`: `role` is server-controlled (`input: false`, default
  `"seeker"`); `requestedRole` is required and user-supplied. The
  `databaseHooks.user.create.before` hook promotes `requestedRole === "recruiter"` to
  `role: "recruiter"`; admin requests remain `role: "seeker"` pending manual approval.
  The sign-up form still offers "Admin (request access)" while `handleSignUp` rejects
  anything except `seeker`/`recruiter` — reconcile both sides when touching auth.
- Sign-up does not sign the user in; it `router.push`es to `/sign-in`. Sign-out lives
  in `components/site-header.tsx` (desktop `router.refresh()` + push; mobile just
  closes the panel). Auth feedback uses `toast` from `react-hot-toast`.
- `.env*` is gitignored: never read, print, or commit its values. No schema/validation
  library (Zod, Valibot, …) is installed; validate untrusted input by hand.

## Jobs and applications data layer

- `lib/actions/jobs.ts` is a **server-action module** (`'use server'`) that talks to an
  external REST API at `process.env.NEXT_PUBLIC_API_BASE_URL` (default
  `http://localhost:5000`): `POST /jobs`, `DELETE /jobs/:id`, `GET /jobs` (accepts a
  query string), and `getJobsById`/`getJob` aliases. `getJobById` fetches the full list
  and filters client-side by `_id`.
- `lib/actions/applications.ts` is seeker-only and checks the Better Auth session on
  the server: `getApplications` adds `userId` to `GET /applications`, `applyToAJob`
  posts to `POST /applications`. A 409 or `alreadyApplied` response is treated as
  "already applied" rather than an error.
- Job actions do **not** check auth or role — the recruiter UI is the only gate. If you
  harden them, validate session/role inside the action, like the application actions.
- `lib/api/jobs.ts` and `lib/api/applications.ts` hold the shared types
  (`ManagedJob`, `JobStatus`, `JobApplication`); the API payload shape is Mongo-ish
  (`_id`, string salaries).
- `app/browse-jobs/page.tsx` is a Server Component that calls `getJobs()`, derives
  filter options, and filters in memory from `searchParams` (`search`, `category`,
  `jobType`). `app/browse-jobs/[id]/page.tsx` renders details; the apply button
  (`_components/apply-job-button.tsx`) checks the client session, redirects anonymous
  users to `/sign-in?redirectTo=…`, and rejects non-seekers.
- `app/dashboard/seeker/applications/page.tsx` and the recruiter job pages are client
  components that call the server actions in `useEffect` / handlers.

## Conventions and gotchas

- TypeScript strict; `@/*` maps to the repo root (`@/components/...`, `@/lib/...`,
  `@/app/...`).
- `cn` exists twice by design: `@/lib/utils` re-exports it from the `cn` npm package,
  and shadcn primitives import `cn` from `"cn"` directly. Leave generated primitives
  as-is.
- Prettier: 2 spaces, no semicolons, double quotes, es5 trailing commas, 80 columns,
  LF, Tailwind sorting for `cn`/`cva`. Existing files are inconsistent (dashboard,
  action, and auth code use semicolons and 4-space indents), so match the file you
  edit instead of reformatting broadly.
- Tailwind v4 with tokens in `app/globals.css` (`@theme inline`, `.dark` variant); there
  is no `tailwind.config`. shadcn is `base-nova` on Base UI primitives
  (`@base-ui/react`), not Radix — check the installed `components/ui/*` before copying
  Radix-based snippets.
- Fonts are wired in `app/layout.tsx`: Geist (`--font-sans`), Geist Mono
  (`--font-mono`), Manrope (`--font-manrope`) and Space Mono (`--font-space-mono`).
  The landing page uses `font-[family-name:var(--font-manrope)]` and the mono token.
- The dark palette is hard-coded in the public site and dashboard
  (`#010103`, `#1a1a1f`, `#101014`, `#171719`, accent `#5c53fe`, hover `#4b42f0`) rather
  than theme tokens. Rounded `14px`/`rounded-2xl` cards are the house style.
- `ThemeProvider` binds an unmodified `d` key to toggle theme (ignores modifiers and
  typing targets). Avoid that shortcut for new actions.
- `app/browse-jobs/[id]/page.tsx:196` contains mojibake (`�` instead of an en dash) in
  the Remote location detail. Fix it if you touch that file.
- Vercel deploy notes in `app/assets/server-deploy.md` do not match this project; do
  not treat them as a deploy recipe.

## Before finishing

- Add `"use client"` only at the boundary that needs hooks/events; keep secrets and DB
  access server-side.
- Run `npm.cmd run lint` and `npm.cmd run typecheck` (or say why not) and report actual
  results, including changes to the known baseline failures.
- For UI changes, check the route at mobile and desktop widths; the header switches at
  `lg` and the dashboard sidebar at 768px.
- Keep diffs scoped and preserve the managed Next.js block above.
