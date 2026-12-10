"""پاسخ تمرین‌های جلسهٔ ۲۶."""

import re

PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹"
ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩"


def only_letters(text):
    return re.sub(r"[\W\d_]", "", str(text or ""))


def only_digits(text):
    return re.sub(r"\D", "", str(text or ""))


def count_persian_letters(text):
    return len(re.findall(r"[\u0600-\u06FF]", str(text or "")))


def is_emoji_only(text):
    return re.fullmatch(r"[\U0001F300-\U0001FAFF]+", str(text or "")) is not None


def is_valid_username(text):
    return re.fullmatch(r"[\w]{3,16}", str(text or "")) is not None


def split_words(text):
    return re.findall(r"[\w]+", str(text or ""))


def has_uppercase(text):
    return re.search(r"[^\W\d_a-z]+", str(text or "")) is not None and any(
        ch.isupper() for ch in str(text or "")
    )


def ascii_digits(text):
    out = []
    for ch in str(text or ""):
        index = PERSIAN_DIGITS.find(ch)
        if index == -1:
            index = ARABIC_DIGITS.find(ch)
        out.append(str(index) if index != -1 else ch)
    return "".join(out)
