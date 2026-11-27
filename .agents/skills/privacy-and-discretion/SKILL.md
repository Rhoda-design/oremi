---
name: privacy-and-discretion
description: Use when a change touches personal or health data, logging, analytics, notifications, app icon or name, screenshots, app lock, consent, data export or deletion, or data leaving Nigeria. Use when the user mentions "privacy", "discreet", "NDPA", or "delete my data".
---

# privacy-and-discretion

## Read first
- `docs/PRD.md` §13 Privacy, legal and compliance (NDPA 2023 and the GAID obligations, cross-border transfers, DPIA), §6 F11 (privacy and discretion features), §5 principles.
- `AGENTS.md` for the secrets rules and the "never log personal data" rule.

## Two jobs
**A. Protect data (law and trust).**
**B. Protect the user from people around her (discretion).**

## Steps
1. For every data field added: name the PRD requirement, the purpose, how long it is kept, who can see it. Collect nothing else.
2. Consent: analytics and AI-with-text are opt-in, in plain words, withdrawable in settings.
3. Analytics events carry no identifiers and no free text; health content never goes in an event name or property (PostHog setup per AGENTS.md).
4. Logs, crash reports, and error messages never contain phone, email, message text, or health answers. Add a test or lint check that scans for those patterns.
5. Discretion features per F11: neutral app name and icon option, app lock (Face ID/PIN) before content, hidden previews in the app switcher, neutral notification and SMS text, no health words on the lock screen.
6. Delete my account: removes her data from the database, storage, and backups on the documented schedule; a test proves related rows are gone. Data export: she can get her own data.
7. Cross-border: data is stored outside Nigeria (Supabase EU region is the recommendation). Do not claim compliance. List the open items for the data protection adviser: transfer mechanism, DPIA filing, records of processing. The on-device health profile option is an open user decision; do not implement until decided.

## Checks
- Grep the diff for logging calls that include user fields: none.
- Notification and SMS strings reviewed for health words: none.
- Delete-account test passes.

## Stop and ask
- Any new third party that receives user data.
- Any change to consent wording, retention, or where data is stored.
- Any claim about legal compliance: this is for the adviser and lawyer, not the agent.
