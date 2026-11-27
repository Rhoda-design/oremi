# Oremi PRD: The Scrutiny Debate

**Purpose:** Stress-test PRD v0.3 by putting it in front of five voices who disagree with each other on purpose. Every round ends with a **Verdict** and the **PRD changes** it triggers.

**Important:** The cast are fictional composites built from your research and the PRD. The clinical points are the kind a gynaecologist would raise, but your real **clinical reviewer must verify every one of them**. Nothing here is medical advice.

---

## The cast

| Who | Role | Brings to the table |
|---|---|---|
| **Design Lead** (moderator) | Senior product designer, big-tech background | Flows, clarity, trust, what actually ships |
| **Dr. Hauwa Musa** | Gynaecologist, 15 years in practice | Safety, clinical accuracy, what women say in clinic |
| **Chidi** | Product manager | Scope, metrics, sequencing, funders |
| **Ngozi, 31** | Existing user. Married, two children, switched methods after heavy bleeding | The continuation problem, side effects, being dismissed |
| **Zainab, 19** | University student in Ilorin. Knows almost nothing about birth control | First-time confusion, fear, privacy, what she'd never ask out loud |

---

## Round 1: Target users

**Design Lead:** The PRD names three personas and says "women 18+ in North Central". That's a population, not a target. Who is Oremi for *first*?

**Zainab:** I'm 19. I've heard the pill makes you barren, and that the injection makes you fat. I don't know who to ask. My friends say different things. If I walked into a clinic I'd be judged, so I'd rather not go.

**Dr. Musa:** Zainab is exactly who worries me. Young unmarried women are the most likely to rely on myths, use emergency contraception wrongly, or avoid clinics out of shame. They're also the group where good information changes the most.

**Ngozi:** My problem is different. I know the methods. I got an injection, bled for weeks, and the health worker told me "it will pass". Nobody told me what's normal and what isn't. I stopped, and I got pregnant.

**Chidi:** Two completely different users with two different jobs. If you try to serve both equally in v1, you'll serve neither. Pick a beachhead.

**Design Lead:** Here's how I'd split it. Zainab is the *acquisition* user: she arrives confused and needs a safe first answer. Ngozi is the *retention* user: she needs the check-ins and doctor access that keep her on a method that works. Funders measure continuation, so Ngozi's need is what makes the product fundable. But you can't get Ngozi without first getting someone to try a method.

**Dr. Musa:** One more thing. The 2025 Gender in Nigeria report found that 71.2% of married women lacked autonomy in making sexual and reproductive health decisions (via Nigeria Health Watch). So married women often can't choose freely, and a "share with your partner" feature can become a *control* channel, not a support channel.

**Chidi:** Noted. That kills partner sharing for v1.

### Verdict
- **Primary user (v1):** Women 18 to 30 with a smartphone in North Central towns and cities who are **new to contraception or considering a change**. Archetype: Zainab.
- **Secondary user:** Women switching or struggling with side effects. Archetype: Ngozi.
- **Not v1:** rural women without smartphones, men, health workers, under-18s.
- **Partner sharing:** removed from v1 and treated as a safety risk until designed with care.

### PRD changes
- Rewrite Section 4 around one primary and one secondary persona with a one-paragraph "day in the life" each.
- Remove "Share with partner" from v1.1 candidates; add "Safety review required" note.

---

## Round 2: The problem

**Design Lead:** The current problem statement says women choose without personalised guidance and many stop because of side effects. True, but I'd phrase it as a job to be done: *"When I'm thinking about contraception, I want to know which options are safe and right for me, without being judged, so I can choose one and stick with it."*

**Dr. Musa:** Careful. The problem is not only information. Quality counselling is poor in many facilities, side effects aren't managed, and supply is unreliable. Nigeria's contraceptive prevalence is around 15%, well below the 27% target, with funding gaps for commodities. An app can't fix stockouts.

**Chidi:** Then say what Oremi owns and what it doesn't.

**Zainab:** I don't care about the system. I care that nobody explains things to me in a way I understand.

**Ngozi:** And that there's nobody to ask at 11pm when something is happening to my body.

