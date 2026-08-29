# Contributing to DeepThink

Thanks for helping improve DeepThink. The project is in Public Alpha, so honest bug reports, focused pull requests, documentation improvements, and careful security feedback are especially valuable.

By participating, you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Before you start

- Search existing issues and pull requests before opening a duplicate.
- Use a bug report for reproducible defects and a feature request for proposed product changes.
- Discuss broad architectural changes in an issue before investing in an implementation.
- Never include credentials, personal data, private prompts, or exploitable vulnerability details in an issue or pull request.

## Development setup

Requirements:

- Node.js 20
- npm 10 or a version bundled with Node.js 20

```bash
git clone https://github.com/robotjaol/deepthink-gamma.git
cd deepthink-gamma
npm ci
copy .env.example .env.local
npm run dev
```

On macOS or Linux, replace `copy` with `cp`.

The current prototype reads `GEMINI_API_KEY` during the Vite build and calls Gemini from browser code. Any value embedded in a frontend bundle is public. Use only a restricted development key, never a production credential. The intended architecture moves AI calls behind an authenticated server-side boundary.

Supabase and Stripe variables in `.env.example` document the target migration. Parts of the current client still use placeholders or prototype implementations; see [ROADMAP.md](ROADMAP.md).

## Contribution workflow

1. Fork the repository and create a focused branch from `master`.
2. Make the smallest coherent change that solves the issue.
3. Keep implementation claims aligned with what the application actually does.
4. Run the required checks locally.
5. Commit with a clear conventional commit message.
6. Open a pull request and complete the template.

Suggested branch names:

```text
feat/scenario-filtering
fix/session-report-loading
docs/security-architecture
```

Suggested commit messages:

```text
feat: add scenario difficulty filter
fix: preserve task progress after refresh
docs: clarify Gemini key handling
```

## Required checks

```bash
npm ci
npm run build
```

There is not yet a repository-wide automated test or lint command. If your change introduces one, document it and add it to CI in the same pull request. Manually exercise the affected flow and describe the result in the pull request.

## Code quality expectations

- Keep TypeScript types explicit at module boundaries.
- Prefer small, composable React components and avoid unrelated refactors.
- Preserve accessibility: keyboard navigation, meaningful labels, focus states, and adequate contrast.
- Handle loading, empty, success, and error states for asynchronous work.
- Do not silently fall back from live data to demo data.
- Keep demo fixtures clearly named and separate from production data paths.
- Avoid adding dependencies when the platform or existing stack already provides the capability.
- Update documentation when behavior, configuration, or architecture changes.

## Pull request standards

A pull request should:

- explain the problem and the chosen solution;
- link the related issue when one exists;
- remain scoped to one logical change;
- include screenshots or recordings for visible UI changes;
- list manual and automated verification performed;
- call out migrations, configuration changes, and known limitations;
- contain no secrets or generated build output.

Maintainers may ask for a smaller scope, additional tests, documentation, or security hardening before merge.

## Security contributions

Do not publicly disclose a suspected exploitable vulnerability. Follow [SECURITY.md](SECURITY.md) and use GitHub's private vulnerability reporting flow. Security fixes should avoid logging secrets, returning sensitive provider errors to clients, or weakening authentication, authorization, validation, or Row Level Security.

## License

By contributing, you agree that your contributions will be licensed under the repository's [MIT License](LICENSE).
