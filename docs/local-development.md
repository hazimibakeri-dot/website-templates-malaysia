# Local development

## Requirements

- Any modern browser.
- **Python 3.9+**: for the local server, tests and scripts. Only the standard library is used.
- **Google Chrome or Chromium**: for the browser tests and screenshots. Set `CHROME_PATH` if it is not found automatically.

There is no Node.js, npm, bundler or build step.

## Run locally

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000/> for the showcase, or <http://localhost:8000/templates/03-homestay/> for one template. You can also double-click any `index.html`: the templates work from `file://`.

## Shared core

`assets/core/wtm-core.js` and `assets/core/wtm-base.css` are the source of truth. Each template keeps its own copy, so that a single template folder can be downloaded and used on its own.

```bash
python3 scripts/sync_core.py          # copy the core into every template
python3 scripts/sync_core.py --check  # fail if any copy is out of date (used by the tests)
```

## Scripts

| Script | Purpose |
|---|---|
| `scripts/sync_core.py` | Copy or check the shared core files. |
| `scripts/screenshots.py [--only FOLDER] [--view desktop\|mobile] [--full]` | Regenerate `docs/screenshots/*.webp` with headless Chrome. |
| `scripts/generate_illustrations.py` | Regenerate the original SVG illustrations and favicons. |
| `scripts/secret_scan.py [--staged]` | Scan for keys, tokens, personal paths, real-looking emails or phone numbers. |

## Before opening a pull request

```bash
python3 scripts/sync_core.py --check
python3 tests/run_tests.py
python3 scripts/secret_scan.py
```
