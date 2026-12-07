<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# HireLoop Client: Agent Instructions

## Project overview and current scope

HireLoop is a job-search and recruiting product in development. This repository is its Next.js web client. The implemented app currently consists primarily of a marketing landing page, shared navigation and theme support, placeholder sign-in/sign-up pages, and a Better Auth endpoint. Product requirements and deployment notes under `app/assets/` describe intended or reference work; they are not proof that those features or services have been implemented.

Keep project documentation factual. Before building on an area, inspect its current routes and modules. In particular, do not assume that job listings, dashboards, recruiter workflows, payments, uploads, email, or general application APIs exist: they are not currently implemented in the app source.

## Tech stack and commands

- Next.js `16.4.6` App Router, React `19.3.1`, TypeScript 5 with strict checking.
- Tailwind CSS v4, `tw-animate-css`, shadcn conventions (`base-nova`, RSC), Base UI primitives, `class-variance-authority`, `clsx`, `tailwind-merge` (through the `cn` package), and Lucide icons.
- Better Auth `1.7.29` with the MongoDB adapter and MongoDB Node driver. `next-themes` provides theme state.
- npm is the package manager; `package-lock.json` is tracked.

Available commands:

- `npm run dev` — development server.
- `npm run build` / `npm run start` — production build and server.
- `npm run lint` — ESLint with Next core-web-vitals and TypeScript configurations.
- `npm run typecheck` — `tsc --noEmit`.
- `npm run format` — Prettier writes only `**/*.{ts,tsx}`.

There is no test script or test configuration in the current package. Do not claim tests exist or passed unless they have actually been added and run. Run checks appropriate to the change and report their actual results.

## Repository structure

- `app/` — App Router routes, root layout, global CSS, route handlers, local visual assets, and non-code project reference documents.
  - `app/page.tsx` — landing route, currently renders `SiteHero`.
  - `app/layout.tsx` — root HTML/body shell, local font setup, global header, theme provider, and global styles.
  - `app/(auth)/sign-in/page.tsx` and `app/(auth)/sign-up/page.tsx` — current auth route group pages; currently placeholders.
  - `app/api/auth/[...all]/route.ts` — Better Auth GET/POST catch-all handler.
  - `app/globals.css` — Tailwind import, theme tokens, and base styles.
  - `app/images/`, `app/logos/` — image assets imported by UI components.
  - `app/assets/` — product requirements, deployment notes, and motion reference material; these are documentation, not implemented features.
