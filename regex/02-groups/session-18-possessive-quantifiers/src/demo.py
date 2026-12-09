"""خروجی واقعی جلسهٔ ۱۸."""

import re
import sys

from patterns import CASES, atomic_quoted, matches

print("=== جلسهٔ ۱۸: کمیت‌سنج possessive ===")
print(f"تعداد الگوها: {len(CASES)}")
print(f"نسخهٔ Python: {sys.version_info.major}.{sys.version_info.minor}")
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

print("=== possessive برنمی‌گردد ===")
for pattern in [r"^a*+a$", r"^a*a$"]:
    m = re.search(pattern, "aaa")
    print(f"{pattern} روی 'aaa' → {m.group(0) if m else None!r}")

print("")
print("=== نقل‌قول: possessive همه را می‌خورد ===")
for pattern in [r'^".*+"$', r'^".*"$']:
    m = re.search(pattern, '"abc"')
    print(f"{pattern} روی '\"abc\"' → {m.group(0) if m else None!r}")

print("")
print("=== کلاس نقیض با possessive امن است ===")
quoted = re.compile(r'^"[^"]*+"$')
for text in ['"abc"', '"a"b"']:
    print(f'^"[^"]*+"$ روی {text!r} → {quoted.search(text) is not None}')

print("")
print("=== معادل اتمیک (همان چیزی که JS دارد) ===")
for text in ['"abc"', '""']:
    print(f'^"(?=(.*))\\1"$ روی {text!r} → {atomic_quoted(text)}')
