"""الگوهای جلسهٔ ۱۶: تله‌های alternation."""

import re

CASES = [
    {
        "name": "عدد صحیح یا اعشاری (بدون لنگر)",
        "pattern": r"\d+|\d+\.\d+",
        "flags": 0,
        "positives": ["3.14", "42"],
        "negatives": ["abc"],
        "note": "روی 3.14 فقط «3» را می‌گیرد؛ شاخهٔ اول زودتر موفق می‌شود.",
    },
    {
        "name": "عدد صحیح یا اعشاری (لنگر‌دار)",
        "pattern": r"^(?:\d+|\d+\.\d+)$",
        "flags": 0,
        "positives": ["3.14", "42"],
        "negatives": ["3.", ".5", "abc"],
        "note": "با $، موتور مجبور می‌شود شاخهٔ دوم را هم امتحان کند.",
    },
    {
        "name": "مرز واژه دور گروه",
        "pattern": r"\b(?:cat|dog)\b",
        "flags": 0,
        "positives": ["cat", "a dog.", "hot dog"],
        "negatives": ["hotdog", "catalog", "cats"],
        "note": "مرز واژه بیرون گروه، برای هر دو شاخه کار می‌کند.",
    },
    {
        "name": "مرز واژه فقط روی یک شاخه (تله)",
        "pattern": r"\bcat|dog\b",
        "flags": 0,
        "positives": ["hotdog", "catalog", "cat"],
        "negatives": ["hotdogx", "dogcat"],
        "note": "یعنی (\\bcat)|(dog\\b)؛ پس hotdog و catalog هم قبول می‌شوند.",
    },
    {
        "name": "یک یا ده",
        "pattern": r"^(?:1|10)$",
        "flags": 0,
        "positives": ["1", "10"],
        "negatives": ["0", "11", "100"],
        "note": "با لنگر، شاخهٔ 1 برای 10 هم امتحان می‌شود و شکست می‌خورد.",
    },
    {
        "name": "تکرار شاخه با +",
        "pattern": r"^(?:a|b)+$",
        "flags": 0,
        "positives": ["a", "abba", "b"],
        "negatives": ["", "abc", "ab "],
        "note": "یک یا چند بار؛ رشتهٔ خالی رد می‌شود.",
    },
    {
        "name": "تکرار شاخه با *",
        "pattern": r"^(?:a|b)*$",
        "flags": 0,
        "positives": ["", "ab", "aabb"],
        "negatives": ["c", "ab c"],
        "note": "صفر بار هم مجاز است، پس رشتهٔ خالی قبول می‌شود.",
    },
]


def matches(case, text):
    return re.search(case["pattern"], text, case["flags"]) is not None


def first_match(case, text):
    return re.search(case["pattern"], text, case["flags"])
