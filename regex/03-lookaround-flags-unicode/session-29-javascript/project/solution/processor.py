"""پردازشگر متن با API پایتون."""

import re


def text(value):
    return str(value or "")


def numbers(value):
    return re.findall(r"\d+", text(value))


def count(value, pattern):
    return len(re.findall(pattern, text(value)))


def titles(markdown):
    return re.findall(r"^[ \t]*#+[ \t]*(.+)$", text(markdown), re.M)


def replace_all(value, needle, replacement):
    raw = text(needle)
    if not raw:
        return text(value)
    return re.sub(re.escape(raw), lambda _m: text(replacement), text(value))


def collapse(value):
    return re.sub(r"\s+", " ", text(value)).strip()


def mask_digits(value):
    return re.sub(r"\d", "#", text(value))


def number_lines(value):
    lines = text(value).split("\n")
    return "\n".join(f"{i}: {line}" for i, line in enumerate(lines, 1))
