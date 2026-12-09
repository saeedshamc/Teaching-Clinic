"""پاسخ تمرین‌های جلسهٔ ۱۸."""

import re
import sys


def supports_possessive():
    return sys.version_info >= (3, 11)


def atomic_quoted(value):
    """معادل اتمیک possessive، قابل استفاده در همهٔ موتورها."""
    return re.search(r'^"(?=(.*))\1"$', str(value or "")) is not None


def is_simple_email(value):
    return re.search(r"^\w++@\w++\.\w++$", str(value).strip() if value else "") is not None


def repeating_a(value):
    text = str(value or "")
    possessive = re.search(r"^a*+a$", text)
    greedy = re.search(r"^a*a$", text)
    return {
        "possessive": possessive.group(0) if possessive else None,
        "greedy": greedy.group(0) if greedy else None,
    }
