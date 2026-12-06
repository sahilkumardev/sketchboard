# Security Policy

Report security vulnerabilities privately. Do not open a public GitHub issue for an unpatched security problem.

Live deployment: https://sketchboard.axisbuddy.com

## Supported Versions

Security fixes apply to the latest code on the `main` branch (`0.1.x`).

| Version          | Supported |
| ---------------- | --------- |
| `main` (`0.1.x`) | Yes       |
| Older commits    | No        |

## Reporting a Vulnerability

Use one of these two private channels:

1. **GitHub Private Vulnerability Reporting (preferred):** Open a draft advisory at https://github.com/sahilkumardev/sketchboard/security/advisories/new.
2. **Email:** Send details to `sahilkumardev.com@gmail.com` with `[SketchBoard Security]` in the subject line.

Include as much of the following as you can:

- The affected route, API endpoint, or file path
- Step-by-step reproduction instructions or a minimal proof of concept
- Expected security boundary vs. observed behavior
- Potential impact and any suggested remediation

## Response Timeline

- **Acknowledgment:** Within 72 hours of your report.
- **Triage and status updates:** Confirmed severity and remediation plan shared as soon as reproduced.
- **Disclosure:** Coordinated disclosure after a fix is merged and deployed. Please avoid publishing exploit details before a patch is released.

## Security Architecture Notes

SketchBoard enforces several built-in boundaries that are directly in scope for security reports:

- **Authentication:** OAuth-only sign-in (GitHub and Google) via Better Auth with encrypted OAuth tokens at rest, signed `HttpOnly` session cookies, `trustedOrigins` checks, callback URL sanitization, and built-in rate limiting.
- **Authorization:** Organization membership checks on board actions, scene persistence (`/api/boards/[boardId]/scene`), and board media routes (`/api/boards/[boardId]/files`).
- **Asset Delivery:** Board uploads stored as authenticated Cloudinary raw resources and served with `X-Content-Type-Options: nosniff` and `Content-Security-Policy: sandbox`.
- **Environment Secrets:** Never commit `.env` files, database credentials, `BETTER_AUTH_SECRET`, OAuth client secrets, or Cloudinary credentials.
