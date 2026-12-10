"""فیلتر خطوط مانند grep و sed."""

import re


def text(value):
    return str(value or "")


def grep(value, pattern):
    regex = re.compile(pattern)
    return [line for line in text(value).splitlines() if regex.search(line)]


def count(value, pattern):
    return len(re.findall(pattern, text(value)))


def field(value, index):
    parts = text(value).split(",")
    i = int(index)
    if i < 1 or i > len(parts):
        return None
    return parts[i - 1]


def remove_digits(value):
    return re.sub(r"[0-9]", "", text(value))


def is_posix_digits(value):
    return re.fullmatch(r"[0-9]+", text(value)) is not None


def first_word(value):
    m = re.match(r"[A-Za-z]+", text(value))
    return m.group(0) if m else None
