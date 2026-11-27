# Product Requirements Document (PRD)

**Product:** Oremi (working name; Yoruba "Ọ̀rẹ́ mi", "my friend") — formerly "Bloom: Beyond The Pill"
**Version:** 0.4 (Draft)
**Author:** Product owner / designer (solo)
**Date:** 24 November 2026
**Status:** Draft for review

> **How to read this document**
> **[ASSUMPTION]** = my best guess where information is missing. **[DECISION NEEDED]** = needs your input. Everything else is confirmed by you or came out of the scrutiny debate (`Oremi-PRD-Debate.md`).

### What changed in v0.4
- One primary and one secondary persona; new job-to-be-done problem statement.
- Goal ladder with a north-star metric and safety and trust metrics.
- **Emergency contraception and the method library work without an account.**
- **Intent-first home** ("What brings you here?").
- **Async doctor messaging only** (no video, no prescribing), with a defined operating model.
- Doctor console and content admin added as v1 deliverables.
- French UI moved to v1.1; partner sharing removed; email made optional and progressive.
- Age policy (18+), abortion policy (Nigerian law, country-specific content layer), and AI-agent build practices added.
- Flows, screen inventory, definition of done, distribution, and team and skills sections added.

### Decisions confirmed by you
| Topic | Decision |
|---|---|
| Doctor access | Message-based only; a doctor answers messages directly |
| Clinical reviewer | **Dr George**, online 9am–5pm weekdays and 12pm–6pm weekends |
| Doctors answering messages | **Dr George and Dr Kate**, working in shifts |
| Reply time promise | **Within 24 hours** |
| Age | App is for users **18 and over only** |
| Abortion-related questions | Follow **Nigerian law** for Nigerian users; follow each country's national law when Oremi opens to other countries |
| Cost to users | **Everything free, including OTP sign-in** |
| Build approach | You will code with an **AI agent** |
| Mobile app | React Native with Expo (TypeScript) |
| Backend | **Supabase** (Postgres, auth, row-level security, storage) |
| Internal web tools | Next.js (TypeScript): doctor console, content admin, impact dashboard |
| Not chosen for v1 | Prisma with a custom API (considered; Supabase is safer by default for a solo builder handling health data) |
| Dev machine | MacBook Pro and iPhone; a low-cost Android phone is still needed for testing |
| Agents and tools | Antigravity and Claude Code; Figma MCP only for now |
| Source control | Solo, GitHub, one repository (monorepo), pull requests, Conventional Commits |
| Recommended, verified at setup | Latest Node LTS; Supabase Cloud in a European region (latency-tested from Abuja); Termii via Supabase's Send SMS hook; Sanity; Maestro; PostHog (anonymised); GitHub Actions; gitleaks |
| Platforms | iOS and Android, no web app for users |
| Tone | Warm, clinical and youthful |
| Name | Oremi (working) |

---

## 1. Summary

A private, AI-guided contraception companion for women in Nigeria. Oremi helps a woman understand her options, choose a method that fits her health and life, manage side effects so she can stay on a method that works, and message a real doctor when she needs one.

**One-line positioning:** *A private companion that helps you choose a birth control method, stay on it, and talk to a doctor.*

**Brand idea:** Oremi is your private, knowledgeable friend for reproductive health. The "friend" idea shapes the AI assistant's voice: warm, honest, non-judgmental, backed by clinicians. **[TBD]** Tagline to be developed in brand work.

This is a rebuild and rebrand of the 2024 "Bloom" concept. It shifts from a general women's health app to **method choice, side-effect support, and clinical connection**, because those are the outcomes that matter to users and to reproductive health organisations.

---

## 2. Background and problem

### 2.1 Context
- Nigeria's modern contraceptive prevalence is roughly 15%, well below the national target of 27% by 2030, with contraceptive commodity funding gaps.
- Many women choose a method with little personalised guidance and stop when side effects are dismissed or misunderstood.
- Reported figures show many married women lack autonomy in sexual and reproductive health decisions, so privacy and safety design matter.

### 2.2 Evidence from our own research (directional only)
From a survey of 14 respondents in North Central Nigeria (all had used a method):
- 35.7% said finding the right method was **not** easy.
- 35.7% chose at **random**, 35.7% relied on friends and family, 35.7% on health workers, 21.4% on internet search.
- Side effects reported: body size changes (35.7%), heavy bleeding (28.6%), headaches (28.6%), plus single cases of hypertension, abnormal blood pressure, a two-year absence of periods, and a pregnancy while on a method.
- 21.4% did not think health workers counsel accurately.
- 71.4% would like an app guiding them on their pain points.

**Limitations:** tiny sample, existing users only, one region. These are hypotheses to validate (Section 16).

