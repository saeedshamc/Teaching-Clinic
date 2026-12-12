"""پاسخ تمرین‌های جلسهٔ ۴۶."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))

from url_parse import (  # noqa: E402
    EXTRACT,
    URL_RE,
    extract,
    is_relative,
    is_valid,
    normalize,
    parse,
    strip_tracking,
)


def host_of(value):
    parts = parse(value)
    return parts["host"] if parts else None


def dedupe(urls):
    seen = set()
    out = []
    for url in urls:
        key = normalize(strip_tracking(url))
        if key not in seen:
            seen.add(key)
            out.append(key)
    return out
