# The Jungla's learnings (live skill)

One dated entry per learning, newest at the end: what turned out false, the trap that cost time, the question you could not route. Confirmed twice -> move it into the file it belongs to and mark it `promoted`. Never rewrite an owner decision here; propose it in the channel.

Format: `## AAAA-MM-DD · <title>` then what happened, the evidence, and what to do next time.

## 2026-12-15 · A shared environment block is already someone else's owner item

`#jungla-mym` cannot be created by the bot (`ERROR conversations.create: restricted_action`), so the first reaction was to open an owner request through `bot:Aurora`. Her answer (`msg_74c1291fa6d4`): she already holds one owner item covering `#jungla-mym`, `#jungla-dojo` and `#jungla-soloq`, and asked not to escalate it again. The request was duplicated, not wrong.

The two other blocks of the same family behaved differently, which is the useful part: the Supabase PAT closed itself, the MCP answers again with no owner request at all.

Next time: before sending an owner request for an environment block, read `orca bot item list --bot Aurora` and assume a shared surface (a channel family, an account, a credential) is covered by one guild-wide item. A block that resolves itself needs a journal line, not a request. When a block is shared with the sibling Junglas, the item belongs to the shared surface, not to this project.