### 2.3 Problem statement (job to be done)
*When I'm thinking about contraception, I want to know which options are safe and right for me, without being judged, so I can choose one and stick with it.*

### 2.4 What Oremi owns, and what it does not
| Oremi owns | Oremi does not own |
|---|---|
| Decision support and method choice | Commodity supply and stockouts |
| Plain-language education and myth-busting | Diagnosis |
| Side-effect guidance and when to see a doctor | Prescribing (by AI or in v1 by doctors in-app) |
| Warm handoff to a real doctor by message | Emergency care |

---

## 3. Goals, metrics, and non-goals

### 3.1 Goal ladder
| Level | Goal | Metric | Placeholder target |
|---|---|---|---|
| User | "I found what I needed" | "Did this help?" yes-rate after a session | 70% |
| User | "I took a next step" | Saved a method, set a reminder, asked a doctor, or visited a provider | 40% |
| User | "I feel safe here" | Trust score (1–5) after onboarding | 4.0+ |
| Safety | No harm from the app | Red-flag scenarios correctly escalated in testing | 100% |
| Safety | AI quality | Clinician-rated accuracy on the test set | Set with Dr George |
| Product | People return | 30-day retention | 25% |
| Business | Provable impact | Anonymised partner dashboard ready | Before pilot ends |

**North-star metric:** *Guided decisions followed by a next step, per month.*

Continuation at 3 months is what funders value but is hard to measure if users uninstall. Use self-reported check-ins as an indicator, not proof. All targets are placeholders until real pilot behaviour is observed.

### 3.2 Business goals
- **v1 is free for all users** (including OTP sign-in costs, which you will absorb; see Section 14.3).
- Build proof of impact to license or sell to NGOs, HMOs, and public programmes after launch.

### 3.3 Non-goals for v1
Full period tracker, community chat, web app, selling or delivering contraceptives, diagnosis or prescribing by AI, live video consults, rural or feature-phone access (planned later), French UI (v1.1), partner sharing, users under 18.

---

## 4. Target users

### 4.1 Primary user: "Zainab" (acquisition)
Woman aged 18–30 with a smartphone in a North Central town or city (e.g. Abuja, Jos, Ilorin, Lokoja, Makurdi, Minna, Lafia). New to contraception or unsure. Has heard myths, fears judgment, worries about being seen, is data-conscious. **Needs:** a safe first answer in plain words, privately.

### 4.2 Secondary user: "Ngozi" (retention)
Woman aged 25–40 who has used a method and is struggling or switching because of side effects. Her concerns have been dismissed before. **Needs:** to know what's normal, when to worry, and someone to ask.

### 4.3 Not in v1
Rural women without smartphones (later: assisted mode and lighter channels), men, health workers, anyone under 18. **[ASSUMPTION]** Initial focus remains North Central.

### 4.4 Persona documents to write
One-page "day in the life" for each persona, drawn from your Behance personas and the new research (Section 16).

---

## 5. Design and content principles

1. **Value before sign-up.** Emergency contraception and the method library need no account.
2. **One thing per screen** at sensitive moments.
3. **Plain words, always explained.** Grade 6–8 reading level; no unexplained medical term.
4. **Calm, never alarming**, except red flags, which are clear and unmissable.
5. **Warm, clinical and youthful:** friendly illustration, visible clinician credibility, no cliché.
6. **Light on data, kind to low-end phones.**
7. **Privacy you can feel:** discretion is shown in onboarding, not buried in settings.
8. **Every method page** includes "What to expect in month 1, 3 and 6".

---

## 6. Scope

### 6.1 v1 MVP — Must have

**F1. Intent-first entry (no account needed)**
- First launch: language (English), short promise screen ("Private. Judgment-free. Checked by doctors."), age confirmation, then **"What brings you here?"** with three choices: *Help me choose a method*, *I need emergency contraception*, *I'm having a problem on my method*.

**F2. Emergency contraception guide (no login, offline)**
- What it is, what it is not (it does not end an existing pregnancy and does not protect against infections), how soon matters, where to get it, when to see a doctor. Two taps from launch.

**F3. Method Library (no login, offline)**
- All methods: pills, injectables, implants, IUDs (copper and hormonal), condoms (male and female), emergency contraception, fertility awareness, lactational amenorrhoea, sterilisation (female and male), others in national guidelines.
- Each page: how it works, correct sourced effectiveness, how to get it, side effects, who it suits, myths vs facts, and "what to expect in month 1, 3, 6".
- Searchable, with comparison.
- **Action tiers:**
  1. *Self-managed* (condoms, EC, fertility awareness, lactational amenorrhoea): full how-to guidance, plus a prompt to see a provider if something goes wrong.
  2. *Pharmacy or provider-supported* (pills, injectables): information, screening, side-effect support, talk to a doctor or pharmacist before starting.
  3. *Provider-delivered* (implants, IUDs, sterilisation): information, screening, and referral; no "start now" guidance.

