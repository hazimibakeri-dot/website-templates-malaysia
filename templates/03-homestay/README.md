# WTM-003 — Homestay & Accommodation / Homestay & Penginapan

A static, bilingual (Bahasa Melayu / English) website template for homestays, chalets, guesthouses and small resorts.
The demo business, **Homestay Teratak Damai**, is fictional, as are all names, phone numbers, emails and addresses.

![Desktop screenshot](../../docs/screenshots/03-homestay-desktop.webp)

## Sections

- Hero with quick stats (`stats`)
- Rooms (`rooms`)
- Facilities (`facilities`)
- Gallery (`gallery`)
- Rates table with weekday and weekend rates (`rates`)
- Check-in/check-out times and house rules (`checkin`, `checkout`, `rules`)
- Booking enquiry form with an automatic price estimate (`bookingMessage`)

## Files

- `index.html` — page structure (no business content is written here)
- `config.js` — **all content and settings: edit this file**
- `css/styles.css` — this template's design
- `css/wtm-base.css`, `js/wtm-core.js` — shared runtime (copied from `assets/core/`; do not edit here)
- `js/site.js` — template-specific behaviour
- `images/` — original SVG illustrations and favicon; replace with your own photos

## Quick start

1. Copy this whole folder (`templates/03-homestay`) to your computer.
2. Double-click `index.html` to preview it. No server or installation is needed.
3. Open `config.js` in a text editor (Notepad, TextEdit or VS Code) and change the content.
   Text in `{ ms: "...", en: "..." }` is Bahasa Melayu and English.
4. Replace the illustrations in `images/` with your own photos, and update their paths wherever they appear in `config.js` or `index.html`.
5. When your real WhatsApp number is in `business.whatsapp` (format `60123456789`), set `demoMode: false`.
   Until then, every WhatsApp, phone, email and social button only shows a demo notice.

Top-level settings in this template's `config.js`: `id`, `defaultLanguage`, `demoMode`, `business`, `social`, `seo`, `whatsappMessage`, `bookingMessage`, `stats`, `rates`, `rooms`, `facilities`, `gallery`, `rules`, `checkin`, `checkout`, `text`.
See [docs/configuration.md](../../docs/configuration.md) for what each common setting does.

## Notes

- `js/site.js` calculates the estimate: Friday and Saturday nights use the weekend rate, other nights the weekday rate. It is an estimate only — the message tells guests the host will confirm availability and the final price.
- If you change `business.colors`, check that text is still readable (contrast of at least 4.5:1).

## Licence

MIT — see [LICENSE](../../LICENSE). The illustrations are original works created for this project.
