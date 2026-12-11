# WTM-005 — Freelancer Portfolio / Portfolio Pekerja Bebas

A static, bilingual (Bahasa Melayu / English) website template for freelancers, designers, developers and students.
The demo business, **Aisyah Karim (fictional person)**, is fictional, as are all names, phone numbers, emails and addresses.

![Desktop screenshot](../../docs/screenshots/05-personal-portfolio-desktop.webp)

## Sections

- Sidebar with navigation and language switch
- Introduction with portrait placeholder
- Selected projects (`projects`)
- Skills (`skills`)
- Services with starting prices (`services`)
- Experience timeline (`experience`)
- Contact form, WhatsApp, email and social links (`contactMessage`, `projectTypes`, `budgets`, `social`)

## Files

- `index.html` — page structure (no business content is written here)
- `config.js` — **all content and settings: edit this file**
- `css/styles.css` — this template's design
- `css/wtm-base.css`, `js/wtm-core.js` — shared runtime (copied from `assets/core/`; do not edit here)
- `images/` — original SVG illustrations and favicon; replace with your own photos

## Quick start

1. Copy this whole folder (`templates/05-personal-portfolio`) to your computer.
2. Double-click `index.html` to preview it. No server or installation is needed.
3. Open `config.js` in a text editor (Notepad, TextEdit or VS Code) and change the content.
   Text in `{ ms: "...", en: "..." }` is Bahasa Melayu and English.
4. Replace the illustrations in `images/` with your own photos, and update their paths wherever they appear in `config.js` or `index.html`.
5. When your real WhatsApp number is in `business.whatsapp` (format `60123456789`), set `demoMode: false`.
   Until then, every WhatsApp, phone, email and social button only shows a demo notice.

Top-level settings in this template's `config.js`: `id`, `defaultLanguage`, `demoMode`, `business`, `social`, `seo`, `whatsappMessage`, `contactMessage`, `text`, `projects`, `skills`, `services`, `experience`, `projectTypes`, `budgets`.
See [docs/configuration.md](../../docs/configuration.md) for what each common setting does.

## Notes

- The person, projects and employers are fictional. Replace them with your own real work only.
- If you change `business.colors`, check that text is still readable (contrast of at least 4.5:1).

## Licence

MIT — see [LICENSE](../../LICENSE). The illustrations are original works created for this project.
