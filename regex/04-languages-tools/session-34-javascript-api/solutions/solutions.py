"""پاسخ تمرین‌های جلسهٔ ۳۴."""

import re


def text(value):
    return str(value or "")


def first_index(value, pattern):
    m = re.search(pattern, text(value))
    return m.start() if m else None


def all_words(value):
    return [{"text": m.group(0), "index": m.start()} for m in re.finditer(r"[A-Za-z]+", text(value))]


def phone_parts(value):
    m = re.fullmatch(r"(?P<area>\d{3})-(?P<num>\d{4})", text(value))
    return m.groupdict() if m else None


def double_digits(value):
    return re.sub(r"\d", lambda m: str(int(m.group(0)) * 2), text(value))


def split_head(value, limit):
    raw = text(value)
    if limit < 1:
        return [raw]
    return raw.split(",", limit - 1)


def safe_pattern(value):
    raw = text(value)
    return re.fullmatch(re.escape(raw), raw) is not None


def group_spans(value):
    m = re.fullmatch(r"(?P<word>[A-Za-z]+)-(?P<num>\d+)", text(value))
    if not m:
        return None
    return {"word": list(m.span("word")), "num": list(m.span("num"))}


def mask_digits(value):
    return re.sub(r"\d", "#", text(value))
