"""الگوهای جلسهٔ ۳۰: API پایتون re و ماژول regex.

re پنج کار اصلی دارد: match، search، fullmatch، finditer و sub.
ماژول regex همان API را دارد و چند قابلیت بیشتر.
"""

import re

CASES = [
    {
        "name": "تطابق کامل",
        "pattern": r"^\d+$",
        "flags": 0,
        "positives": ["123"],
        "negatives": ["12a", ""],
        "note": "fullmatch همان کار را بدون ^ و $ انجام می‌دهد.",
    },
    {
        "name": "اولین عدد",
        "pattern": r"\d+",
        "flags": 0,
        "positives": ["ab12cd"],
        "negatives": ["abcd"],
        "note": "match فقط ابتدا را می‌بیند؛ search همه‌جا را.",
    },
    {
        "name": "جفت نام‌دار",
        "pattern": r"(?P<key>\w+)=(?P<value>\w+)",
        "flags": 0,
        "positives": ["a=1"],
        "negatives": ["a="],
        "note": "groupdict نام‌ها را می‌دهد.",
    },
    {
        "name": "عدد در متن",
        "pattern": r"\d+",
        "flags": 0,
        "positives": ["a1 b22"],
        "negatives": ["ab"],
        "note": "finditer جایگاه هر تطابق را می‌دهد.",
    },
    {
        "name": "جداکنندهٔ کاما",
        "pattern": r",",
        "flags": 0,
        "positives": ["a,b,c"],
        "negatives": ["abc"],
        "note": "split حد تعداد تکه را می‌گیرد.",
    },
    {
        "name": "متن خاص",
        "pattern": r"a\.b",
        "flags": 0,
        "positives": ["a.b"],
        "negatives": ["axb"],
        "note": "re.escape برای ساختن الگو از متن کاربر.",
    },
]


def text(value):
    return str(value or "")


def full_digits(value):
    return re.fullmatch(r"\d+", text(value)) is not None


def first_number(value):
    m = re.search(r"\d+", text(value))
    return {"match": m.group(0), "index": m.start()} if m else None


def pairs_named(value):
    return [
        {"key": m.group("key"), "value": m.group("value"), "span": m.span()}
        for m in re.finditer(r"(?P<key>\w+)=(?P<value>\w+)", text(value))
    ]


def replace_numbers(value):
    return re.sub(r"\d", lambda m: str(int(m.group(0)) + 1), text(value))


def split_limited(value, limit):
    raw = text(value)
    if limit <= 0:
        return [raw]
    return re.split(r",", raw, maxsplit=limit)


def escaped_literal(value):
    source = text(value)
    return re.fullmatch(re.escape(source), source) is not None


def match_vs_search(value):
    raw = text(value)
    m = re.match(r"\d+", raw)
    s = re.search(r"\d+", raw)
    return {
        "match": m.group(0) if m else None,
        "search": s.group(0) if s else None,
    }
