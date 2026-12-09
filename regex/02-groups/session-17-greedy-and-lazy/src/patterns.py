"""الگوهای جلسهٔ ۱۷: حریص و تنبل."""

import re

CASES = [
    {
        "name": "تگ حریص",
        "pattern": r"^<b>.*</b>$",
        "flags": 0,
        "positives": ["<b>a</b>", "<b>a</b><b>b</b>"],
        "negatives": ["<b>a</i>", "<b>a</b> "],
        "note": "روی دو تگ، همه را یک match می‌بیند.",
    },
    {
        "name": "تگ تنبل",
        "pattern": r"^<b>.*?</b>$",
        "flags": 0,
        "positives": ["<b>a</b>"],
        "negatives": ["<b>a</i>", "<b>a</b> "],
        "note": "بدون $ تنبل در اولین </b> می‌ایستد؛ با $ مجبور به گسترش است.",
    },
    {
        "name": "نقل‌قول حریص",
        "pattern": r'".*"',
        "flags": 0,
        "positives": ['"a" and "b"'],
        "negatives": ["no quotes"],
        "note": 'کل «"a" and "b"» یک match است.',
    },
    {
        "name": "نقل‌قول تنبل",
        "pattern": r'".*?"',
        "flags": 0,
        "positives": ['"a" and "b"'],
        "negatives": ["no quotes"],
        "note": 'فقط «"a"» را می‌گیرد.',
    },
    {
        "name": "تنبل با لنگر",
        "pattern": r"^\d+?$",
        "flags": 0,
        "positives": ["12345"],
        "negatives": ["12a", ""],
        "note": "با $، تنبل هم مجبور است همهٔ رقم‌ها را بخورد.",
    },
    {
        "name": "بازهٔ تنبل",
        "pattern": r"^a{2,4}?$",
        "flags": 0,
        "positives": ["aa", "aaa", "aaaa"],
        "negatives": ["a", "aaaaa"],
        "note": "حداقل بازه را می‌گیرد؛ با $ فقط طول‌های مجاز قبول می‌شوند.",
    },
    {
        "name": "رقم تنبل بدون لنگر",
        "pattern": r"\d+?",
        "flags": 0,
        "positives": ["12345", "7"],
        "negatives": ["abc"],
        "note": "فقط یک رقم match می‌شود.",
    },
]


def matches(case, text):
    return re.search(case["pattern"], text, case["flags"]) is not None


def first_match(case, text):
    return re.search(case["pattern"], text, case["flags"])
