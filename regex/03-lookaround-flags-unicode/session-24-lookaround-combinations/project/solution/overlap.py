"""یابندهٔ تطابق هم‌پوشان."""

import re


def find_overlaps(text, word):
    value = str(text or "")
    needle = str(word or "")
    if not needle:
        return []
    return [m.start() for m in re.finditer(f"(?=({re.escape(needle)}))", value)]


def count_plain(text, word):
    needle = str(word or "")
    if not needle:
        return 0
    return str(text or "").count(needle)


def windows(text, size):
    value = str(text or "")
    width = int(size)
    if width <= 0:
        return []
    return re.findall(rf"(?=(.{{{width}}}))", value, re.S)


def is_valid_word(word):
    return re.fullmatch(r"\w+", str(word or "")) is not None
