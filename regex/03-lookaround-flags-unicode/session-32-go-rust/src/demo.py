"""خروجی واقعی جلسهٔ ۳۲."""

import re

from patterns import CASES, cat_not_s, is_csv_list, is_whole_cat, letters, year

print("=== جلسهٔ ۳۲: Go (RE2) و Rust ===")
print(f"تعداد الگوها: {len(CASES)}")
print("")

for i, case in enumerate(CASES, 1):
    print(f"[{i}] {case['name']}")
    print(f"    الگو: {case['pattern']!r}")
    for value in case["positives"]:
        print(f"    ✓ {value!r} → {re.search(case['pattern'], value, case['flags']) is not None}")
    for value in case["negatives"]:
        print(f"    ✗ {value!r} → {re.search(case['pattern'], value, case['flags']) is not None}")
    print(f"    نکته: {case['note']}")
    print("")

print("=== ابزارها ===")
print(f"letters('سلام') → {letters('سلام')}")
print(f"letters('a1') → {letters('a1')}")
print(f"year('2026') → {year('2026')!r}")
print(f"is_whole_cat('cats') → {is_whole_cat('cats')}")
print(f"is_csv_list('a,b,c') → {is_csv_list('a,b,c')}")
print(f"cat_not_s('cat') → {cat_not_s('cat')}")
print(f"cat_not_s('cats') → {cat_not_s('cats')}")
print(f"cat_not_s('catx') → {cat_not_s('catx')}")

print("")
print("=== بازنویسی بدون lookaround ===")
print(f"re.search(r'^cat(?!s)$', 'cats') → {re.search(r'^cat(?!s)$', 'cats')}")
print(f"re.search(r'^cat(?:[^s]|$)$', 'cats') → {re.search(r'^cat(?:[^s]|$)$', 'cats')}")
print(f"re.search(r'^cat(?:[^s]|$)$', 'cat') → {re.search(r'^cat(?:[^s]|$)$', 'cat')}")
