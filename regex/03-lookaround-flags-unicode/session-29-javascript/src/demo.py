"""خروجی واقعی جلسهٔ ۲۹."""

import re

from patterns import (
    CASES,
    all_matches,
    doubled,
    headings,
    numbers,
    pairs,
    replace_a,
)

print("=== جلسهٔ ۲۹: مقایسهٔ API پایتون ===")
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

print("=== finditer: بدون حالت ===")
for m in re.finditer(r"\d+", "a1 b2"):
    print(f"match {m.group(0)!r} در {m.start()}")

print("")
print("=== findall و گروه‌ها ===")
print(f"re.findall(r'\\d+', 'a1b2') → {re.findall(r'\d+', 'a1b2')!r}")
print(f"re.findall(r'(\\d)(\\w)', 'a1b2c') → {re.findall(r'(\d)(\w)', 'a1b2c')!r}")
print(f"re.findall(r'(\\w)\\1', 'summer a11b') → {re.findall(r'(\w)\1', 'summer a11b')!r}")

print("")
print("=== sub ===")
print(f"count=1 → {replace_a('banana')!r}")
print(f"re.sub(r'(\\d)', r'<\\1>', 'a1b2') → {re.sub(r'(\d)', r'<\1>', 'a1b2')!r}")
print(f"re.sub(r'\\d', lambda d: str(int(d.group(0)) * 2), 'a1b2') → {re.sub(r'\d', lambda d: str(int(d.group(0)) * 2), 'a1b2')!r}")

print("")
print("=== split ===")
print(f"re.split(r'(\\d)', 'a1b2c') → {re.split(r'(\d)', 'a1b2c')!r}")
print(f"re.split(r'\\d', 'a1b2c') → {re.split(r'\d', 'a1b2c')!r}")

print("")
print("=== ابزارها ===")
print(f"numbers('a1b22') → {numbers('a1b22')!r}")
print(f"all_matches(r'\\d+', 0, 'a1b22') → {all_matches(r'\d+', 0, 'a1b22')!r}")
print(f"headings('# T\\ntext\\n## S') → {headings('# T\ntext\n## S')!r}")
print(f"pairs('a=1 x=2') → {pairs('a=1 x=2')!r}")
print(f"replace_a('banana') → {replace_a('banana')!r}")
print(f"doubled('summer a11b') → {doubled('summer a11b')!r}")
