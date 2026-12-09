"""خروجی واقعی جلسهٔ ۲۳."""

import re

from patterns import CASES, behind_groups, first_match, fix_dates, matches, thousands

print("=== جلسهٔ ۲۳: lookbehind ===")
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

print("=== lookbehind چیزی از قبل مصرف نمی‌کند ===")
print(f"(?<=px)\\d+ روی '12px34' → {first_match(r'(?<=px)\d+', '12px34')!r}")
print(f"(?<!px)\\d+ روی '12px34' → {first_match(r'(?<!px)\d+', '12px34')!r}")
print(f"(?<=ab)d روی 'abd' → {first_match(r'(?<=ab)d', 'abd')!r}")
print(f"(?<=\\$)\\d+ روی '$12' → {first_match(r'(?<=\$)\d+', '$12')!r}")

print("")
print("=== طول متغیر: JS قبول، Python رد ===")
for p, s in [(r"(?<=a|bc)d", "bcd"), (r"(?<=(\d+))\d", "123"), (r"(?<=a{1,2})b", "aab")]:
    try:
        re.compile(p)
        m = re.search(p, s)
        print(f"{p} → {({'match': m.group(0), 'groups': list(m.groups())} if m else None)!r}")
    except re.error as e:
        print(f"{p} → خطا: {e}")

print("")
print("=== ترکیب با lookahead ===")
print(f"(?<=\\d)-(?=\\d) روی '2024-01-02' → {first_match(r'(?<=\d)-(?=\d)', '2024-01-02')!r}")
print(f"'2024-01-02'.replace(...) → {fix_dates('2024-01-02')!r}")
print(f"'a-1'.replace(...) → {fix_dates('a-1')!r}")

print("")
print("=== درج جداکنندهٔ هزار ===")
for value in ["1234567", "123", "12", ""]:
    print(f"{value!r} → {thousands(value)!r}")

print("")
print("=== گروه خالی بین حرف و رقم ===")
print(behind_groups(r"(?<=\w)(?=\d)", "a1"))

print("")
print("=== محدودیت‌ها ===")
try:
    re.compile(r"(?<=x)?y")
    print("(?<=x)?y → ساخته شد (کمیت روی lookbehind پذیرفته می‌شود)")
except re.error as e:
    print(f"(?<=x)?y → خطا: {e}")
print(f"طول ثابت با {{2}}: → {first_match(r'(?<=\d{2})\d', '123')!r}")
