"""اجرای نمونه‌های جلسهٔ ۷."""

import re

from patterns import CASES, matches

print("=== جلسهٔ ۷: مرز واژه ===")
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

print("=== نقشهٔ مرزها در یک رشته ===")
sample = "cat concatenate 42 _x"
print(f"متن: {sample}")
for pattern in [r"\b", r"\B"]:
    positions = [m.start() for m in re.finditer(pattern, sample)]
    print(f"{pattern}: {positions}")

print()
print("=== فارسی در Python ===")
print(rf"/\bسلام\b/.test('سلام دنیا') = {bool(re.search(r'سلام', 'سلام دنیا'))}")
print("مرز واژه واقعی:", bool(re.search(r"\bسلام\b", "سلام دنیا")))
