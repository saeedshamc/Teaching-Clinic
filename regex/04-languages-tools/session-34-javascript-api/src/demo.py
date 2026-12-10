"""خروجی واقعی جلسهٔ ۳۴."""

import re

from patterns import (
    CASES,
    double_digits,
    escape_literal,
    named_groups,
    positions,
    search_index,
    split_limit,
)

print("=== جلسهٔ ۳۴: مقایسهٔ API پایتون ===")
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

print("=== search و جایگاه ===")
print(f"search_index('ab12', r'\\d+') → {search_index('ab12', r'\d+')!r}")
print(f"search_index('ab', r'\\d') → {search_index('ab', r'\d')!r}")
print(f"re.search(r'\\d+', 'ab12').start() → {re.search(r'\d+', 'ab12').start()}")

print("")
print("=== finditer و گروه‌ها ===")
for m in re.finditer(r"[A-Za-z]+", "ab 12 cd"):
    print(f"  match {m.group(0)!r} در {m.start()}")
print(f"named_groups('021-1234') → {named_groups('021-1234', r'^(?P<area>\d{3})-(?P<num>\d{4})$')!r}")
print(f"positions('ab 12 cd') → {positions('ab 12 cd', r'[A-Za-z]+')!r}")

print("")
print("=== span به‌جای indices ===")
m = re.search(r"(?P<w>\w+)-(?P<n>\d+)", "ab-12")
print(f"span() = {m.span()}, span('w') = {m.span('w')}, span('n') = {m.span('n')}")

print("")
print("=== sub و split ===")
print(f"double_digits('a1b2') → {double_digits('a1b2')!r}")
print(f"split_limit('a,b,c', 2) → {split_limit('a,b,c', 2)!r}")
print(f"split_limit('a,b,c', 1) → {split_limit('a,b,c', 1)!r}")
print(f"re.escape('a.b') → {escape_literal('a.b')!r}")
