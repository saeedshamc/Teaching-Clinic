"""الگوهای جلسهٔ ۱۱: گروه‌های capturing."""

import re

CASES = [
    {
        "name": "تاریخ ISO (سال-ماه-روز)",
        "pattern": r"^(\d{4})-(\d{2})-(\d{2})$",
        "flags": 0,
        "positives": ["2024-07-15", "1999-01-01"],
        "negatives": ["2024-7-15", "2024/07/15", "2024-07-15T10:00", "2024-07"],
        "note": "سه گروه: سال، ماه، روز.",
    },
    {
        "name": "میزبان و پورت",
        "pattern": r"^([a-z0-9.-]+):(\d{2,5})$",
        "flags": 0,
        "positives": ["api.example.com:8080", "localhost:3000"],
        "negatives": ["api.example.com", "API.example.com:8080", "localhost:8", ":8080"],
        "note": "گروه اول میزبان، گروه دوم پورت.",
    },
    {
        "name": "نام و نام خانوادگی",
        "pattern": r"^([A-Z][a-z]+) ([A-Z][a-z]+)$",
        "flags": 0,
        "positives": ["Ali Rezaei", "Sara Ahmadi"],
        "negatives": ["ali rezaei", "Ali", "Ali  Rezaei", "Ali Rezaei "],
        "note": "یک فاصلهٔ دقیق بین دو گروه؛ فاصلهٔ دوگانه رد می‌شود.",
    },
    {
        "name": "گروه تودرتو (سال-ماه و روز)",
        "pattern": r"^((\d{4})-(\d{2}))-(\d{2})$",
        "flags": 0,
        "positives": ["2024-07-15"],
        "negatives": ["2024-07", "2024-07-15-00"],
        "note": "گروه ۱ کل «سال-ماه» است؛ گروه‌های ۲ و ۳ داخل آن.",
    },
    {
        "name": "قیمت با دو رقم اعشار",
        "pattern": r"^(\d+)\.(\d{2})$",
        "flags": 0,
        "positives": ["1200.50", "0.99"],
        "negatives": ["1200.5", "1200", ".99", "1200.500"],
        "note": "گروه اول قسمت صحیح، گروه دوم اعشار.",
    },
    {
        "name": "کلید=مقدار",
        "pattern": r"^([a-z_]+)=(.+)$",
        "flags": 0,
        "positives": ["user=ali", "port=8080", "path=/a/b"],
        "negatives": ["user=", "User=ali", "user ali"],
        "note": "مقدار می‌تواند مساوی داشته باشد؛ گروه دوم همهٔ آن را می‌گیرد.",
    },
    {
        "name": "تکرار گروه سه‌رقمی",
        "pattern": r"^(\d{3})+$",
        "flags": 0,
        "positives": ["123", "123456", "123456789"],
        "negatives": ["12", "1234", "123 456"],
        "note": "گروه داخل تکرار فقط آخرین تکرار را نگه می‌دارد: 123456789 → 789.",
    },
]


def matches(case, text):
    return re.search(case["pattern"], text, case["flags"]) is not None


def groups(case, text):
    """محتوای گروه‌ها به‌ترتیب شماره؛ گروه دست‌نخورده None می‌ماند."""
    m = re.search(case["pattern"], text, case["flags"])
    return list(m.groups()) if m else None
