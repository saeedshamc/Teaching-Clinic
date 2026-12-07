"""اجرای نمونه‌های جلسهٔ ۵."""

from patterns import CASES, matches, shorthand_of

print("=== جلسهٔ ۵: کلاس‌های کوتاه ===")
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

print("=== عضو کدام کلاس کوتاه؟ ===")
for ch in ["7", "a", "_", "-", " ", "\t", "پ", "۱"]:
    result = shorthand_of(ch)
    print(f"{ch!r} → \\d={result['d']} \\w={result['w']} \\s={result['s']}")
