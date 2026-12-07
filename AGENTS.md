<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Repo notes (hireloop-client)

## Commands (npm; `package-lock.json` present)
- `npm run dev` — Next.js dev server
- `npm run build` / `npm run start`
- `npm run lint` — ESLint (`eslint`, flat config extends `eslint-config-next` core-web-vitals + TS)
- `npm run typecheck` — `tsc --noEmit`
- `npm run format` — Prettier write for `**/*.{ts,tsx}` only

No test script/config is defined.

## Structure / conventions
- Next.js App Router in `app/` (`app/layout.tsx`, `app/page.tsx`, global styles in `app/globals.css`). `next.config.ts` is default/empty.
- Shared UI: `components/ui/` (shadcn, style `base-nova`, RSC, lucide icons; config in `components.json`). Add components with `npx shadcn@latest add <name>`.
- Aliases (`tsconfig.json` + `components.json`): `@/*` -> repo root; `@/components/ui`, `@/lib`, `@/hooks`.
- Styling: Tailwind v4 via `app/globals.css` (`@import "tailwindcss"`, `tw-animate-css`, `shadcn/tailwind.css`; theme tokens in CSS variables). Prettier: no semicolons, double quotes, `prettier-plugin-tailwindcss` (`tailwindStylesheet: app/globals.css`, `tailwindFunctions: ["cn","cva"]`).

## App-specific quirks
- `components/theme-provider.tsx` wraps `next-themes` (`attribute="class"`, system default) and registers a global `d` hotkey to toggle dark/light (ignored when typing or with modifiers). `app/layout.tsx` mounts it.
- `lib/auth.ts` configures `better-auth` with `mongodbAdapter` (Mongo client hardcoded to `mongodb://localhost:27017/database` in code), email/password enabled, and Google provider. Expected env: `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`. There is no `app/api` auth route yet.
- `.env*` is gitignored; never commit secrets. A local `.env` may exist.
- `lib/utils.ts` re-exports `cn` from the `cn` package (`cn(...)` API), while `components/ui/button.tsx` imports `cn` directly from `"cn"`. Prefer `@/lib/utils` for new code and keep imports consistent when touching existing files.
