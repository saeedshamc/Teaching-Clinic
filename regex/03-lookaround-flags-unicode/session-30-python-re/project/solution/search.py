"""جست‌وجوی هوشمند با re و regex."""

import re

import regex


def text(value):
    return str(value or "")


def named_pairs(value):
    return [
        {"key": m.group("key"), "value": m.group("value")}
        for m in re.finditer(r"(?P<key>\w+)=(?P<value>\w+)", text(value))
    ]


def overlapping_spans(value, word):
    needle = text(word)
    if not needle:
        return []
    return [
        (m.start(), m.end())
        for m in regex.finditer(regex.escape(needle), text(value), overlapped=True)
    ]


def words(value):
    return regex.findall(r"\p{L}+", text(value))


def fuzzy_contains(value, word, max_errors=1):
    m = regex.search(rf"(?:{regex.escape(text(word))}){{e<={int(max_errors)}}}", text(value))
    return {"match": m.group(0), "span": m.span()} if m else None


def split_limited(value, limit):
    raw = text(value)
    if limit <= 0:
        return [raw]
    return re.split(r"[;,]", raw, maxsplit=limit)


def is_code(value):
    return re.fullmatch(r"[A-Z]{2}-\d{3}", text(value)) is not None
