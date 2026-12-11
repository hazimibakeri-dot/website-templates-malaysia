# Security policy

## Supported versions

| Version | Supported |
|---|---|
| 1.0.x | ✅ |

## Scope

These are static templates: there is no server code, database, login or payment processing. Relevant issues include:

- cross-site scripting through configuration values or URL parameters;
- links that open without `rel="noopener"`;
- contact actions that leak data or send messages without the user's action;
- secrets or personal data accidentally committed to the repository;
- weaknesses in the GitHub Actions workflow.

## Reporting a vulnerability

Please **do not open a public issue** for a security problem. Use GitHub's private reporting instead: open the repository's **Security** tab and choose **Report a vulnerability**.

Include the affected template or file, the steps to reproduce, and the impact. We aim to acknowledge reports within 7 days. This is a volunteer-maintained open-source project, so there is no bug bounty.

## Guidance for people using the templates

- Never put API keys, passwords or private tokens in `config.js`. Everything in a static site is public.
- Only link to trusted websites in `social` and `mapUrl`.
- Keep `demoMode: true` until your real WhatsApp number and links are configured and checked.
