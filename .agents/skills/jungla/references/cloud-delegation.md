# Cloud Delegation (`claude --cloud` now, `agy --remote-agent` later)

> 2026-12-15: Antigravity is out of quota until ~2026-12-19 (owner decision). `JUNGLA_CLOUD_BACKEND="claude-cloud"` and `JUNGLA_CLOUD_MODEL="claude-sonnet-5-5"` run cloud workers on Claude Code cloud (Sonnet, `--permission-mode auto`; `claude --cloud` needs a TTY, so the script runs it under `script`). The sections below about `agy` apply again when the backend goes back to `antigravity-remote` (and the model back to `gemini-4-neon-medium`).

Heavy ticket implementation (cloning, `bun install`, builds, typechecks, test suites, lint, and PR creation) can be delegated 100% to a Google-managed Linux cloud devbox through `scripts/cloud-worker.sh`, keeping zero local coding worktrees and zero heavy builds on the owner's Mac.

All per-project values come from `jungla.conf`, so the exact same wrapper and reference work across sibling guild repositories (`upex-dojo`, `upex-my-mentor`, `upex-soloq`) by editing only `jungla.conf`.

## Configuration (`jungla.conf`)

| Variable | Role | Example (`upex-my-mentor`) |
| --- | --- | --- |
| `JUNGLA_CLOUD_BACKEND` | Cloud execution backend (`claude-cloud` current, or `antigravity-remote` when it returns) | `"claude-cloud"` |
| `JUNGLA_REMOTE_PROJECT` | Antigravity Remote project name or ID passed to `--project` | `"upex-my-mentor"` |
| `JUNGLA_REMOTE_REPO` | Target GitHub repository (`<owner>/<repo>`) cloned inside the devbox | `"upex-galaxy/upex-my-mentor"` |
| `JUNGLA_BRANCH` | Integration base branch targeted by the worker's PR | `"staging"` |

Optional runtime overrides (env vars or CLI flags): `JUNGLA_CLOUD_TIMEOUT` (default `1800`s), `JUNGLA_CLOUD_MODEL`, `JUNGLA_CLOUD_EFFORT`.

## Usage

```bash
# Dry run: print the exact agy --remote-agent command and rendered prompt
.agents/skills/jungla/scripts/cloud-worker.sh \
  --ticket MYM-123 \
  --brief-file "$JUNGLA_STATE_DIR/runs/2026-12-14-mym-123/brief.md" \
  --dry-run

# Live run (delegates to the remote Linux devbox and opens an unmerged PR against JUNGLA_BRANCH)
.agents/skills/jungla/scripts/cloud-worker.sh \
  --ticket MYM-123 \
  --brief-file "$JUNGLA_STATE_DIR/runs/2026-12-14-mym-123/brief.md"
```

Supported flags:

- `--ticket <KEY>`: required tracker key (e.g. `MYM-123`).
- `--brief-file <path>`: required path to the 7-component brief markdown file.
- `--project <name>`: overrides `JUNGLA_REMOTE_PROJECT`.
- `--repo <owner/repo>`: overrides `JUNGLA_REMOTE_REPO`.
- `--base-branch <branch>`: overrides `JUNGLA_BRANCH`.
- `--backend <claude-cloud|antigravity-remote>`: overrides `JUNGLA_CLOUD_BACKEND`.
- `--timeout <seconds>`: max wall-clock wait before terminating (default `1800`).
- `--log-file <path>`: ANSI-stripped transcript path (default `$JUNGLA_STATE_DIR/runs/cloud-<ticket>-<ts>.log`).
- `--dry-run`: prints the exact command and prompt without launching a remote session.

## How the `agy --remote-agent` Workflow Runs

1. **CLI flag constraint (`--print` vs `-i`)**: `agy --remote-agent` does not currently support `--print` (`-p`); passing it fails immediately with `error: --remote-agent does not support --print yet` (also listed under Antigravity Remote Agents CLI limitations). Instead, `cloud-worker.sh` invokes `agy --remote-agent [--project <name>] -i "<prompt>"` (`--prompt-interactive`) inside a standard-library Python PTY runner (`pty` + `select`).
2. **Workspace trust**: If the host folder has not been trusted yet by `agy`, the PTY runner detects `Do you trust the contents` and confirms once automatically. Subsequent runs in the same checkout skip the trust prompt.
3. **Remote execution**: The remote agent clones or fetches `JUNGLA_REMOTE_REPO` inside `/home/antigravity/work/<TICKET>`, checks out `origin/$JUNGLA_BRANCH`, creates a feature/fix branch, implements the brief, runs dependency install and project verification gates inside the Linux devbox, pushes the branch, and opens ONE unmerged PR targeting `JUNGLA_BRANCH`.
4. **Completion & parsing**: The worker ends its final response with parseable lines (`PR_URL:`, `BRANCH:`, `SUMMARY:`) followed by `JUNGLA_CLOUD_DONE_<TICKET>`. The PTY runner writes the stripped transcript to `--log-file`, prints `PR_URL`, `BRANCH`, and `SUMMARY` to stdout, and exits cleanly (`0` on sentinel, `124` on timeout).
5. **Conductor verification**: El Jungla still owns verifying the opened PR (`gh pr view`, CI checks, git ancestry), Jira transitions, bridge notifications, and journal logging.

