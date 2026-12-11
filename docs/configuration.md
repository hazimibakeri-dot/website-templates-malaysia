# Configuration reference

Every template reads its content from `config.js`, which sets `window.WTM_CONFIG`. A plain script (not JSON and not an ES module) is used so that the site also works when `index.html` is opened directly from disk (`file://`).

## Value types

| Type | Example | Notes |
|---|---|---|
| Bilingual text | `{ ms: "Selamat datang", en: "Welcome" }` | Shown in the visitor's chosen language. If one language is missing, the other is used. |
| Plain text | `"Kedai Kopi Batu Lima"` | Shown as-is in both languages (names, brands). |
| Price | `8.5`, `1200` | Number in ringgit, shown as `RM8.50` and `RM1,200`. `0` or empty means "no price" (for example, a free delivery option). |
| Time | `"07:00"`, `"22:30"` | 24-hour input. Shown as `7:00 pagi` / `10:30 malam` (BM) or `7:00 AM` / `10:30 PM` (EN). |
| Date | `"2026-12-31"` | ISO input, shown as `31/12/2026`. |
| Phone | `"+60 3-1234 5678"` | Any common Malaysian format is accepted. `tel:` links use `+60…`. |
| WhatsApp | `"60123456789"` | International format: digits only, starting with `60`. A leading `0` is converted to `60`. |

## Common settings (all templates)

| Key | Purpose |
|---|---|
| `id` | Unique id. Used to store the visitor's language choice (`localStorage` key `wtm-lang-<id>`). |
| `defaultLanguage` | `"ms"` or `"en"`: the language a first-time visitor sees. |
| `demoMode` | `true` (default): WhatsApp, phone, email and social links only show a demo notice. Set to `false` once real details are configured. |
| `business.name`, `logoText`, `tagline`, `description` | Identity texts. |
| `business.phone`, `whatsapp`, `email`, `address`, `mapUrl` | Contact details. Leave `mapUrl` or `email` as `""` to hide the related link. |
| `business.colors` | For example `{ brand: "#12304a", accent: "#c97d0a" }`. Sets the CSS variables `--brand` and `--accent`. Keep text contrast of at least 4.5:1. |
| `hours` | List of `{ days, open, close }`. Use `open: null` for a closed day. |
| `social` | `{ facebook: "https://…", instagram: "", … }`. An empty value hides that link. |
| `seo.title`, `seo.description` | Bilingual page title and meta description. The `og:` tags are updated too. |
| `whatsappMessage` | Default message for WhatsApp buttons. |
| `*Message` (for example `reservationMessage`) | Message template for a form, named by the form's `data-wa-form` attribute. |
| `text` | All interface labels, in both languages. |

### Message placeholders

Message templates can use `{placeholders}`:

- **Buttons:** `{business}` (business name), plus `{item}` on per-product buttons.
- **Forms:** every form field's `name`, for example `{name}`, `{phone}`, `{date}`, `{time}`, `{pax}`. The visible option text is used for selects and radios. Ticked checkboxes are joined with commas. Dates are formatted as DD/MM/YYYY. Empty optional fields become `-`.
- Use `\n` for a new line.

```js
reservationMessage: {
  ms: "Salam {business}, saya ingin membuat tempahan meja.\nNama: {name}\nTarikh: {date}\nMasa: {time}\nBilangan orang: {pax}",
  en: "Hello {business}, I would like to reserve a table.\nName: {name}\nDate: {date}\nTime: {time}\nGuests: {pax}"
}
```

### Lists

Most sections are lists, such as `services`, `menu`, `rooms`, `products` or `faq`. Add, remove or reorder items by copying the `{ … }` blocks, keeping the commas between them. A section whose list is empty is hidden automatically.

## Template-specific settings

Each template's `README.md` lists its sections and the settings that drive them. Highlights:

- **03 Homestay:** `rates.weekday` / `rates.weekend`. Friday and Saturday nights use the weekend rate in the estimate.
- **06 Product:** `packages` (`id`, `price`, `qty`), `delivery` (`id`, `fee`). The total is the package price × quantity + delivery fee.
- **10 Small business:** `ordersOpen: false` shows a "not taking orders" notice.

## Going live checklist

1. Replace all fictional content with real content.
2. Set `business.whatsapp` to your real number, then set `demoMode: false`.
3. Test every button on a phone.
4. Update `seo.title` and `seo.description` in both languages.
