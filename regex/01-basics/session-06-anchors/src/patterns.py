"""الگوهای جلسهٔ ۶: لنگرها."""

import re

CASES = [
    {
        "name": "^ ابتدای رشته",
        "pattern": r"^hello",
        "flags": 0,
        "positives": ["hello world"],
        "negatives": ["say hello", " hello"],
        "note": "بدون MULTILINE، ^ فقط ابتدای رشته است.",
    },
    {
        "name": "$ انتهای رشته",
        "pattern": r"world$",
        "flags": 0,
        "positives": ["hello world"],
        "negatives": ["world peace"],
        "note": "$ پیش از خط جدید پایانی هم می‌ایستد.",
    },
    {
        "name": "$ قبل از خط جدید پایانی (Python)",
        "pattern": r"end$",
        "flags": 0,
        "positives": ["end", "the end\n"],
        "negatives": ["the end\nmore"],
        "note": "در Python، $ پیش از \\n پایانی هم می‌ایستد؛ برای انتهای مطلق از \\Z استفاده کنید.",
    },
    {
        "name": "^abc$ با MULTILINE",
        "pattern": r"^abc$",
        "flags": re.MULTILINE,
        "positives": ["abc", "x\nabc\ny"],
        "negatives": ["abcd", "xabc"],
        "note": "با MULTILINE، ^ و $ به مرز خطوط می‌چسبند.",
    },
    {
        "name": "خط خالی",
        "pattern": r"^$",
        "flags": re.MULTILINE,
        "positives": ["a\n\nb"],
        "negatives": ["ab", "a\nb"],
        "note": "خط خالی بین دو خط جدید.",
    },
    {
        "name": "رقم در انتهای خط",
        "pattern": r"\d$",
        "flags": re.MULTILINE,
        "positives": ["خط 7\n", "a1"],
        "negatives": ["7 خط"],
        "note": "با MULTILINE انتهای هر خط.",
    },
    {
        "name": "شروع خط با ERROR",
        "pattern": r"^ERROR",
        "flags": re.MULTILINE,
        "positives": ["ERROR: x", "ok\nERROR: y"],
        "negatives": ["INFO ERROR", " error"],
        "note": "کاربردی برای لاگ.",
    },
    {
        "name": "هم‌خوانی کل رشته با لنگر",
        "pattern": r"^\d\d\d$",
        "flags": 0,
        "positives": ["123"],
        "negatives": ["1234", "a123", "12"],
        "note": "ترکیب ^ و $.",
    },
]


def matches(case, text):
    return re.search(case["pattern"], text, case["flags"]) is not None


def anchors_demo(text):
    """لنگرهای اختصاصی Python."""
    return {
        "A": bool(re.search(r"\A\d+", text)),
        "Z": bool(re.search(r"\d+\Z", text)),
        "z_unsupported": False,
    }
