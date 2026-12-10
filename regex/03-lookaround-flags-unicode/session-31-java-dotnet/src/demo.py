"""خروجی واقعی جلسهٔ ۳۱."""

import re

from patterns import CASES, dollars, first_tag, letters, parse_month, scoped_case

print("=== جلسهٔ ۳۱: مقایسه با Java و .NET ===")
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

print("=== گروه نام‌دار ===")
print(f"parse_month('2026-12') → {parse_month('2026-12')!r}")
print(f"parse_month('2026-1') → {parse_month('2026-1')!r}")

print("")
print("=== lookbehind ثابت ===")
print(f"dollars('$12 and $3') → {dollars('$12 and $3')!r}")
print(f"dollars('12$') → {dollars('12$')!r}")

print("")
print("=== letter و flag محدود ===")
print(f"letters('سلام') → {letters('سلام')}")
print(f"letters('a1') → {letters('a1')}")
print(f"scoped_case('ABc') → {scoped_case('ABc')}")
print(f"scoped_case('ABC') → {scoped_case('ABC')}")

print("")
print("=== تگ بدون atomic ===")
print(f"first_tag('<a><b>') → {first_tag('<a><b>')!r}")

print("")
print("=== \\Q در re نیست ===")
try:
    re.compile(r"\Qa.b\E")
except re.error as err:
    print(f"re.compile(r'\\Qa.b\\E') → re.error: {err}")
print(f"عملیات جایگزین: {re.escape('a.b')!r}")
