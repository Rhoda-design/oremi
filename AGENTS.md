# AGENTS.md: Oremi

## LAYER 1: Orientation
Oremi is an iOS and Android app that helps women in Nigeria choose and stay on a birth control method. It holds health data and is safety-critical.
Written against `docs/PRD.md` v0.4 (24 Nov 2026). **The PRD wins on any conflict about scope.** This file wins on how you behave.
Owner is a solo designer using Antigravity and Claude Code. Figma MCP is read-only.

| Task type | Read before starting | Pointer |
|---|---|---|
| Any task | `docs/PRD.md` header, then the section below | PRD §6 Scope, §9 Functional requirements |
| Screens, UI | Figma file, `src/theme/tokens.ts` | PRD §5 Design principles, §7 flows, §8 Screen inventory |
| Eligibility, red flags, age gate | `rules/`, `content/` | PRD §6 F5, F6, F10, §6.5, §11 AI approach |
| Data, auth, OTP | `supabase/migrations/`, `.env.example` | PRD §13 Privacy, §14 Technical approach |
| AI assistant | `src/services/ask.ts` | PRD §6 F7, §11 AI approach, §14.3 Cost control |
| Doctor messaging | `content/doctor-hours.json` | PRD §6 F8, §12 Telehealth operating model |
| Copy and content | `src/i18n/en.ts`, `content/` | PRD §5 principles, §6.2 v1.1 |
- Skills live in `.agents/skills/<name>/SKILL.md`; load the matching skill before each task. [manual]
- Figma: https://www.figma.com/design/kTMAtZ4YFqF2Pp0hYjtjhc/Hertitude (Inspiration page; Oremi foundations go in a new file).
- Debate notes `docs/Oremi-PRD-Debate.md` give rationale only; the PRD wins.

## LAYER 2: Stack and setup
| Layer | Tool | Version | Install |
|---|---|---|---|
| Runtime | Node | 22.23.5 verified; engines allow 22.13+ or 24.3+ | `nvm install` (reads `.nvmrc`) |
| Mobile | Expo SDK, React Native, React | ~58.1.0, 0.88.1, 19.3.0 | `npm install` in `apps/mobile` |
| Language | TypeScript | ~6.0.3 | same |
| Routing | expo-router | ~58.0.33 | same |
| Backend | Supabase (Postgres, auth, RLS) | supabase-js ^2.119.2 | same |
| Local data | expo-sqlite, expo-secure-store, expo-local-authentication | SDK-matched | same |
| Tests | Jest with jest-expo | 29.x with ~58.0.16 | same |
| Lint, format | ESLint 9, Prettier 3 | 9.39.x, 3.10.x | same |
| Internal web | Next.js | UNVERIFIED, not scaffolded | ask first |
| Not in v1 stack | Prisma, custom API, Redux | do not install | [ask] |
- Install Expo packages only with a version taken from `node_modules/expo/bundledNativeModules.json`. [manual]
- Prerequisites: Xcode and Android Studio versions must meet Expo's SDK 58 page; UNVERIFIED on this Mac.
- First run: `cd apps/mobile && npm install` ends with exit code 0; `npm run web` serves a page.

Commands (run from `apps/mobile` unless noted):
- Start: `npm run ios`, `npm run android`, `npm run web`.
- Lint `npm run lint`; format `npm run format:check`; types `npm run typecheck`; tests `npm test`.
- One file: `npx jest path/to/file.test.ts`. Rules coverage: `npm run test:rules`.
- Strings and links: `npm run i18n:check`, `npm run links:check` (both exit 0).
- Everything: `npm run verify` here chains lint, format, types, tests, i18n, links. From the repo root it adds the RLS test. Secret scan runs in CI.
- Database: `npm run rls:test` from repo root passes on Linux with Postgres 16; Mac run UNVERIFIED. Migrate: [ask].
- E2E: `maestro test .maestro/main-journey.yaml` UNVERIFIED, not run yet.
- Secret scan: `gitleaks detect` UNVERIFIED, not installed here.

Folders (new code goes only here):
```
apps/mobile/src/app          screens, one file per route (expo-router)
apps/mobile/src/components   shared UI; src/theme tokens; src/i18n strings
apps/mobile/src/services     OTP, AI adapter, Supabase client
packages/shared/src          rules engine, escalation, types
rules/  content/             clinical data; Dr George approves changes
supabase/migrations/         SQL only; supabase/tests/ RLS test; docs/  scripts/
.agents/skills/  .maestro/  .github/workflows/
```
- Clinical thresholds live only in `rules/` and `content/`. [grep]
- Screens contain no business logic; call `packages/shared`. [review]
- Internal web tools go in `apps/console` (not created yet). [ask]

