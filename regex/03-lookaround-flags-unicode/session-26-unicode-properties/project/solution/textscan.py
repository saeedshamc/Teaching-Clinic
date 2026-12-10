"""بازرس متن یونیکد."""

import re


def text(value):
    return str(value or "")


def letters_only(value):
    return re.sub(r"[\W\d_]", "", text(value))


def digits_only(value):
    return re.sub(r"\D", "", text(value))


def arabic_words(value):
    return len(re.findall(r"[\u0600-\u06FF]+", text(value)))


def is_emoji_only(value):
    return re.fullmatch(r"[\U0001F300-\U0001FAFF]+", text(value)) is not None


def strip_punctuation(value):
    return re.sub(r"[^\w\s]|_", "", text(value))
