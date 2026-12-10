"""خروجی واقعی جلسهٔ ۲۸."""

import re

from patterns import (
    CASES,
    atomic_number_before_px,
    duplicate_word,
    first_match,
    parse_date,
    scoped_ignore_case,
)

print("=== جلسهٔ ۲۸: PCRE ===")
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

print("=== flag داخل گروه و سراسری ===")
print(f"re.search(r'(?i:abc)', 'ABC') → {scoped_ignore_case('ABC')}")
print(f"re.search(r'(?i)abc', 'ABC') → {re.search(r'(?i)abc', 'ABC') is not None}")

print("")
print("=== possessive و atomic در Python 3.11+ ===")
for label, pattern, value in [
    ("greedy", r"^a+a$", "aa"),
    ("possessive", r"^a++a$", "aa"),
    ("atomic", r"^(?>a+)a$", "aa"),
]:
    print(f"{label:10} {pattern!r} روی {value!r} → {re.search(pattern, value) is not None}")

print("")
print("=== قابلیت‌های PCRE که re ندارد ===")
for pattern in [r"a\Kb", r"(?|a|b)", r"(?(1)a|b)"]:
    try:
        re.compile(pattern)
        print(f"{pattern!r} → ساخته شد")
    except re.error as err:
        print(f"{pattern!r} → re.error: {err}")

print("")
print("=== اتمیک با lookahead ===")
for value in ["12px", "12em"]:
    print(f"{value!r} → {atomic_number_before_px(value)!r}")

print("")
print("=== گروه‌های نام‌دار ===")
print(f"parse_date('2026-12-10') → {parse_date('2026-12-10')!r}")
print(f"parse_date('2026-12') → {parse_date('2026-12')!r}")

print("")
print("=== بک‌رفرنس ===")
for value in ["ab ab", "ab ac"]:
    print(f"{value!r} → {duplicate_word(value)!r}")

print("")
print("=== first_match ===")
print(f"{first_match(r'(?P<n>\d+)', 0, 'ab12')!r}")
