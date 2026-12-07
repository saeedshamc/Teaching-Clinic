"""الگوهای جلسهٔ ۴: کلاس کاراکتر، بازه و نقیض."""

import re

CASES = [
    {
        "name": "کلاس ساده: مصوت‌ها",
        "pattern": "[aeiou]",
        "positives": ["cat", "sun"],
        "negatives": ["sky", "123"],
        "note": "[aeiou] دقیقاً یک کاراکتر از مجموعه می‌گیرد.",
    },
    {
        "name": "نقیض کلاس",
        "pattern": "[^aeiou]",
        "positives": ["sky"],
        "negatives": ["aeiou"],
        "note": "^ در ابتدای کلاس نقیض است.",
    },
    {
        "name": "بازهٔ حروف کوچک",
        "pattern": "[a-z]",
        "positives": ["a", "m", "z"],
        "negatives": ["A", "5"],
        "note": "بازه به بزرگی/کوچکی حساس است.",
    },
    {
        "name": "بازهٔ حروف بزرگ",
        "pattern": "[A-Z]",
        "positives": ["A", "Z"],
        "negatives": ["a", "z"],
        "note": "برای هر دو، [a-zA-Z] یا re.IGNORECASE.",
    },
    {
        "name": "دو بازه در یک کلاس",
        "pattern": "[a-zA-Z]",
        "positives": ["a", "Q"],
        "negatives": ["1", "_"],
        "note": "بازه‌ها بدون جداکننده پشت سر هم می‌آیند.",
    },
    {
        "name": "ارقام هگزادسیمال",
        "pattern": "[0-9a-fA-F]",
        "positives": ["9", "b", "F"],
        "negatives": ["g", "G", "x"],
        "note": "بازهٔ حرفی فقط تا f است.",
    },
    {
        "name": "خط تیره در ابتدای کلاس",
        "pattern": "[-a]",
        "positives": ["-", "a"],
        "negatives": ["b", "z"],
        "note": "خط تیره در ابتدا یا انتها متن است.",
    },
    {
        "name": "خط تیرهٔ escape‌شده در وسط",
        "pattern": r"[a\-z]",
        "positives": ["a", "-", "z"],
        "negatives": ["b", "m"],
        "note": "در وسط کلاس - بازه می‌سازد.",
    },
    {
        "name": "کرکره به‌عنوان عضو کلاس",
        "pattern": r"[\]]",
        "positives": ["]"],
        "negatives": ["[", "x"],
        "note": "] کلاس را می‌بندد؛ باید escape شود.",
    },
    {
        "name": "کلاس حروف فارسی",
        "pattern": "[ابپت]",
        "positives": ["ا", "ب"],
        "negatives": ["ج", "a"],
        "note": "یونیکد را می‌توان مستقیم در کلاس گذاشت.",
    },
    {
        "name": "کلاس + متن ثابت",
        "pattern": "[A-Z][a-z][a-z]",
        "positives": ["Ali", "Bob"],
        "negatives": ["ali", "ALI", "Al"],
        "note": "هر کلاس یک کاراکتر مصرف می‌کند.",
    },
]


def matches(case, text):
    return re.search(case["pattern"], text) is not None
