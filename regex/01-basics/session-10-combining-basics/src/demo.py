"""خروجی واقعی جلسهٔ ۱۰."""

import re

from patterns import CASES, matches

print("=== جلسهٔ ۱۰: ترکیب مبانی ===")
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

print("=== لنگرها کار را تمام می‌کنند ===")
for text in ["09121234567", "شماره: 09121234567", "09121234567 (داخلی ۳)"]:
    anchored = re.search(CASES[1]["pattern"], text) is not None
    loose = re.search(r"\d{11}", text) is not None
    print(f'"{text}" → لنگر‌دار: {anchored} | بدون لنگر: {loose}')

print("")
print("=== محدودیت‌های شناخته‌شده ===")
for name, pattern, text in [
    ("IPv4 ساده", CASES[3]["pattern"], "999.999.999.999"),
    ("پلاک ساده", CASES[5]["pattern"], "99Z999-99"),
]:
    print(f'{name} با "{text}": {re.search(pattern, text) is not None}')

print("")
print("=== ارقام فارسی: \\d در Python یونیکد-aware است ===")
print("\\d{11} با ارقام فارسی:", re.search(r"^\d{11}$", "۰۹۱۲۱۲۳۴۵۶۷") is not None)
print("الگوی موبایل با ارقام فارسی:", re.search(r"^09\d{9}$", "۰۹۱۲۱۲۳۴۵۶۷") is not None)
print("(پیشوند 09 متنی و اسکی است، پس رد می‌شود)")
