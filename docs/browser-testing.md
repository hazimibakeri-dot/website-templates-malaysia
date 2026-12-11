# Browser testing

```bash
python3 tests/run_tests.py                              # everything
python3 tests/run_tests.py --static                     # no browser needed
python3 tests/run_tests.py --report docs/test-report.md # also write the Markdown report
```

The suite exits with a non-zero status if any check fails. CI runs the same command.

## How it works

The suite does not use Selenium, Puppeteer, Playwright or the Chrome DevTools Protocol. It drives Chrome's command-line **headless mode** only (`--dump-dom`, `--screenshot`, `--enable-logging`). So it runs on machines where remote debugging is disabled by policy, and it needs no Node.js.

1. **Static checks** (`tests/static_checks.py`) cover:
   - HTML structure, doctype, `lang`, meta tags, unique ids, `alt`/`width`/`height` on images
   - `rel="noopener"`, no CDN URLs, id references, local file references, skip links, language switchers
   - CSS sanity and `prefers-reduced-motion`
   - file sizes, junk files, template READMEs
2. **Core sync check:** every template's copy of the core runtime matches `assets/core/`.
3. **Secret and privacy scan** (`scripts/secret_scan.py`).
4. **In-browser runner** (`tests/browser/runner.html` + `runner.js`). Each page is loaded in an iframe, and the iframe width sets the viewport for media queries. Chrome dumps the DOM, which contains the JSON results.
   - **At 360, 390, 768, 1024 and 1440 px:**
     - no horizontal overflow
     - visible images load
     - text stays inside the viewport (≤ 390 px)
     - the mobile menu opens and closes, or the desktop navigation is visible
   - **Accessibility (390 px):**
     - accessible names, alt text, one `h1`, heading order, landmarks
     - skip link first, form labels, visible focus indicator
     - 24 px minimum target size, `aria-pressed`
     - WCAG AA text contrast, computed from the rendered colours
   - **Content:**
     - no binding artefacts (`undefined`, `NaN`, `[object Object]`, unreplaced `{business}`, lorem ipsum), and every text binding filled
     - title, meta description, `lang`, Open Graph tags
     - no requests to external hosts
   - **Localisation:** every `ms`/`en` pair is complete, and the default language is applied.
   - **WhatsApp:**
     - phone normalisation and link building
     - demo mode exposes no live links and shows an accessible notice (focus inside the dialog, Escape closes it)
     - with a configured number, correct `wa.me` and `tel:` links are produced
   - **Forms:**
     - an empty submit shows errors linked to the fields
     - an invalid Malaysian phone number is rejected
     - a valid submit prepares the message
   - **Template logic:** homestay weekday/weekend estimate, product totals, menu filter, showcase filter counts.
   - **Links:** every internal URL and asset is fetched, in-page anchors exist, and scripts parse.
   - **Language:** switching to English, persistence after reload, and switching back.
5. **Console pass:** every page is loaded directly at 1440 and 360 px and must log nothing to the console.
6. **`file://` pass:** every page is opened from disk and must render without console messages.

## Limitations (reported honestly)

- **No Lighthouse score is published.** Lighthouse needs Node.js and the DevTools Protocol, which were not available in the release environment. Page weight (requests and kilobytes) is measured by the runner instead, and the report lists it.
- The checks run in Chromium only. Firefox and Safari have not been tested automatically.
- Contrast is computed for text on solid or semi-transparent colour backgrounds. Text placed over a background image or an opaque gradient is **skipped** by the automated check and was reviewed visually in the screenshots.
- Automated accessibility checks do not replace testing with a real screen reader.

## Screenshots

`python3 scripts/screenshots.py` captures every page at 1440×900 (desktop) and 390×844 (mobile) into `docs/screenshots/`.
