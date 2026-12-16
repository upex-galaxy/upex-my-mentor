# Proactive missions and recurring duties

When no gank is waiting and no heavy worker is running, the watcher's `PROACTIVE` slot gives you one block of work (routine Phase 2). You take the first mission with `status: ready` in `state.json` `missions` and do **one slice**: one worker (OpenCode free/cheap agent in its own worktree), or about an hour of your own reading and writing. A slice ends with a journal line and, when it produced something, a commit, a PR, a Jira item or a channel post.

## Initial backlog (Upex My Mentor · MYM)

Copied into `state.json` `missions` on the first day.

| Id | Mission | Status | Notes |
| --- | --- | --- | --- |
| m1 | Design system alignment | ready | Align screens and components with `.context/design-system.md` and `src/components/ui/` shadcn primitives and theme tokens (no hardcoded colors or raw `<button>` where a primitive exists). Slice = one screen or component family, as a ticket and its PR to `staging`. |
| m2 | Unblock stories waiting for refinement | ready | Audit `MYM` backlog stories missing acceptance criteria or design details; refine via `/product-management` or `/design-system`. |
| m3 | Finish half-built features | ready | Cross-check `.context/frontend-architecture.md`, `.context/api-architecture.md` and open `MYM` epics; one story per slice. |
| m4 | Stripe Connect Express & payouts hygiene | ready | Validate checkout, webhooks, and `/api/cron/process-payouts` against `.context/stripe-flow-guide.md`. **Test Mode only** (educational project: never configure or use live Stripe keys; escalate any account/billing decision to `bot:Aurora`). |
| m5 | Propose `staging` -> `main` promotion | ready | Prepare the release PR body and risk list; **the final yes is the owner's** via `bot:Aurora` (Critical Rule #4). Never push `main`. |
| m6 | Process debt & status-lag hygiene | ready | Verify stories in advanced Jira statuses have matching code on `origin/staging` (G3 code gate); keep `supabase/migrations/` and `.context/` in sync. |
| m7 | Wednesday sprint review in the channel | ready | Every Wednesday: blocked stories, defects, stories ready, PO decisions taken, so the owners can veto. Posted at the Phase 4 close (routine step 5). |

## Recurring duties

These are not missions with an end; they run on their own clock.

- **Student stock (Q2).** Keep about `JUNGLA_STOCK_TARGET` (20) stories open for students (`JUNGLA_STOCK_JQL`), adding about 10 per week: `/autonomous-delivery discovery` within its `discovery_definitions` cap per run, so about one run per weekday. New stories include refinements and refactors (design, features), split into epics and stories per `/product-management`. Students also clone past stories, so not every new story is taken; count, do not guess. Record `stock.last_discovery`.
- **DB audit (D6 B).** Once a day: data that breaks the app on `JUNGLA_SUPABASE_REF` (orphan rows, broken FKs the app assumes, rows that fail a CHECK the code relies on, stuck bookings or sessions). Read-only first; what you change goes to the journal with the exact SQL. Remember: `JUNGLA_SUPABASE_REF` is shared across local, staging, and production—be careful with destructive SQL.
- **DB cleanup.** Weekly or when the audit asks for it: test data students left behind that slows or breaks the app. Never delete schema-defining fixtures or seed data the tests rely on.
- **G4 sweep.** Once a day (`references/ganks.md` § G4).
