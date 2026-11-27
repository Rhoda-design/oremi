---
name: offline-first-data
description: Use when building anything that must work with no connection or a weak one - the EC guide, method library, check-ins, reminders, message drafts, or any data fetch, cache, or sync. Use when the user mentions "no network", "offline", or "data costs".
---

# offline-first-data

## Read first
- `docs/PRD.md` §10 Non-functional requirements (offline model, performance, size budget), §6 F2 (EC guide and method library need no login and no connection).
- `AGENTS.md` for the storage library and test commands.

## Decision tree
- Is it the EC guide, method library, or core safety text? -> **Bundled in the app**. Works with zero network, zero login.
- Is it content that changes (articles, updates)? -> Fetch when online, cache locally, show cached with a "last updated" note.
- Is it the user's own writing (check-in, bleeding log, message draft)? -> Save on the device first, sync later. Never lose it.
- Does it need a server (doctor reply, AI answer, OTP)? -> Show a clear offline state; queue the action where safe; never pretend it sent.

## Steps
1. Write the local data layer first, then the sync layer.
2. Every network call has: timeout, retry with backoff, and a visible failure state in plain words.
3. Queued actions are idempotent (safe to send twice) and show a "waiting to send" status.
4. Conflicts: the latest edit wins for the user's own data; never silently drop a record.
5. Test with airplane mode and with a throttled connection. Write a Maestro or unit test for the offline path.
6. Check app size against the budget in PRD §10 after adding bundled content.

## Checks
- EC guide opens in airplane mode on a fresh install with no login.
- A check-in saved offline appears on the server after reconnect, exactly once.
- No spinner that can run forever.

## Stop and ask
- The size budget would be exceeded.
- A feature has no sensible offline behaviour (propose one; do not choose silently).
