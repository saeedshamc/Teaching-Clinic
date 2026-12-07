"""اجرای نمونه‌های جلسهٔ ۳."""

import re

from patterns import CASES, escape_regex, find_all, matches

print("=== جلسهٔ ۳: متن ثابت و متاکاراکتر ===")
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

print("=== همهٔ متاکاراکترها در یک نگاه ===")
meta = CASES[4]
print(f"الگو: {meta['pattern']}")
print(f"متن آزمایش: {meta['positives'][0]}")
print(f"match: {find_all(meta, meta['positives'][0])}")
print()

print("=== escape کردن جستجوی کاربر ===")
for user_input in ["1+1=2", "a.b", r"C:\temp", "(test)"]:
    print(f"ورودی کاربر: {user_input!r}")
    print(f"  الگوی امن:   {escape_regex(user_input)!r}")
    print(f"  فقط خودش:    {bool(re.search(escape_regex(user_input), user_input))}")
    print(f"  متن بی‌ربط:   {bool(re.search(escape_regex(user_input), 'چیز دیگری'))}")
