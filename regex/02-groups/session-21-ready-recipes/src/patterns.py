"""الگوهای جلسهٔ ۲۱: دستورهای آماده و تله‌های حریصی."""

import re

CASES = [
    {
        "name": "یک خط کامل",
        "pattern": r"^.*$",
        "flags": 0,
        "positives": ["abc", ""],
        "negatives": ["a\nb"],
        "note": "نقطه با \\n تطابق ندارد؛ برای چندخطی flag m لازم است.",
    },
    {
        "name": "تگ حریص",
        "pattern": r"^<b>.*</b>$",
        "flags": 0,
        "positives": ["<b>x</b><b>y</b>"],
        "negatives": ["<b>x"],
        "note": "حریص تا آخرین </b> می‌رود؛ دو تگ را یکی می‌بیند.",
    },
    {
        "name": "خط تهی",
        "pattern": r"^\s*$",
        "flags": 0,
        "positives": ["", "   ", "\t"],
        "negatives": [" a "],
        "note": "برای رد کردن خط‌های خالی در خواندن فایل.",
    },
    {
        "name": "کلید و مقدار",
        "pattern": r"^(\w+)\s*=\s*(.*)$",
        "flags": 0,
        "positives": ["key = value  ", "a=1"],
        "negatives": ["=1", "key"],
        "note": "گروه دوم فاصلهٔ آخر را نگه می‌دارد؛ strip لازم است.",
    },
    {
        "name": "فقط رقم",
        "pattern": r"^\d+$",
        "flags": 0,
        "positives": ["123"],
        "negatives": ["12a", ""],
        "note": "در Python روی '123\\n' قبول می‌شود؛ در JS رد. تفاوت واقعی.",
    },
    {
        "name": "رشتهٔ نقل‌قولی",
        "pattern": r'^"[^"]*"$',
        "flags": 0,
        "positives": ['"hi"', '""'],
        "negatives": ['"hi', 'hi"'],
        "note": "کلاس نقیض از حریصی جلوگیری می‌کند.",
    },
]


def matches(case, text):
    return re.search(case["pattern"], text, case["flags"]) is not None


def all_matches(pattern, text):
    return re.findall(pattern, str(text or ""))


def trim(text):
    return re.sub(r"^\s+|\s+$", "", str(text or ""))


def split_csv(text):
    return re.split(r"\s*,\s*", str(text or ""))


def split_lines(text):
    return re.split(r"\r?\n", str(text or ""))


def parse_key_value(text):
    m = re.search(r"^(\w+)\s*=\s*(.*)$", trim(text))
    if not m:
        return None
    return {"key": m.group(1), "value": re.sub(r"\s+$", "", m.group(2))}


def find_quoted(text):
    return [s[1:-1] for s in re.findall(r'"[^"]*"', str(text or ""))]


def strip_comments(text):
    lines = re.split(r"\r?\n", str(text or ""))
    cleaned = [re.sub(r"\s*#.*$", "", line) for line in lines]
    cleaned = [re.sub(r"\s+$", "", line) for line in cleaned]
    return [line for line in cleaned if line != ""]
