"""خروجی واقعی جلسهٔ ۲۰."""

import re

from patterns import CASES, compile_error, first_match, matches

print("=== جلسهٔ ۲۰: حالت‌های حدی کمیت‌سنج ===")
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

print("=== صفر تکرار یعنی تهی ===")
for p in [r"a{0}", r"^a{0}$", r"^a{0}b$"]:
    print(f"{p} روی 'b' → {re.search(p, 'b') is not None}")

print("")
print("=== الگوهای نادرست در Python ===")
for p in [r"a{2,1}", r"a**", r"a{1,2}{3}"]:
    print(f"{p} → {compile_error(p)}")

print("")
print("=== آکولاد بدون حد پایین ===")
print(f"a{{,2}} خطا می‌دهد؟ {'بله' if compile_error(r'a{,2}') else 'نه'}")
print(f"^a{{,2}}$ روی 'aa' → {re.search(r'^a{,2}$', 'aa') is not None}")
print(f"^a{{,2}}$ روی 'a{{,2}}' → {re.search(r'^a{,2}$', 'a{,2}') is not None}")
print("در Python این کمیت‌سنج است: یعنی ۰ تا ۲.")

print("")
print("=== حریص در برابر تنبل بدون لنگر ===")
for p in [r"a{2,3}", r"a{2,3}?"]:
    print(f"{p} روی 'aaaa' → {first_match(p, 'aaaa')!r}")

print("")
print("=== تکرار چیز تهی‌پذیر ===")
for p in [r"(?:a{0})+", r"^(?:a*)*$"]:
    print(f"{p} خطا؟ {'بله' if compile_error(p) else 'نه'}")
print(f"^(?:a*)*$ روی 'b' → {re.search(r'^(?:a*)*$', 'b') is not None}")

print("")
print("=== sub با الگوی تهی‌پذیر ===")
print(f"re.sub(r'a{{0}}', '-', 'ab') → {re.sub(r'a{0}', '-', 'ab')!r}")
print("الگوی تهی‌پذیر در هر موقعیت جای خالی می‌گذارد، حتی آغاز و پایان.")
