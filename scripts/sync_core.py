#!/usr/bin/env python3
"""Copy the shared runtime (assets/core) into every template.

Each template must work on its own after being downloaded, so it carries its
own copy of wtm-core.js and wtm-base.css. Edit the files in assets/core/ and
then run:

    python3 scripts/sync_core.py          # copy
    python3 scripts/sync_core.py --check  # fail if any copy is out of date
"""
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CORE = ROOT / "assets" / "core"
FILES = {"wtm-core.js": "js", "wtm-base.css": "css"}


def main():
    check = "--check" in sys.argv
    stale = []
    for tpl in sorted((ROOT / "templates").iterdir()):
        if not tpl.is_dir():
            continue
        for name, sub in FILES.items():
            dest = tpl / sub / name
            if check:
                if not dest.exists() or dest.read_bytes() != (CORE / name).read_bytes():
                    stale.append(str(dest.relative_to(ROOT)))
            else:
                dest.parent.mkdir(parents=True, exist_ok=True)
                shutil.copyfile(CORE / name, dest)
    if check:
        if stale:
            print("Out of date (run python3 scripts/sync_core.py):\n  " + "\n  ".join(stale))
            sys.exit(1)
        print("All template core files are in sync.")
    else:
        print("Core files copied to all templates.")


if __name__ == "__main__":
    main()
