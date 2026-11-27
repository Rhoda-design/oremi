---
name: content-and-i18n
description: Use whenever adding or changing user-facing text, translations, method content, or the language selector. Use when a screen has strings, when content comes from the CMS, or when a clinical statement appears in the UI.
---

# content-and-i18n

## Read first
- `docs/PRD.md` §5 Design and content principles (tone, reading level), §6.2 (French is v1.1, not v1), §13 Privacy (wording that must stay neutral).
- `AGENTS.md` for the folder where content and locale files live.

## Steps
1. Every user-facing string is an i18n key. No literal strings in components, including error messages and accessibility labels.
2. v1 ships English only, but all keys go in the locale file so French (v1.1) is a file addition, not a refactor. Do not build a French UI now.
3. Write copy in the Oremi voice: warm, clear, youthful, clinical where needed. Reading level grade 6-8. Short sentences. No jargon without a plain-words explanation next to it.
4. **Clinical content** (method facts, side effects, EC timing, eligibility wording) comes only from approved files in `content/`. Never write medical claims yourself. If the content file lacks it, insert a `TODO-CLINICAL` marker, flag it in the report, and show the placeholder as clearly unfinished.
5. Notifications, SMS and email wording must contain no health terms (privacy; see `privacy-and-discretion`).
6. Run the i18n check: no missing keys, no unused keys, no hardcoded strings (script in AGENTS.md `verify`).

## Checks
- Search the diff for string literals in JSX: zero.
- Every clinical sentence traces to a file in `content/`.
- Readability: spot-check three strings against grade 6-8.

## Stop and ask
- Copy that sounds like medical advice but has no approved source.
- Any request to add a language other than English in v1.
