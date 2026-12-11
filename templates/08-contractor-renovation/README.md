# WTM-008 — Contractor & Renovation / Kontraktor & Ubah Suai

A static, bilingual (Bahasa Melayu / English) website template for contractors, renovation and building services.
The demo business, **Binaan Kukuh Renovation**, is fictional, as are all names, phone numbers, emails and addresses.

![Desktop screenshot](../../docs/screenshots/08-contractor-renovation-desktop.webp)

## Sections

- Hero
- Services (`services`)
- Project case studies (`projects`)
- Work process timeline (`process`)
- Coverage areas (`coverage`)
- Detailed quote form (`quoteMessage`, `workTypes`, `propertyTypes`, `budgets`, `startOptions`)

## Files

- `index.html` — page structure (no business content is written here)
- `config.js` — **all content and settings: edit this file**
- `css/styles.css` — this template's design
- `css/wtm-base.css`, `js/wtm-core.js` — shared runtime (copied from `assets/core/`; do not edit here)
- `images/` — original SVG illustrations and favicon; replace with your own photos

## Quick start

1. Copy this whole folder (`templates/08-contractor-renovation`) to your computer.
2. Double-click `index.html` to preview it. No server or installation is needed.
3. Open `config.js` in a text editor (Notepad, TextEdit or VS Code) and change the content.
   Text in `{ ms: "...", en: "..." }` is Bahasa Melayu and English.
4. Replace the illustrations in `images/` with your own photos, and update their paths wherever they appear in `config.js` or `index.html`.
5. When your real WhatsApp number is in `business.whatsapp` (format `60123456789`), set `demoMode: false`.
   Until then, every WhatsApp, phone, email and social button only shows a demo notice.

Top-level settings in this template's `config.js`: `id`, `defaultLanguage`, `demoMode`, `business`, `hours`, `social`, `seo`, `whatsappMessage`, `quoteMessage`, `services`, `projects`, `process`, `coverage`, `workTypes`, `propertyTypes`, `budgets`, `startOptions`, `text`.
See [docs/configuration.md](../../docs/configuration.md) for what each common setting does.

## Notes

- The demo deliberately shows **no licence or certification numbers**. Only add registrations (for example CIDB) that your business really holds.
- If you change `business.colors`, check that text is still readable (contrast of at least 4.5:1).

## Licence

MIT — see [LICENSE](../../LICENSE). The illustrations are original works created for this project.
