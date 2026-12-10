"""پاسخ تمرین‌های جلسهٔ ۲۸."""

import re


def text(value):
    return str(value or "")


def is_hex_color(value):
    return re.fullmatch(r"(?i:#[0-9a-f]{6})", text(value)) is not None


def atomic_integer(value):
    m = re.fullmatch(r"(?=(\d+))\1", text(value))
    return m.group(1) if m else None


def parse_version(value):
    m = re.fullmatch(r"(?P<major>\d+)\.(?P<minor>\d+)", text(value))
    return m.groupdict() if m else None


def is_quoted(value):
    return re.fullmatch(r"(?P<q>['\"]).*(?P=q)", text(value)) is not None


def is_repeated_ab(value):
    return re.fullmatch(r"(?:ab)+", text(value)) is not None


def repeat_word(value):
    m = re.fullmatch(r"(\w+)\s\1", text(value))
    return m.group(1) if m else None


def starts_with_ignore_case(value, prefix):
    return re.match(rf"(?i:{re.escape(text(prefix))})", text(value)) is not None


def number_before(value, unit):
    m = re.fullmatch(rf"(?=(\d+))\1{re.escape(text(unit))}", text(value))
    return m.group(1) if m else None
