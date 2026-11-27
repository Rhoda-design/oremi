---
name: release-readiness
description: Use before any build goes to testers or the App Store / Google Play, and when the user asks "are we ready to ship" or "what is left for launch". Runs the definition-of-done checklist from the PRD and reports gaps.
---

# release-readiness

## Read first
- `docs/PRD.md` §15 Definition of done (the checklist), §10 Non-functional requirements (performance, size, offline), §13 Privacy/legal, §22 Risks.
- `AGENTS.md` for the `verify` command and CI.

## Steps
1. Run `verify` locally and confirm CI is green on the release branch.
2. Walk the PRD §15 list line by line. For each item write: pass, fail, or not checked, and the evidence (test name, screenshot, report path). No evidence = not checked.
3. Measure against §10 numbers: cold start, app size, offline EC guide. Test on a real low-cost Android phone as well as the iPhone; emulator results alone do not count.
4. Run `ui-verification` for every changed screen.
5. Safety gate: all safety scenarios pass (`safety-escalation`), the AI evaluation score has been reviewed by Dr George (`ask-oremi-ai`), and `rules/` and `content/` changes in this release are all approved.
6. Privacy gate: no new data fields without a note, delete-account works, no secrets in history (gitleaks), `npm audit` clean at the failing level.
7. Non-code gate (the user owns these): store accounts and entity, privacy policy and terms published, data protection adviser sign-off and DPIA status, doctor licences and shift schedule, support contact. Mark each as done / open.
8. Write `docs/releases/<version>.md`: what changed, checklist results, known issues, rollback plan.

## Output
A go / no-go summary with three lists: blockers, risks accepted by the user, and done. You give the recommendation; the user decides.

## Stop and ask
- Any blocker open. Do not submit to the stores yourself.
- Any checklist item you cannot verify from the repo.
