# Changelog

All notable changes to this project are documented here.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project uses [Semantic Versioning](https://semver.org/).

## [1.0.0] — 2026-12-09

First public release.

### Added

- Ten static, bilingual (BM/EN) website templates:
  - WTM-001 Corporate Business
  - WTM-002 Restaurant & Café
  - WTM-003 Homestay
  - WTM-004 Professional Services
  - WTM-005 Freelancer Portfolio
  - WTM-006 Product Landing Page
  - WTM-007 Tuition Centre
  - WTM-008 Contractor & Renovation
  - WTM-009 Beauty, Salon & Spa
  - WTM-010 Small & Micro Business
- Shared dependency-free runtime (`assets/core/wtm-core.js`, `wtm-base.css`):
  - content binding from `config.js`
  - language switching and persistence
  - RM, time and date formatting
  - Malaysian phone normalisation
  - WhatsApp, phone and email links
  - accessible demo-mode notice
  - form validation
  - mobile navigation
- Showcase page with category filter, screenshots, preview and source links, download instructions, a beginner guide, licence and credits.
- Original SVG illustrations and favicons for every template.
- Test suite:
  - static HTML/CSS/repository checks
  - headless Chrome runner at 360/390/768/1024/1440 px covering layout, navigation, accessibility, contrast, content, localisation, WhatsApp, forms, links and language persistence
  - console-error and `file://` checks
- Maintenance scripts: core sync, screenshots, secret and privacy scan, illustration generator.
- Documentation:
  - beginner guide (BM + EN)
  - configuration, adding templates, local development, browser testing
  - GitHub Pages and Cloudflare Pages deployment guides
  - asset attribution and architecture decisions
- GitHub Actions CI with read-only permissions and SHA-pinned actions.

[1.0.0]: https://github.com/hazimibakeri-dot/website-templates-malaysia/releases/tag/v1.0.0
