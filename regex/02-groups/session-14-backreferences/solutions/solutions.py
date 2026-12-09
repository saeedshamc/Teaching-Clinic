"""پاسخ تمرین‌های جلسهٔ ۱۴."""

import re

DUPLICATE_WORD = re.compile(r"^(\w+) \1$")
PAIRED_TAG = re.compile(r"^<(\w+)>[^<]*</\1>$")
PALINDROME_4 = re.compile(r"^(\w)(\w)\2\1$")
REPEATED = re.compile(r"\b(\w+)\s+\1\b", re.I)


def _text(value):
    return str(value).strip() if value is not None else ""


def is_duplicate_word(value):
    return DUPLICATE_WORD.search(_text(value)) is not None


def is_paired_tag(value):
    return PAIRED_TAG.search(_text(value)) is not None


def is_four_letter_palindrome(value):
    return PALINDROME_4.search(_text(value)) is not None


def find_repeated_words(value):
    """کلماتی که پشت هم تکرار شده‌اند؛ حساس به حرف بزرگ نیست."""
    return [m.group(1) for m in REPEATED.finditer(_text(value))]
