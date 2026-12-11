#!/usr/bin/env python3
"""Run the full Website Templates Malaysia test-suite.

    python3 tests/run_tests.py                       # everything
    python3 tests/run_tests.py --static              # static checks only (no browser)
    python3 tests/run_tests.py --report docs/test-report.md

Requirements: Python 3.9+ and a local Chrome/Chromium (CHROME_PATH to override).
No Node.js or pip packages are needed.
"""
import argparse
import concurrent.futures as cf
import datetime as dt
import json
import platform
import re
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))

import chrome  # noqa: E402
import server  # noqa: E402
import static_checks  # noqa: E402

PAGES = ["/index.html"] + [f"/templates/{d.name}/index.html" for d in sorted((ROOT / "templates").iterdir()) if d.is_dir()]


def run_static():
    results = [(f"static: {n}", ok, d) for n, ok, d in static_checks.run()]
    sync = subprocess.run([sys.executable, str(ROOT / "scripts/sync_core.py"), "--check"], capture_output=True, text=True)
    results.append(("static: shared core files identical in every template", sync.returncode == 0, sync.stdout.strip()[-200:]))
    scan = subprocess.run([sys.executable, str(ROOT / "scripts/secret_scan.py")], capture_output=True, text=True)
    results.append(("security: secret & privacy scan of working tree", scan.returncode == 0, scan.stdout.strip().splitlines()[-1] if scan.stdout else scan.stderr[-200:]))
    return results


def run_page(base, page):
    """Browser runner for one page; returns (results, metrics)."""
    url = f"{base}/tests/browser/runner.html?page={page}"
    html, console = chrome.dump_dom(url, width=1500, height=1000, budget_ms=60000, timeout=180)
    m = re.search(r'<pre id="results">(.*?)</pre>', html, re.S)
    raw = (m.group(1) if m else "").replace("&lt;", "<").replace("&gt;", ">").replace("&quot;", '"').replace("&amp;", "&")
    try:
        data = json.loads(raw)
    except ValueError:
        return [(f"browser {page}: runner produced results", False, raw[:200] or "no output")], {}
    out = [(f"browser {page}: {c['name']}", c["ok"], c["detail"]) for c in data["checks"]]
    out.append((f"browser {page}: runner completed", bool(data.get("done")), ""))
    return out, data.get("metrics", {})


def run_console(base, page):
    out = []
    for width in (1440, 360):
        html, console = chrome.dump_dom(f"{base}{page}", width=width, height=900, budget_ms=3000)
        out.append((f"console {page}: no console errors or messages on load @{width}", not console, " | ".join(console)[:300]))
        h1 = re.search(r"<h1[^>]*>(.*?)</h1>", html, re.S)
        out.append((f"console {page}: content rendered @{width}", bool(h1 and h1.group(1).strip()), ""))
    return out


def run_file_protocol(page):
    if page == "/index.html":
        target = ROOT / "index.html"
    else:
        target = ROOT / page.lstrip("/")
    html, console = chrome.dump_dom(target.as_uri(), width=1280, height=900, budget_ms=3000)
    h1 = re.search(r"<h1[^>]*>(.*?)</h1>", html, re.S)
    ok = bool(h1 and h1.group(1).strip()) and 'class="wtm-ready"' in html.replace(" wtm-noscroll", "")
    return [(f"file:// {page}: opens directly from disk without a server", ok and not console, " | ".join(console)[:200])]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--static", action="store_true", help="static checks only")
    ap.add_argument("--report", help="write a Markdown report to this path")
    ap.add_argument("--jobs", type=int, default=2)
    args = ap.parse_args()

    started = time.time()
    results = run_static()
    metrics = {}
    if not args.static:
        httpd, base = server.start()
        try:
            with cf.ThreadPoolExecutor(max_workers=args.jobs) as ex:
                futures = {ex.submit(run_page, base, p): p for p in PAGES}
                futures.update({ex.submit(run_console, base, p): ("console", p) for p in PAGES})
                futures.update({ex.submit(run_file_protocol, p): ("file", p) for p in PAGES})
                collected = {}
                for fut in cf.as_completed(futures):
                    key = futures[fut]
                    res = fut.result()
                    if isinstance(key, str):
                        res, met = res
                        metrics[key] = met
                    collected[str(key)] = res
                for key in sorted(collected):
                    results += collected[key]
        finally:
            httpd.shutdown()

    failed = [r for r in results if not r[1]]
    elapsed = time.time() - started
    for name, ok, detail in results:
        if not ok:
            print(f"FAIL  {name}  — {detail}")
    print(f"\n{len(results) - len(failed)}/{len(results)} checks passed in {elapsed:.0f}s")

    if args.report:
        write_report(Path(args.report), results, metrics, elapsed)
    sys.exit(1 if failed else 0)


def chrome_version():
    try:
        return subprocess.run([chrome.find_chrome(), "--version"], capture_output=True, text=True, timeout=20).stdout.strip()
    except Exception:  # noqa: BLE001
        return "unknown"


def write_report(path, results, metrics, elapsed):
    groups = {}
    for name, ok, detail in results:
        groups.setdefault(name.split(":")[0], []).append((name, ok, detail))
    passed = sum(1 for r in results if r[1])
    lines = [
        "# Test report",
        "",
        f"- Generated: {dt.datetime.now(dt.timezone.utc).strftime('%Y-%m-%d %H:%M UTC')}",
        f"- Result: **{passed}/{len(results)} checks passed**" + (" ✅" if passed == len(results) else " ❌"),
        f"- Duration: {elapsed:.0f} s",
        f"- Environment: Python {platform.python_version()}, {chrome_version()}, {platform.system()}",
        "- Viewports: 360, 390, 768, 1024 and 1440 px wide",
        "",
        "Generated by `python3 tests/run_tests.py --report docs/test-report.md`.",
        "",
        "## Summary by group",
        "",
        "| Group | Passed | Total |",
        "|---|---|---|",
    ]
    for g, items in sorted(groups.items()):
        lines.append(f"| {g} | {sum(1 for i in items if i[1])} | {len(items)} |")
    if metrics:
        lines += ["", "## Page weight (measured in the browser runner)", "", "| Page | Requests | Transferred size (KB, uncompressed bodies) |", "|---|---|---|"]
        for page, m in sorted(metrics.items()):
            w = m.get("w1440", {})
            lines.append(f"| `{page}` | {w.get('requests', '-')} | {w.get('kilobytes', '-')} |")
    failed = [r for r in results if not r[1]]
    lines += ["", "## Failures", ""]
    lines += [f"- {n} — {d}" for n, _, d in failed] or ["None."]
    lines += ["", "## All checks", "", "<details><summary>Show every check</summary>", ""]
    lines += [f"- {'✅' if ok else '❌'} {n}" for n, ok, _ in results]
    lines += ["", "</details>", ""]
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text("\n".join(lines), encoding="utf-8")
    print(f"Report written to {path}")


if __name__ == "__main__":
    main()
