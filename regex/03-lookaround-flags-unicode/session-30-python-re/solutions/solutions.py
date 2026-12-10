"""پاسخ تمرین‌های جلسهٔ ۳۰."""

import re


def text(value):
    return str(value or "")


def all_numbers(value):
    return re.findall(r"\d+", text(value))


def is_valid_code(value):
    return re.fullmatch(r"[A-Z]{2}-\d{3}", text(value)) is not None


def extract_named(value):
    m = re.search(r"(?P<year>\d{4})-(?P<month>\d{2})-(?P<day>\d{2})", text(value))
    return m.groupdict() if m else None


def replace_tags(value):
    return re.sub(r"\[(/?\w+)\]", lambda m: f"<{m.group(1)}>", text(value))


def split_limited(value, limit):
    raw = text(value)
    if limit <= 0:
        return [raw]
    return re.split(r";", raw, maxsplit=limit)


def escape_input(value, candidate):
    return re.fullmatch(re.escape(text(value)), text(candidate)) is not None


def match_or_search(value):
    raw = text(value)
    m = re.match(r"[a-z]+", raw)
    s = re.search(r"[a-z]+", raw)
    return {
        "match": m.group(0) if m else None,
        "search": s.group(0) if s else None,
    }


def overlapping_spans(value, word):
    needle = text(word)
    if not needle:
        return []
    return [
        (m.start(1), m.end(1))
        for m in re.finditer(f"(?=({re.escape(needle)}))", text(value))
    ]
