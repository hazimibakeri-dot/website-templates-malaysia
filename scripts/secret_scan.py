#!/usr/bin/env python3
"""Lightweight secret and privacy scanner for the repository's text files.

    python3 scripts/secret_scan.py                 # scan the working tree
    python3 scripts/secret_scan.py --staged        # scan files staged in Git
    python3 scripts/secret_scan.py --rev HEAD      # scan files in a commit

Looks for credentials, private keys, tokens, environment files, personal
e-mail addresses, absolute home-directory paths and Malaysian phone numbers
that are not obviously fictional. Exit code 1 if anything is found.
"""
import argparse
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TEXT_EXT = {".html", ".css", ".js", ".json", ".md", ".py", ".yml", ".yaml", ".txt", ".svg", ".toml", ".cfg", ".sh", ""}
SKIP = {".git"}

PATTERNS = [
    ("private key", re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----")),
    ("GitHub token", re.compile(r"\b(gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})\b")),
    ("AWS access key", re.compile(r"\bAKIA[0-9A-Z]{16}\b")),
    ("Google API key", re.compile(r"\bAIza[0-9A-Za-z_\-]{35}\b")),
    ("Slack token", re.compile(r"\bxox[abprs]-[A-Za-z0-9-]{10,}\b")),
    ("Stripe live key", re.compile(r"\b[sr]k_live_[A-Za-z0-9]{16,}\b")),
    ("Anthropic/OpenAI style key", re.compile(r"\bsk-(ant-)?[A-Za-z0-9_\-]{32,}\b")),
    ("JWT", re.compile(r"\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b")),
    ("password assignment", re.compile(r"(?i)\b(password|passwd|secret|api[_-]?key|access[_-]?token)\b\s*[:=]\s*['\"][^'\"\s]{6,}['\"]")),
    ("absolute home path", re.compile(r"/(home|Users)/[A-Za-z0-9._-]+/")),
    ("root filesystem path", re.compile(r"/root/\S")),
    ("IPv4 address", re.compile(r"\b(?!127\.0\.0\.1\b)(?!0\.0\.0\.0\b)(?:\d{1,3}\.){3}\d{1,3}\b")),
]

EMAIL = re.compile(r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b")
ALLOWED_EMAIL = re.compile(r"(\.example$|@example\.(com|org|net)$|^noreply@|@users\.noreply\.github\.com$)", re.I)
# Malaysian numbers: allow only clearly fictional ones (all zeros after prefix) or the documented sample 012-345 6789.
PHONE = re.compile(r"(?<![\w.])(?:\+?6?0)1\d[- ]?\d{3,4}[- ]?\d{4}(?!\d)|(?<![\w.])(?:\+?60)1\d{8,9}(?!\d)")
ALLOWED_PHONE = re.compile(r"^[+]?6?0?1[0-9][- ]?0{3,4}[- ]?0{4}$|^[+]?6?0?12[- ]?345[- ]?6789$|^6?01[0-9]0{7,8}$|^60?1[1-9]12345678$|^0?11[- ]?1234[- ]?5678$")


def files_from_git(args):
    if args.staged:
        names = subprocess.run(["git", "diff", "--cached", "--name-only", "--diff-filter=ACMR"], cwd=ROOT, capture_output=True, text=True, check=True).stdout.split()
        return [(n, subprocess.run(["git", "show", f":{n}"], cwd=ROOT, capture_output=True, check=True).stdout) for n in names]
    names = subprocess.run(["git", "ls-tree", "-r", "--name-only", args.rev], cwd=ROOT, capture_output=True, text=True, check=True).stdout.split()
    return [(n, subprocess.run(["git", "show", f"{args.rev}:{n}"], cwd=ROOT, capture_output=True, check=True).stdout) for n in names]


def files_from_tree():
    for f in ROOT.rglob("*"):
        if f.is_file() and not any(p in SKIP for p in f.relative_to(ROOT).parts):
            yield str(f.relative_to(ROOT)), f.read_bytes()


def scan(name, data):
    findings = []
    base = Path(name).name
    if base in (".env", ".npmrc", ".netrc", "id_rsa", "id_ed25519", "credentials.json") or base.endswith((".pem", ".key", ".p12")):
        findings.append((name, 0, "sensitive file type"))
    if Path(name).suffix.lower() not in TEXT_EXT:
        return findings
    if name == "scripts/secret_scan.py":
        return findings  # contains the patterns themselves
    text = data.decode("utf-8", errors="replace")
    for i, line in enumerate(text.splitlines(), 1):
        for label, rx in PATTERNS:
            m = rx.search(line)
            if not m:
                continue
            if label == "IPv4 address" and (Path(name).suffix in (".svg",) or re.search(r"\d+\.\d+\.\d+\.\d+\s*(\)|-)", line) and "version" in line.lower()):
                continue
            findings.append((name, i, f"{label}: {m.group(0)[:40]}"))
        for m in EMAIL.finditer(line):
            if not ALLOWED_EMAIL.search(m.group(0)):
                findings.append((name, i, f"non-example e-mail address: {m.group(0)}"))
        for m in PHONE.finditer(line):
            if not ALLOWED_PHONE.match(m.group(0).strip()):
                findings.append((name, i, f"possible real phone number: {m.group(0)}"))
    return findings


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--staged", action="store_true")
    ap.add_argument("--rev")
    args = ap.parse_args()
    items = files_from_git(args) if (args.staged or args.rev) else list(files_from_tree())
    findings = []
    for name, data in items:
        findings += scan(name, data)
    for f in findings:
        print(f"{f[0]}:{f[1]}: {f[2]}")
    print(f"Scanned {len(items)} files: {len(findings)} finding(s).")
    sys.exit(1 if findings else 0)


if __name__ == "__main__":
    main()
