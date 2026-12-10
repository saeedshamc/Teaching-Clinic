"""خروجی واقعی جلسهٔ ۲۵."""

import re

from patterns import (
    CASES,
    count_non_empty_lines,
    first_match,
    is_single_code_point,
    matches,
    same_ignore_case,
)

print("=== جلسهٔ ۲۵: flagها ===")
print(f"تعداد الگوها: {len(CASES)}")
print("")

for i, case in enumerate(CASES, 1):
    print(f"[{i}] {case['name']}")
    print(f"    الگو: {case['pattern']!r} با flag {case['flags']}")
    for text in case["positives"]:
        print(f"    ✓ {text!r} → {matches(case, text)}")
    for text in case["negatives"]:
        print(f"    ✗ {text!r} → {matches(case, text)}")
    print(f"    نکته: {case['note']}")
    print("")

print("=== i: بزرگی و کوچکی ===")
for pattern, flags, text in [
    (r"^hello$", re.I, "HeLLo"),
    (r"^hello$", 0, "HeLLo"),
]:
    print(f"re.search({pattern!r}, {text!r}, {flags}) → {first_match(pattern, flags, text)!r}")

print("")
print("=== m: لنگر در هر خط ===")
print(f"re.findall(r'^.', 'a\\nb') → {re.findall(r'^.', 'a\nb')!r}")
print(f"re.findall(r'^.', 'a\\nb', re.M) → {re.findall(r'^.', 'a\nb', re.M)!r}")

print("")
print("=== s: نقطه روی خط جدید ===")
print(f"re.search(r'^a.b$', 'a\\nb') → {re.search(r'^a.b$', 'a\nb')}")
print(f"re.search(r'^a.b$', 'a\\nb', re.S) → {re.search(r'^a.b$', 'a\nb', re.S)}")

print("")
print("=== x: الگوی خوانا ===")
verbose = re.compile(
    r"""^\d{4}   # سال
-\d{2}        # ماه
-\d{2}$       # روز""",
    re.X,
)
print(f"الگو: {verbose.pattern!r}")
print(f"'2026-12-10' → {verbose.search('2026-12-10') is not None}")
print(f"'2026-12-1' → {verbose.search('2026-12-1') is not None}")
print(f"re.search(r'(?i)hello', 'HELLO') → {re.search(r'(?i)hello', 'HELLO')!r}")

print("")
print("=== u: یک code point ===")
print(f"re.fullmatch(r'.', '😀') → {re.fullmatch(r'.', '😀')!r}")
print(f"len('😀') → {len('😀')}")
print(f"'😀'.encode('utf-8') → {'😀'.encode('utf-8')!r}")

print("")
print("=== flag نادرست ===")
try:
    re.compile(r"a", re.L)
except ValueError as err:
    print(f"re.compile(r'a', re.L) → ValueError: {err}")

print("")
print("=== چند flag روی هم ===")
print(f"first_match(r'^error:', re.I | re.M, 'OK\\nError: disk') → {first_match(r'^error:', re.I | re.M, 'OK\nError: disk')!r}")

print("")
print("=== ابزارهای flag ===")
print(f"count_non_empty_lines('a\\n\\nb\\n') → {count_non_empty_lines('a\n\nb\n')}")
print(f"same_ignore_case('Hello', 'hELLo') → {same_ignore_case('Hello', 'hELLo')}")
print(f"is_single_code_point('😀') → {is_single_code_point('😀')}")
print(f"is_single_code_point('ab') → {is_single_code_point('ab')}")
