"""پاسخ تمرین‌های جلسهٔ ۲۲."""

import re


def has_px_value(text):
    return re.search(r"\d+(?=px)", str(text or "")) is not None


def not_px_value(text):
    return re.search(r"\d+(?![\dpx])", str(text or "")) is not None


def foo_before_bar(text):
    return re.search(r"foo(?=bar)", str(text or "")) is not None


def first_match(pattern, text):
    m = re.search(pattern, str(text or ""))
    return m.group(0) if m else None


def has_both(text):
    return re.search(r"^(?=.*a)(?=.*b).*$", str(text or "")) is not None


def has_lower_upper(text):
    return re.search(r"^(?=.*[a-z])(?=.*[A-Z]).*$", str(text or "")) is not None


def ends_with_bar(text):
    return re.search(r"bar(?=$)", str(text or "")) is not None


def peek_three(text):
    m = re.search(r"(?=(\d{3}))\d", str(text or ""))
    if not m:
        return None
    return {"match": m.group(0), "groups": list(m.groups())}


def split_camel(text):
    return re.sub(r"(?=[A-Z])", "-", str(text or ""))
