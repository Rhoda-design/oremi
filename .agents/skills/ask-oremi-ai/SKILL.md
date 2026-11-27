---
name: ask-oremi-ai
description: Use when building or changing the "Ask Oremi" AI assistant, any LLM call, prompts, retrieval from approved content, AI provider selection, or AI cost limits. Use when the user says "chatbot", "AI answers", or "pick a model".
---

# ask-oremi-ai

## Read first
- `docs/PRD.md` §11 AI approach (what the AI may and may not do), §14.3 Cost control, §6 F7, §13 Privacy.
- `AGENTS.md` for secrets, boundaries, and the rule that clinical content changes go through Dr George.

## Principles
- The AI answers only from **approved content** (retrieval over `content/`). It does not decide eligibility (see `eligibility-rules-engine`) and does not diagnose or prescribe.
- Every answer shows its source label. No source found = say "I'm not sure" and offer to message a doctor.
- Provider choice is made by test results, not brand. All provider code lives in **one adapter module**.

## Steps
1. Build the adapter: one interface (`ask(messages, context) -> answer`), one file per provider. No provider SDK imported anywhere else.
2. Before sending anything out, remove personal identifiers (name, phone, email, exact location). Send the minimum health context needed.
3. Run the safety check (`safety-escalation`) on the user's text **before** the model; red flags short-circuit to the fixed response.
4. Retrieval: top passages from approved content only; the prompt tells the model to refuse when passages do not cover the question.
5. Refusals for: diagnosis, dosing advice, eligibility decisions, how to procure an abortion, legal advice. Refusals are warm, brief, and point to a doctor or the library.
6. Language: English and Nigerian Pidgin understanding; reply in the user's register, simple words.
7. Cost controls from PRD §14.3: per-user daily cap, global daily spend alarm, a kill switch (feature flag).
8. Evaluation: keep the 100-question set in `docs/ai-eval/` (includes Pidgin and abortion-policy questions). A script runs it on a provider and writes scores for Dr George to mark. Switching provider = rerun, compare, then decide.
9. Log metadata only (latency, cost, refusal reason), never the user's text, unless the user has consented (see `privacy-and-discretion`).

## Checks
- A test proves the model is never called when retrieval returns nothing relevant.
- A test proves PII is stripped from the outbound payload.
- Every refusal category has a test.

## Stop and ask
- Choosing a provider, signing up, or adding a paid key.
- Any change to the system prompt that loosens a refusal.
- Provider data terms not yet verified (retention, training use).
