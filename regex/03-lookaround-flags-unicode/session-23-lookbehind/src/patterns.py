"""الگوهای جلسهٔ ۲۳: lookbehind."""

import re

CASES = [
    {
        "name": "عدد بعد از px",
        "pattern": r"(?<=px)\d+",
        "flags": 0,
        "positives": ["12px34", "px34"],
        "negatives": ["12px", "34px"],
        "note": "فقط بخش بعد از شرط مصرف می‌شود؛ px در تطابق نیست.",
    },
    {
        "name": "عددی که px قبلش نیست",
        "pattern": r"(?<!px)\d+",
        "flags": 0,
        "positives": ["12px34"],
        "negatives": ["px"],
        "note": "lookbehind منفی: شرط قبل نباید برقرار باشد. روی px34 عدد 4 می‌دهد.",
    },
    {
        "name": "d بعد از ab",
        "pattern": r"(?<=ab)d",
        "flags": 0,
        "positives": ["abd"],
        "negatives": ["acd", "ab"],
        "note": "طول ثابت، در هر دو موتور کار می‌کند.",
    },
    {
        "name": "مبلغ بعد از $",
        "pattern": r"(?<=\$)\d+(?:\.\d+)?",
        "flags": 0,
        "positives": ["$12.50", "$7"],
        "negatives": ["12.50$"],
        "note": "علامت ارز شرط است، عدد تطابق.",
    },
    {
        "name": "خط تیره بین دو رقم",
        "pattern": r"(?<=\d)-(?=\d)",
        "flags": 0,
        "positives": ["2024-01-02"],
        "negatives": ["2024- 01", "-01"],
        "note": "دو lookaround از دو طرف، بدون مصرف رقم‌ها.",
    },
    {
        "name": "واژه بعد از فاصله",
        "pattern": r"(?<=\s)\w+",
        "flags": 0,
        "positives": ["ab cd"],
        "negatives": ["ab"],
        "note": "واژهٔ اول را نمی‌گیرد، چون فاصله قبلش نیست.",
    },
]


def matches(case, text):
    return re.search(case["pattern"], text, case["flags"]) is not None


def first_match(pattern, text):
    m = re.search(pattern, str(text or ""))
    return m.group(0) if m else None


def behind_groups(pattern, text):
    m = re.search(pattern, str(text or ""))
    if not m:
        return None
    return {"match": m.group(0), "groups": list(m.groups())}


def thousands(value):
    return re.sub(r"(?<=\d)(?=(\d{3})+$)", ",", str(value or ""))


def fix_dates(text):
    return re.sub(r"(?<=\d)-(?=\d)", "/", str(text or ""))
