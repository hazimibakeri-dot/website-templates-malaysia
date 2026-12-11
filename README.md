# Website Templates Malaysia

**English** · [Bahasa Melayu](README.ms.md)

Ten free, static, bilingual (Bahasa Melayu / English) website templates for Malaysian SMEs, small sellers, freelancers and students. They are built with plain HTML, CSS and JavaScript. There is no framework, no build step and no runtime dependency.

Each template:

- keeps all of its content in **one settings file**, `config.js`;
- has a **BM/EN language switcher** that remembers the visitor's choice;
- uses **RM prices**, Malaysian phone formats, local 12-hour times and Malaysian states;
- turns enquiry forms into **WhatsApp messages**, with a safe **demo mode** that sends nothing until you add a real number;
- has been tested at **360, 390, 768, 1024 and 1440 px** for layout, accessibility, links and languages (see the [test report](docs/test-report.md));
- **opens straight from disk**: double-click `index.html`.

The repository root `index.html` is a showcase page with category filters, screenshots, preview links and a beginner guide.

> **No live demo is published yet.** Downloading or forking this repository does not create a live website. To publish one, follow [deploy-github-pages.md](docs/deploy-github-pages.md) or [deploy-cloudflare-pages.md](docs/deploy-cloudflare-pages.md).

## Templates

| Code | Template | Folder | Highlights |
|---|---|---|---|
| WTM-001 | Corporate Business | [`templates/01-corporate-business`](templates/01-corporate-business) | Priced services, strengths, projects, illustrative testimonials |
| WTM-002 | Restaurant & Café | [`templates/02-restaurant-cafe`](templates/02-restaurant-cafe) | Menu with category filter, hours, table reservation form |
| WTM-003 | Homestay & Accommodation | [`templates/03-homestay`](templates/03-homestay) | Rooms, rates, house rules, date-based price estimate |
| WTM-004 | Professional Services | [`templates/04-professional-services`](templates/04-professional-services) | Price table, coverage areas, process, FAQ, quote form |
| WTM-005 | Freelancer Portfolio | [`templates/05-personal-portfolio`](templates/05-personal-portfolio) | Projects, skills, services, experience timeline |
| WTM-006 | Product Landing Page | [`templates/06-product-landing`](templates/06-product-landing) | Packages, shipping, live totals, WhatsApp order (no payments) |
| WTM-007 | Tuition Centre | [`templates/07-tuition-centre`](templates/07-tuition-centre) | Programmes, timetable, fees, fictional teachers, registration |
| WTM-008 | Contractor & Renovation | [`templates/08-contractor-renovation`](templates/08-contractor-renovation) | Case studies, process timeline, detailed quote form |
| WTM-009 | Beauty, Salon & Spa | [`templates/09-beauty-salon-spa`](templates/09-beauty-salon-spa) | Treatment menu, gallery, appointment form |
| WTM-010 | Small & Micro Business | [`templates/10-small-business`](templates/10-small-business) | Per-product order buttons, delivery options, orders-closed notice |

<table>
  <tr>
    <td><img src="docs/screenshots/01-corporate-business-desktop.webp" alt="WTM-001 Corporate Business, desktop" width="400"></td>
    <td><img src="docs/screenshots/02-restaurant-cafe-desktop.webp" alt="WTM-002 Restaurant & Café, desktop" width="400"></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/03-homestay-desktop.webp" alt="WTM-003 Homestay, desktop" width="400"></td>
    <td><img src="docs/screenshots/06-product-landing-desktop.webp" alt="WTM-006 Product Landing Page, desktop" width="400"></td>
  </tr>
</table>

All screenshots are in [`docs/screenshots/`](docs/screenshots), in desktop and mobile versions.

## Quick start (no coding experience)

1. Click **Code → Download ZIP** on GitHub and extract it.
2. Copy one folder from `templates/`, for example `templates/02-restaurant-cafe`.
3. Double-click `index.html` to preview it in your browser.
4. Open `config.js` in a text editor and change the business name, prices, hours and text. Text in `{ ms: "...", en: "..." }` is Bahasa Melayu and English.
5. Replace the pictures in `images/` with your own photos.
6. Put your real WhatsApp number (for example `60123456789`) in `business.whatsapp`, then set `demoMode: false`.
7. Upload the folder to a static host.

The full step-by-step guide, in Bahasa Melayu and English, is [docs/beginner-guide.md](docs/beginner-guide.md).

## For developers

```bash
git clone https://github.com/hazimibakeri-dot/website-templates-malaysia.git
cd website-templates-malaysia
python3 -m http.server 8000      # then open http://localhost:8000
```

| Task | Command |
|---|---|
| Run all tests (static + headless Chrome) | `python3 tests/run_tests.py` |
| Static checks only (no browser needed) | `python3 tests/run_tests.py --static` |
| Copy the shared core into every template | `python3 scripts/sync_core.py` |
| Regenerate screenshots | `python3 scripts/screenshots.py` |
| Scan for secrets and personal data | `python3 scripts/secret_scan.py` |

The tests need Python 3.9+ and a local Chrome or Chromium. No Node.js or pip packages are needed.

### Documentation

- [Beginner guide (BM + EN)](docs/beginner-guide.md)
- [Configuration reference](docs/configuration.md)
- [Adding a new template](docs/adding-templates.md)
- [Local development](docs/local-development.md)
- [Browser testing](docs/browser-testing.md) · [Latest test report](docs/test-report.md)
- [Deploy to GitHub Pages](docs/deploy-github-pages.md) · [Deploy to Cloudflare Pages](docs/deploy-cloudflare-pages.md)
- [Asset attribution](docs/asset-attribution.md)
- [Architecture decisions](docs/architecture-decisions.md)

### Repository layout

```
index.html, assets/        Showcase page
assets/core/               Shared runtime: wtm-core.js, wtm-base.css (source of truth)
templates/NN-name/         One self-contained template per folder
docs/                      Guides, screenshots and the test report
scripts/                   Maintenance scripts (sync core, screenshots, secret scan, illustrations)
tests/                     Static checks and the headless-browser test runner
```

## Content honesty

- All businesses, people, phone numbers (zero-filled placeholders such as `+60 3-0000 0000` and `60120000000`), emails (`*.example`) and addresses are **fictional**.
- Testimonials are labelled as illustrative, and teacher profiles are fictional.
- The contractor template shows no licence or certification numbers. The beauty template makes no medical claims.
- The product template has **no payment processing**. It only prepares a WhatsApp order message.
- Before publishing, replace the demo content with true information about your own business.

## Contributing, security and licence

- Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).
- To report a security issue, see [SECURITY.md](SECURITY.md).
- Released under the [MIT Licence](LICENSE) © 2026 Kiyora Tech. Third-party notices are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
