# DeepThink Roadmap

DeepThink is a Public Alpha. This roadmap describes direction, not a delivery guarantee. Priorities may change as the team learns from contributors and users.

## Current status: Public Alpha

The repository is a functional frontend prototype. The user interface and primary simulation loop can be explored, while much of the supporting product state still comes from dummy fixtures or `localStorage`. Gemini is invoked from browser code, authentication is simulated, and Supabase/Stripe integration is incomplete. Do not treat the current application as production-ready.

## Phase 0 — Open Source Readiness

- [x] Add an MIT license and community health files.
- [x] Add issue and pull request templates.
- [x] Add build CI and dependency update automation.
- [x] Document current limitations and security boundaries.
- [ ] Add automated tests for critical user journeys.
- [ ] Add linting, formatting, and type-checking gates.
- [ ] Define a release and versioning process.

## Phase 1 — Supabase MVP Migration

- [ ] Replace dummy authentication with Supabase Auth.
- [ ] Move scenario, session, profile, note, task, badge, and leaderboard state from fixtures/`localStorage` to Postgres.
- [ ] Validate and test Row Level Security policies.
- [ ] Move profile uploads to configured Supabase Storage.
- [ ] Move Gemini calls behind authenticated Edge Functions or another trusted server boundary.
- [ ] Complete Stripe checkout and webhook flows with server-side secrets and idempotency.
- [ ] Add migrations, seed data, and reproducible local setup.

## Phase 2 — Learning Intelligence

- [ ] Establish transparent scoring rubrics and evaluation datasets.
- [ ] Track skill progression across scenarios.
- [ ] Improve feedback quality, uncertainty handling, and bias analysis.
- [ ] Add adaptive scenario recommendations based on demonstrated needs.
- [ ] Add privacy-aware learning analytics and export/delete controls.
- [ ] Evaluate model output safety, consistency, cost, and latency.

## Phase 3 — Community Platform

- [ ] Add moderated community-created challenges.
- [ ] Add creator attribution, versioning, reporting, and review workflows.
- [ ] Launch trustworthy leaderboards, leagues, badges, and challenge discovery.
- [ ] Add collaboration and sharing with privacy controls.
- [ ] Publish contributor and moderator playbooks.

## Phase 4 — Platform Expansion

- [ ] Expand professional domains and multilingual content.
- [ ] Add organization and cohort experiences.
- [ ] Explore mobile and offline-friendly delivery.
- [ ] Provide integration and extension points for external learning systems.
- [ ] Improve accessibility, observability, reliability, and regional deployment options.

## How to influence the roadmap

Open a feature request describing the user problem, who it affects, the evidence behind it, and the smallest useful outcome. Contributions should not describe planned items as already shipped.
