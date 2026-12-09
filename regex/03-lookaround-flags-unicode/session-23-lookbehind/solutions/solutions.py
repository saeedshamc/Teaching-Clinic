"""پاسخ تمرین‌های جلسهٔ ۲۳."""

import re


def first_match(pattern, text):
    m = re.search(pattern, str(text or ""))
    return m.group(0) if m else None


def after_px(text):
    return first_match(r"(?<=px)\d+", text)


def not_after_px(text):
    return first_match(r"(?<!px)\d+", text)


def amount_after_sign(text):
    return first_match(r"(?<=[$€])\d+(?:\.\d+)?", text)


def dash_between_digits(text):
    return re.search(r"(?<=\d)-(?=\d)", str(text or "")) is not None


def position_between(text):
    m = re.search(r"(?<=\w)(?=\d)", str(text or ""))
    return {"index": m.start(), "length": len(m.group(0))} if m else None


def thousands(value):
    return re.sub(r"(?<=\d)(?=(\d{3})+$)", ",", str(value or ""))


def words_after_space(text):
    return re.findall(r"(?<=\s)\w+", str(text or ""))


def version_after_at(text):
    return first_match(r"(?<=@)\d+\.\d+\.\d+", text)