**Design Lead:** Agreed. Oremi owns four things: *decision support*, *myth-busting*, *side-effect guidance*, and *a warm handoff to a real provider*. It does not own supply, and v1.1's provider directory is how it points women to supply.

### Verdict
- Oremi owns: decision support, plain-language education, side-effect guidance, doctor access.
- Oremi does not own: commodity supply, diagnosis, prescription by AI.
- The survey (14 respondents, all existing users) supports the *direction* only. It tells us nothing about women who never started.

### PRD changes
- Replace Section 2.3 with the job-to-be-done statement above.
- Add a "What Oremi does not solve" box to Section 2.
- Add a research task: interview 8 to 10 women who have **never** used a method.

---

## Round 3: Goals and success

**Chidi:** The goals read like intentions. "Help women make informed choices" has no number. And "confidence" is soft. What will you tell an NGO at month three?

**Dr. Musa:** Confidence is not safety. A woman can be very confident and very wrong. I want a safety metric next to every engagement metric.

**Zainab:** And trust. If I don't believe it's private, I won't type anything honest.

**Ngozi:** I'd say the real test is: did the app help me, today, with the thing I came for?

**Design Lead:** That's close to your own definition of success, "people use the app to solve their problems". Let's make it measurable and layered.

### Goal ladder

| Level | Goal | Metric | Placeholder target |
|---|---|---|---|
| User | "I found what I needed" | "Did this help?" yes-rate after a session | 70% |
| User | "I took a next step" | Follow-through: saved a method, set a reminder, asked a doctor, or went to a provider | 40% |
| User | "I feel safe here" | Trust score (1 to 5) after onboarding | 4.0+ |
| Safety | No harm from the app | Red-flag cases correctly escalated in testing | 100% |
| Safety | AI quality | Clinician-rated accuracy on the test set | Set with clinician |
| Product | People return | 30-day retention | 25% |
| Business | Provable impact | Anonymised dashboard for partners (guided decisions, referrals, follow-through) | Ready before pilot ends |

**North-star metric (proposed):** *Guided decisions followed by a next step* per month.

**Chidi:** Continuation at 3 months is what funders love, but you can't measure it if people uninstall. Use self-reported check-ins and treat it as indicative, not proof.

### Verdict
- Adopt the goal ladder and the north-star metric.
- Targets are placeholders until you've watched real behaviour in the pilot.

### PRD changes
- Replace Section 3 and Section 14 with the ladder above.
- Add "Trust score" and "AI accuracy" metrics.

---

## Round 4: Pain points

**Zainab:**
- I don't know the words. "Progestogen"? "Implant"? I'm lost.
- I'm scared of being judged, by the doctor, by my family.
- If someone sees my phone, I'm finished.
- Data is expensive. I won't download a big app for something I'm unsure about.

**Ngozi:**
- Side effects get dismissed.
- Everyone gives different advice.
- I never know when to stop worrying and see a doctor.

**Dr. Musa:**
- Women arrive after months of bleeding or headaches, having told no one.
- Many use emergency contraception late, repeatedly, or believe it ends a pregnancy.
- Few women know their blood pressure, and it matters for some methods.
- Condoms are the only method that also protects against infections, which many women don't realise.

**Chidi:**
- Distribution. How does anyone find Oremi with no marketing budget?

### Ranked pain points and where the PRD answers them

| # | Pain point | Current PRD answer | Gap |
|---|---|---|---|
| 1 | Fear of judgment and being seen | Discretion features (F11) | Needs to show up in onboarding, not buried in settings |
| 2 | Confusing jargon | "Plain language" | No content standard yet |
| 3 | Side effects dismissed or misunderstood | Check-ins (F7) | Needs "what to expect" timelines per method |
| 4 | No one to ask | AI + doctor (F6, F9) | Doctor-side tooling is missing (see Round 8) |
| 5 | Don't know when it's serious | Red-flag escalation (F8) | Good, needs testing |
| 6 | Myths | Library | Needs a dedicated "Myth vs fact" layer |
| 7 | Data cost and weak network | Offline core | Set a download-size and data budget |
| 8 | Discovery | None | **No acquisition plan in the PRD** |

### Verdict
The PRD covers pain points 1 to 7 partly and **ignores pain point 8**.

