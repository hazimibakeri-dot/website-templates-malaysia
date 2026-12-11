# WTM-007 — Tuition Centre / Pusat Tuisyen

A static, bilingual (Bahasa Melayu / English) website template for tuition centres, tutors and learning classes.
The demo business, **Pusat Tuisyen Ilmu Cemerlang**, is fictional, as are all names, phone numbers, emails and addresses.

![Desktop screenshot](../../docs/screenshots/07-tuition-centre-desktop.webp)

## Sections

- Hero
- Programmes by level (`programmes`)
- Subjects (`subjects`)
- Weekly timetable (`schedule`)
- Example fees and registration fee (`fees`, `registrationFee`)
- Teachers shown with initials, not photos (`teachers`)
- FAQ (`faq`)
- Registration form with subject checkboxes (`registerMessage`)

## Files

- `index.html` — page structure (no business content is written here)
- `config.js` — **all content and settings: edit this file**
- `css/styles.css` — this template's design
- `css/wtm-base.css`, `js/wtm-core.js` — shared runtime (copied from `assets/core/`; do not edit here)
- `images/` — original SVG illustrations and favicon; replace with your own photos

## Quick start

1. Copy this whole folder (`templates/07-tuition-centre`) to your computer.
2. Double-click `index.html` to preview it. No server or installation is needed.
3. Open `config.js` in a text editor (Notepad, TextEdit or VS Code) and change the content.
   Text in `{ ms: "...", en: "..." }` is Bahasa Melayu and English.
4. Replace the illustrations in `images/` with your own photos, and update their paths wherever they appear in `config.js` or `index.html`.
5. When your real WhatsApp number is in `business.whatsapp` (format `60123456789`), set `demoMode: false`.
   Until then, every WhatsApp, phone, email and social button only shows a demo notice.

Top-level settings in this template's `config.js`: `id`, `defaultLanguage`, `demoMode`, `business`, `hours`, `social`, `seo`, `whatsappMessage`, `registerMessage`, `programmes`, `subjects`, `schedule`, `fees`, `registrationFee`, `teachers`, `faq`, `text`.
See [docs/configuration.md](../../docs/configuration.md) for what each common setting does.

## Notes

- All teachers are fictional. Only publish real teachers' names and qualifications with their permission.
- Do not promise exam results.
- If you change `business.colors`, check that text is still readable (contrast of at least 4.5:1).

## Licence

MIT — see [LICENSE](../../LICENSE). The illustrations are original works created for this project.
