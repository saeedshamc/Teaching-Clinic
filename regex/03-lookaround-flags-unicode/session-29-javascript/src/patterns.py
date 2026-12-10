"""الگوهای جلسهٔ ۲۹: مقایسهٔ API پایتون با جاوااسکریپت.

در پایتون شیء الگو حالت ندارد؛ finditer جای exec با lastIndex را می‌گیرد و
sub به‌طور پیش‌فرض همه را عوض می‌کند.
"""

import re

CASES = [
    {
        "name": "رقم‌ها",
        "pattern": r"\d+",
        "flags": 0,
        "positives": ["a1b2"],
        "negatives": ["ab"],
        "note": "finditer همه را به ترتیب می‌دهد، بدون lastIndex.",
    },
    {
        "name": "سرخط مارک‌داون",
        "pattern": r"^[ \t]*#+[ \t]*(.+)$",
        "flags": re.M,
        "positives": ["# Title", "x\n## Sub"],
        "negatives": ["Title"],
        "note": "re.M برای هر خط.",
    },
    {
        "name": "جفت کلید و مقدار",
        "pattern": r"(\w+)=(\w+)",
        "flags": 0,
        "positives": ["a=1", "x=1 y=2"],
        "negatives": ["a=", "=1"],
        "note": "دو گروه، دو ستون.",
    },
    {
        "name": "گروه نام‌دار",
        "pattern": r"(?P<key>\w+):(?P<value>\d+)",
        "flags": 0,
        "positives": ["x:1"],
        "negatives": ["x:"],
        "note": "m.groupdict نام گروه را می‌دهد.",
    },
    {
        "name": "حرف تکراری",
        "pattern": r"(\w)\1",
        "flags": 0,
        "positives": ["summer", "a11b"],
        "negatives": ["sumer"],
        "note": "backreference عددی.",
    },
    {
        "name": "فهرست با کاما",
        "pattern": r"^\w+(?:,\w+)*$",
        "flags": 0,
        "positives": ["a", "a,b,c"],
        "negatives": ["a,", ",a"],
        "note": "گروه غیرگرفتن برای تکرار الگو.",
    },
]


def text(value):
    return str(value or "")


def all_matches(pattern, flags, value):
    return [m.group(0) for m in re.finditer(pattern, text(value), flags)]


def numbers(value):
    return re.findall(r"\d+", text(value))


def headings(markdown):
    return [m.group("title") for m in re.finditer(r"^[ \t]*#+[ \t]*(?P<title>.+)$", text(markdown), re.M)]


def pairs(value):
    return [{"key": m.group(1), "value": m.group(2)} for m in re.finditer(r"(\w+)=(\w+)", text(value))]


def replace_a(value):
    source = text(value)
    return {
        "first": re.sub(r"a", "-", source, count=1),
        "all": re.sub(r"a", "-", source),
    }


def doubled(value):
    return re.findall(r"(\w)\1", text(value))