### PRD changes
- Add a "Distribution" section: campus ambassadors, health creators, pharmacy QR codes, NGO and clinic partners, WhatsApp and social sharing (without exposing health content).
- Add a content standard: grade 6 to 8 reading level, no unexplained medical term, every method page has "What to expect in month 1, 3, 6".
- Add an app size budget (see Round 9).

---

## Round 5: Features and scope

**Chidi:** The MVP has 12 features including telehealth, AI, French, biometrics, analytics and CMS. For one person that is a 12-month project pretending to be 6. Cut.

**Dr. Musa:** I'll accept cuts, but safety features are not negotiable: the eligibility screening, the red-flag escalation, and clinician-reviewed content.

**Zainab:** I want one thing before anything else: let me read about emergency contraception *without making an account*. If I'm panicking, I won't do OTP.

**Design Lead:** She just caught the PRD's biggest design flaw. The flow forces sign-up before value. The most urgent content must be reachable in two taps with no login. I'd also change the entry point. Instead of a hamburger of features, ask one question first: *"What brings you here?"* with three choices: *Help me choose a method*, *I need emergency contraception*, *I'm having a problem on my method*.

**Ngozi:** Yes. Let me say my problem, not hunt through tabs.

**Chidi:** On telehealth, who answers? You said volunteers. What happens at 2am on a Sunday?

**Dr. Musa:** For v1, make it **asynchronous**: a woman sends a question, a doctor replies within a stated time, and the screen says clearly "this is not for emergencies". No video, no prescribing. Safer and cheaper.

**Zainab:** Will it work if I write in Pidgin or mix languages? That's how I type.

**Design Lead:** Good catch for the AI. Test Pidgin and mixed-language questions even though the interface is English.

**Chidi:** And who are the doctors using? A phone? An admin page? The PRD says nothing about the doctor side.

**Design Lead:** That's a missing product. Doctors need a simple inbox, templates, escalation flags, and consult records. Also content editors need a way to update articles. Those are two internal tools nobody has scoped.

### Feature decisions

| Feature | Decision | Notes |
|---|---|---|
| Emergency contraception guide | **Must, no login** | Offline, two taps from launch |
| Method Library with "what to expect" timelines | **Must** | Offline |
| Intent-first home ("What brings you here?") | **Must** | Replaces feature-grid home |
| Quick health profile (8 to 10 questions) | **Must** | Progressive; see below |
| Method Finder (rules-based) | **Must** | Clinician-signed rules |
| Ask Oremi (AI, bounded) | **Must, limited** | Cap answers to the approved knowledge base; Pidgin test |
| Ask a doctor (async) | **Must, async only** | 24h target, "not for emergencies" |
| Check-ins and reminders | **Must** | Simple bleeding log inside check-ins |
| Red-flag escalation | **Must** | 100% test pass |
| Privacy and discretion controls | **Must** | Onboarding-level, not settings-level |
| "Did this help?" feedback | **Must** | Feeds the metrics |
| Doctor console (web, internal) | **Must** | Not user-facing |
| Content admin (CMS) | **Must, minimal** | Off-the-shelf tool |
| Account (phone OTP) | **Must** | Email optional, asked later |
| Biometric lock | **Should** | Quick win |
| French UI | **Move to v1.1** | Build i18n now, translate and clinically review later |
| Live video consults | **Later** | After legal and ops are proven |
| Provider directory | **v1.1** | High value for funders |
| Community | **Later** | Needs moderation |
| Partner sharing | **Removed** | Safety risk |
| Period calendar | **Later** | Bleeding log covers the need |
| Fibroid companion | **v2** | "Coming soon" waitlist in v1 |

**Dr. Musa on the profile questions.** Only ask what changes eligibility: pregnancy or breastfeeding, recent childbirth, high blood pressure, migraines with visual symptoms, smoking and age, history of blood clots, liver problems, breast cancer history, diabetes complications, fibroids, and current medicines. Everything else (preferences) can come later. Don't ask for a blood pressure number unless she can get one measured, since many pharmacies can do it.

**Chidi on email.** Making email mandatory at sign-up adds friction and women like Zainab may not want it linked to a health app.

