"""پاسخ تمرین‌های جلسهٔ ۵۲."""

import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))

from text_clean import (  # noqa: E402
    clean,
    collapse_spaces,
    extract_digits,
    fix_punctuation,
    hashtags,
    mentions,
    persian_to_latin,
    strip_diacritics,
    to_persian_chars,
)

WORD_RE = re.compile(r"[\w\u200c]+")
SENTENCE_RE = re.compile(r"[^.!?؟\n]+[.!?؟]?")


def canonical(value):
    return fix_punctuation(collapse_spaces(strip_diacritics(to_persian_chars(clean(value)))))


def words(value):
    return WORD_RE.findall(canonical(value))


def top_words(value, limit=3):
    counts = {}
    for word in words(value):
        key = word.lower()
        if len(key) < 2:
            continue
        counts[key] = counts.get(key, 0) + 1
    ordered = sorted(counts.items(), key=lambda item: (-item[1], item[0]))
    return [{"word": word, "count": count} for word, count in ordered[:limit]]


def sentences(value):
    return [part.strip() for part in SENTENCE_RE.findall(canonical(value)) if part.strip()]


def summary(value, count=2):
    return " ".join(sentences(value)[:count])


def search_key(value):
    key = re.sub(r"[^\w\s]", "", canonical(value))
    return re.sub(r"\s+", " ", key).lower()


def extract_all(value):
    return {
        "mentions": mentions(value),
        "hashtags": hashtags(value),
        "latinDigits": extract_digits(value),
        "persianDigits": re.findall(r"[0-9]+", persian_to_latin(collapse_spaces(value))),
    }
