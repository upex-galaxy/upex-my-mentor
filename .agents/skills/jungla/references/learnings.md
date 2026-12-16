# The Jungla's learnings (live skill)

One dated entry per learning, newest at the end: what turned out false, the trap that cost time, the question you could not route. Confirmed twice -> move it into the file it belongs to and mark it `promoted`. Never rewrite an owner decision here; propose it in the channel.

Format: `## AAAA-MM-DD · <title>` then what happened, the evidence, and what to do next time.

## 2026-12-15 · A shared environment block is already someone else's owner item

`#jungla-mym` cannot be created by the bot (`ERROR conversations.create: restricted_action`), so the first reaction was to open an owner request through `bot:Aurora`. Her answer (`msg_74c1291fa6d4`): she already holds one owner item covering `#jungla-mym`, `#jungla-dojo` and `#jungla-soloq`, and asked not to escalate it again. The request was duplicated, not wrong.

The two other blocks of the same family behaved differently, which is the useful part: the Supabase PAT closed itself, the MCP answers again with no owner request at all.

Next time: before sending an owner request for an environment block, read `orca bot item list --bot Aurora` and assume a shared surface (a channel family, an account, a credential) is covered by one guild-wide item. A block that resolves itself needs a journal line, not a request. When a block is shared with the sibling Junglas, the item belongs to the shared surface, not to this project.

## 2026-12-15 · The claude-cloud wrapper is fire-and-forget

`cloud-worker.sh` on `claude-cloud` only creates the cloud session and exits 0 with its URL; it prints no `PR_URL` or sentinel. The first run also failed until the wrapper dropped `--print` (PR #106). Next time: after launching, poll the PR or branch with `gh` at each wake-up, and treat 60 minutes without a push as stuck. `claude stop` cannot stop a cloud session; it is stopped from claude.ai/code.

## 2026-12-15 · EDD screenshot evidence needs a signer on the base

`app-screens` has no `cmd` in `.agents/project.yaml` and `bun run edd attest` needs a key in `.agents/edd/allowed_signers` at the base, which staging lacks. A cloud worker cannot produce that evidence, and it spent 100 minutes silent before the cause was found. Next time: read `bun run edd plan` and check `allowed_signers` before dispatching an evidence run.

## 2026-12-15 · A DB approval arrives as an item, the tool may be down

The owner answer to a migration confirmation arrived through an orchestration message; the approval was read back with `orca bot item show` before acting. The claude.ai Supabase connector had a maintenance window that morning while the repo `supabase` MCP had no token, so the migration waited until the window ended. Next time: retry the connector at the next slot instead of looking for another route. This repo has no `supabase/migrations` folder, so a DB change leaves no repo file; the ticket comment is its record.
