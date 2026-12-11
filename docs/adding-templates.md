# Adding a new template

1. **Create the folder** `templates/NN-short-name/`. Copy the closest existing template as a starting point.
2. **Set a unique `id`** in `config.js`, for example `wtm-11-photography`. It must be unique because it is the key that stores the visitor's language choice.
3. **Write the structure** in `index.html` with the data-binding attributes below. Do not hard-code business content in the HTML: it belongs in `config.js`.
4. **Style it** in `css/styles.css`. Keep `css/wtm-base.css` and `js/wtm-core.js` untouched and run `python3 scripts/sync_core.py` to copy them in.
5. **Add images** to `images/`: original or properly licensed only. Record them in [asset-attribution.md](asset-attribution.md).
6. **Register it** in `assets/js/showcase-config.js` (`templates` list) and in both READMEs.
7. **Update the tests.** `tests/static_checks.py` checks the number of template folders ("ten template folders present"); update that number.
8. **Run** `python3 scripts/screenshots.py --only NN-short-name` and `python3 tests/run_tests.py`. Add a `README.md` inside the folder.

## Required page elements

- `<html lang="ms-MY">`, a charset, viewport, `<title>`, meta description (50–170 characters), favicon.
- The first focusable element is a skip link to `#main`.
- `header`, `nav`, `main id="main"` and `footer` landmarks; exactly one `h1`; no skipped heading levels.
- A language switcher:

  ```html
  <div role="group" aria-label="Bahasa / Language">
    <button type="button" data-lang-btn="ms" aria-pressed="true" lang="ms">BM</button>
    <button type="button" data-lang-btn="en" aria-pressed="false" lang="en">EN</button>
  </div>
  ```

- At least one WhatsApp action (`data-wa`).
- `<script src="config.js" defer></script>` and then `<script src="js/wtm-core.js" defer></script>`.

## Data-binding attributes

| Attribute | Effect |
|---|---|
| `data-t="path"` | Sets the element's text from the config path, for example `business.name` or `text.hero.title`. |
| `data-format="rm\|time\|date\|hours\|upper"` | Formats a `data-t` value (`hours` reads `open`/`close` from the item). |
| `data-attr="alt:path;href:path"` | Sets attributes. |
| `data-list="path"` + child `<template>` | Repeats the template for each item. Inside it, paths are relative to the item; `$.path` reads from the root, and `_index` / `_value` are available. Works on `<select>` too. |
| `data-if="path"` / `data-if="!path"` | Hides the element when the value is empty (`null`, `""`, `false`, `0`, `[]`), or when it is not empty. |
| `data-empty-for="listId"` | Shown only when the list with that id renders no items. |
| `data-wa="messageKey"` | WhatsApp button using the given message (default `whatsappMessage`). `data-wa-item` fills `{item}`. |
| `data-tel`, `data-mail`, `data-social="facebook"` | Phone, email and social links from `business` and `social`. |
| `data-nav-toggle` + `aria-controls` | Mobile menu button; toggles `data-open` on the target, and Escape closes it. |
| `data-year` | Current year (for the footer). |
| `form[data-wa-form="messageKey"]` | Validates the form, then prepares a WhatsApp message. Wrap fields in `[data-field]` with a `label`. Use `data-not-past` on dates, `data-after="fieldName"` for an end date, and `fieldset[data-require-one]` for checkbox groups. Add a `.form-status` element for the error summary. |

## Template-specific scripts

Put extra behaviour in `js/site.js`, loaded after the core with `defer`. The core may finish before your script runs, so handle both cases:

```js
function init() { /* … */ }
if (document.documentElement.classList.contains("wtm-ready")) init();
document.addEventListener("wtm:ready", init);
document.addEventListener("wtm:language", init); // re-render on language change
```

## CSS gotchas

- List containers have a `<template>` as their first child. Use `:first-of-type` / `:nth-of-type`, not `:first-child`.
- The base list reset uses `:where()` (zero specificity), so any template rule overrides it.
