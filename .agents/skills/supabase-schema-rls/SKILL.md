---
name: supabase-schema-rls
description: Use for any database work in Supabase - new tables, columns, migrations, row-level security policies, storage buckets, edge functions that read or write data, or seed data. Use when the user says "add a table", "store this", or "who can see this".
---

# supabase-schema-rls

## Read first
- `docs/PRD.md` §13 Privacy, legal and compliance (what data is personal and sensitive), §14 Technical approach.
- `AGENTS.md` for the Supabase commands, environments, and the rule about production.

## Rules
- **Never touch production.** Local Supabase (Docker) and staging only. Anything that changes a hosted database needs the user's approval first.
- A table is never created without row-level security (RLS) enabled **in the same migration**, plus its policies.
- Default policy is deny. A user can read and write only her own rows (`auth.uid()`).
- Seed data is obviously fake (names like "Test User", numbers like 0800-000-0000). Never copy real data.
- Store the minimum. If a column is not needed by a PRD requirement, do not add it.

## Steps
1. Name the PRD requirement the table serves. None = stop.
2. Write the migration file (never edit the database by hand). Include table, RLS enable, policies, indexes.
3. Write the RLS test: user A cannot read or change user B's rows; anonymous cannot read anything private.
4. Add the repo-wide test that **fails if any table in the schema lacks RLS** (create it once if missing).
5. Update shared types in `packages/shared`.
6. Run migration on local Supabase from scratch (reset + migrate + seed) to prove it applies cleanly.
7. Mark health-related columns as sensitive in a comment; check the data-protection note in `privacy-and-discretion`.

## Checks
- The RLS test suite passes and includes a negative case for every table.
- Reset-and-migrate from empty works.
- No service-role key appears in mobile code.

## Stop and ask
- Anything destructive: drop, truncate, data backfill, column removal.
- Any request to store data outside the region the user approved.
- A policy that needs to let doctors read user data (see `doctor-messaging-console`).
