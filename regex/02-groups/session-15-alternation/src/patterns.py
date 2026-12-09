"""الگوهای جلسهٔ ۱۵: alternation.

`|` یعنی «یا» و کم‌ترین اولویت را دارد.
"""

import re

CASES = [
    {
        "name": "دو حیوان",
        "pattern": r"^(cat|dog)$",
        "flags": 0,
        "positives": ["cat", "dog"],
        "negatives": ["cats", "CAT", "hotdog", "cat dog"],
        "note": "پرانتز لازم است؛ بدون آن لنگرها به شاخه‌ها می‌چسبند.",
    },
    {
        "name": "حیوان با جمع اختیاری",
        "pattern": r"^(cat|dog)s?$",
        "flags": 0,
        "positives": ["cat", "dogs", "cat"],
        "negatives": ["dogss", "catz"],
        "note": "کمیت‌سنج بیرون از گروه شاخه‌ها را تکرار می‌کند.",
    },
    {
        "name": "لنگر بدون گروه (تله)",
        "pattern": r"^abc|def$",
        "flags": 0,
        "positives": ["abcdef", "xxdef", "abcx", "abc def"],
        "negatives": ["xabc", "XXX"],
        "note": "یعنی (^abc)|(def$)، نه ^(abc|def)$؛ پس abcx هم قبول می‌شود.",
    },
    {
        "name": "ترتیب شاخه‌ها با لنگر",
        "pattern": r"^(a|ab)$",
        "flags": 0,
        "positives": ["a", "ab"],
        "negatives": ["abc", "b"],
        "note": "شاخهٔ کوتاه اول است، ولی backtracking شاخهٔ بلند را هم امتحان می‌کند.",
    },
    {
        "name": "اولویت شاخه بدون لنگر",
        "pattern": r"cat|dog",
        "flags": 0,
        "positives": ["cat", "dog", "hotdog"],
        "negatives": ["CAT", "cow"],
        "note": "بدون لنگر، شاخه هر جایی از متن match می‌شود.",
    },
    {
        "name": "سه رنگ",
        "pattern": r"^(?:red|green|blue)$",
        "flags": 0,
        "positives": ["red", "green", "blue"],
        "negatives": ["Red", "gray", "greenn"],
        "note": "گروه بدون شماره، چون فقط اولویت می‌خواهیم.",
    },
    {
        "name": "دو قالب تاریخ با گروه جداگانه",
        "pattern": r"^(\d{4}-\d{2}|\d{2}/\d{2}/\d{4})$",
        "flags": 0,
        "positives": ["2024-07", "07/15/2024"],
        "negatives": ["2024/07", "07-15-2024"],
        "note": "شاخهٔ اول با خط تیره، شاخهٔ دوم با اسلش.",
    },
]


def matches(case, text):
    return re.search(case["pattern"], text, case["flags"]) is not None


def first_match(case, text):
    return re.search(case["pattern"], text, case["flags"])
