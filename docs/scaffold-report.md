# Oremi scaffold report

Built against `docs/PRD.md` v0.4 and `AGENTS.md`. Date: 27 Nov 2026.

## What exists
- **Mobile app** (`apps/mobile`): Expo SDK 58, React Native 0.88.1, TypeScript, expo-router. 46 screens, all linked (`docs/screen-map.md`, no dead ends).
- **Navigation:** Home, Learn, Ask, Care, Profile (PRD section 7).
- **Journey:** splash, language, promise, 18+ gate and under-18 exit, intent-first question, EC guide (no login), 12-method library with myths, timeline, compare, search and saved, 11-question profile, priorities, results in three groups, why this result, save, summary, Ask Oremi chat with sources, doctor inbox, compose and thread (auto-reply outside hours), check-in with symptoms and outcome, full-screen red flag, reminders, phone OTP, biometric setup, optional email, privacy centre, discretion settings, delete account, help, terms, offline demo, fibroid waitlist card.
- **Design:** black, white and grey tokens in `src/theme/tokens.ts`; pill-shaped buttons; no brand colours.
- **Shared logic** (`packages/shared`): rules engine (100% branch coverage), escalation, check-in outcome, doctor-hours, typed data.
- **Clinical data** (`rules/`, `content/`): all placeholders marked `TODO-CLINICAL`.
- **Database** (`supabase/`): migration with 10 tables, row-level security on every table, fake seed, delete-my-account function, RLS test.
- **Tooling:** ESLint, Prettier, Jest, i18n check, link check, Maestro flow file, GitHub Actions workflow.

## Proof (run on 27 Nov 2026)
- `npm run verify` (apps/mobile): lint, format, types, 21 tests, i18n (287 keys), links (46 screens) all pass.
- `npm run rls:test`: passes; fails when a table without RLS is added (checked).
- Web bundle builds; headless-browser walk-through at 320 and 390 pt widths: no layout overflow, no script errors.

## Web head, SEO and share tags (added 27 Nov 2026)
- **Dynamic title:** each screen sets the browser tab title (`src/seo/page-head.tsx`), for example "Learn | Oremi" and "The pill | Oremi".
- **Head tags:** language, viewport, theme colour, description, canonical, robots, Open Graph and Twitter tags. Site-wide tags are in `src/app/+html.tsx`; per-page tags are added to every static page by `scripts/seo.mjs`.
- **Logo, favicon, share image:** `public/` holds a placeholder logo (two linked circles on a black square), favicon (svg, ico, 32 and 48 px), Apple touch icon, 192 and 512 icons, manifest, and a 1200x630 `og-image.png`. Replace these files with the real logo.
- **LLM files:** `llms.txt`, `llms-full.txt`, `robots.txt`, `sitemap.xml` are generated into `dist/`.
- **Indexing is limited on purpose.** Only the landing page `/` is indexable. Every other page is `noindex` until Dr George signs off the clinical content (`INDEXABLE_PATHS` in `src/seo/site.ts`).
- Build: `EXPO_PUBLIC_SITE_URL=https://your-domain npm run build:web`, then `npm run seo:check`.

## What is fake or not done
- **Screens use in-memory data.** The Supabase client (`src/services/supabase.ts`) and tables exist, but screens do not read or write them yet. Data resets when the app reloads.
- **OTP is a mock** (code 000000). Real provider (Termii through Supabase hook) is next.
- **Ask Oremi is a mock adapter** with canned answers over sample content.
- **All clinical text, finder rules, red-flag triggers, check-in outcomes, under-18 and abortion wording** are placeholders (`TODO-CLINICAL`) and shown with a "Sample content" badge.
- No push notifications, no real network detection (dev switch in Profile), no on-device storage yet, no tab icons, no Figma-based visual polish.
- Doctor console (`apps/console`) and CMS are not built.

## UNVERIFIED
- Not run on a real iOS or Android device or simulator (none here). Maestro flow not run.
- RLS script on macOS; Xcode and Android Studio versions; gitleaks; latest Node LTS (22.23.5 used, meets Expo's minimum).
- Local Supabase through Docker was not run (no Docker server here); RLS was tested on a scratch Postgres 16 instead.
- 11 moderate npm audit findings (none high).

## Deviations to know
- **Prisma not used.** You asked to connect Prisma; the PRD and AGENTS.md chose Supabase. Tell me if you want to change that.
- Tabs follow PRD section 7 (Home, Learn, Ask, Care, Profile), not my earlier suggestion.
- Libraries added beyond the named stack: ESLint, Prettier, `eslint-config-expo`, `react-native-web` and `react-dom` (for web preview), `expo-system-ui`. Jest and `jest-expo` follow the PRD.

## Your to-do list
1. Run it: `cd apps/mobile && npm install && npm run ios` (or `android`, `web`).
2. Dr George supplies the rules, red flags, method content, EC guide text and check-in outcomes.
3. Lawyer and Dr George approve the under-18 and abortion wording.
4. Choose hosting region, OTP and AI providers; then connect screens to Supabase.
5. Decide whether the health profile stays on the device by default.
6. Confirm responsive defaults (phones only, portrait, 320 to 430 pt) so they go into the PRD.