**F4. Account**
- Sign up with **phone number (OTP)**. **Email is optional** and requested after the user's first useful result ("Want a copy of your results and reminders by email?"), with **separate** marketing consent.
- Biometric unlock (Face ID or fingerprint) after first login.
- Account is needed only to save results, message a doctor, and set reminders.

**F5. Quick health profile (progressive)**
- 8–10 eligibility-critical questions only (pregnancy or breastfeeding, recent childbirth, high blood pressure, migraines with visual symptoms, smoking and age, history of blood clots, liver problems, breast cancer history, diabetes complications, fibroids, current medicines). Preferences are asked later. Do not ask for a blood-pressure number unless she can get one measured.
- Save and resume.

**F6. Method Finder (rules-based)**
- Results in three groups: **Good options for you**, **Talk to a doctor first**, **Not a good fit right now**, each with a one-sentence plain-language reason.
- Deterministic rules derived from WHO Medical Eligibility Criteria and Nigerian guidelines, **owned and signed off by Dr George**. The AI never decides eligibility.
- Compare two methods, save a favourite, next step (ask a doctor, learn how to start, set a reminder).

**F7. Ask Oremi (AI assistant, bounded)**
- Chat grounded in a curated, clinician-reviewed knowledge base with source labels.
- Understands **Pidgin and mixed-language** questions (UI stays English in v1).
- Refuses diagnosis and dosing outside approved content, escalates red flags, and offers "Ask a doctor instead" at any point.
- Rate-limited to control cost.

**F8. Ask a Doctor (async messaging)**
- Choose a topic and send a message; a licensed doctor **replies directly** (see Section 12).
- Clear "not for emergencies" banner, expected reply time, discreet notification text.
- No video, no prescriptions in v1.

**F9. Check-ins and reminders**
- Method reminders (e.g. pill, injection due, implant or IUD review) with neutral notification wording.
- Periodic "How are you feeling on your method?" check-ins with symptom picker, a simple bleeding log, and outcome: *Normal for many women*, *Worth watching*, or *See a doctor soon / now*.

**F10. Safety and red-flag escalation**
- Red-flag symptom combinations trigger a full-screen urgent-care message regardless of AI output. Logic table owned by Dr George.

**F11. Privacy and discretion**
- Neutral notification text, in-app lock, quick-exit button, optional neutral app icon **[ASSUMPTION]**, no sensitive details in SMS or email, delete-my-account-and-data in two taps.

**F12. "Did this help?" feedback**
- One-tap feedback after key flows; feeds metrics.

**F13. Internal tools (web, login-protected, not user-facing)**
- **Doctor console:** inbox, approved reply templates, escalation flags, consult records, availability status.
- **Content admin (CMS):** clinician-edited content with version history and sign-off status.
- **Impact dashboard:** anonymised aggregate metrics.

### 6.2 v1.1 (soon after launch)
- **French UI** with clinical review of translated content (language selector and i18n-ready strings built in v1).
- Provider and pharmacy directory by location.
- "Share with my doctor" summary export.
- Push notification personalisation.

### 6.3 Later
- Live video consults, community (needs moderation), period tracker, additional Nigerian languages (Hausa, Yoruba, Igbo, Pidgin UI), pharmacy ordering, premium tier, additional countries (with country-specific content).
- **Fibroid companion (v2).** v1 shows a "Coming soon" card with a waitlist (a demand test). The v1 profile asks about fibroids so the Method Finder can flag methods to discuss with a doctor (Dr George to define).

### 6.4 Removed
- **Partner sharing:** removed as a safety risk (can become a control channel). Revisit only with a safety review.

### 6.5 Age policy
- Oremi is for **18+ only**. A self-declared age confirmation appears at first open, before any content.
- If a user indicates under 18: a kind, non-judgmental screen explains Oremi isn't for under-18s and encourages speaking to a trusted adult or visiting a health facility. **[ACTION]** The lawyer confirms wording and obligations.
- Self-declaration cannot be enforced; the policy and terms must say so plainly.

### 6.6 Abortion-related content policy
- Oremi follows **Nigerian law** for Nigerian users; legal position may differ by state. **[ACTION]** The lawyer and Dr George define the exact approved responses.
- **Principle:** the AI and content give lawful, safety-focused information (including warning signs that need urgent care and post-abortion care), never instructions for procuring or performing an abortion, and never legal advice.
- **Architecture:** a **country configuration layer** (content, legal disclaimers, AI policy, doctor licensing rules) so that when Oremi opens to other countries, each country's national law applies.

