"""تجزیه‌گر ورودی کاربر."""

import re


def text(value):
    return str(value or "")


def parse_phone(value):
    m = re.fullmatch(r"(?P<area>\d{3})-(?P<num>\d{4})", text(value))
    return m.groupdict() if m else None


def all_numbers(value):
    return re.findall(r"\d+", text(value))


def mask_digits(value):
    return re.sub(r"\d", "#", text(value))


def safe_match(value, candidate):
    return re.fullmatch(re.escape(text(value)), text(candidate)) is not None


def split_head(value, limit):
    raw = text(value)
    if limit < 1:
        return [raw]
    return raw.split(",", limit - 1)


def word_positions(value):
    return [{"text": m.group(0), "index": m.start()} for m in re.finditer(r"[A-Za-z]+", text(value))]


def group_spans(value):
    m = re.fullmatch(r"(?P<word>[A-Za-z]+)-(?P<num>\d+)", text(value))
    if not m:
        return None
    return {"word": list(m.span("word")), "num": list(m.span("num"))}
