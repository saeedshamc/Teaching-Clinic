"""پاسخ تمرین‌های جلسهٔ ۲۴."""

import re


def first_match(pattern, text):
    m = re.search(pattern, str(text or ""))
    return m.group(0) if m else None


def dollars_only(text):
    return first_match(r"(?<=\$)\d+(?=\.\d{2})", text)


def exact_three(text):
    return first_match(r"(?<!\d)\d{3}(?!\d)", text)


def separate_units(text):
    return re.sub(r"(?<=\d)(?=[A-Za-z])", " ", str(text or ""))


def split_at_border(text):
    return re.split(r"(?<=\d)(?=[A-Za-z])", str(text or ""))


def all_pairs(text):
    return re.findall(r"(?=(\w\w))", str(text or ""))


def last_word(text):
    return first_match(r"(?<=\s)\S+(?=$)", text)


def whole_word(text, word):
    return re.search(rf"(?<!\w){re.escape(str(word or ''))}(?!\w)", str(text or "")) is not None


def camel_to_kebab(text):
    return re.sub(r"(?<=[a-z])(?=[A-Z])", "-", str(text or ""))
