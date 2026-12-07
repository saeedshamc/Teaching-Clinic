"""پاسخ تمرین‌های جلسهٔ ۵."""

import re
import unicodedata

ANSWERS = [
    {"id": 1, "pattern": r"\d", "positives": ["a1"], "negatives": ["abc"]},
    {"id": 2, "pattern": r"\w", "positives": ["a", "_", "7"], "negatives": ["-", " "]},
    {"id": 3, "pattern": r"\s\s", "positives": ["a \tb"], "negatives": ["a b"]},
    {"id": 4, "pattern": r"[\u0600-\u06FF]", "positives": ["پ", "ب"], "negatives": ["a", "7"]},
    {"id": 5, "pattern": r"\d\d-\d\d", "positives": ["12-07"], "negatives": ["1-7"]},
    {"id": 6, "pattern": r"[^\d\s]", "positives": ["ab"], "negatives": ["12"]},
]


def compatibility_hazards(text):
    """پاسخ ۸: گزارش خطرهای سازگاری بین موتورها."""
    hazards = []
    for ch in dict.fromkeys(text):
        category = unicodedata.category(ch)
        if category == "Nd" and not re.fullmatch(r"[0-9]", ch):
            hazards.append(
                f"{ch!r}: رقم یونیکد است؛ در Python \\d می‌گیرد، در JavaScript \\d نمی‌گیرد"
            )
        elif category.startswith("L") and not re.fullmatch(r"[A-Za-z]", ch):
            hazards.append(
                f"{ch!r}: حرف غیراسکی است؛ در Python \\w می‌گیرد، در JavaScript \\w نمی‌گیرد"
            )
    return hazards
