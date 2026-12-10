"""خروجی واقعی جلسهٔ ۳۳."""

import re

from patterns import CASES, is_digits, is_identifier, is_pet, is_range, strip_digits

print("=== جلسهٔ ۳۳: POSIX BRE و ERE ===")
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
print(f"is_digits('0123') → {is_digits('0123')}")
print(f"is_identifier('_x1') → {is_identifier('_x1')}")
print(f"is_pet('dog') → {is_pet('dog')}")
print(f"is_range('1234') → {is_range('1234')}")
print(f"strip_digits('a1b22') → {strip_digits('a1b22')!r}")

print("")
print("=== 클래스 POSIX در re معنی ندارد ===")
print(f"re.fullmatch(r'[[:alpha:]]+', 'abc') → {re.fullmatch(r'[[:alpha:]]+', 'abc')!r}")
print(f"re.fullmatch(r'[A-Za-z]+', 'abc') → {re.fullmatch(r'[A-Za-z]+', 'abc')!r}")
