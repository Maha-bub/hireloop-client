<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# HireLoop Client: Agent Instructions

Next.js 16 App Router client for a job-search/recruiting product. The only working
features are the marketing landing page and email/password sign-up/sign-in. Everything
under `app/assets/` is reference material, not implemented behavior. `CLAUDE.md` just
imports this file.

## Commands

- `npm run dev` / `npm run build` / `npm run start` — standard Next.js 16.
- `npm run lint` — bare `eslint` across the repo (not `next lint`).
- `npm run typecheck` — `tsc --noEmit`.
- `npm run format` — Prettier writes only `**/*.{ts,tsx}`; CSS/MD/JSON are untouched.
- No test framework, test script, or CI workflow exists. Do not claim tests passed.
- On this Windows shell `npm` is blocked by PowerShell execution policy; use
  `npm.cmd run <script>`.
- Known-failing baseline (do not attribute to your change, but report if it shifts):
  `typecheck` fails at `app/(auth)/auth-form.tsx:82` (`String(requestedRole)` passed
  where the `"seeker" | "recruiter" | "admin"` union is expected); `lint` fails in
  `hooks/use-mobile.ts` (`react-hooks/set-state-in-effect`). The latter is
  shadcn-generated and used by `components/ui/sidebar.tsx`.

## Routing and layout

- `app/layout.tsx` wraps **every** route in `SiteHeader`, `ThemeProvider`, and a
  `react-hot-toast` `<Toaster>`. So `/dashboard/*` also renders the marketing header;
  there is no middleware, route-group chrome, or auth guard anywhere in the repo.
- `app/(auth)/sign-in/page.tsx` and `sign-up/page.tsx` are thin wrappers around the
  shared client component `app/(auth)/auth-form.tsx` (driven by a `mode` prop).
- `app/dashboard/{seeker,recruiter,admin}/page.tsx` are empty placeholders;
  `app/dashboard/layout.tsx` only adds shadcn `SidebarProvider` +
  `app/components/DashboardSidebar.tsx`. Nothing links to these routes and they do
  not check session or role.
- `app/api/auth/[...all]/route.ts` is the only route handler (`toNextJsHandler(auth)`).
- Images are imported from `app/images/` and `app/logos/` (e.g.
  `@/app/images/logo.png`), not `public/`, which contains only `.gitkeep`.
- `components/` holds shared components, `components/ui/` is shadcn-generated, and
  `app/components/` holds route-local components (currently `DashboardSidebar`).
  Don't flatten this split.

## Auth and env

- `lib/auth.ts`: Better Auth with email/password (`autoSignIn: false`), Google provider
  from `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET`, and the Mongo adapter into database
  `hireloopDB`. The Mongo client is created at module scope — reuse it, do not open a
  client per request.
- The connection string variable is `MONGODB_CLIENT_URI`. `MONGODB_URI` in
  `app/assets/server-deploy.md` is stale (that doc also describes a separate Express
  backend, not this repo).
- Base URL mismatch: the server reads `BETTER_AUTH_URL` (`lib/auth.ts`), while the
  browser client reads `BETTER_AUTH_BASE_URL` with an `http://localhost:3000` fallback
  (`lib/auth-client.ts`). Set the name the side you're working on actually reads.
- `lib/auth-client.ts` is browser-only. Server Components must use `auth.api.*` from
  `lib/auth.ts`; never import `authClient` in server code.
- `user.additionalFields`: `role` is server-controlled (`input: false`, default
  `"seeker"`) and `requestedRole` is required and user-supplied. Sign-up only records
  the request — no code promotes `requestedRole` to `role`, and no role/authorization
  policy exists.
- The sign-up form offers "Admin (request access)", but `handleSignUp` rejects anything
  except `seeker`/`recruiter`. Reconcile both sides when touching auth.
- Sign-up does not sign the user in; it `router.push`es to `/sign-in` with no `next`
  redirect handling. Sign-out lives in `components/site-header.tsx`.
- Auth feedback uses `toast` from `react-hot-toast` (root `<Toaster>` already mounted).
- `.env*` is gitignored: never read, print, or commit its values. No schema/validation
  library (Zod, Valibot, …) is installed; validate untrusted input by hand.

## Conventions and gotchas

- TypeScript strict; `@/*` maps to the repo root (`@/components/...`, `@/lib/...`,
  `@/app/...`).
- `cn` exists twice by design: `@/lib/utils` re-exports it from the `cn` npm package,
  and shadcn primitives import `cn` from `"cn"` directly. Leave generated primitives
  as-is.
- Prettier: 2 spaces, no semicolons, double quotes, es5 trailing commas, 80 columns,
  Tailwind sorting for `cn`/`cva`. Existing files are inconsistent (dashboard and auth
  code use semicolons), so match the file you edit instead of reformatting broadly.
- Tailwind v4 with tokens in `app/globals.css` (`@theme inline`, `.dark` variant); there
  is no `tailwind.config`. shadcn is `base-nova` on Base UI primitives
  (`@base-ui/react`), not Radix — check the installed `components/ui/*` before copying
  Radix-based snippets.
- `ThemeProvider` binds an unmodified `d` key to toggle theme (ignores modifiers and
  typing targets). Avoid that shortcut for new actions.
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