## LAYER 3: Conventions and security
- TypeScript strict on; `@typescript-eslint/no-explicit-any` is an error. [lint]
- Function max 40 lines; file max 300 lines (ESLint `max-lines-per-function`, `max-lines`). [lint]
- No `console.log`, no empty `catch`, no commented-out code. [lint]
- Files `kebab-case.ts`; components `PascalCase`; one default export per route file only. [lint]
- User-facing text: no JSX text literals; use `t('key')` from `src/i18n`. [lint]
- Every `t()` key exists in `src/i18n/en.ts` and is used somewhere. [CI]
- Colours, spacing, radii come from `src/theme/tokens.ts`; no hex or `rgb(` outside it. [lint]
- Palette is black, white, grey only; buttons are pill-shaped (radius token `pill`). [review]
- Touch targets at least 44 pt iOS and 48 dp Android; text uses `maxFontSizeMultiplier` 2. [test]
- Offline model follows PRD §10 Non-functional requirements; EC guide and library need no network. [test]
- Eligibility, red flags, age gate and legal policy are written test-first; each bug fix adds a test. [test]
- `packages/shared/src/rules.ts` keeps 100% branch coverage. [test]
- All AI calls pass through `src/services/ask.ts`; prompts live in versioned files. [grep]
- Secrets only in env vars; `.env*` git-ignored; `.env.example` lists names only. [CI]
- Row-level security on every table; the RLS test fails if one lacks it. [test]
- No health data, phone, email or message text in logs, analytics or crash reports. [grep]
- Fake data only: names "Test User", numbers `0800-000-0000`. [grep]
- Dependencies are exact or SDK-matched; each new one needs approval. [ask]
- AI-agent practices: PRD §14.2 Building with an AI agent. OTP and AI limits: PRD §14.3.

## LAYER 4: Boundaries
**ALWAYS**
- Run `npm run verify` before saying "done"; paste its last 10 lines. [manual]
- Cite a PRD ID (F-number or FR-number) for every change. [manual]
- Keep each piece within 5 files and 200 changed lines. [review]
**ASK FIRST** (format: what, why, risk, how to undo)
- Deleting or moving files; any database migration, reset, seed or policy change.
- Adding or upgrading a dependency; touching `.github/` or build config.
- Changing auth, OTP, AI prompts or guardrails, or notification text.
- Editing `rules/` or `content/` (Dr George approves by pull request).
- `git push`, force push, rebase, branch deletion; any call to staging or production.
- Using any MCP server other than read-only Figma, or new network hosts.
**NEVER**
- Commit, print or push a secret; if found, stop and recommend rotation. [CI]
- Build outside the PRD. No PRD ID means stop and ask. Removed or deferred: partner sharing (§6.4), community, period tracker, video, French UI (§6.2, §6.3), under-18 access (§6.5). [review]
- Invent clinical content (eligibility, red flags, effectiveness, dosing, abortion answers); write `TODO-CLINICAL` and ask. [grep]
- Use real user data, or install Prisma. [review]
- Skip or weaken tests, disable a lint rule to pass, or use `--no-verify`. [review]
- Say "done" without command output. [manual]

## LAYER 5: Workflow
1. **Start.** Read the context files for the task type. Restate task, PRD IDs and acceptance checks in 3 lines. Ask about unknowns before planning.
2. **Plan.** Numbered plan, at most 10 steps: files, tests, risks. Wait for "go". Skip the wait only for a change of 30 changed lines or fewer in one file.
3. **Build one piece.** One requirement or one screen per piece. Stop and report; do not start the next without "go".
4. **Done loop (max 3 rounds).**
   - Run `npm run verify`.
   - On failure, fix the cause and rerun; never weaken a test.
   - Check the feature list in PRD §15 Definition of done, item by item.
   - Check Layer 4. After round 3, stop and report the blocker.
   - Same problem failing 5 times in a row: stop, list each attempt, ask me.
5. **Report, in this order:** Done, PRD refs, Files changed, Commands run (last lines), Not verified, Risks and questions, Proposed next piece.
6. **Self-update.** End each task with "AGENTS.md changes proposed:" and a diff or "none". Triggers: command or version changed, folders changed, PRD section renamed, same mistake twice. Never edit this file unapproved; if an edit passes 149 lines, propose a deletion.
