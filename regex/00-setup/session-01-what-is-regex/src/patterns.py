"""الگوهای معرفی‌شده در جلسهٔ ۱."""

import re

CASES = [
    {
        "name": "متن ثابت (literal)",
        "pattern": "cat",
        "positives": ["cat", "concatenate", "the cat sat"],
        "negatives": ["dog", "CAT", "c a t"],
        "note": "بدون متاکاراکتر، الگو دقیقاً همان رشتهٔ متنی است.",
    },
    {
        "name": "نقطه: هر کاراکتر (به‌جز خط جدید)",
        "pattern": "c.t",
        "positives": ["cat", "cut", "c9t", "cآt"],
        "negatives": ["ct", "coat"],
        "note": "نقطه دقیقاً یک کاراکتر مصرف می‌کند.",
    },
    {
        "name": "رقم با \\d",
        "pattern": r"\d",
        "positives": ["a1", "2026"],
        "negatives": ["abc", "یک"],
        "note": "\\d در حالت پیش‌فرض فقط ارقام اسکی ۰ تا ۹ را می‌گیرد.",
    },
    {
        "name": "تاریخ میلادی ساده",
        "pattern": r"\d\d\d\d-\d\d-\d\d",
        "positives": ["2026-12-07", "در تاریخ 1999-01-31 ثبت شد"],
        "negatives": ["2026/12/07", "2026-12-7"],
        "note": "خط تیره متاکاراکتر نیست.",
    },
    {
        "name": "جستجوی متنی «1+1»",
        "pattern": r"1\+1",
        "positives": ["1+1=2"],
        "negatives": ["111"],
        "note": "بدون escape، علامت + یک کمیت‌سنج است.",
    },
    {
        "name": "خطی که با ERROR شروع می‌شود",
        "pattern": r"^ERROR",
        "flags": re.MULTILINE,
        "positives": ["ERROR: disk full", "ok\nERROR: timeout"],
        "negatives": ["INFO: ERROR: retry", "error: disk full"],
        "note": "با re.MULTILINE، علامت ^ ابتدای هر خط را می‌گیرد.",
    },
]


def matches(case, text):
    """آیا الگو در متن match دارد؟"""
    return re.search(case["pattern"], text, case.get("flags", 0)) is not None
