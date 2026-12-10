"""پاک‌ساز متن فارسی."""

import re

PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹"
ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩"
HARAKAT = re.compile(r"[\u064B-\u0652]")
BIDI = re.compile(r"[\u200E\u200F\u202A-\u202E]")


def text(value):
    return str(value or "")


def normalize_letters(value):
    return text(value).replace("ي", "ی").replace("ك", "ک")


def remove_diacritics(value):
    return HARAKAT.sub("", text(value))


def remove_tatweel(value):
    return text(value).replace("\u0640", "")


def strip_bidi(value):
    return BIDI.sub("", text(value))


def to_ascii_digits(value):
    out = []
    for ch in text(value):
        index = PERSIAN_DIGITS.find(ch)
        if index == -1:
            index = ARABIC_DIGITS.find(ch)
        out.append(str(index) if index != -1 else ch)
    return "".join(out)


def clean(value):
    return to_ascii_digits(strip_bidi(remove_tatweel(remove_diacritics(normalize_letters(value)))))
