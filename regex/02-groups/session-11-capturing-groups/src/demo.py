"""خروجی واقعی جلسهٔ ۱۱."""

import re

from patterns import CASES, groups, matches

print("=== جلسهٔ ۱۱: گروه‌های capturing ===")
print(f"تعداد الگوها: {len(CASES)}")
print("")

for i, case in enumerate(CASES, 1):
    print(f"[{i}] {case['name']}")
    print(f"    الگو: {case['pattern']}")
    for text in case["positives"]:
        print(f"    ✓ {text!r} → {matches(case, text)} | گروه‌ها: {groups(case, text)!r}")
    for text in case["negatives"]:
        print(f"    ✗ {text!r} → {matches(case, text)}")
    print(f"    نکته: {case['note']}")
    print("")

print("=== شمارهٔ گروه‌ها از بیرون به داخل ===")
m = re.search(r"((\d{4})-(\d{2}))-(\d{2})", "2024-07-15")
print(f"کل match: {m.group(0)!r}")
for i, g in enumerate(m.groups(), 1):
    print(f"  گروه {i}: {g!r}")

print("")
print("=== تلهٔ تکرار: گروه آخرین تکرار را نگه می‌دارد ===")
for text in ["123", "123456", "123456789"]:
    print(f"{text} → {re.search(r'(\d{3})+', text).group(1)!r}")

print("")
print("=== گروه اختیاری ===")
for text in ["123", "123-456"]:
    g = re.search(r"^(\d{3})-?(\d{3})?$", text).groups()
    print(f"{text} → {g!r} | طول: {len(g)}")

print("")
print("=== جایگزینی با \\g<1> ===")
iso = r"^(\d{4})-(\d{2})-(\d{2})$"
for text, to in [
    ("2024-07-15", r"\g<3>/\g<2>/\g<1>"),
    ("2024-07-15", r"$3/$2/$1"),
]:
    print(f"{text!r} با {to!r} → {re.sub(iso, to, text)!r}")
print("($1 در Python کار نمی‌کند؛ متن ثابت است)")

print("")
print("=== بدون لنگر، گروه از وسط متن هم گرفته می‌شود ===")
m = re.search(r"(\d{4})-(\d{2})-(\d{2})", "شماره: 2024-07-15 (داخلی ۳)")
print(m.groups())
print("لنگر‌دار:", re.search(CASES[0]["pattern"], "شماره: 2024-07-15 (داخلی ۳)") is not None)
