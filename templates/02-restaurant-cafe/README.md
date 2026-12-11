# WTM-002 — Restaurant & Café / Restoran & Kafe

A static, bilingual (Bahasa Melayu / English) website template for kopitiam, cafés, restaurants and food stalls.
The demo business, **Kedai Kopi Batu Lima**, is fictional, as are all names, phone numbers, emails and addresses.

![Desktop screenshot](../../docs/screenshots/02-restaurant-cafe-desktop.webp)

## Sections

- Hero with opening status line
- About
- Menu with RM prices and category filter (`menu`)
- Feature band
- Visit: hours (`hours`, `hoursNote`), address, map link (`business.mapUrl`)
- Table reservation form that prepares a WhatsApp message (`reservationMessage`, `timeSlots`)

## Files

- `index.html` — page structure (no business content is written here)
- `config.js` — **all content and settings: edit this file**
- `css/styles.css` — this template's design
- `css/wtm-base.css`, `js/wtm-core.js` — shared runtime (copied from `assets/core/`; do not edit here)
- `js/site.js` — template-specific behaviour
- `images/` — original SVG illustrations and favicon; replace with your own photos

## Quick start

1. Copy this whole folder (`templates/02-restaurant-cafe`) to your computer.
2. Double-click `index.html` to preview it. No server or installation is needed.
3. Open `config.js` in a text editor (Notepad, TextEdit or VS Code) and change the content.
   Text in `{ ms: "...", en: "..." }` is Bahasa Melayu and English.
4. Replace the illustrations in `images/` with your own photos, and update their paths wherever they appear in `config.js` or `index.html`.
5. When your real WhatsApp number is in `business.whatsapp` (format `60123456789`), set `demoMode: false`.
   Until then, every WhatsApp, phone, email and social button only shows a demo notice.

Top-level settings in this template's `config.js`: `id`, `defaultLanguage`, `demoMode`, `business`, `hours`, `hoursNote`, `social`, `seo`, `whatsappMessage`, `reservationMessage`, `text`, `timeSlots`, `menu`.
See [docs/configuration.md](../../docs/configuration.md) for what each common setting does.

## Notes

- `js/site.js` adds the menu category filter and fills the reservation time slots.
- A day with `open: null` in `hours` is shown as closed.
- If you change `business.colors`, check that text is still readable (contrast of at least 4.5:1).

## Licence

MIT — see [LICENSE](../../LICENSE). The illustrations are original works created for this project.
