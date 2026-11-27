---
name: prd-to-ticket
description: Use at the start of any build task to turn a PRD feature (F1-F13) or requirement (FR-n) into one small, testable ticket. Use when the user says "build F2", "start the next piece", or gives a task with no ticket. Do not use for bug fixes under 30 changed lines.
---

# prd-to-ticket

## Read first
- `docs/PRD.md` §6 Scope (the feature and its v1 boundary), §9 Functional requirements (the FR-n rules), §15 Definition of done.
- `AGENTS.md` for size limits and the workflow. Those numbers live there; do not restate them here.

## Steps
1. Find the PRD ID (F-number and FR-number) the task belongs to. **No PRD ID = stop and ask.** Never invent scope.
2. Check the feature is not in PRD §6.2 (v1.1), §6.3 (later) or §6.4 (removed). If it is, stop and tell the user.
3. Cut the feature into pieces that fit the AGENTS.md size limits. One piece = one user-visible behaviour.
4. Write the ticket in the template below, save it as `docs/tickets/<ID>-<slug>.md`, and show it to the user before coding.

## Ticket template
```
ID: F2-01  (PRD refs: §6 F2, FR-3)
Goal: one sentence, user's words, not tech words
Screens/flows touched: (PRD §7, §8 names)
Files expected: (max per AGENTS.md)
Acceptance checks: 3-6 yes/no statements, each testable
States to cover: loading, empty, error, offline, success
Out of scope: what this piece will NOT do
Clinical or safety content involved? yes/no (if yes: Dr George review needed)
Skills to load: (names from .agents/skills)
```

## Checks before handing over
- Every acceptance check can be answered yes/no by a test or a screenshot.
- Nothing in the ticket is absent from the PRD.
- Out-of-scope list is filled in.

## Stop and ask
- The PRD is silent or two sections disagree.
- The piece needs a new dependency, table, or screen not in PRD §8.
