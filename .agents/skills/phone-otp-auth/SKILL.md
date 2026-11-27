---
name: phone-otp-auth
description: Use when building sign-up, login, phone number OTP, Face ID or biometric unlock, session handling, or the age gate at sign-up. Use when the user mentions "OTP", "SMS", "Termii", or "login".
---

# phone-otp-auth

## Read first
- `docs/PRD.md` §6 F4 (account and sign-in), §6.5 (age policy: 18+), §14.3 (cost control and rate limits), §13 Privacy.
- `AGENTS.md` for secrets handling and environment rules.

## Design (verify versions and current docs before coding)
- Phone number is the main sign-in. Supabase Auth with a **Send SMS hook** calling the SMS provider (Termii is the recommendation; the provider stays behind one function so a backup can be swapped in).
- Face ID / fingerprint unlocks the app on a device that already has a session. It does not replace the OTP for a new device.
- Email is collected for communication, not as the login.

## Steps
1. Age gate comes before any account is created: 18+ confirmation, and an exit screen for users who say no (PRD §6.5). Do not store anything for a user who exits.
2. Implement the hook as an edge function. Provider keys live in Supabase secrets, never in the app or the repo.
3. SMS wording is neutral: no app health terms, no method names. Example shape: "Your Oremi code is 123456". Keep it short.
4. Rate limits per the PRD §14.3 numbers (per phone, per device, per day) plus a daily spend alarm.
5. Handle failure states in plain words: code not arrived, wrong code, expired code, too many tries, no network.
6. Delivery test on all four networks (MTN, Airtel, Glo, 9mobile) using the provider's delivery receipts, not just "sent". Record results in `docs/otp-delivery-tests.md`. Needs the user's real SIM numbers: ask.
7. Check DND handling: OTP must route through a channel that bypasses DND. Confirm with the provider.

## Checks
- Test with a mocked provider in CI; real-SMS tests run manually in staging.
- No secret in the diff (gitleaks).
- Expired and reused codes are rejected.

## Stop and ask
- Sender ID registration, paid provider account setup, or any real spend.
- Delivery on any network below the acceptable rate: report numbers, do not ship.
