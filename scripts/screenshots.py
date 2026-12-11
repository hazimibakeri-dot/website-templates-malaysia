#!/usr/bin/env python3
"""Capture desktop and mobile screenshots of the showcase and every template.

    python3 scripts/screenshots.py                  # docs/screenshots/*.webp (first screen)
    python3 scripts/screenshots.py --out DIR --full # tall captures for visual QA
    python3 scripts/screenshots.py --only 03        # one template

Requires a local Chrome/Chromium (set CHROME_PATH if it is not on PATH).
"""
import argparse
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tests"))

import chrome  # noqa: E402
import server  # noqa: E402

VIEWS = {"desktop": (1440, 900), "mobile": (390, 844)}


def pages():
    yield "showcase", "/index.html"
    for d in sorted((ROOT / "templates").iterdir()):
        if (d / "index.html").exists():
            yield d.name, f"/templates/{d.name}/index.html"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default=str(ROOT / "docs" / "screenshots"))
    ap.add_argument("--full", action="store_true", help="capture a tall window for QA")
    ap.add_argument("--only", default="")
    ap.add_argument("--view", default="")
    args = ap.parse_args()
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    httpd, base = server.start()
    try:
        for name, url in pages():
            if args.only and args.only not in name:
                continue
            for view, (w, h) in VIEWS.items():
                if args.view and args.view != view:
                    continue
                height = (h * 9 if view == "mobile" else h * 5) if args.full else h
                target = out / f"{name}-{view}.webp"
                ok = chrome.screenshot(base + url, str(target), w, height)
                print("saved" if ok else "FAILED", target)
    finally:
        httpd.shutdown()


if __name__ == "__main__":
    main()
