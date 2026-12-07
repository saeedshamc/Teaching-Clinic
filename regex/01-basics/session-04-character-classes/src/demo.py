"""اجرای نمونه‌های جلسهٔ ۴."""

import re

from patterns import CASES, matches

print("=== جلسهٔ ۴: کلاس کاراکتر، بازه و نقیض ===")
print(f"تعداد الگوها: {len(CASES)}")
print()

for i, case in enumerate(CASES, start=1):
    print(f"[{i}] {case['name']}")
    print(f"    الگو: {case['pattern']}")
    for text in case["positives"]:
        print(f"    ✓ {text!r} → {matches(case, text)}")
    for text in case["negatives"]:
        print(f"    ✗ {text!r} → {matches(case, text)}")
    print(f"    نکته: {case['note']}")
    print()

print("=== نقیض در برابر نقطه ===")
print(f"/[^a]/ روی '\\n' → {bool(re.search(r'[^a]', chr(10)))}")
print(f"/./    روی '\\n' → {bool(re.search(r'.', chr(10)))}")
print()

text = "کدهای رنگی: #a1b2c3 و #FFF و #123456"
print("=== پیدا کردن چند match در یک متن ===")
print(f"متن: {text}")
print(f"hex: {re.findall(r'[0-9a-fA-F][0-9a-fA-F][0-9a-fA-F]', text)}")
print(f"حروف بزرگ: {re.findall(r'[A-Z]', text)}")
