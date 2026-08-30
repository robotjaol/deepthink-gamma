# DeepThink Alpha Implementation Backlog

This checklist tracks near-term implementation work for the current Public Alpha. It is not a release promise. See [ROADMAP.md](ROADMAP.md) for long-term product direction and phase-level goals; use GitHub issues for owners, acceptance criteria, and implementation discussion.

## P0 — Security & Architecture

- [ ] Move every Gemini request behind an authenticated server or Edge Function boundary; remove browser key injection from `vite.config.ts`.
- [ ] Replace simulated authentication and dummy tokens with Supabase Auth, including safe session refresh, logout, and password-reset behavior.
- [ ] Define a minimal environment contract for public browser configuration versus server-only secrets; keep real credentials out of Git, logs, client bundles, and error responses.
- [ ] Convert the draft schema in `supabase.md` into versioned migrations and seed data that can be reproduced locally.
- [ ] Review and test Row Level Security for every user-owned table and storage bucket, including negative authorization tests.
- [ ] Keep score, XP, badge, subscription, and other integrity-sensitive writes on trusted server paths.
- [ ] Harden Edge Functions with authentication, authorization, input validation, rate limits, idempotency, and safe provider-error handling.
- [ ] Verify Stripe webhook signatures before processing events; store Stripe and Supabase service-role credentials only in server-side secret storage.
- [ ] Add automated secret scanning and dependency review to CI.
- [ ] Document data retention, export, deletion, incident response, and provider boundaries before accepting real user data.

## P1 — Supabase MVP

- [ ] Connect profiles and authentication to Supabase and remove prototype credential/account interactions.
- [ ] Migrate scenarios, sessions, custom challenges, notes, tasks, badges, leaderboard state, and feature requests from fixtures or `localStorage` to typed data access modules.
- [ ] Make Supabase the authoritative source for user-owned state and define consistent loading, empty, offline, and error states.
- [ ] Configure private-by-default profile image storage with validated file type, size, ownership, and deletion behavior.
- [ ] Implement trusted session-completion processing for scores, streaks, quests, and badge awards.
- [ ] Implement trusted task-completion processing for XP and level changes.
- [ ] Add integration tests for authentication, ownership boundaries, session persistence, notes/tasks CRUD, and server-side award logic.
- [ ] Remove dummy fixtures only after every consuming screen has a tested replacement.

## P2 — Product Quality

- [ ] Add linting, formatting, type-checking, unit tests, and critical user-journey tests as required CI gates.
- [ ] Audit keyboard navigation, focus handling, color contrast, semantic headings, form labels, reduced motion, and screen-reader output.
- [ ] Add explicit prototype labels wherever data, scoring, recommendations, social proof, or commercial editions are illustrative.
- [ ] Improve AI failure handling, structured-output validation, retry limits, uncertainty language, and feedback safety.
- [ ] Create evaluation fixtures for scoring consistency, harmful advice, bias, unsupported citations, cost, and latency.
- [ ] Replace non-functional newsletter and contact interactions with honest links or working, privacy-reviewed flows.
- [ ] Add observability without logging prompts, credentials, personal data, or sensitive provider responses.
- [ ] Measure and reduce initial bundle size, then define a performance budget.

## P3 — Community & Release

- [ ] Triage existing issues and label a small set of well-scoped `good first issue` tasks.
- [ ] Add maintainership, review, and decision-making guidance for contributors.
- [ ] Publish a contributor-friendly local Supabase setup once migrations and seed data are reproducible.
- [ ] Define versioning, changelog, release notes, rollback, and alpha feedback procedures.
- [ ] Add a promotion-readiness checklist covering factual claims, demo content, screenshots, privacy notice, security warnings, and live-link verification.
- [ ] Re-review README, roadmap, community health files, and public UI before each tagged release.
