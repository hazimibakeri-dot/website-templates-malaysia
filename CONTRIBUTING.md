# Contributing

Thank you for helping improve Website Templates Malaysia! Bug reports, accessibility fixes, BM/EN wording improvements and new templates are all welcome.
Sumbangan dalam Bahasa Melayu atau English dialu-alukan.

## Ground rules

- **Fictional content only.** Never add real people's names, real phone numbers, real addresses or real customer reviews. Use zero-filled numbers such as `60120000000` and `*.example` email domains.
- **No external dependencies at runtime.** No CDNs, web fonts from third-party servers, trackers or analytics. Templates must work offline and from `file://`.
- **Original or properly licensed assets only.** Record every asset's source in [docs/asset-attribution.md](docs/asset-attribution.md) and, if third-party, in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- **Honest content.** No fake badges, fake metrics, invented certifications, medical claims or payment flows that do not really exist.
- **Both languages.** Every user-facing string needs both `ms` and `en`. Use natural Malaysian Bahasa Melayu, not word-for-word translation.

## Development workflow

1. Fork the repository and create a branch: `git checkout -b fix/short-description`.
2. Make your change. If you edit `assets/core/wtm-core.js` or `assets/core/wtm-base.css`, run `python3 scripts/sync_core.py` to copy them into every template.
3. Run the tests: `python3 tests/run_tests.py`. Every check must pass.
4. If the layout changed, regenerate screenshots: `python3 scripts/screenshots.py`.
5. Run `python3 scripts/secret_scan.py`.
6. Open a pull request. Say what you changed and why, and include screenshots for visual changes.

See [docs/local-development.md](docs/local-development.md) and [docs/adding-templates.md](docs/adding-templates.md) for details.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `test:`, `chore:`. Write the subject in the imperative, for example `fix: keep menu filter visible at 360px`.

## Code style

- Semantic HTML first; ARIA only where HTML has no native equivalent.
- Vanilla ES5-compatible JavaScript in templates, so it runs from `file://` without modules.
- CSS custom properties for colours; text contrast of at least 4.5:1, or 3:1 for large text.
- Touch targets of at least 24×24 px (44×44 px preferred).

By contributing you agree that your contribution is licensed under the [MIT Licence](LICENSE) and that you will follow the [Code of Conduct](CODE_OF_CONDUCT.md).
