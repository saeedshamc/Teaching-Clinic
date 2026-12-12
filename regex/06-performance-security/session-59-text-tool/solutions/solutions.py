"""پاسخ تمرین‌های جلسهٔ ۵۹."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))

from texttool import (  # noqa: E402
    EMAIL_RE,
    URL_RE,
    clean,
    entities,
    stats,
    strip_diacritics,
    strip_tags,
    summary,
    tidy,
    to_persian,
    words,
)

STEPS = [
    ("tag", strip_tags),
    ("diacritic", strip_diacritics),
    ("persian", to_persian),
    ("tidy", tidy),
]


def pipeline(value, steps=STEPS):
    current = str(value or "")
    for _name, fn in steps:
        current = fn(current)
    return current


def top_words(value, limit=3):
    counts = {}
    for word in words(value):
        key = word.lower()
        if len(key) < 2:
            continue
        counts[key] = counts.get(key, 0) + 1
    ordered = sorted(counts.items(), key=lambda item: (-item[1], item[0]))
    return [{"word": word, "count": count} for word, count in ordered[:limit]]


def redact_emails(value):
    return EMAIL_RE.sub("[ایمیل]", str(value or ""))


def redact_urls(value):
    return URL_RE.sub("[نشانی]", str(value or ""))


def excerpt(value, length=80):
    body = " ".join(clean(value).split())
    if len(body) <= length:
        return body
    return body[:length].rstrip() + "…"


def analyze(value):
    body = clean(value)
    return {
        "clean": body,
        "stats": stats(value),
        "entities": entities(value),
        "topWords": top_words(value),
        "summary": summary(value),
        "excerpt": excerpt(value),
        "safe": redact_urls(redact_emails(body)),
    }
