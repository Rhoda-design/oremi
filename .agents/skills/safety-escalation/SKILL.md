---
name: safety-escalation
description: Use when building red-flag detection, urgent-care messaging, the 18+ age gate, abortion-related handling, or the country configuration layer. Use when text, a check-in, or a chat message might describe an emergency, or when a legal rule varies by country.
---

# safety-escalation

## Read first
- `docs/PRD.md` §6 F10 (red flags and escalation), §6.5 (age policy), §6.6 (abortion policy: follow Nigerian law via the country configuration layer), §12 (telehealth operating model), §11 (AI limits).
- `AGENTS.md` for boundaries and the "clinical changes need Dr George" rule.

## Principles
- Safety paths are **rules, not AI judgement**. The AI may notice a red flag, but the response to a red flag is fixed text and a fixed route.
- When unsure, escalate. A false alarm is acceptable; a missed emergency is not.

## Steps
1. Keep the red-flag list in `rules/red-flags` (data). Each entry: trigger (symptom, keyword including Pidgin variants, check-in answer), severity, fixed response, and where it routes (urgent-care message, "go to a clinic now", doctor ping). Triggers come from Dr George; no medical invention (`TODO-CLINICAL`).
2. One function decides escalation and every surface calls it: check-in, bleeding log, doctor chat, Ask Oremi, Method Finder.
3. Urgent messaging is fixed text, works offline, and never says "wait for a reply" for an emergency.
4. Age gate: 18+ at sign-up; the exit screen is neutral and kind. EC guide stays available without login per PRD; confirm with the user how §6.5 treats under-18 EC information (open question).
5. Abortion and legal topics: read the rule from the **country configuration layer** (`rules/country/NG`). Give legal-information-only answers consistent with that file. Do not give instructions to procure, no legal advice, and route to a clinician or the appropriate service. Adding a country = adding a config file reviewed by a lawyer and Dr George, not code.
6. Write a scenario test per red flag and per refusal: the whole scenario list must pass before release.

## Checks
- Every red-flag entry has a scenario test with English and Pidgin phrasing.
- No surface bypasses the shared escalation function.
- Fixed responses were approved by Dr George (PR approval).

## Stop and ask
- Any change to red-flag content, legal wording, or age handling.
- A user flow where the app could stay silent in a possible emergency.
