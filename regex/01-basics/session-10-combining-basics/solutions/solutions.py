"""پاسخ تمرین‌های جلسهٔ ۱۰."""

import re


def _text(value):
    return str(value).strip() if value is not None else ""


def is_postal_code(value):
    return re.search(r"^\d{5}-?\d{5}$", _text(value)) is not None


def is_mobile(value):
    return re.search(r"^09\d{9}$", _text(value)) is not None


def is_username(value):
    return re.search(r"^[a-zA-Z_][a-zA-Z0-9_]{2,15}$", _text(value)) is not None


def is_ipv4(value):
    return re.search(r"^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$", _text(value)) is not None


def is_version(value):
    return re.search(r"^v?\d+\.\d+\.\d+$", _text(value)) is not None


def is_time_with_two_patterns(value):
    """`^[0-2]\\d:[0-5]\\d$` ساعت 24:00 تا 29:59 را هم قبول می‌کند.

    بدون گروه/alternation باید دو الگو داشته باشیم.
    """
    text = _text(value)
    return re.search(r"^[01]\d:[0-5]\d$", text) is not None or re.search(
        r"^2[0-3]:[0-5]\d$", text
    ) is not None
