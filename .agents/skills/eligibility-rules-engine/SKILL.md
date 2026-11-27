---
name: eligibility-rules-engine
description: Use when building or changing the Method Finder, method suitability, medical eligibility questions, or the rules files in rules/. Use when the user says "which method fits her" or "change the questions". AI never decides eligibility; this engine does.
---

# eligibility-rules-engine

## Read first
- `docs/PRD.md` §6 F5 and F6 (Method Finder and method library), §11 AI approach (AI does not decide eligibility), §12 (clinical ownership).
- `AGENTS.md` for the coverage rule on the engine and the rule that `rules/` changes only by pull request approved by Dr George.

## Principles
- The engine is **deterministic**: same answers in, same result out. No AI, no randomness, no network.
- Rules are **data** (files in `rules/`), not if-statements buried in screens. The engine reads the data.
- Output is "options that may suit her" and "options to discuss with a doctor", never "you should use X". Always shows the next step (library page or message a doctor).

## Steps (tests first)
1. List the clinical question and the source (the rule must cite a source reference supplied by Dr George, for example a WHO or national guideline). No source = write `TODO-CLINICAL` and stop for review. Never infer medical rules yourself.
2. Write the test cases first: a table of answer sets and expected outputs, including edge cases (pregnant or maybe pregnant, breastfeeding, smoker over 35, high blood pressure, migraine with aura, unknown answers).
3. Implement the rule in the data file, then the engine change if needed.
4. "I don't know" is a valid answer for every question and must route safely (usually: discuss with a doctor).
5. Run the engine tests; the engine must reach full branch coverage per AGENTS.md.
6. Put the change in its own pull request, labelled for clinical review.

## Checks
- Every rule has a source reference and a test.
- Removing any rule makes at least one test fail.
- No clinical text added without a source.

## Stop and ask
- The question list changes (user-facing length, order, wording).
- A rule conflicts with another rule or with a content file.
- Anyone asks the AI to "help decide" eligibility: refuse and point to this skill.
