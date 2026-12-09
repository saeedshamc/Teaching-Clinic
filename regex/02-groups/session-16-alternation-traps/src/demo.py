"""خروجی واقعی جلسهٔ ۱۶."""

import re

from patterns import CASES, first_match, matches

print("=== جلسهٔ ۱۶: تله‌های alternation ===")
print(f"تعداد الگوها: {len(CASES)}")
print("")

for i, case in enumerate(CASES, 1):
    print(f"[{i}] {case['name']}")
    print(f"    الگو: {case['pattern']}")
    for text in case["positives"]:
        print(f"    ✓ {text!r} → {matches(case, text)}")
    for text in case["negatives"]:
        print(f"    ✗ {text!r} → {matches(case, text)}")
    print(f"    نکته: {case['note']}")
    print("")

print("=== کوتاه‌ترین شاخهٔ موفق برنده است ===")
for pattern, text in [
    (r"\d+|\d+\.\d+", "3.14"),
    (r"\d+\.\d+|\d+", "3.14"),
    (r"1|10", "10"),
]:
    print(f"{pattern} روی {text!r} → {re.search(pattern, text).group(0)!r}")

print("")
print("=== جایگزینی: بقیهٔ متن دست‌نخورده می‌ماند ===")
for pattern, text in [(r"\d+|\d+\.\d+", "3.14"), (r"1|10", "10")]:
    print(f"{text!r} با {pattern} → {re.sub(pattern, 'X', text)!r}")

print("")
print("=== مرز واژه: بیرون یا داخل شاخه ===")
for pattern in [r"\b(?:cat|dog)\b", r"\bcat|dog\b"]:
    for text in ["hotdog", "catalog", "a dog"]:
        print(f"{pattern} روی {text!r} → {re.search(pattern, text) is not None}")

print("")
print("=== لنگر، backtracking را مجبور می‌کند ===")
for text in ["3.14", "42", "3."]:
    print(f"^(?:\\d+|\\d+\\.\\d+)$ روی {text!r} → {re.search(r'^(?:\d+|\d+\.\d+)$', text) is not None}")

print("")
print("=== * رشتهٔ خالی را قبول می‌کند ===")
for pattern in [r"^(?:a|b)+$", r"^(?:a|b)*$"]:
    print(f"{pattern} روی '' → {re.search(pattern, '') is not None}")

print("")
print("=== گروه شاخه ===")
print(f"بدون گروه: {first_match(CASES[2], 'a dog.').groups()!r}")
print(f"با گروه: {re.search(r'\b(cat|dog)\b', 'a dog.').groups()!r}")