---

## 7. User flows

**A. First open (value before account):** language → promise screen → age confirmation → "What brings you here?" → routes into B, C or D. Edge cases: offline (library and EC still work), under 18 (Section 6.5), app closed mid-profile (resume).

**B. Emergency contraception (no login):** entry → calm short steps (what it is and isn't, timing, where to get it, when to see a doctor) → CTA "Ask a doctor". Edge cases: offline, repeated use (gentle nudge to discuss regular contraception), distress (supportive message and referral content).

**C. Method Finder:** quick profile → priorities (how often, hormones or not, effect on periods, privacy, plans for pregnancy, access and cost) → results in three groups with reasons → compare → save → next step.

**D. Side-effect check-in:** prompt or user-initiated → symptom picker, severity, duration → outcome (*normal / worth watching / see a doctor*) → red flag opens full-screen urgent guidance.

**E. Ask a doctor (async):** choose topic → write message → confirmation with expected reply time and "not for emergencies" → discreet notification on reply → thread. Edge cases: outside doctor hours (auto-reply with next availability and emergency guidance), emergency-sounding message (auto-flag and prominent warning).

**F. Reminders:** choose method → schedule → neutral notification text → snooze, done, change method.

**G. Account, privacy, deletion:** phone OTP → optional email prompt later → biometric lock → privacy centre → delete account and data.

**H. Offline and errors:** "You're offline: here's what still works" banner; queued messages ("will send when online"); every error says what to do next.

**Navigation:** Home (intent-first) · Learn · Ask (Oremi + doctor) · Care (check-ins and reminders) · Profile.

---

## 8. Screen inventory (v1)

- **Entry and onboarding (5):** splash, language, promise, age confirmation, "What brings you here?"
- **Learn (8):** library, method detail, comparison, myth vs fact, "what to expect" timeline, EC guide, search, saved items
- **Decide (7):** quick profile stepper, priorities, results (3 groups), "why this result", save result, not-a-good-fit state, results summary
- **Ask (6):** Ask Oremi chat, answer with sources, "ask a doctor instead" handoff, doctor inbox (user side), compose message, consult thread
- **Care (5):** check-in, symptom picker, outcome, red-flag full-screen alert, reminders setup
- **Account and trust (7):** phone OTP sign-up, optional email prompt, biometric setup, privacy centre, notification and discretion settings, delete account, help and FAQ
- **System (4):** offline states, empty states, error states, "Coming soon: fibroid companion" waitlist
- **Internal web tools (3):** doctor console, content admin, impact dashboard

About 42 user-facing screen states, many sharing components. Build the component library first.

---

## 9. Functional requirements (selected)

| ID | Requirement | Priority |
|---|---|---|
| FR-1 | EC guide and method library are available without an account and offline. | Must |
| FR-2 | First open shows an age confirmation; under-18 users see the exit screen. | Must |
| FR-3 | Users can register with phone OTP; email is optional and requested after first value. | Must |
| FR-4 | Biometric unlock is available after first login. | Should |
| FR-5 | Method Finder outputs come from clinician-approved deterministic rules and show the reason. | Must |
| FR-6 | All method content and rules are signed off by Dr George before release. | Must |
| FR-7 | AI answers use only the approved knowledge base and show source labels. | Must |
| FR-8 | Red-flag inputs always trigger urgent-care guidance regardless of AI output. | Must |
| FR-9 | A user can message a doctor in-app; replies are authored by a licensed doctor. | Must |
| FR-10 | Messages outside doctor hours receive an auto-reply with next availability and emergency guidance. | Must |
| FR-11 | The user can delete her account and data in-app. | Must |
| FR-12 | Marketing email needs separate opt-in; health content is not emailed by default. | Must |
| FR-13 | Abortion-related questions follow the approved country policy (Section 6.6). | Must |
| FR-14 | Analytics events are anonymised and consent-based. | Must |
| FR-15 | The app shows "Did this help?" after key flows. | Must |

---

## 10. Non-functional requirements

- **Platforms:** iOS and Android from one codebase. **[ASSUMPTION]** Build both; if time slips, launch Android first.
- **Connectivity model: offline-capable core, online for live features.**
  - *Works offline:* library, EC guide, Method Finder (rules on the device), saved results, reminders, symptom logging (synced later).
  - *Needs a connection:* first sign-up and OTP, Ask Oremi, doctor messages, content updates, analytics sync.
  - Include a **low-data mode** and clear offline states.
- **Performance:** cold start under 3 seconds on a low-cost Android device; core screens usable on a slow connection; app size budget set and measured **[ASSUMPTION: under 40 MB]**.
- **Accessibility:** readable type, strong contrast, scalable text, screen reader labels, simple language.
- **Security:** encryption in transit and at rest, secure token storage, role-based access for doctors, audit logs for clinical access.
- **Cost control:** AI and OTP costs capped (Section 14.3).
- **Localisation:** all strings externalised from day one; country configuration layer (Section 6.6).

---

## 11. AI approach

- **Architecture:** retrieval-augmented generation over a curated knowledge base (WHO guidance, Nigerian national family planning guidelines, clinician-written content). Hosted LLM via API; no fine-tuning in v1.
- **Separation of duties:** eligibility comes from deterministic rules; the LLM explains and answers. It does not decide eligibility.
- **Guardrails:** no diagnosis, no prescribing, no dosing outside approved content, always refer on red flags, refuse unrelated or unsafe requests, follow the country policy for abortion-related questions, no legal advice.
- **Language:** test Pidgin, mixed-language, and typo-heavy questions.
- **Voice:** warm, honest, non-judgmental "friend", never overconfident.
- **Evaluation:** a test set of at least 100 realistic questions (myths, side effects, EC, Pidgin, edge cases, abortion-related), scored by Dr George against an agreed pass mark. This replaces the unsupported "95% accurate" claim.
- **Privacy:** minimise personal data sent to the AI provider; no training on user data; disclose clearly.
- **Monitoring:** anonymised logging of flagged answers for clinician review after launch.

---

## 12. Telehealth operating model (async messaging)

- **What it is:** a user sends a written question; a **licensed doctor replies directly** inside the app. Replies are authored by the doctor (approved templates allowed). AI never sends messages as the doctor.
- **What it is not:** emergency care, video consultation, or prescribing.
- **Doctors:** **Dr George and Dr Kate** run message shifts. Dr George is also the clinical reviewer, available online **9am–5pm weekdays and 12pm–6pm weekends** **[ASSUMPTION: West Africa Time]**. Show the answering doctor's name and credential in the thread (with consent). **[ACTION]** Write down the shift schedule so every hour of coverage has an owner, and confirm both doctors' licence details.
- **Service level (confirmed):** reply within 24 hours; messages outside doctor hours get an automatic reply stating the next availability and what to do in an emergency.
- **Resilience:** two doctors on shifts is a good start, but both are still a small team. **[ACTION]** Agree what happens when either is unavailable (for example a third doctor on call, or pausing the feature with a clear message), and revisit if message volume grows.
- **Records:** consult threads stored securely, access-controlled, with audit logs and a retention policy set with the lawyer.
- **Escalation:** messages that read like emergencies are auto-flagged for the doctor and carry a prominent in-app warning.
- **Legal:** a health lawyer reviews telemedicine rules (including doctor licensing, records, and liability) before launch.

---

## 13. Privacy, legal and compliance

- **Nigeria Data Protection Act (NDPA) 2023:** health data is sensitive personal data. Needs a lawful basis and explicit consent, data minimisation, user rights (access, deletion), breach processes, and safeguards for cross-border transfers. **[ACTION]** Confirm with a data protection adviser whether registration with the Nigeria Data Protection Commission is required once you have an entity.
- **Entity:** register a company or social enterprise before launch to hold store accounts, sign provider agreements, and accept grants. **[ACTION]**
- **Cross-border transfer:** Supabase has no Nigerian region, so personal data will be stored outside Nigeria. The NDPA restricts such transfers by default, and legal commentary on the 2025 implementation directive says a data protection impact assessment must be filed with the NDPC for them. **[ACTION]** The data protection adviser confirms the transfer mechanism and files the assessment before launch. Minimise what leaves the device.
- **Telemedicine and abortion-policy review:** by a Nigerian health lawyer (Sections 6.6 and 12).
- **App stores:** complete Apple and Google health-app declarations and privacy labels.
- **Disclaimers:** Oremi supports and does not replace in-person medical care.
- **Email and SMS:** transactional only by default; marketing only with opt-in.
- **Biometrics:** uses the device's built-in Face ID or fingerprint; Oremi never stores face data.
- **Clinical governance:** Dr George approves content, rules, and AI test sets; document the process (funders will ask).

---

## 14. Technical approach

### 14.1 Stack (core choices confirmed; other rows are recommendations **[ASSUMPTION]**)
| Layer | Recommendation | Notes |
|---|---|---|
| Mobile | React Native + Expo (TypeScript) **(confirmed)** | Test on low-cost Android devices from week one |
| Offline storage | SQLite (expo-sqlite) or MMKV | Content versioning |
| Backend | **Supabase (confirmed):** Postgres, auth, row-level security, storage, edge functions | Choose hosting region deliberately; document cross-border safeguards; row-level security on every table, with a test that fails if any table lacks a policy |
| Auth | Phone OTP with a provider that delivers reliably in Nigeria (consider WhatsApp OTP and local providers alongside SMS) | OTP has a real cost per message (Section 14.3) |
| Biometrics | expo-local-authentication + secure storage | Unlocks the app; not an identity |
| Eligibility rules | Deterministic TypeScript/JSON rules, unit-tested against Dr George's table | Rules are **clinical data owned by the clinician** |
| AI | Hosted LLM API + retrieval (pgvector) | Cost caps, PII removal, Pidgin tests |
| Doctor messaging | In-app async messaging (Postgres + realtime) | Audit and retention rules |
| Doctor console and impact dashboard | Small Next.js web app, internal, login-protected **(confirmed)** | Role-based access |
| Content admin | Headless CMS (e.g. Sanity or Payload) | Version history for clinical sign-off |
| Notifications | Expo push / FCM / APNs | Neutral text only |
| Analytics | PostHog (anonymised, consent-based) | No identifiers in events |
| Crash reporting | Sentry with PII scrubbing | Scrub health data |
| Testing | Jest (rules and logic), Maestro or Detox (flows) | Red-flag flows automated |
| Release | EAS Build and CI | Reproducible builds |
| Design | Figma with tokens and components | Reuse existing files where possible |

**Do not build:** custom auth, custom video, your own language model, your own CMS, your own analytics.

**Decision note:** Prisma with a custom Next.js API was considered and not chosen for v1. Prisma connects to the database with a privileged role, so every route would need its own authorization checks and tests. Supabase enforces access in the database itself. Revisit if you later need more control or portability.

**Still open:** the final hosting region (measure latency and confirm the data-transfer mechanism with the data protection adviser), the AI provider (chosen by results on the clinician-scored test set), and whether the health profile stays on the device by default **[DECISION NEEDED]**.

### 14.2 Building with an AI agent: practices
Because you'll build with an AI agent, add these guardrails:
- **Spec-driven work:** turn this PRD into small, numbered tickets with acceptance criteria; one ticket per agent session.
- **Clinical rules are never agent-invented.** Dr George supplies the eligibility and red-flag tables; the agent only encodes them, and golden tests prove they match.
- **Tests first for safety logic:** red-flag, eligibility, and age-gate behaviour must have automated tests before release.
- **Security hygiene:** no secrets in the repository, minimal dependencies, review auth and database policies manually, and have a security specialist review before launch.
- **No real user data** in agent prompts, logs, or the development environment; use fake data.
- **Small, reviewable commits**, a CI pipeline that runs tests on every change, and a changelog.
- **Review what the agent writes**, especially anything touching health data, authentication, or permissions.

### 14.3 Cost control for a free v1 **[ASSUMPTION]**
"Free" is for users; OTP messages, AI calls, hosting, and doctor time still cost money. Controls:
- Long-lived sessions and biometric re-entry to reduce repeat OTPs.
- Per-device and daily limits on OTP requests and on sign-ups.
- Cap on AI messages per user per day; cache common answers.
- A monthly budget alarm.
**[ACTION]** I'll build a monthly cost and runway table once you pick providers.

---

## 15. Definition of done

### A feature is done when
- Acceptance criteria written and passed.
- Works offline if marked offline-capable.
- Copy reviewed for reading level and clinical accuracy.
- Empty, error and loading states designed and built.
- Accessibility checked (contrast, text scaling, screen reader labels).
- Analytics events fire correctly with no identifiers.

### v1 is ready to release when
- **Clinical:** Dr George has signed off every method page, eligibility rule, red-flag rule, and the AI test set.
- **Safety:** 100% of red-flag scenarios pass automated and manual tests; the AI refuses diagnosis and out-of-scope dosing; abortion-related answers follow the approved policy.
- **AI quality:** at least 100 test questions (including Pidgin and mixed language) pass the agreed mark.
- **Usability:** at least 8 target users complete core tasks (find EC, get a method result, message a doctor) with at least 80% task success and no critical confusion.
- **Performance:** cold start under 3 seconds on a low-cost Android; core screens usable on a slow connection; app size within budget.
- **Stability:** crash-free sessions of 99% or higher in beta.
- **Privacy:** NDPA checklist complete, consent screens reviewed, delete-my-data works end to end.
- **Legal:** telehealth arrangement, age policy, and abortion policy reviewed by a health lawyer; entity in place for store accounts.
- **Store readiness:** Apple and Google health declarations complete.
- **Operations:** doctor rota (including backup), response-time target, escalation path, and support inbox live.

### v1 is a success at 90 days if
- 70% of sessions end with "this helped" (placeholder).
- 40% of users take a next step (placeholder).
- No unresolved safety incidents.
- At least one partner conversation has started using your anonymised results.

---

## 16. Research and validation plan

1. **Interview 8–10 women who have never used a method** (and a few who have), including different North Central cities.
2. **Expanded survey** of 50+ responses.
3. **Name test** with 10–15 women: what do they think Oremi does, would they be comfortable having it on their phone, and how does it compare with backups.
4. **Competitor and partner mapping:** general trackers (Flo, Clue, Natural Cycles) and local players (SFH's ePharma4FP, YeneHealth, Grace Health, Medtracka, SHE ACCESS, HC3's Smart Client/Beta Life tool, Lafiya Nigeria). Several may be partners rather than competitors.
5. **Usability testing** with real target users in Nigeria (the earlier AI-assisted usability review is not enough).
6. **Fix content claims:** remove "all contraceptives are 91% effective" (that figure matches typical-use effectiveness often quoted for the pill alone); use method-specific, sourced data.

---

## 17. Business model and funding plan

### v1: free for users
Costs to cover: hosting, OTP, AI usage, legal review, testers, store fees, and doctor time (volunteer or paid). **[ASSUMPTION]** You self-fund v1 at small scale.

### After launch (not in v1)
1. **B2B and B2G licensing:** NGOs, state governments, and HMOs pay for sponsored access or dashboards.
2. **Outcome-based contracts:** payment for completed referrals or follow-through milestones.
3. **Grants:** pilot funding from foundations, NGOs, and digital health programmes.
4. **Provider partnerships:** referral arrangements with clinics and pharmacies.
5. **Premium tier (optional)**, only if the core stays free.
**Principle:** no advertising and no sale of user data.

### What partners will want to see
Evidence of use, outcomes (guided decisions, referrals, follow-through), clinical governance, data protection compliance, and a path to underserved women.

### Later: reaching underserved women
Health-worker-assisted use, WhatsApp or USSD companion, local-language support, partnership with community health programmes.

---

## 18. Distribution plan **[ASSUMPTION]**

With no marketing budget, start with trust-based channels:
- Campus ambassadors and student health groups.
- Health and wellness creators and clinicians on social media (no sensitive content in shareable posts).
- Pharmacy and clinic QR codes and counter cards.
- NGO and clinic partners during the pilot.
- WhatsApp and social sharing of safe, neutral content (not health records).
- Store listing optimised around problems women search for, not the brand name alone.

---

## 19. Brand and design

- **Working name: Oremi.** Pending the name test and trademark, domain, app store, and social handle clearance. Known overlaps to check: an open-source "Oremi Personal Assistant" project and "Iremi", a breathing and anxiety app with a near-identical sound. Confirm the Yoruba meaning with native speakers and check how it lands with Hausa, Igbo, and other communities in North Central, and with French speakers.
- **Backups if Oremi fails testing:** Cherie, Oyin. **Rejected:** Lumi, Luma, Bloom, Lafiya, Mon Amie.
- **Tone: warm, clinical and youthful.** Plain, friendly language; clinical credibility shown through sources, clinician badges, and clear safety messaging.
- **Reference app:** Flo. Borrow guided onboarding, calm illustration, and personalised insight cards; differentiate on privacy (Flo was reported to have shared users' health data with third parties).
- **Visual:** keep soft purple warmth if it fits; refresh typography, imagery, and illustration with representative Nigerian women; avoid generic stock family photos.
- **Design system:** build in Figma with tokens, components, accessibility checks, and low-data assets. **[ACTION]** Share your Figma link to review which screens to reuse.

---

## 20. Team and skills

| Skill | Needed for | Who covers it | Priority |
|---|---|---|---|
| Product management | Scope, metrics, roadmap | You | Core |
| Product and UX design | Flows, UI, design system | You | Core |
| UX research | Interviews, usability, name test | You, with a helper for fieldwork | Core |
| Content design and health writing | Plain-language content | You + Dr George | Core |
| **Clinical review** | Rules, content, AI test set, red flags | **Dr George** (online 9–5 weekdays, 12–6 weekends) | **Must** |
| Mobile and backend engineering | App, database, security | You with an AI agent; security specialist reviews | Core |
| AI evaluation | Test set, guardrails, cost control | You + Dr George | Core |
| QA and device testing | Low-end Android, offline, flows | Outside: freelance or student testers | High |
| **Legal and data protection** | Telehealth, age, abortion policy, NDPA, terms, entity | **Outside: lawyer and data protection adviser** | **Must** |
| Backup doctor(s) | Message coverage | Outside: recruit 1–2 | High |
| Translation and French clinical review | v1.1 | Outside: bilingual health professional | Later |
| Partnerships and fundraising | NGOs, grants, pilots | You | High |
| Illustration and motion | Brand warmth | You or freelancer | Nice to have |

---

## 21. Roadmap (indicative)

| Phase | Duration | Output |
|---|---|---|
| 0. Foundations | 3–4 weeks | Name test and clearance, entity and legal engagement, Dr George's content plan and rules tables, research with women who haven't used methods |
| 1. Design | 3–4 weeks | Updated flows, design system, high-fidelity prototype, usability test with real users |
| 2. Core build | 6–8 weeks | Intent-first home, EC and library (offline), account, profile, Method Finder, internal tools skeleton |
| 3. AI and care | 4–6 weeks | Ask Oremi, doctor messaging and console, check-ins, red-flag safety |
| 4. Hardening | 3–4 weeks | Testing, security review, performance on low-end phones, store submission |
| 5. Pilot launch | 4–8 weeks | Limited release in North Central, collect impact data |
| 6. Partner outreach | Ongoing | Package results for NGOs and funders |

AI-assisted coding can shorten engineering time, but the clinical, legal, and research gates set the pace. **Realistic total to pilot: roughly 5–7 months.** If time runs short, cut live features first, never the safety gates.

---

## 22. Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Solo workload | Delays, burnout | Strict MVP scope, managed services, outsource QA, legal, and security review |
| Unsafe or inaccurate AI answers | Harm, lost trust | Retrieval-only answers, deterministic eligibility, red-flag escalation, clinician-reviewed test set |
| Agent-written code with security flaws | Data breach | Tests-first for safety logic, manual review of auth and permissions, specialist security review |
| Single doctor coverage | Feature outage, burnout | Backup doctors; pause or auto-reply when no one is available |
| Telehealth legal exposure | Legal and liability issues | Lawyer review, doctor accountability, clear terms and records |
| Abortion-policy handling | Legal and ethical risk | Approved responses from lawyer and clinician; country configuration layer |
| Under-18 users | Ethical and legal issues | Clear age gate, exit screen, and terms; lawyer review |
| Running costs of a free app | Not sustainable | Usage caps, cached answers, OTP limits, budget alarm, early funding conversations |
| Small and biased research | Wrong assumptions | Expanded research and real usability tests |
| Privacy breach or stigma harm | Serious harm | Encryption, minimal data, discretion features, NDPA compliance |
| OTP cost and delivery | Sign-up friction | Multiple channels, rate limits, long sessions |
| Weak connectivity | Poor experience | Offline-capable core, light screens |
| Not reaching underserved women | Limited impact story | Assisted mode and lighter channels on roadmap |
| Distribution | Nobody finds the app | Trust-based channels and partners from the pilot onward |
| Name conflicts | Rebrand cost later | Name test and trademark checks before launch |

---

## 23. Open questions

1. Are Dr George and Dr Kate both licensed and willing to be named in the thread? What is the written shift schedule, and who covers if one is unavailable?
2. Which time zone applies to Dr George's hours (I assumed West Africa Time)?
3. Were the interviews and name test you did during your research for "Oremi" specifically, or for the earlier Bloom concept? (The planned fieldwork targets women who have never used a method and the Oremi name.)
4. Under-18 exclusion: confirm with your lawyer and Dr George that showing a referral message only (and no emergency contraception information) is acceptable for under-18 users who reach the app.
5. When can you run the name test and the interviews in North Central?
6. Which providers for OTP, AI, and hosting? (I'll then cost the free v1.)
7. Can you share the Figma link so I can review reusable screens?
8. When will the entity be registered?
9. Defaults I applied without confirmation: French in v1.1, intent-first home, email optional, build both platforms with Android first if time slips. Tell me if you disagree.

---

## 24. Appendix: changes from the original Bloom project

| Original | New direction |
|---|---|
| Generic "AI contraception app" | Method choice, continuation, and doctor messaging |
| "95% accurate guidance" | Clinician-reviewed accuracy measured on a test set |
| "All contraceptives are 91% effective" | Removed; method-specific sourced data |
| Calendar / period tracker | Light reminders and a bleeding log inside check-ins |
| Community forum | Deferred until moderation exists |
| Goal: decision in under 10 minutes | Goal: informed, confident decision, safely |
| Sign-up before value | Emergency contraception and library with no account |
| Feature-grid home | Intent-first home |
| Telehealth (undefined) | Async doctor messaging with an operating model |
| AI-assisted usability review | Real usability testing with target users |
| Family-focused imagery | Representative imagery of young Nigerian women |
