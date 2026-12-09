"""خروجی واقعی جلسهٔ ۱۳."""

import json
import re

from patterns import CASES, matches, named


def show(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"))


print("=== جلسهٔ ۱۳: گروه‌های نام‌دار ===")
print(f"تعداد الگوها: {len(CASES)}")
print("")

for i, case in enumerate(CASES, 1):
    print(f"[{i}] {case['name']}")
    print(f"    الگو: {case['pattern']}")
    for text in case["positives"]:
        print(f"    ✓ {text!r} → {matches(case, text)} | نام‌ها: {show(named(case, text))}")
    for text in case["negatives"]:
        print(f"    ✗ {text!r} → {matches(case, text)}")
    print(f"    نکته: {case['note']}")
    print("")

print("=== نام و شماره با هم ===")
date = re.compile(r"^(?P<year>\d{4})-(?P<month>\d{2})-(?P<day>\d{2})$")
m = date.search("2024-07-15")
print(f"m.group(1) = {m.group(1)!r} | m.group('year') = {m.group('year')!r}")
print(f"groupdict: {show(m.groupdict())}")

print("")
print("=== گروه نام‌دار اختیاری ===")
phone = re.compile(r"^(?P<phone>\d{11})(?: ext (?P<ext>\d{1,4}))?$")
for text in ["09121234567", "09121234567 ext 22"]:
    g = phone.search(text).groupdict()
    print(f"{text!r} → {show(g)} | ext: {g['ext']!r}")

print("")
print("=== جایگزینی با \\g<name> ===")
print(show(date.sub(r"\g<day>/\g<month>/\g<year>", "2024-07-15")))

print("")
print("=== چند خطای واقعی ===")
for bad in [r"(?<year>\d{4})", r"(?P<x>a)(?P<x>b)"]:
    try:
        re.compile(bad)
        print(f"{bad} → قبول شد")
    except re.error as error:
        print(f"{bad} → {type(error).__name__}: {error}")