**Design Lead:** Your own preference was phone plus email. A good compromise: phone OTP is the only requirement. Ask for email *after* her first useful result ("Want a copy of your results and reminders by email?"), always with separate marketing consent.

### Verdict
Cut the v1 feature set to the "Must" rows above, with async doctor access and French deferred.

### PRD changes
- Rewrite Section 6.1 to match the table.
- Add a **Doctor console** and **Content admin** as v1 deliverables.
- Move French UI to v1.1; keep i18n-ready strings.
- Make email optional and progressive.
- Add "Pidgin and mixed-language handling" to AI requirements.

---

## Round 6: Flows

**Design Lead:** Eight flows matter. I'll define the happy path and the edge cases the PRD skipped.

### Flow A: First open (value before account)
1. Launch → language (English; French later) → short promise screen ("Private. Judgment-free. Checked by doctors.").
2. **"What brings you here?"** → three choices.
3. Each choice routes into its flow; account is asked only when saving something.

*Edge cases:* no network (library and EC still work), under-18 self-declaration (kind message, general guidance), user closes app mid-profile (resume where she left).

### Flow B: Emergency contraception (no login)
1. Entry from home tile or intent choice.
2. Calm, short steps: what it is, what it is not (it does not end an existing pregnancy and does not protect against infections), how soon matters, where to get it, when to see a doctor.
3. CTA: "Find where to get it" (v1.1) or "Ask a doctor".

*Edge cases:* offline, user repeats use (gentle nudge to talk about regular contraception), user is in distress or may be at risk (supportive message and referral content).

### Flow C: Method Finder
1. Quick profile (progressive; save and resume).
2. Priorities screen: how often am I willing to do something, hormones or not, effect on periods, privacy, plans for pregnancy, access and cost.
3. Results in three groups: **Good options for you**, **Talk to a doctor first**, **Not a good fit right now**. Each shows *why* in one plain sentence.
4. Compare two methods → save a favourite → next step (ask a doctor, learn how to start, set a reminder).

*Vocabulary note:* "Not recommended" frightens people. "Not a good fit right now" is gentler and still clear.

### Flow D: Side-effect check-in
1. Prompt or user-initiated: "How are you feeling on your method?"
2. Symptom picker, severity, duration.
3. Result: *Normal for many women*, *Worth watching*, or *See a doctor soon / now*.
4. Red-flag combination → full-screen urgent guidance (no cute copy).

### Flow E: Ask a doctor (async)
1. Choose topic → write or select question → attach nothing sensitive by default.
2. Confirmation: expected reply time, "not for emergencies" banner.
3. Reply arrives as a discreet notification ("You have a message") and opens in-app.
4. Doctor can recommend an in-person visit; app offers directions or provider details (v1.1).

*Edge cases:* doctor is unavailable (stated SLA, fallback message), message looks like an emergency (auto-flag).

### Flow F: Reminders
Pick the method → schedule → notification text is neutral ("Time for your check-in") → snooze, mark done, change method.

### Flow G: Account, privacy, deletion
Phone OTP → optional email prompt later → biometric lock → privacy centre → **delete my account and data** in two taps with a clear confirmation.

### Flow H: Offline and error states
Clear "You're offline: here's what still works" banner; queued messages with "will send when online"; every error screen says what to do next.

### Verdict
Flows A (intent-first) and B (no-login EC) are the biggest changes. Flows D and E need the safety logic written down before design.

### PRD changes
- Replace Section 7 with Flows A to H.
- Add a "Red-flag logic table" appendix owned by the clinical reviewer.

---

## Round 7: Screens

**Design Lead:** I looked at the old Bloom screens. The home screen has a search bar, two big tiles (Birth Control, My Calendar), a Health Tips list, a "Connect with a doctor" card, and a small floating AI button. My critique:
- The two tiles don't say what the user can *do*.
- Tips are generic ("Common side effects…").
- The AI button is tiny and unlabelled, yet it's one of your strongest ideas.
- "My Calendar" pulls you toward the crowded tracker space.

**Zainab:** I'd tap emergency contraception first if I saw it. On the old home screen I couldn't find it fast.

**Chidi:** How many screens is this?

### Screen inventory (v1)

