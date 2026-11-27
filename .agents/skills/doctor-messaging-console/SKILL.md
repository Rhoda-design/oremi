---
name: doctor-messaging-console
description: Use when building the in-app doctor messaging for users, or the web doctor console for Dr George and Dr Kate - threads, shifts, 24-hour reply promise, auto-replies, escalation, and clinician notes. Use when the user mentions "doctor chat", "console", or "shifts".
---

# doctor-messaging-console

## Read first
- `docs/PRD.md` §6 F8 (doctor messaging) and F13 (internal tools), §12 Telehealth operating model (hours, 24-hour reply, no video, no prescribing), §13 Privacy.
- `AGENTS.md` for the Next.js console conventions and boundaries.

## Rules from the PRD
- Messaging only: no video or voice calls, no prescribing, no diagnosis in chat.
- Two doctors on shifts. Target: a reply within 24 hours. Outside shift hours the user gets a clear auto-reply that says when to expect an answer and what to do in an emergency.
- Shift hours come from a config file or table, not hardcoded. They are still an open question in the PRD: use placeholders and ask the user.

## Steps
1. Data: threads and messages tables with RLS (load `supabase-schema-rls`). A doctor reads only threads assigned to her/him or in the unassigned queue; a user reads only her own.
2. User side: compose, offline draft, "sent / delivered / answered" status, auto-reply card outside hours, red-flag banner (`safety-escalation` function runs on every message).
3. Console (Next.js): queue sorted by oldest unanswered, red-flag threads pinned to the top, assign-to-me, reply, internal note (never visible to the user), mark resolved, SLA timer showing time since the user wrote.
4. Doctor sign-in needs stronger auth than users (email plus a second factor). Console is not reachable from the mobile app.
5. Audit trail: who opened which thread and when (metadata, not content).
6. Notifications to users: neutral wording (no health terms).
7. Canned replies come from `content/` and are approved by Dr George.

## Checks
- RLS test: doctor B cannot read doctor A's assigned thread unless reassigned; users cannot read others.
- Test the auto-reply outside configured hours and inside them.
- Red-flag message appears at the top of the queue in a test.

## Stop and ask
- Anything that would let a doctor see data beyond what the thread needs.
- Real doctor accounts, licence details, or real patient data (never in dev).
