"""الگوهای جلسهٔ ۲۶: Unicode و propertyها.

ماژول re در Python از \\p{...} پشتیبانی نمی‌کند؛ اینجا نزدیک‌ترین معادل با
کلاس‌های یونیکد خودِ re و بازهٔ code point نوشته شده است.
"""

import re

CASES = [
    {
        "name": "حرف‌های یونیکد",
        "pattern": r"^[^\W\d_]+$",
        "flags": 0,
        "positives": ["سلام", "abc", "Ünïcode"],
        "negatives": ["ab1", ""],
        "note": "re با \\w یونیکد کار می‌کند؛ حذف رقم و _ حروف می‌مانند.",
    },
    {
        "name": "رقم اعشاری یونیکد",
        "pattern": r"^\d+$",
        "flags": 0,
        "positives": ["۱۲۳", "42"],
        "negatives": ["12a", ""],
        "note": "\\d در Python فقط رقم اعشاری یونیکد است.",
    },
    {
        "name": "اسکریپت عربی",
        "pattern": r"^[\u0600-\u06FF]+$",
        "flags": 0,
        "positives": ["سلام", "مرحبا"],
        "negatives": ["hello", "سلام1"],
        "note": "property اسکریپت در re نیست؛ بازهٔ بلوک عربی را می‌نویسیم.",
    },
    {
        "name": "اسکریپت لاتین",
        "pattern": r"^[A-Za-z\u00C0-\u024F]+$",
        "flags": 0,
        "positives": ["abc", "Ünïcode"],
        "negatives": ["abc1", "سلام"],
        "note": "بازهٔ Latin-1 و Latin Extended را کنار A-Z می‌گذاریم.",
    },
    {
        "name": "نمادها",
        "pattern": r"^[\u00A9\u00AE]+$",
        "flags": 0,
        "positives": ["©", "®"],
        "negatives": ["a", "©a"],
        "note": "نمادها را باید تک‌تک یا با بازه نوشت.",
    },
    {
        "name": "ایموجی",
        "pattern": r"^[\U0001F300-\U0001FAFF]+$",
        "flags": 0,
        "positives": ["😀", "🎉"],
        "negatives": ["a", "1"],
        "note": "بازهٔ ایموجی با code point بزرگ نوشته می‌شود.",
    },
]


def first_match(pattern, flags, text):
    m = re.search(pattern, str(text or ""), flags)
    return {"match": m.group(0), "index": m.start()} if m else None


def is_letter_string(text):
    return re.fullmatch(r"[^\W\d_]+", str(text or "")) is not None


def is_arabic_string(text):
    return re.fullmatch(r"[\u0600-\u06FF]+", str(text or "")) is not None


def count_letters(text):
    return len(re.findall(r"[^\W\d_]", str(text or "")))


def letters_and_digits(text):
    return re.sub(r"[\W_]", "", str(text or ""))
