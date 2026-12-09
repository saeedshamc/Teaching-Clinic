"""پاسخ تمرین‌های جلسهٔ ۲۰."""

import re


def optional_digits(text):
    return re.search(r"^\d{0,2}$", str(text or "")) is not None


def at_least_two(text):
    return re.search(r"^a{2,}$", str(text or "")) is not None


def repeat_ab_group(text):
    return re.search(r"^(?:ab){0,2}$", str(text or "")) is not None


def empty_loop_ok(text):
    return re.search(r"^(?:a*)*$", str(text or "")) is not None


def error_kind(pattern):
    try:
        re.compile(pattern)
        return None
    except re.error as error:
        message = str(error)
        if "min repeat greater than max repeat" in message:
            return "order"
        if "multiple repeat" in message:
            return "repeat"
        return "other"


def greedy_vs_lazy(text):
    greedy = re.search(r"a{2,3}", text)
    lazy = re.search(r"a{2,3}?", text)
    return {
        "greedy": greedy.group(0) if greedy else None,
        "lazy": lazy.group(0) if lazy else None,
    }


def valid_price(text):
    return re.search(r"^-?\d+(?:\.\d{1,2})?$", str(text or "").strip()) is not None


def valid_price_loose(text):
    return re.search(r"^-?\d+(?:\.\d{0,2})?$", str(text or "").strip()) is not None
