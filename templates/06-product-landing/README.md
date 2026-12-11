# WTM-006 — Product Landing Page / Halaman Produk

A static, bilingual (Bahasa Melayu / English) website template for one-product sellers, launches and pre-orders.
The demo business, **Sambal Garing Seri**, is fictional, as are all names, phone numbers, emails and addresses.

![Desktop screenshot](../../docs/screenshots/06-product-landing-desktop.webp)

## Sections

- Hero with product image and price from the cheapest package
- Benefits (`benefits`)
- Gallery (`gallery`)
- Specifications (`specs`, `specsNote`)
- Packages (`packages`)
- Order form with live subtotal, shipping and total (`delivery`, `states`, `orderMessage`)
- FAQ (`faq`)
- Mobile order bar

## Files

- `index.html` — page structure (no business content is written here)
- `config.js` — **all content and settings: edit this file**
- `css/styles.css` — this template's design
- `css/wtm-base.css`, `js/wtm-core.js` — shared runtime (copied from `assets/core/`; do not edit here)
- `js/site.js` — template-specific behaviour
- `images/` — original SVG illustrations and favicon; replace with your own photos

## Quick start

1. Copy this whole folder (`templates/06-product-landing`) to your computer.
2. Double-click `index.html` to preview it. No server or installation is needed.
3. Open `config.js` in a text editor (Notepad, TextEdit or VS Code) and change the content.
   Text in `{ ms: "...", en: "..." }` is Bahasa Melayu and English.
4. Replace the illustrations in `images/` with your own photos, and update their paths wherever they appear in `config.js` or `index.html`.
5. When your real WhatsApp number is in `business.whatsapp` (format `60123456789`), set `demoMode: false`.
   Until then, every WhatsApp, phone, email and social button only shows a demo notice.

Top-level settings in this template's `config.js`: `id`, `defaultLanguage`, `demoMode`, `business`, `product`, `social`, `seo`, `whatsappMessage`, `orderMessage`, `benefits`, `specs`, `specsNote`, `gallery`, `packages`, `delivery`, `states`, `faq`, `text`.
See [docs/configuration.md](../../docs/configuration.md) for what each common setting does.

## Notes

- There is **no payment processing**. The order form only prepares a WhatsApp message; payment is arranged directly between buyer and seller.
- `js/site.js` exposes `WTMProduct.calculate(config, packageId, qty, deliveryId)` for the totals.
- Product claims in `benefits` and `specs` must be true for your real product.
- If you change `business.colors`, check that text is still readable (contrast of at least 4.5:1).

## Licence

MIT — see [LICENSE](../../LICENSE). The illustrations are original works created for this project.
