"""Static source checks: HTML structure, CSS sanity, asset references, file hygiene.

Uses only the Python standard library. Each check returns a list of
(name, ok, detail) tuples so tests/run_tests.py can report them.
"""
import re
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
MAX_FILE_BYTES = 300 * 1024


def pages():
    yield ROOT / "index.html"
    for d in sorted((ROOT / "templates").iterdir()):
        if d.is_dir():
            yield d / "index.html"


class Inspector(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack, self.errors, self.ids, self.refs = [], [], {}, []
        self.tags, self.in_template = [], 0
        self.title = ""
        self._in_title = False

    def handle_starttag(self, tag, attrs):
        names = [a[0] for a in attrs]
        if len(names) != len(set(names)):
            self.errors.append(f"duplicate attribute in <{tag}> line {self.getpos()[0]}")
        a = dict(attrs)
        self.tags.append((tag, a, self.in_template > 0, self.getpos()[0]))
        if tag == "template":
            self.in_template += 1
        if "id" in a and not self.in_template:
            if a["id"] in self.ids:
                self.errors.append(f"duplicate id '{a['id']}' line {self.getpos()[0]}")
            self.ids[a["id"]] = True
        if tag == "title":
            self._in_title = True
        if tag not in VOID:
            self.stack.append((tag, self.getpos()[0]))

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID and self.stack and self.stack[-1][0] == tag:
            self.stack.pop()

    def handle_endtag(self, tag):
        if tag in VOID:
            self.errors.append(f"end tag for void element </{tag}> line {self.getpos()[0]}")
            return
        if tag == "template":
            self.in_template -= 1
        if tag == "title":
            self._in_title = False
        if not self.stack:
            self.errors.append(f"unexpected </{tag}> line {self.getpos()[0]}")
            return
        if self.stack[-1][0] != tag:
            self.errors.append(f"</{tag}> line {self.getpos()[0]} does not close <{self.stack[-1][0]}> from line {self.stack[-1][1]}")
            # recover: pop until match
            while self.stack and self.stack[-1][0] != tag:
                self.stack.pop()
        if self.stack:
            self.stack.pop()

    def handle_data(self, data):
        if self._in_title:
            self.title += data


def check_html(path):
    rel = path.relative_to(ROOT)
    out = []
    text = path.read_text(encoding="utf-8")
    p = Inspector()
    p.feed(text)
    p.close()
    errs = list(p.errors) + [f"unclosed <{t}> from line {ln}" for t, ln in p.stack]
    out.append((f"{rel}: well-formed HTML (balanced tags, unique ids, no duplicate attributes)", not errs, "; ".join(errs[:5])))
    out.append((f"{rel}: <!DOCTYPE html> declared", text.lstrip().lower().startswith("<!doctype html>"), ""))
    tags = p.tags
    html_tag = next((a for t, a, _, _ in tags if t == "html"), {})
    out.append((f"{rel}: <html lang> set", html_tag.get("lang") in ("ms-MY", "en-MY", "ms", "en"), str(html_tag.get("lang"))))
    metas = [a for t, a, _, _ in tags if t == "meta"]
    out.append((f"{rel}: meta charset utf-8", any(m.get("charset", "").lower() == "utf-8" for m in metas), ""))
    out.append((f"{rel}: responsive viewport meta", any(m.get("name") == "viewport" and "width=device-width" in m.get("content", "") for m in metas), ""))
    desc = next((m.get("content", "") for m in metas if m.get("name") == "description"), "")
    out.append((f"{rel}: meta description (50–170 chars)", 50 <= len(desc) <= 170, f"{len(desc)} chars"))
    out.append((f"{rel}: non-empty <title>", len(p.title.strip()) > 10, p.title.strip()[:60]))
    out.append((f"{rel}: favicon declared", any(t == "link" and "icon" in a.get("rel", "") for t, a, _, _ in tags), ""))

    imgs = [(a, ln) for t, a, _, ln in tags if t == "img"]
    missing_alt = [f"line {ln}" for a, ln in imgs if "alt" not in a]
    out.append((f"{rel}: every <img> has an alt attribute", not missing_alt, ", ".join(missing_alt)))
    nosize = [f"line {ln}" for a, ln in imgs if not (a.get("width") and a.get("height"))]
    out.append((f"{rel}: every <img> has width/height (prevents layout shift)", not nosize, ", ".join(nosize)))

    blank = [ln for t, a, _, ln in tags if t == "a" and a.get("target") == "_blank" and "noopener" not in a.get("rel", "")]
    out.append((f"{rel}: target=_blank links use rel=noopener", not blank, str(blank)))

    ext = [a.get("src") or a.get("href") for t, a, _, _ in tags
           if (t == "script" and re.match(r"https?:", a.get("src", ""))) or (t == "link" and a.get("rel") == "stylesheet" and re.match(r"https?:", a.get("href", "")))]
    out.append((f"{rel}: no external CDN scripts or stylesheets", not ext, ", ".join(ext)))

    # References that must exist in the static document.
    ids = set(p.ids)
    bad_refs = []
    for t, a, in_tpl, ln in tags:
        if in_tpl:
            continue
        for attr in ("aria-controls", "aria-labelledby", "aria-describedby"):
            for ref in a.get(attr, "").split():
                if ref not in ids:
                    bad_refs.append(f"{attr}={ref} (line {ln})")
        if t == "label" and a.get("for") and a["for"] not in ids:
            bad_refs.append(f"label for={a['for']} (line {ln})")
        if t == "a" and a.get("href", "").startswith("#") and len(a["href"]) > 1 and a["href"][1:] not in ids:
            bad_refs.append(f"href={a['href']} (line {ln})")
    out.append((f"{rel}: id references (aria-*, label for, #anchors) resolve", not bad_refs, "; ".join(bad_refs[:5])))

    # Local files referenced by src/href exist (relative paths).
    missing = []
    for t, a, _, ln in tags:
        for attr in ("src", "href"):
            v = a.get(attr)
            if not v or re.match(r"(#|data:|https?:|mailto:|tel:|javascript:)", v):
                continue
            target = (path.parent / v.split("#")[0].split("?")[0]).resolve()
            if not target.exists():
                missing.append(f"{v} (line {ln})")
            elif not str(target).startswith(str(ROOT)):
                missing.append(f"{v} escapes repository")
    out.append((f"{rel}: referenced local files exist", not missing, "; ".join(missing[:5])))

    abs_paths = re.findall(r'(?:src|href)="/(?!/)[^"]*"', text)
    out.append((f"{rel}: uses relative asset paths (portable hosting)", not abs_paths, ", ".join(abs_paths[:3])))
    out.append((f"{rel}: has skip link", 'class="skip-link"' in text, ""))
    out.append((f"{rel}: has language switcher (BM/EN)", 'data-lang-btn="ms"' in text and 'data-lang-btn="en"' in text, ""))
    return out


def check_css(path):
    rel = path.relative_to(ROOT)
    text = path.read_text(encoding="utf-8")
    stripped = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    problems = []
    if text.count("/*") != text.count("*/"):
        problems.append("unterminated comment")
    depth = 0
    for ch in stripped:
        depth += ch == "{"
        depth -= ch == "}"
        if depth < 0:
            problems.append("unbalanced }")
            break
    if depth > 0:
        problems.append("unbalanced {")
    if re.search(r"@import\s+url\(\s*['\"]?https?:", stripped) or re.search(r"url\(\s*['\"]?https?:", stripped):
        problems.append("external url()")
    for m in re.finditer(r"url\(\s*['\"]?([^'\")]+)['\"]?\s*\)", stripped):
        u = m.group(1)
        if u.startswith(("data:", "#")):
            continue
        if not (path.parent / u).resolve().exists():
            problems.append(f"missing url({u})")
    bad_props = re.findall(r"[;{]\s*([a-z-]+)\s*:\s*;", stripped)
    if bad_props:
        problems.append("empty declarations: " + ", ".join(bad_props[:3]))
    return [(f"{rel}: CSS syntax sanity (braces, comments, local url())", not problems, "; ".join(problems))]


def check_repo_hygiene():
    out = []
    big, junk = [], []
    skip_dirs = {".git", "node_modules", ".venv", "__pycache__"}
    for f in ROOT.rglob("*"):
        if any(part in skip_dirs for part in f.parts) or not f.is_file():
            continue
        if f.stat().st_size > MAX_FILE_BYTES:
            big.append(f"{f.relative_to(ROOT)} ({f.stat().st_size // 1024} KB)")
        if f.suffix in (".log", ".tmp", ".bak", ".swp", ".env", ".pem", ".key") or f.name in (".DS_Store", "Thumbs.db", ".env"):
            junk.append(str(f.relative_to(ROOT)))
    out.append(("repository: no file larger than 300 KB", not big, ", ".join(big)))
    out.append(("repository: no temporary, log or environment files", not junk, ", ".join(junk)))
    base = (ROOT / "assets/core/wtm-base.css").read_text(encoding="utf-8")
    out.append(("shared CSS honours prefers-reduced-motion", "prefers-reduced-motion: reduce" in base, ""))
    tpl_dirs = [d for d in (ROOT / "templates").iterdir() if d.is_dir()]
    out.append(("ten template folders present", len(tpl_dirs) == 10, str(len(tpl_dirs))))
    need = ["index.html", "config.js", "css/styles.css", "css/wtm-base.css", "js/wtm-core.js", "images/favicon.svg"]
    incomplete = [f"{d.name}/{n}" for d in tpl_dirs for n in need if not (d / n).exists()]
    out.append(("each template is self-contained (index, config, css, core js, images)", not incomplete, ", ".join(incomplete)))
    out.append(("each template has README.md", all((d / "README.md").exists() for d in tpl_dirs), ""))
    return out


def run():
    results = []
    for p in pages():
        results += check_html(p)
    for css in sorted(list((ROOT / "templates").rglob("*.css")) + list((ROOT / "assets").rglob("*.css"))):
        results += check_css(css)
    results += check_repo_hygiene()
    return results


if __name__ == "__main__":
    res = run()
    failed = [r for r in res if not r[1]]
    for name, ok, detail in res:
        if not ok:
            print("FAIL", name, "-", detail)
    print(f"{len(res) - len(failed)}/{len(res)} static checks passed")
    raise SystemExit(1 if failed else 0)
