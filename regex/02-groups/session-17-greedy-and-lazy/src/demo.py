"""خروجی واقعی جلسهٔ ۱۷."""

import re

from patterns import CASES, first_match, matches

print("=== جلسهٔ ۱۷: حریص و تنبل ===")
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

print("=== تگ: حریص در برابر تنبل ===")
tags = "<b>a</b><b>b</b>"
for pattern in [r"<b>.*</b>", r"<b>.*?</b>"]:
    print(f"{pattern} → {re.search(pattern, tags).group(0)!r}")

print("")
print("=== نقل‌قول ===")
quotes = '"a" and "b"'
for pattern in [r'".*"', r'".*?"']:
    print(f"{pattern} → {re.search(pattern, quotes).group(0)!r}")

print("")
print("=== تنبل با لنگر مجبور می‌شود ===")
for pattern in [r"^\d+?$", r"\d+?"]:
    print(f"{pattern} روی '12345' → {re.search(pattern, '12345').group(0)!r}")

print("")
print("=== بازهٔ تنبل ===")
for pattern in [r"a{2,4}?", r"a{2,4}"]:
    print(f"{pattern} روی 'aaaaa' → {re.search(pattern, 'aaaaa').group(0)!r}")

print("")
print("=== تنبل در انتهای الگو ===")
for pattern in [r"x.*?", r"x.*"]:
    print(f"{pattern} روی 'xabc' → {re.search(pattern, 'xabc').group(0)!r}")

print("")
print("=== همهٔ تگ‌ها با findall ===")
print(re.findall(r"<b>(.*?)</b>", tags))

print("")
print("=== گروه تنبل ===")
print(f"بدون گروه: {first_match(CASES[1], '<b>a</b>').groups()!r}")
print(f"با گروه: {re.search(r'<b>(.*?)</b>', '<b>a</b>').groups()!r}")