## Live Devbox Probe Results (`upex-my-mentor`)

Verified with a non-destructive read-only probe against `agy --remote-agent --project upex-my-mentor` (2026-12-14):

- **Remote project attachment**: `--project upex-my-mentor` logged `Project Not Found: Remote project upex-my-mentor not found, using this machine's default remote project` and attached cleanly to the machine's default remote devbox on the signed-in Google AI Ultra account.
- **OS / Environment**: `Linux devbox 6.18.65 #1-DevBox SMP PREEMPT_DYNAMIC x86_64 GNU/Linux` (user `antigravity`, home `/home/antigravity`).
- **Preinstalled toolchain**: `git` (`/usr/bin/git`), `gh` (`/opt/antigravity/bin/gh`), `bun` (`/usr/local/bun/bin/bun`), `node` (`/opt/nvm/current/bin/node`), `npm` (`/opt/nvm/current/bin/npm`), and `python3` (`/opt/pyenv/shims/python3`) are all preinstalled on `PATH`.
- **GitHub auth & repo access**: `gh auth status` reports an active HTTPS login as `saiotest` (`GH_TOKEN`, active account `true`). `gh repo view upex-galaxy/upex-my-mentor --json nameWithOwner,viewerPermission` returns `{"nameWithOwner":"upex-galaxy/upex-my-mentor","viewerPermission":"ADMIN"}`, and `git ls-remote https://github.com/upex-galaxy/upex-my-mentor.git HEAD` succeeds.
- **1-time UI/auth prerequisite for `upex-my-mentor`**:
  - **GitHub auth**: **None** — `saiotest` already has `ADMIN` write access to `upex-galaxy/upex-my-mentor` for clone, push, and PR creation.
  - **Named remote project (optional)**: Create `upex-my-mentor` once in Antigravity App / `antigravity.google.com` (or via `/projects` / `--new-project`) if you want a dedicated remote project instead of falling back to the machine's default remote project.
  - **Runtime env vars (if tests need them)**: Configure non-public test secrets via Antigravity Remote **Project Settings > Environment** (or `/credentials` in `agy --remote-agent`) — never pass local `.env` values through prompts or `jungla.conf`.

## Mirroring to Sibling Guild Repos (`upex-dojo`, `upex-soloq`)

1. Copy `scripts/cloud-worker.sh` and `references/cloud-delegation.md` into the repo's `.agents/skills/jungla/`.
2. Add `JUNGLA_CLOUD_BACKEND="antigravity-remote"`, `JUNGLA_REMOTE_PROJECT="<project-name>"`, and `JUNGLA_REMOTE_REPO="<owner>/<repo>"` to that repo's `jungla.conf`.
3. **1-time per-repo check**:
   - Ensure the remote project `<project-name>` exists in Antigravity (create it in Antigravity App / `antigravity.google.com` or via `/projects` inside `agy --remote-agent`; if absent, `agy` logs `Project Not Found` and falls back to the machine's default CLI project).
   - Verify the remote devbox's GitHub account has write access to `<owner>/<repo>` (`gh repo view <owner>/<repo> --json nameWithOwner,viewerPermission`).
   - If the repo requires non-public runtime env vars for tests inside the devbox, configure them via Antigravity Remote **Project Settings > Environment** (or `/credentials` in `agy --remote-agent`) — never pass local `.env` values through prompts or `jungla.conf`.
4. Smoke-test with `bash -n .agents/skills/jungla/scripts/cloud-worker.sh` and `--dry-run`.

## Fallback Backend (`claude-cloud`)

Setting `JUNGLA_CLOUD_BACKEND="claude-cloud"` (or passing `--backend claude-cloud`) routes the exact same prompt through `claude --cloud -p "<PROMPT>"` once Claude cloud billing is active, without changing any caller script or brief format.

## Guardrails

- **No secrets in config, prompts, or logs**: `jungla.conf` and `cloud-worker.sh` never read, print, or forward `.env*` files or tokens (Critical Rule #1).
- **No direct pushes to protected branches**: workers always branch off `origin/$JUNGLA_BRANCH` and open ONE unmerged PR targeting `JUNGLA_BRANCH` (never `main`).
- **One heavy cloud run per ticket**: track active runs in `$JUNGLA_STATE_DIR/state.json` `active_runs` so the same ticket is never dispatched twice.
