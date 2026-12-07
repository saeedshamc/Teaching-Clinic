"""اجرای نمونه‌های جلسهٔ ۹."""

import re

from patterns import CASES, matches, text_to_pattern

print("=== جلسهٔ ۹: نقطه و escape ===")
print(f"تعداد الگوها: {len(CASES)}")
print()

for i, case in enumerate(CASES, start=1):
    extra = " (flags: DOTALL)" if case["flags"] & re.DOTALL else ""
    print(f"[{i}] {case['name']}")
    print(f"    الگو: {case['pattern']}{extra}")
    for text in case["positives"]:
        print(f"    ✓ {text!r} → {matches(case, text)}")
    for text in case["negatives"]:
        print(f"    ✗ {text!r} → {matches(case, text)}")
    print(f"    نکته: {case['note']}")
    print()

print("=== چه چیزی «خط جدید» است؟ (Python) ===")
for ch in ["\n", "\r", "\u2028"]:
    print(f"{ch!r}: . → {bool(re.search(r'.', ch))} | DOTALL → {bool(re.search(r'.', ch, re.DOTALL))}")

print()
print("=== ساخت الگو از متن خام ===")
raw = "قیمت 3.14 (تخفیف) [x]\nخط دوم *"
print(f"متن: {raw!r}")
pattern = text_to_pattern(raw)
print(f"الگو: {pattern}")
print(f"match خود متن: {bool(re.search(pattern, raw))}")
print(f"match متن تغییریافته: {bool(re.search(pattern, raw.replace('3.14', '3X14')))}")
