"""الگوهای جلسهٔ ۲۷: متن فارسی/عربی و RTL.

نکته: در رشتهٔ raw، بک‌اسلش u پردازش نمی‌شود؛ اینجا رشتهٔ raw است و re خودش escape را می‌خواند.
"""

import re

CASES = [
    {
        "name": "واژهٔ با نیم‌فاصله",
        "pattern": r"\S*\u200c\S*",
        "flags": 0,
        "positives": ["می\u200cخواهم", "کتاب\u200cها"],
        "negatives": ["می خواهم", "کتابها"],
        "note": "نیم‌فاصله U+200C است، نه فاصله.",
    },
    {
        "name": "اعراب",
        "pattern": r"[\u064B-\u0652]+",
        "flags": 0,
        "positives": ["بَ", "مُحَمَّد"],
        "negatives": ["ب", "محمد"],
        "note": "اعراب کاراکترهای جدا هستند و در شمارش طول می‌آیند.",
    },
    {
        "name": "ارقام فارسی",
        "pattern": r"^[۰-۹]+$",
        "flags": 0,
        "positives": ["۱۲۳"],
        "negatives": ["123", "۱۲a"],
        "note": "ارقام فارسی بازهٔ خودشان را دارند.",
    },
    {
        "name": "حروف فارسی",
        "pattern": r"^[یک]+$",
        "flags": 0,
        "positives": ["یکی"],
        "negatives": ["يكي", "یک1"],
        "note": "ی و ک فارسی با ي و ك عربی دو کاراکتر جدا هستند.",
    },
    {
        "name": "کشیده",
        "pattern": r"\u0640",
        "flags": 0,
        "positives": ["ســـلام"],
        "negatives": ["سلام"],
        "note": "کشیده U+0640 است و در متن تزئینی می‌آید.",
    },
    {
        "name": "نشانه‌های جهت",
        "pattern": r"[\u200E\u200F\u202A-\u202E]",
        "flags": 0,
        "positives": ["\u200Fمتن", "\u202Bمتن"],
        "negatives": ["متن"],
        "note": "این کاراکترها دیده نمی‌شوند، ولی در رشته هستند.",
    },
]

VOWELS = re.compile(r"[\u064B-\u0652]")
BIDI = re.compile(r"[\u200E\u200F\u202A-\u202E]")


def has_zwnj(text):
    return "\u200c" in str(text or "")


def strip_diacritics(text):
    return VOWELS.sub("", str(text or ""))


def remove_bidi_marks(text):
    return BIDI.sub("", str(text or ""))


def count_words(text):
    return len(re.findall(r"\S+", str(text or "")))


def has_tatweel(text):
    return "\u0640" in str(text or "")