**Entry and onboarding (5):** splash, language, promise screen, "What brings you here?", age confirmation

**Learn (8):** method library, method detail, comparison, myth vs fact, "what to expect" timeline, emergency contraception guide, search, saved items

**Decide (7):** quick profile (stepper), priorities, results (3 groups), "why this result" sheet, save result, share with my doctor (PDF export, later), not-eligible state

**Ask (6):** Ask Oremi chat, answer with sources, "talk to a doctor instead" handoff, doctor inbox (user side), compose question, consult thread

**Care (5):** check-in, symptom picker, outcome screen, red-flag full-screen alert, reminders setup

**Account and trust (7):** sign-up with phone OTP, optional email prompt, biometric lock setup, privacy centre, notification and discretion settings, delete account, help and FAQ

**System (4):** offline banner states, empty states, error states, "Coming soon: fibroid companion" waitlist

**Internal tools (web, not user-facing):** doctor console (inbox, templates, escalate, consult record), content admin, analytics dashboard

**Count:** about 42 user-facing screen states plus 3 internal tools. Many are variations of shared components, so build the component library first.

### Design principles for Oremi (proposed)
1. **Value before sign-up.**
2. **One thing per screen** for sensitive moments.
3. **Plain words, always explained.**
4. **Calm, never alarming**, except red flags, which are clear and unmissable.
5. **Warm and clinical and youthful:** friendly illustrations, visible clinician credibility, no baby-pink cliché.
6. **Light on data and kind to low-end phones.**

### Verdict
Rebuild the home around intent. Promote the AI to a labelled entry, not a floating dot. Retire the calendar tile.

### PRD changes
- Add the screen inventory and design principles as a new Section 7b.
- Add the three internal tools to the scope list.

---

## Round 8: Tech stack

**Design Lead:** Stack follows constraints: one builder, weak networks, low-end Android, sensitive data, tight budget.

**Chidi:** Boring and managed beats clever. Every custom piece is a thing you must maintain alone.

**Dr. Musa:** I don't care about the stack. I care that the *eligibility rules are testable* and the *AI can't free-wheel*.

**Zainab:** I care that it opens fast on my phone and doesn't eat my data.

### Proposed stack

| Layer | Recommendation | Why | Watch-outs |
|---|---|---|---|
| Mobile app | **React Native + Expo (TypeScript)** | One codebase for iOS and Android, large ecosystem, good with AI coding tools | Test on **low-cost Android devices** (popular in Nigeria, such as Tecno, Infinix, itel) from week one |
| Local storage (offline) | SQLite (expo-sqlite) or MMKV | Library, EC, rules engine, queued writes | Plan content versioning |
| Backend | **Supabase** (Postgres, auth, row-level security, storage, edge functions) or Firebase | Managed, fast to build | Choose region deliberately (see data note below) |
| Auth | Phone OTP via a provider with reliable Nigerian delivery (consider WhatsApp OTP and local providers alongside SMS) | OTP delivery is a common failure point | OTP cost at scale; rate limits |
| Biometric unlock | expo-local-authentication + secure storage | Face ID and fingerprint on-device | Biometrics unlock the app; they are not an account identity |
| Eligibility rules | **Deterministic rules in TypeScript/JSON**, unit-tested against the clinician's table | Auditable and testable | Clinician sign-off on every rule change |
| AI assistant | Hosted LLM API + retrieval over a curated knowledge base (pgvector in Postgres) | No training needed, grounded answers | Cost caps, logging with PII removed, Pidgin tests, refusal rules |
| Doctor chat | In-app async messaging (Postgres + realtime) | Simple, private | Retention and audit rules |
| Doctor console | Small **Next.js** web app, internal and login-protected | Doctors need an inbox | Role-based access and audit logs |
| Content admin | Headless CMS (e.g., Sanity or Payload) | Clinicians edit without code | Version history for clinical sign-off |
| Notifications | Expo push / FCM / APNs | Standard | Neutral text only |
| Analytics | **PostHog** (anonymised, consent-based) | Privacy controls | No identifiers in events |
| Crash reporting | Sentry with PII scrubbing | Stability | Scrub health data |
| Testing | Jest (rules and logic), Maestro or Detox (flows) | Catch regressions | Red-flag flows must have automated tests |
| Builds and release | EAS Build and CI | Solo-friendly | Keep builds reproducible |
| Design | Figma with tokens and a component library | Reuse existing files | Keep tokens synced with code |

