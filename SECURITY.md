# Security Policy

DeepThink is currently a Public Alpha and is not ready for production or sensitive data. The repository includes prototype authentication, dummy data, placeholder service configuration, and a client-side Gemini integration that must be replaced before production use.

## Supported versions

| Version | Supported |
| --- | --- |
| Latest commit on `master` | Best-effort security fixes |
| Tagged releases | No supported release yet |
| Forks and older commits | Not supported |

## Reporting a vulnerability

Please do not report exploitable vulnerabilities in a public issue, discussion, pull request, or social post.

Use the repository's **Security** tab and choose **Report a vulnerability** to open a private GitHub Security Advisory. Include:

- the affected component and commit;
- clear reproduction steps or a minimal proof of concept;
- the impact and realistic attack conditions;
- any suggested mitigation;
- whether you believe credentials or user data were exposed.

If private vulnerability reporting is unavailable, open a public issue containing only a request for a private security contact. Do not include vulnerability details in that issue.

You can expect an initial acknowledgement on a best-effort basis. Maintainers will validate the report, coordinate a fix and disclosure timeline where appropriate, and credit reporters who want attribution.

## Credential handling

- Never commit API keys, access tokens, service-role keys, webhook secrets, `.env.local`, or copied production configuration.
- Treat any Gemini key exposed to the frontend bundle as public and potentially recoverable by users.
- Use only restricted, disposable development keys while the client-side integration remains.
- Store Supabase service-role keys, Stripe secret keys, and webhook signing secrets only in server-side secret stores.
- Rotate a credential immediately if it is committed, logged, shared in an issue, or embedded in a deployed bundle. Removing it from Git history is not sufficient on its own.
- Keep Supabase Row Level Security enabled and test policies with both authorized and unauthorized users.

## Security boundaries under development

The target architecture moves Gemini and payment operations behind authenticated server-side functions, validates requests, rate-limits abuse, and persists user data through Supabase with tested Row Level Security. See [ROADMAP.md](ROADMAP.md) for the migration status.
