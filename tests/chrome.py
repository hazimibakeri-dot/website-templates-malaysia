"""Helpers for running a local headless Chrome/Chromium from the command line.

The test-suite deliberately uses only command-line headless modes
(--dump-dom and --screenshot) so it works on machines where DevTools remote
debugging is disabled by policy, and needs no Node.js or pip packages.
"""
import os
import re
import shutil
import subprocess
import tempfile

CANDIDATES = [
    "google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "chrome",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
]

CONSOLE_RE = re.compile(r"CONSOLE(?:\(\d+\)|:\d+)\]\s*(.*)")


def find_chrome():
    env = os.environ.get("CHROME_PATH")
    if env:
        return env
    for c in CANDIDATES:
        p = shutil.which(c) or (c if os.path.exists(c) else None)
        if p:
            return p
    raise RuntimeError("Chrome/Chromium not found. Set CHROME_PATH to the browser executable.")


def _base_args(profile, width, height):
    args = [find_chrome(), "--headless=new", f"--user-data-dir={profile}", "--no-first-run",
            "--no-default-browser-check", "--disable-gpu", "--disable-extensions",
            "--disable-background-networking", "--disable-component-update", "--hide-scrollbars",
            "--mute-audio", f"--window-size={width},{height}"]
    if os.environ.get("CI") or (hasattr(os, "geteuid") and os.geteuid() == 0):
        args.append("--no-sandbox")
    return args


def dump_dom(url, width=1440, height=900, budget_ms=4000, timeout=120):
    """Load a URL, let scripts run, and return (rendered_html, console_messages)."""
    profile = tempfile.mkdtemp(prefix="wtm-chrome-")
    try:
        args = _base_args(profile, width, height) + [
            "--enable-logging=stderr", "--v=0", f"--virtual-time-budget={budget_ms}", "--dump-dom", url]
        proc = subprocess.run(args, capture_output=True, text=True, timeout=timeout)
        console = [m.group(1).strip() for m in map(CONSOLE_RE.search, proc.stderr.splitlines()) if m]
        return proc.stdout, console
    finally:
        shutil.rmtree(profile, ignore_errors=True)


def screenshot(url, path, width, height, timeout=120):
    profile = tempfile.mkdtemp(prefix="wtm-chrome-")
    try:
        args = _base_args(profile, width, height) + [
            "--virtual-time-budget=3000", f"--screenshot={path}", url]
        subprocess.run(args, capture_output=True, timeout=timeout, check=False)
        return os.path.exists(path)
    finally:
        shutil.rmtree(profile, ignore_errors=True)