### Do not build
Custom auth, custom video, your own language model, your own CMS, your own analytics.

### Data note
Under the Nigeria Data Protection Act, health data is sensitive personal data, and sending it abroad needs a lawful basis and safeguards. Pick the hosting region on purpose, minimise what goes to third parties (especially the AI provider), and document the safeguards. Have a data protection professional confirm.

### Flutter alternative
Flutter gives very consistent visuals on cheap Android devices and is a fair choice if you prefer it. The deciding factor should be which one *you* can ship faster and debug alone.

### Verdict
React Native + Expo, Supabase, deterministic rules plus RAG for AI, and two small internal web tools.

### PRD changes
- Replace Section 16 with the stack table.
- Add "Doctor console" and "Content admin" to the architecture.
- Add the "Do not build" list.

---

## Round 9: Done when

**Chidi:** The PRD has no definition of done. "Ship it" is not a criterion.

**Dr. Musa:** Mine is simple: nothing goes live unless a clinician has signed it off and the red-flag tests pass.

**Design Lead:** Three levels of "done".

### 1. A feature is done when
- Acceptance criteria written and passed.
- Works offline if marked offline-capable.
- Copy reviewed for reading level and clinical accuracy.
- Empty, error and loading states designed and built.
- Accessibility checked (contrast, text scaling, screen reader labels).
- Analytics events fire correctly and contain no identifiers.

### 2. v1 is ready to release when
- **Clinical:** reviewer has signed off every method page, every eligibility rule, and the AI test set.
- **Safety:** 100% of the red-flag scenarios pass in automated and manual tests; AI refuses diagnosis and dosing outside approved content.
- **AI quality:** at least 100 realistic test questions (including myths, Pidgin and mixed-language, side effects, EC) scored by a clinician against an agreed pass mark.
- **Usability:** at least 8 target users complete the core tasks (find EC, get a method result, ask a doctor) with at least 80% task success and no critical confusion.
- **Performance:** cold start under 3 seconds on a low-cost Android device; core screens usable on a slow connection; app size kept as small as practical (set a target, e.g. under 40 MB, and measure).
- **Stability:** crash-free sessions of 99% or higher in beta.
- **Privacy:** NDPA checklist completed, privacy policy and consent screens reviewed, delete-my-data works end to end.
- **Legal:** telehealth arrangement and disclaimers reviewed by a health lawyer; entity set up to hold store accounts.
- **Store readiness:** Apple and Google health-app declarations completed.
- **Operations:** doctor rota, response-time target, escalation path and support inbox live.

### 3. v1 is a success at 90 days if
- Users report the app helped them (70% "yes" placeholder).
- A meaningful share took a next step (40% placeholder).
- No unresolved safety incidents.
- At least one partner conversation has started using your anonymised results.

### Verdict
Adopt these three layers as the PRD's acceptance framework.

### PRD changes
- Add "Definition of Done" as Section 14b, using the three levels above.

---

## Round 10: Skills needed

**Chidi:** Be honest about the team. Right now it's you.

**Design Lead:** The project needs roughly ten skills. You can cover some, AI tools can help with others, and a few must come from outside.

| Skill | Needed for | Who covers it | Priority |
|---|---|---|---|
| Product management | Scope, metrics, roadmap | **You** | Core |
| Product and UX design | Flows, UI, design system | **You** (strengthened) | Core |
| UX research | Interviews, usability tests, name test | **You**, with a trained helper for fieldwork in North Central | Core |
| Content design and health writing | Plain-language method content | **You + clinician review** | Core |
| Clinical review | Rules, content, AI test set, red flags | **Outside: your doctor network** (named reviewer, regular time) | **Must** |
| Mobile engineering | App build | **You, AI-assisted**, or a part-time developer | Core |
| Backend and data | Auth, database, security | **You, AI-assisted**; security review by a specialist | Core |
| AI evaluation | Test set, safety guardrails, cost control | **You + clinician** | Core |
| QA and device testing | Low-end Android, offline, flows | **Outside: freelance tester or student testers** | High |
| Legal and data protection | Telehealth, NDPA, terms, entity | **Outside: lawyer and data protection adviser** | **Must** |
| Translation and French clinical review | v1.1 | **Outside: bilingual health professional** | Later |
| Partnerships and fundraising | NGOs, grants, pilots | **You** | High |
| Illustration and motion (optional) | Brand warmth | **You or freelancer** | Nice to have |

