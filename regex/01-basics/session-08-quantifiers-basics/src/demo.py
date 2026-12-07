"""اجرای نمونه‌های جلسهٔ ۸."""

import re

from patterns import CASES, match_info, matches

print("=== جلسهٔ ۸: کمیت‌سنج‌های پایه ===")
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

print("=== حریص بودن (greedy) ===")
for pattern, text in [
    (r"a{2,3}", "aaaa"),
    (r"a+", "aaa"),
    (r"<.+>", "<b>bold</b>"),
    (r"\d{2,4}", "1234567"),
]:
    print(f"{pattern} روی {text!r} → {match_info(pattern, text)}")

print()
print("=== سه تلهٔ رایج ===")
print(f'/^a*$/ روی "" → {bool(re.search(r"^a*$", ""))}   ← ستاره رشتهٔ خالی را قبول می‌کند')
try:
    re.compile(r"a{3,2}")
    print("a{3,2}: ساخته شد")
except re.error as error:
    print(f"a{{3,2}}: {error}")
print(f'/^a{{,3}}$/ روی "aaa" → {bool(re.search(r"^a{,3}$", "aaa"))}   ← در Python {0,3} است')
