"""نمایش جلسهٔ ۵۶."""

import re

from optimize import PAIRS, compare, measure

micro = lambda ms: f"{ms * 1000:.2f}µs"

print("=== جلسهٔ ۵۶: بهینه‌سازی ===")
print("هر عدد میانگین یک اجرا از ۵۰۰۰ اجراست.")
print()
for pair in PAIRS:
    row = compare(pair, 5000)
    print(
        pair["name"].ljust(22)
        + " کند=" + micro(row["slowMs"]).rjust(10)
        + " سریع=" + micro(row["fastMs"]).rjust(10)
        + " نسبت=" + str(row["speedup"]).rjust(7)
        + ("  یکسان" if row["same"] else "  متفاوت")
    )
print()
print("=== جست‌وجو در متن بلند ===")
haystack = "x" * 20000 + "needle"
print(f"/needle/  → {micro(measure(re.compile('needle'), haystack, 500))}")
print(f"/^needle/ → {micro(measure(re.compile('^needle'), haystack, 500))}")
print()
print("=== نسخهٔ تنبل و نسخهٔ محدود ===")
tags = "<a>" + "x" * 400 + "<b>"
print(f"/<.*?>/   → {micro(measure(re.compile('<.*?>'), tags, 500))}")
print(f"/<[^>]*>/ → {micro(measure(re.compile('<[^>]*>'), tags, 500))}")
print()
print("=== ویژگی پایتون: possessive و atomic ===")
print(f"a++ روی 'aaa' → {re.search('^a++$', 'aaa') is not None}")
print(f"(?>a+)b روی 'aaab' → {re.search('(?>a+)b', 'aaab') is not None}")
print(f"a++ روی 'aaab' → {re.search('^a++$', 'aaab') is not None}")
