"""پاسخ تمرین‌های جلسهٔ ۲۷."""

import re

PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹"
ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩"
HARAKAT = re.compile(r"[\u064B-\u0652]")
BIDI = re.compile(r"[\u200E\u200F\u202A-\u202E]")


def text(value):
    return str(value or "")


def count_zwnj(value):
    return text(value).count("\u200c")


def remove_harakat(value):
    return HARAKAT.sub("", text(value))


def normalize_yeh_kaf(value):
    return text(value).replace("ي", "ی").replace("ك", "ک")


def to_ascii_digits(value):
    out = []
    for ch in text(value):
        index = PERSIAN_DIGITS.find(ch)
        if index == -1:
            index = ARABIC_DIGITS.find(ch)
        out.append(str(index) if index != -1 else ch)
    return "".join(out)


def remove_bidi(value):
    return BIDI.sub("", text(value))


def word_count(value):
    return len(re.findall(r"\S+", text(value)))


def remove_tatweel(value):
    return text(value).replace("\u0640", "")


def is_persian_word(value):
    return re.fullmatch(r"[\u0621-\u06FF\u200c]+", text(value)) is not None
