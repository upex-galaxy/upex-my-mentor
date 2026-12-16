---
id: project
title: 'Project instructions'
load_when: 'anything specific to this project: its own rules, conventions, exceptions and its reading of shared doctrine'
triggers: []
paths: []
---

# Project instructions

> Section `project` of the project instructions: the project-owned overlay. Every other file in `.agents/instructions/` is shared doctrine that `bun sync` keeps in step with the boilerplate; this one holds what is true only for this repository, and no sync ever touches it. A rule here may narrow a shared rule for this project and must say which one; it never silently contradicts a Critical Rule.

## Product & Architecture

- **Product:** **Upex My Mentor** (`MYM`) is a 1-on-1 mentorship marketplace connecting verified senior engineers (mentors) with students and tech professionals (mentees).
- **Stack:** Next.js 15 App Router (`src/app/`), React 19, TypeScript (strict mode), Bun runtime/package manager, Tailwind CSS 3 + shadcn/ui (`src/components/ui/`), Lucide React icons, Zod validation, Supabase (PostgreSQL + Auth + Storage), Stripe Connect Express, Resend (`@react-email/components`), deployed on Vercel.
- **Directory layout:** `src/app/` (pages & API routes), `src/components/ui/` (design system primitives using `cva` + `cn()`), `src/contexts/auth-context.tsx` (client auth state), `src/lib/supabase/client.ts` (client components), `src/lib/supabase/server.ts` (server components/route handlers), `src/types/supabase.ts` (DB types), `middleware.ts` (route protection), `vercel.json` (cron jobs: `/api/cron/process-payouts`, `/api/cron/cleanup-bookings`).
- **Domain docs:** `.context/design-system.md`, `.context/frontend-architecture.md`, `.context/api-architecture.md`, `.context/database-functional-map.md`, `.context/stripe-flow-guide.md`, and `.context/PBI/`.

## App-Specific Rules

- **Base URL helper:** Always use `getBaseUrl()` from `@/lib/urls` for redirects and links. Never reference `NEXT_PUBLIC_APP_URL` (it does not exist; `getBaseUrl()` resolves from `VERCEL_ENV`).
- **Shared Supabase database:** A single Supabase project (ref in `.agents/project.yaml` under `environments.*.db_project_ref`) is shared across local, staging, and production. Be careful with destructive SQL or seed changes.
- **Stripe Test Mode only:** This is an educational project; all environments share a Stripe Test Mode account with Connect Express mentor payouts. Never configure or use live Stripe keys.
- **Route protection:** `middleware.ts` protects all routes except `/`, `/login`, `/signup`, `/mentors`, `/mentors/[id]`, and static assets. Prefer Server Components by default; add `"use client"` only when hooks or browser interactivity are required.
- **Design system:** Compose UI from `src/components/ui/` and theme CSS variables (`bg-primary`, `text-muted-foreground`, `border-border`); never hardcode colors or raw `<button>` elements where a shadcn primitive exists.
- **Scripts:** Read `package.json` for exact commands (`dev`, `build`, `lint`, `typecheck`, `repo:gates`, `agents:compat:check`).

## Git Strategy (this repository)

`git-flow-master` reads the strategy and its policy from the `git_strategy:` block of `.agents/project.yaml`. Feature, bugfix, and chore branches target `staging` via Pull Request; `main` is promoted from `staging`.

## Project context skills

The `<aspect>-context` skills this project created (`/project-context context-skill`), one row each. The prompt hook routes a prompt that matches a row's Triggers to that skill's `SKILL.md`, and `bun run docs:check` counts a skill listed here as rostered. This file survives `bun sync`, so a row here keeps routing after every update; the shared skills section does not. Triggers are backticked, case-insensitive regexes separated by commas; write a `|` inside one as `\|`. The optional `Unless` column lists backticked section ids or project-skill slugs: when one of those rows fires on the same prompt, this row does not route, unless the prompt names this skill or a `ROUTE-SCOPE:` line names its id. Use it for a broad row, such as a persona skill, that must stay off coding prompts. Add the column to the header too, or no reader sees it.

<!-- project-skills:start -->

| Skill    | Load when                                                        | Triggers                                  | Loaded by       | Unless          |
| -------- | ---------------------------------------------------------------- | ----------------------------------------- | --------------- | --------------- |
| `jungla` | El Jungla FDE routine, ganks, watcher, or student-blocker bridge | `jungla`, `jungla-mym`, `gank`, `gankear` | Orca automation | `code-quickref` |

<!-- project-skills:end -->
