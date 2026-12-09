"""الگوهای جلسهٔ ۱۳: گروه‌های نام‌دار.

در Python نحو `(?P<name>...)` است، نه `(?<name>...)`.
"""

import re

CASES = [
    {
        "name": "تاریخ با نام (year/month/day)",
        "pattern": r"^(?P<year>\d{4})-(?P<month>\d{2})-(?P<day>\d{2})$",
        "flags": 0,
        "positives": ["2024-07-15", "1999-01-01"],
        "negatives": ["2024-7-15", "2024/07/15", "2024-07"],
        "note": "نام‌ها در groupdict هستند و شماره‌ها هم می‌مانند.",
    },
    {
        "name": "میزبان و پورت با نام",
        "pattern": r"^(?P<host>[a-z0-9.-]+):(?P<port>\d{2,5})$",
        "flags": 0,
        "positives": ["api.example.com:8080", "localhost:3000"],
        "negatives": ["api.example.com", "localhost:8", ":8080"],
        "note": "نام‌ها کد خواننده را از ترتیب گروه‌ها جدا می‌کنند.",
    },
    {
        "name": "نسخهٔ سه‌بخشی با نام",
        "pattern": r"^v(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)$",
        "flags": 0,
        "positives": ["v1.2.3", "v10.0.42"],
        "negatives": ["v1.2", "1.2.3", "v1.2.x"],
        "note": "نام‌ها همان مفهوم نسخهٔ معنایی را می‌سازند.",
    },
    {
        "name": "گروه نام‌دار تودرتو",
        "pattern": r"^(?P<year>\d{4})-(?P<rest>(?P<month>\d{2})-(?P<day>\d{2}))$",
        "flags": 0,
        "positives": ["2024-07-15"],
        "negatives": ["2024-07", "2024-7-15"],
        "note": "rest شامل month و day است؛ شماره‌ها هنوز از بیرون به داخل‌اند.",
    },
    {
        "name": "گروه نام‌دار اختیاری",
        "pattern": r"^(?P<phone>\d{11})(?: ext (?P<ext>\d{1,4}))?$",
        "flags": 0,
        "positives": ["09121234567", "09121234567 ext 22"],
        "negatives": ["0912123456", "09121234567 ext", "09121234567 ext 12345"],
        "note": "ext برای شمارهٔ بدون داخلی None است.",
    },
    {
        "name": "نام و نام خانوادگی با نام",
        "pattern": r"^(?P<first>[A-Z][a-z]+) (?P<last>[A-Z][a-z]+)$",
        "flags": 0,
        "positives": ["Ali Rezaei", "Sara Ahmadi"],
        "negatives": ["ali rezaei", "Ali  Rezaei", "Ali"],
        "note": "نام انگلیسی، نه فارسی؛ کلیدهای دیکشنری باید ASCII باشند.",
    },
    {
        "name": "نسخه با پیش‌انتشار",
        "pattern": r"^v(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)(?:-(?P<prerelease>[0-9A-Za-z.-]+))?$",
        "flags": 0,
        "positives": ["v1.2.3", "v1.2.3-beta.4", "v2.0.0-rc.1"],
        "negatives": ["v1.2", "v1.2.3-", "v1.2.3 beta"],
        "note": "prerelease اختیاری است؛ خط تیره بدون مقدار معتبر نیست.",
    },
]


def matches(case, text):
    return re.search(case["pattern"], text, case["flags"]) is not None


def named(case, text):
    """دیکشنری گروه‌های نام‌دار، یا None اگر match نشود."""
    m = re.search(case["pattern"], text, case["flags"])
    return m.groupdict() if m else None
