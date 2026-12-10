"""الگوهای جلسهٔ ۲۵: flagها."""

import re

CASES = [
    {
        "name": "بی‌توجه به بزرگی و کوچکی",
        "pattern": r"^[a-z]+$",
        "flags": re.I,
        "positives": ["AbC", "abc"],
        "negatives": ["Ab1", ""],
        "note": "i روی کل الگو، از جمله کلاس کاراکتر، اثر دارد.",
    },
    {
        "name": "لنگر در هر خط",
        "pattern": r"^\w+$",
        "flags": re.M,
        "positives": ["a\nb", "a"],
        "negatives": ["a b", ""],
        "note": "m باعث می‌شود ^ و $ به ابتدا و پایان هر خط بچسبند.",
    },
    {
        "name": "نقطه روی خط جدید",
        "pattern": r"^a.b$",
        "flags": re.S,
        "positives": ["a\nb"],
        "negatives": ["a\n\nb", "ab"],
        "note": "s نقطه را به همهٔ کاراکترها، از جمله \\n، باز می‌کند.",
    },
    {
        "name": "الگوی خوانا",
        "pattern": r"""^\d{4}   # سال
-\d{2}     # ماه
-\d{2}$    # روز""",
        "flags": re.X,
        "positives": ["2026-12-10"],
        "negatives": ["2026-12-1", "2026 12 10"],
        "note": "x فاصله و # تا پایان خط را نادیده می‌گیرد.",
    },
    {
        "name": "یک کاراکتر یونیکد",
        "pattern": r"^.$",
        "flags": 0,
        "positives": ["😀"],
        "negatives": ["ab", ""],
        "note": "در Python رشته از code point ساخته شده است؛ flag u لازم نیست.",
    },
    {
        "name": "سه flag با هم",
        "pattern": r"^a.b$",
        "flags": re.I | re.M | re.S,
        "positives": ["A\nB", "a\nb"],
        "negatives": ["a\n\nb", "ab"],
        "note": "i و m و s با هم؛ با | ترکیب می‌شوند.",
    },
]


def matches(case, text):
    return re.search(case["pattern"], str(text or ""), case["flags"]) is not None


def first_match(pattern, flags, text):
    m = re.search(pattern, str(text or ""), flags)
    return {"match": m.group(0), "index": m.start()} if m else None


def count_non_empty_lines(text):
    return len(re.findall(r"^.+$", str(text or ""), re.M))


def same_ignore_case(a, b):
    return re.fullmatch(re.escape(str(a or "")), str(b or ""), re.I) is not None


def is_single_code_point(text):
    value = str(text or "")
    return len(value) == 1 and re.fullmatch(r".", value) is not None
