"""تجزیه‌گر تنظیمات با قابلیت‌های سبک PCRE."""

import re


def text(value):
    return str(value or "")


def parse_assignment(value):
    m = re.fullmatch(r"(?P<key>\w+)\s*=\s*(?P<value>.+)", text(value))
    return m.groupdict() if m else None


def is_quoted(value):
    return re.fullmatch(r"(?P<q>['\"]).*(?P=q)", text(value)) is not None


def is_repeated_units(value, unit):
    safe = re.escape(text(unit))
    if not safe:
        return False
    return re.fullmatch(rf"(?:{safe})+", text(value)) is not None


def duplicated_word(value):
    m = re.fullmatch(r"(\w+)\s\1", text(value))
    return m.group(1) if m else None


def parse_version(value):
    m = re.fullmatch(r"(?P<major>\d+)\.(?P<minor>\d+)", text(value))
    return m.groupdict() if m else None


def same_key(a, b):
    return re.fullmatch(rf"(?i:{re.escape(text(a))})", text(b)) is not None