### Verdict
You're covering around seven roles. The three non-negotiable outside inputs are **a clinical reviewer, a lawyer, and a QA tester**.

### PRD changes
- Add Section 17b: "Team and skills" with the table and a named owner for each *Must*.

---

## Closing round: What survives, what changes

**Dr. Musa:** I'll support this if the clinical sign-off and red-flag gates stay.

**Chidi:** Cut list is acceptable. I want the metrics and the partner dashboard in the plan from day one.

**Ngozi:** Check-ins and a human to ask. That's what I needed.

**Zainab:** Let me read about emergency contraception without making an account, and tell me it's private. Then I'll try the rest.

**Design Lead:** Then we ship a smaller, safer, more honest Oremi first.

### Scorecard: PRD v0.3

| Area | Rating | Comment |
|---|---|---|
| Problem and positioning | Good | Sharpen into a job-to-be-done statement |
| Target users | Needs work | One primary, one secondary persona |
| Goals and metrics | Needs work | Replace with the goal ladder |
| Feature scope | Too big | Cut to the "Must" list; move French and video |
| Safety and ethics | Strong start | Add red-flag logic table and clinician gates |
| Privacy | Good | Bring discretion into onboarding |
| Tech stack | Reasonable | Add doctor console, CMS, region decision |
| Flows and screens | Missing | Add Flows A to H and the screen inventory |
| Definition of done | Missing | Add the three-level framework |
| Distribution | Missing | Add a plan |
| Team and skills | Thin | Add the skills table and named outside owners |

### Top 12 changes to make to the PRD
1. One primary persona (Zainab-type) and one secondary (Ngozi-type).
2. Replace the problem statement with the job-to-be-done.
3. Replace goals and metrics with the goal ladder and north-star metric.
4. Make emergency contraception and the library **available without an account**.
5. Redesign the home as **intent-first** ("What brings you here?").
6. Cut v1 scope: async doctor access only; French and video move later.
7. Add the **doctor console** and **content admin** as v1 deliverables.
8. Make email optional and progressive; keep phone OTP as the only requirement.
9. Add Pidgin and mixed-language testing to the AI requirements.
10. Add the flows, screen inventory, and design principles.
11. Add the definition of done and release gates.
12. Add distribution, the team and skills table, and named outside owners for clinical, legal, and QA.

---

## Decisions that need you

1. **Do you accept async-only doctor access in v1?** (My strong recommendation.)
2. **Who is your clinical reviewer, and how many hours per week can they give?**
3. **Are you willing to move French to v1.1** while keeping the language selector for later?
4. **Intent-first home** instead of the old tile layout: agree?
5. **Email optional at sign-up, requested after first value:** agree?
6. **Who will you hire or recruit for QA and legal review?**
7. **Should I apply all 12 changes to the PRD now (v0.4)?**

---

## Sources used for facts in this debate
- Nigeria's modern contraceptive prevalence of about 15% against a 27% target, and commodity funding gaps: Guardian Nigeria, "Nigeria's contraceptive uptake stalls at 15% amid $25m funding gap" (https://guardian.ng/news/nigerias-contraceptive-uptake-stalls-at-15-amid-25m-funding-gap/).
- 71.2% of married women lacking autonomy in sexual and reproductive health decisions (2025 Gender in Nigeria report): Nigeria Health Watch (https://nigeriahealthwatch.com/articles/thought-leadership/womens-health-is-a-human-right-that-must-be-fought-and-won/).
- Original survey and design: your Bloom case study (14 respondents, all existing users).

*All clinical statements in the "Dr. Musa" voice are illustrative and must be verified against WHO guidance and Nigerian national family planning guidelines by your clinical reviewer.*