- `components/` — shared UI and feature components (`site-header.tsx`, `site-hero.tsx`, `theme-provider.tsx`, and `ui/button.tsx`).
- `components/ui/` — reusable shadcn-style UI primitives.
- `hooks/` — reserved for hooks; currently contains no application hook implementation.
- `lib/` — Better Auth server/client setup and `cn` utility export.
- `public/` — public static assets; currently only a placeholder is present.
- Root config: `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `components.json`, `.prettierrc`, `package.json`.

TypeScript alias `@/*` maps to the repository root. The shadcn aliases map components to `@/components`, UI to `@/components/ui`, utilities to `@/lib/utils`, and hooks to `@/hooks`.

## Architecture and coding standards

- Use the App Router. Keep route-specific UI/data close to its `app/` route and reusable visual components in `components/`; keep shared non-UI helpers and integrations in `lib/`.
- Follow the installed Next.js documentation, not remembered APIs. Read the relevant local guide under `node_modules/next/dist/docs/` before implementing or changing Next.js behavior. For App Router work, the local guides on project structure, server/client components, data fetching or mutations, route handlers, caching, and error handling are useful as applicable.
- Pages and layouts are Server Components by default. Add `"use client"` only at the smallest boundary that needs state, effects, event handlers, or browser APIs. Keep secrets, database access, and privileged work on the server; pass only serializable, safe data to client components.
- Use TypeScript and preserve strict typing. Avoid `any` and unsafe casts; validate untrusted input at the boundary instead of trusting a client-side type.
- Match the surrounding file style. The configured Prettier style is two spaces, no semicolons, double quotes, trailing commas as `es5`, 80-column print width, and Tailwind class sorting. Existing files are not perfectly uniform; format files you touch without broad unrelated churn.
- Prefer the `@/*` aliases for internal imports. Prefer `cn` from `@/lib/utils` in new application code. The generated `components/ui/button.tsx` currently imports `cn` directly from `cn`; avoid unrelated edits to generated primitives and keep any touched file internally consistent.
- Keep components focused, name exported components and helpers clearly, and use stable data keys when rendering lists. Avoid introducing a state or data library unless the feature needs it and the dependency is approved by the project direction.

## Pages, components, and UI

- The current root layout mounts the sticky `SiteHeader` on all routes, plus `ThemeProvider`. Account for that shared shell when adding pages (and choose a route-group layout strategy only when there is a concrete UX reason).
- Preserve responsive behavior and semantic HTML. Use links for navigation and buttons for actions; give inputs associated labels, provide accessible names for icon-only controls, retain visible keyboard focus, and use appropriate heading order.
- The header uses `usePathname` and client state for its mobile menu, so it is a Client Component. Keep other page/marketing content server-rendered unless interactivity requires client code.
- Use `next/image` for local images and provide meaningful alternative text for informative images; decorative images should have empty alt text and be hidden from assistive technology as appropriate. Use `next/link` for internal navigation.
- Keep design tokens and base styling in `app/globals.css`; the site currently combines CSS custom properties with Tailwind utility classes and a dark visual design. Avoid adding a second styling system.
- Shared UI follows the project’s shadcn `base-nova` and Base UI setup. Add or adapt primitives consistently, and inspect generated output before adopting CLI changes.
- The theme provider uses `next-themes` (`attribute="class"`, system default) and a global `d` key to toggle themes, ignoring modifier combinations and typing targets. Consider this behavior when adding keyboard shortcuts or editable controls.

## APIs, data, and validation

- The only current application route handler is `app/api/auth/[...all]/route.ts`, which delegates GET and POST to `toNextJsHandler(auth)`. There is no general jobs, company, dashboard, payment, or profile API/data layer yet.
- For new HTTP endpoints, use App Router `route.ts` handlers and the Web `Request`/`Response` APIs as documented in this installed Next.js version. Keep handlers small and move reusable domain/database logic into server-only modules under `lib/` (or an intentional domain module if the codebase grows).
- Treat request bodies, query parameters, headers, cookies, uploaded files, and external provider responses as untrusted. Validate types, required fields, ranges, and allowed values server-side before writes or privileged actions. No validation library is currently installed; do not claim Zod or another schema library is in use. If validation complexity warrants a new dependency, confirm the project’s dependency approach first.
- Return appropriate HTTP status codes and avoid exposing stack traces, secrets, database details, or internal exception messages in API responses. Keep response shapes predictable and document them alongside the route or shared type.
- No general-purpose application database model or repository exists. MongoDB is currently configured as the Better Auth persistence adapter only. Do not invent collections or claim existing domain persistence; establish schemas, indexes, ownership rules, and migration/rollout needs when implementing real domain data.

## Authentication, authorization, and database

- `lib/auth.ts` creates Better Auth with email/password enabled, Google OAuth configured from `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`, and the MongoDB adapter. The current Mongo client URI is hardcoded as `mongodb://localhost:27017/database`; it is not currently read from `MONGODB_URI`.
- The auth route is mounted at `/api/auth/[...all]`. `lib/auth-client.ts` creates a Better Auth React client and exports `signIn`, `signUp`, and `useSession`. The current sign-in/sign-up pages are empty placeholders; working page forms and role flows should not be assumed.
- Current auth wiring has mismatches to account for when working in this area: the header links to `/login` and `/register`, while the existing route pages are `/sign-in` and `/sign-up`; and `lib/auth-client.ts` calls `createAuthClient` once for `authClient` and again when destructuring the helper exports. Its configured browser base URL uses `BETTER_AUTH_BASE_URL`, while the server config uses `BETTER_AUTH_URL`. Inspect and resolve these deliberately when implementing or repairing auth flows; do not silently assume the paths or client configuration already match.
- There is no implemented application authorization or role/permission policy yet. When adding protected pages or mutations, enforce authentication and authorization on the server for every request and resource; client-side visibility or redirects alone are not access control. Check ownership and role permissions at the point of data access/mutation.
- Keep server auth configuration separate from browser auth helpers. Never send OAuth secrets, Better Auth secrets, session tokens, or database credentials to client components or public environment variables. Use only documented server environment variables and handle missing required configuration explicitly when introducing it.
- `.env*` files are ignored by Git. Never read out, paste, commit, or include their values in logs or generated documentation. Environment variable names may be documented; secret values must not be.
- Reuse a deliberate Mongo client lifecycle for new server-side database access rather than opening a new connection per request. Before changing auth persistence, inspect the installed Better Auth and Mongo adapter documentation and preserve the existing auth route integration.

## Security, error handling, and observability

- Apply least privilege to all server operations and protect sensitive account, applicant, recruiter, and company data. Do not trust client-supplied user IDs, role names, ownership claims, or payment state.
- Avoid unsafe HTML injection. Escape/render user-provided content as text unless a vetted sanitization step is required. Validate and constrain redirects, uploads, and external URLs if those features are implemented.
- Do not log credentials, cookies, authorization headers, OAuth tokens, session contents, or personal data. Keep errors useful to operators while returning safe, non-sensitive messages to users.
- Handle expected failures explicitly at the relevant boundary: field validation, auth failures, missing records, conflicts, and provider/database outages. For App Router UI failures, use the current Next.js error/not-found conventions and consult the local guide before adding `error.tsx`, `not-found.tsx`, or recovery flows.
- There is currently no shared application error model or logging/monitoring integration. Add one only as part of a feature that needs it; do not imply a monitoring service is configured.

## Testing and change verification

- No automated test framework or test command is configured. Do not introduce tests into a framework that is not installed without first selecting and configuring an approach appropriate to the repo.
- For code changes, run relevant existing checks (`npm run lint`, `npm run typecheck`, and/or `npm run build`) when practical, and state exactly what ran and whether it passed. Do not report unrun checks as passing.
- For UI changes, inspect the affected routes at relevant viewport sizes when browser tooling is available; include accessibility and responsive behavior in review. For auth/API changes, verify both expected and rejected/unauthenticated cases using a safe local setup.
- Do not modify source files, run formatters, or generate artifacts unrelated to the requested task. Keep diffs scoped and review `git diff` before finishing.

## AI agent workflow

- Read this file before project work. Treat the checked-in code as the source of truth when it differs from requirements, design references, deployment notes, or stale comments; call out the difference instead of documenting an intended feature as implemented.
- Do not modify `.env*`, secrets, generated build output, or unrelated files. Never expose local secret values in tool output or responses.
- Before coding, inspect the relevant route/component/library and the matching guide in the installed Next.js docs. Follow current repo conventions and avoid speculative architecture or dependencies.
- Make the smallest complete change that satisfies the task. Preserve unrelated user changes and generated conventions. Do not rewrite auto-generated blocks or config as cleanup.
- Do not send messages, publish, deploy, or make external service changes unless the user explicitly authorized that action.
- At completion, summarize what changed, identify important limitations, and report verification accurately. Do not claim a feature, test, or integration exists unless confirmed in this repository and actually exercised where relevant.
