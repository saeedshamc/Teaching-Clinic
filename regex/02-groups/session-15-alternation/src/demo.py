"""خروجی واقعی جلسهٔ ۱۵."""

import re

from patterns import CASES, first_match, matches

print("=== جلسهٔ ۱۵: alternation ===")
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

print("=== لنگر به شاخه می‌چسبد ===")
for pattern in [r"^abc|def$", r"^(abc|def)$"]:
    for text in ["abcdef", "xxdef"]:
        print(f"{pattern} روی {text!r} → {re.search(pattern, text) is not None}")

print("")
print("=== ترتیب شاخه‌ها ===")
for pattern in [r"a|ab", r"ab|a"]:
    print(f"{pattern} روی 'ab' → {re.search(pattern, 'ab').group(0)!r}")
print(
    "^ (a|ab)$ روی 'ab' →",
    re.search(r"^(a|ab)$", "ab") is not None,
    "| (ab|a) →",
    re.search(r"^(ab|a)$", "ab") is not None,
)

print("")
print("=== شاخهٔ خالی ===")
for text in ["", "a", "b"]:
    print(f"^(a|)$ روی {text!r} → {re.search(r'^(a|)$', text) is not None}")

print("")
print("=== گروه هر شاخه جداست ===")
mixed = re.compile(r"^(\d{4}-\d{2})|(\d{2}/\d{2}/\d{4})$")
for text in ["2024-07", "07/15/2024"]:
    print(f"{text!r} → گروه‌ها: {mixed.search(text).groups()!r}")

print("")
print("=== بدون لنگر ===")
print(
    "cat|dog روی 'hotdog' →",
    re.search(r"cat|dog", "hotdog") is not None,
    "| لنگر‌دار →",
    matches(CASES[0], "hotdog"),
)
print(f"first_match('dog') → {first_match(CASES[0], 'dog').groups()!r}")
