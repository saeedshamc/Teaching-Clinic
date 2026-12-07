"""اجرای نمونه‌های جلسهٔ ۱ و چاپ نتیجه."""

import re

from patterns import CASES, matches


def line(text=""):
    print(text)


line("=== جلسهٔ ۱: Regex چیست؟ ===")
line(f"تعداد الگوها: {len(CASES)}")
line()

for i, case in enumerate(CASES, start=1):
    flags = case.get("flags", 0)
    extra = ""
    if flags:
        names = []
        if flags & re.IGNORECASE:
            names.append("IGNORECASE")
        if flags & re.MULTILINE:
            names.append("MULTILINE")
        if flags & re.DOTALL:
            names.append("DOTALL")
        extra = f" (flags: {'|'.join(names)})"
    line(f"[{i}] {case['name']}")
    line(f"    الگو: {case['pattern']}{extra}")
    for text in case["positives"]:
        line(f"    ✓ {text!r} → {matches(case, text)}")
    for text in case["negatives"]:
        line(f"    ✗ {text!r} → {matches(case, text)}")
    line(f"    نکته: {case['note']}")
    line()

text = "1+1=2 و 111=111"
line("=== جستجوی ساده در برابر regex ===")
line(f"متن: {text!r}")
line(f"find('1+1') = {text.find('1+1')}")
m_plain = re.search("1+1", text)
line(f"الگوی بدون escape /1+1/ اولین match: {m_plain.group(0)!r}")
m_escaped = re.search(r"1\+1", text)
line(f"الگوی escape شده /1\\+1/ اولین match: {m_escaped.group(0)!r}")
line()

date_pattern = r"\d\d\d\d-\d\d-\d\d"
line("=== compile و استفادهٔ مجدد ===")
compiled = re.compile(date_pattern)
line(f"compile({date_pattern!r}).search('2026-12-07') = {bool(compiled.search('2026-12-07'))}")
line(f"compile({date_pattern!r}).search('2026/12/07') = {bool(compiled.search('2026/12/07'))}")
